const ipt = document.getElementById("ipt");
const mdv = document.getElementById("mainText");
const sub = document.getElementById("submit");

const randomNum = max => Math.floor(Math.random() * max);
const upperCase = text => text.charAt(0).toUpperCase() + text.slice(1);
// A connector should not turn the pronoun I into a lowercase i.
const lowerCase = text => /^I(?:\b|')/.test(text)
    ? text : text.charAt(0).toLowerCase() + text.slice(1);
const normalize = text => text.toLowerCase().trim().replace(/\s+/g, " ");
const words = text => normalize(text).match(/[\p{L}\p{N}]+/gu) || [];

function detectCategories(topic) {
    const topicWords = words(topic);
    return Object.entries(topicCategories)
        .filter(([, category]) => category.keywords.some(keyword => {
            const keywordWords = words(keyword);
            return topicWords.some((_, start) => keywordWords.every(
                (word, offset) => topicWords[start + offset] === word
            ));
        }))
        .map(([id]) => id);
}

// Share selection history across essays for the lifetime of this page.
// Compare content rather than object identity, so duplicate library entries
// cannot bypass the repetition guard. Metadata does not change a sentence.
const selectionHistory = new Map();
const lastSelection = new Map();
const selectionKey = item => normalize(Array.isArray(item)
    ? JSON.stringify(item.slice(0, 2)) : String(item));

function createPicker() {
    const essayHistory = new Map();
    return function pick(pool, candidates = pool, fallback = candidates) {
        const unique = items => [...new Map(items.map(item => [selectionKey(item), item])).values()];
        const eligible = unique(fallback);
        if (!eligible.length) throw new Error("Cannot select from an empty sentence pool");
        const history = selectionHistory.get(pool) || new Map();
        let usedHere = essayHistory.get(pool) || new Set();
        let available = eligible.filter(item => !usedHere.has(selectionKey(item)));
        // Very small pools may be exhausted within one essay. Reuse is then
        // unavoidable; still avoid the immediately preceding choice if possible.
        if (!available.length) {
            const last = [...usedHere].pop();
            usedHere = new Set();
            available = eligible.filter(item => selectionKey(item) !== last);
            if (!available.length) available = eligible;
        }
        // Least-used entries form a random draw without replacement. Every
        // eligible entry gets a turn before an earlier entry is used again.
        const minimum = Math.min(...available.map(item => history.get(selectionKey(item)) || 0));
        const leastUsed = available.filter(item => (history.get(selectionKey(item)) || 0) === minimum);
        const preferredKeys = new Set(candidates.map(selectionKey));
        const preferred = leastUsed.filter(item => preferredKeys.has(selectionKey(item)));
        let choices = preferred.length ? preferred : leastUsed;
        const withoutLast = choices.filter(item => selectionKey(item) !== lastSelection.get(pool));
        if (withoutLast.length) choices = withoutLast;
        const item = choices[randomNum(choices.length)];
        const key = selectionKey(item);
        history.set(key, (history.get(key) || 0) + 1);
        usedHere.add(key);
        lastSelection.set(pool, key);
        selectionHistory.set(pool, history);
        essayHistory.set(pool, usedHere);
        return item;
    };
}

function fillTemplate(template, topic) {
    const [prefix, suffix] = template;
    let result = prefix ? `${prefix.trim()} ${topic}` : topic;
    if (suffix) result += /^[,.;:!?]/.test(suffix) ? suffix : ` ${suffix.trim()}`;
    return result.trim();
}

function sentence(text) {
    const clean = text.trim();
    return /[.!?][”"']?$/.test(clean) ? upperCase(clean) : `${upperCase(clean)}.`;
}

function createEssay(topic) {
    const pick = createPicker();
    const categories = detectCategories(topic);
    const general = sen1.filter(template => !template[2]);
    const relevant = sen1.filter(template => template[2]?.some(id => categories.includes(id)));
    const eligible = [...general, ...relevant];
    const keywordSentence = () => fillTemplate(
        pick(sen1, relevant.length && randomNum(3) !== 0 ? relevant : general, eligible), topic
    );
    const transition = (text, pool = conj1) => `${pick(pool)}, ${lowerCase(text)}`;
    const paragraphs = [];
    const opening = [];

    if (randomNum(2) === 0) {
        const connector = pick(conj6);
        const text = keywordSentence();
        opening.push(sentence(connector ? `${connector}, ${lowerCase(text)}` : text));
    } else {
        // Keep quotations intact, including capitalization and author alignment.
        const quotation = pick(quote1[0]);
        const index = quote1[0].indexOf(quotation);
        opening.push(`${quote1[1][index]} once said, “${sentence(quote1[0][index])}”`);
        opening.push(sentence(pick(sen2)));
        opening.push(sentence(keywordSentence()));
    }
    paragraphs.push(opening.join(" "));

    const bodyCount = 2 + randomNum(2);
    for (let index = 0; index < bodyCount; index++) {
        const ordinal = conj2[Math.min(index, conj2.length - 1)];
        const reflection = pick(sen3);
        paragraphs.push([
            sentence(transition(keywordSentence(), ordinal)),
            sentence(reflection),
            sentence(keywordSentence())
        ].join(" "));
    }
    paragraphs.push(sentence(transition(fillTemplate(pick(sen4), topic), conj4)));
    const titlePrefix = pick(title1);
    return {
        title: `${titlePrefix ? `${titlePrefix} ` : ""}${upperCase(topic)}`,
        paragraphs,
        categories
    };
}

function createHulan() {
    const topic = ipt.value.trim().replace(/\s+/g, " ");
    if (!topic) {
        mdv.textContent = "Type in a keyword first";
        mdv.dataset.empty = "true";
        return;
    }
    if (mdv.dataset.empty === "true") {
        mdv.replaceChildren();
        delete mdv.dataset.empty;
    }
    const essay = createEssay(topic);
    const article = document.createElement("article");
    const heading = document.createElement("h4");
    heading.textContent = essay.title;
    article.appendChild(heading);
    for (const text of essay.paragraphs) {
        const paragraph = document.createElement("p");
        paragraph.textContent = text;
        article.appendChild(paragraph);
    }
    mdv.appendChild(article);
}

sub.addEventListener("click", createHulan);
ipt.addEventListener("keydown", event => {
    if (event.key === "Enter") createHulan();
});
