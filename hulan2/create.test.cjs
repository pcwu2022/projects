const { test } = require('node:test');
const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const { join } = require('node:path');
const vm = require('node:vm');

function load() {
    const element = () => ({ value: '', addEventListener() {} });
    const context = vm.createContext({
        document: { getElementById: element },
        // Deterministic draws make failures reproducible.
        Math: Object.assign(Object.create(Math), { random: () => 0 })
    });
    for (const file of ['sentenceLibrary.js', 'create.js']) {
        vm.runInContext(readFileSync(join(__dirname, file), 'utf8'), context);
    }
    return code => vm.runInContext(code, context);
}

test('draws without replacement across essays and avoids cycle-boundary repeats', () => {
    const run = load();
    const results = run(`
        const pool = ['one', 'two', 'three'];
        Array.from({length: 12}, () => createPicker()(pool));
    `);
    for (let i = 0; i < results.length; i += 3) {
        assert.equal(new Set(results.slice(i, i + 3)).size, 3);
    }
    for (let i = 1; i < results.length; i++) assert.notEqual(results[i], results[i - 1]);
});

test('duplicate template content cannot bypass the repetition guard', () => {
    const run = load();
    assert.equal(run(`
        const pool = [['About', 'one', ['arts']], ['About', 'one', ['history']], ['About', 'two']];
        const pick = createPicker();
        selectionKey(pick(pool)) !== selectionKey(pick(pool));
    `), true);
});

test('exhausted preferences fall back without selecting unrelated categories', () => {
    const run = load();
    const results = run(`
        const pool = ['specific', 'general one', 'general two', 'unrelated'];
        const pick = createPicker();
        Array.from({length: 3}, () => pick(pool, [pool[0]], pool.slice(0, 3)));
    `);
    assert.equal(new Set(results).size, 3);
    assert(!results.includes('unrelated'));
});

test('small and empty pools have defined exhaustion behavior', () => {
    const run = load();
    assert.equal(run(`
        const pick = createPicker();
        const pool = ['only'];
        pick(pool) === 'only' && pick(pool) === 'only';
    `), true);
    assert.throws(() => run('createPicker()([])'), /empty sentence pool/);
});

test('whole-word matching recognizes new categories', () => {
    const run = load();
    for (const [topic, category] of [
        ['civil engineering', 'engineering'], ['translation', 'communication'],
        ['irrigation', 'agriculture'], ['urban planning', 'geography'],
        ['teamwork', 'organization'], ['consent', 'ethics']
    ]) {
        assert(run(`detectCategories(${JSON.stringify(topic)})`).includes(category));
    }
    assert.equal(run('detectCategories("chair").length'), 0);
});

test('complete essays use distinct topic templates and reflection sentences', () => {
    const run = load();
    assert.equal(run(`
        const originalPicker = createPicker;
        let selected;
        createPicker = function () {
            const pick = originalPicker();
            return function (...args) {
                const item = pick(...args);
                if (args[0] === sen1 || args[0] === sen3) selected.push(selectionKey(item));
                return item;
            };
        };
        let valid = true;
        for (const topic of ['plants', 'AI', 'consent', 'unknown topic', '<script>']) {
            for (let i = 0; i < 100; i++) {
                selected = [];
                const essay = createEssay(topic);
                valid &&= new Set(selected).size === selected.length;
                valid &&= essay.paragraphs.length >= 4;
                valid &&= !/undefined| {2}|\\s[,.;]/.test(essay.paragraphs.join(' '));
            }
        }
        valid;
    `), true);
});
