import hljs from "highlight.js";
import { Mark } from "peisar";
import { syntaxHighlighter } from "./dist/index.mjs";

const markdown = "```js\nconst a = 1\n```";

function hljs_hl(code, lang) {
  return hljs.highlight(code, { language: lang }).value;
}

const mark = new Mark(markdown);
mark.use(syntaxHighlighter(hljs_hl));

console.log(mark.html);
