# Essay Creator

A browser-only, template-based essay generator. Open `index.html` and enter a topic.

## Extending the library

`sentenceLibrary.js` contains the writing options:

- `topicCategories`: category IDs, readable labels, and keyword phrases. Matching ignores case and uses whole words or phrases, so `AI` does not match `chair`. A topic may belong to several categories.
- `sen1`: topic sentences as `[prefix, suffix, optionalCategoryIds]`. The generator inserts the topic between the two fragments. Omit category IDs for a general-purpose template. If the suffix begins with punctuation, no space is inserted before it.
- `sen2`: reflections following quotations.
- `reflectionCategories`: general observations grouped by evidence, complexity, action, perspective, and consequences. `sen3` combines these groups for generation.
- `sen4`: concluding topic templates, using the same prefix/suffix format.
- `transitionCategories`: connectors grouped by rhetorical purpose. `conj1` combines these groups; `conj2` supplies ordered points, `conj4` conclusions, and `conj6` openings. `conj3` and `conj5` remain available for additional clause-based templates.
- `title1`: title prefixes; an empty prefix produces a topic-only title.
- `quote1`: the original parallel quotation and author arrays. Keep their lengths and positions aligned. Historical quotation attributions have not been independently verified.

Write templates without terminal punctuation. Prefer constructions such as “The study of [topic] invites…” rather than “[topic] is…” so plural topics work too. Topic fragments should begin in sentence case; the generator adjusts capitalization when adding connectors.

`create.js` selects relevant category templates alongside general sentences, tracks choices by sentence content, and randomly selects among the least-used eligible entries. Selection history persists across essays until the page is reloaded. Within each essay, a sentence is excluded after selection; exhausted category preferences fall back to other eligible templates. Duplicate library entries count as the same sentence. Reuse is allowed only when necessary after exhausting eligible choices, with immediate repeats avoided whenever alternatives are available. Unknown topics use general templates. Quotations, titles, reflections, and connectors use the same selector.

Output is assembled with DOM elements and `textContent`, so input is displayed as text. The generator organizes the result into an opening, two or three body paragraphs, and a conclusion. It produces rhetorical sample prose, not researched factual essays.

## Checks

Run `node --test hulan2/create.test.cjs` from the project root. The tests cover content-based deduplication, selection across essays, category fallback, exhausted pools, and complete essay generation.
