<div align="center">
 <img src="https://peisar.suseejs.org/peisar.svg" width="128" height="128" alt="Peisar" />
  <h1>Syntax Highlighter plugin for Peisar</h1>
  <p>Syntax highlighting for Peisar via <code>shiki</code>,<code>highlight.js</code> or <code>prismjs</code></p>
</div>

## Install

```sh
npm i @peisar/syntax-highlighter
```

### API

```ts
highlightVisitor(fn: HighlighterFunction, shiki?: boolean, preClass?: string): MarkPlugin
```

- `fn` — highlighter callback `(code, lang) => html`.
- `shiki` — pass `true` when using shiki, since its output already includes the
  `<pre><code>` wrapper; other libraries get wrapped automatically.
  Default: `false`.
- `preClass` — extra class for the generated `<pre>` element (non-shiki only).

Every `CodeBlock` is replaced with the HTML returned by `fn`. Fences without a
language tag are highlighted as plain text.

### Use example

#### With `shiki`

```sh
npm i shiki
```

```ts
import { createHighlighter } from "shiki";
import { Mark } from "peisar";
import { syntaxHighlighter } from "@peisar/syntax-highlighter";

const code = "const a = 1";

const highlighter = await createHighlighter({
	themes: ["slack-dark"],
	langs: ["js"],
});

function shiki_hl(code: string, lang: any) {
	return highlighter.codeToHtml(code, { lang: lang, theme: "slack-dark" });
}

const mark = new Mark(code);
mark.use(syntaxHighlighter(shiki_hl, true));

const html = mark.html;

console.log(html);
```

#### With `highlight.js`

```sh
npm i highlight.js
```

````ts
import hljs from "highlight.js";
import { Mark } from "peisar";
import { syntaxHighlighter } from "@peisar/syntax-highlighter";

const markdown = "```js\nconst a = 1\n```";

function hljs_hl(code: string, lang: any) {
	return hljs.highlight(code, { language: lang }).value;
}

const mark = new Mark(markdown);
mark.use(syntaxHighlighter(hljs_hl));

console.log(mark.html);
````

#### With `prismjs`

```sh
npm i prismjs
```

````ts
import Prism from "prismjs";
import { Mark } from "peisar";
import { syntaxHighlighter } from "@peisar/syntax-highlighter";

const markdown = "```js\nconst a = 1\n```";

function prism_hl(code: string, lang: any) {
	const grammar = Prism.languages[lang] ?? Prism.languages.javascript;
	return Prism.highlight(code, grammar, lang);
}

const mark = new Mark(markdown);
mark.use(syntaxHighlighter(prism_hl));

console.log(mark.html);
````
