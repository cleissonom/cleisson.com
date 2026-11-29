import assert from "node:assert/strict"
import { test } from "node:test"
import { createElement } from "react"
import { renderToStaticMarkup } from "react-dom/server"
import Markdown from "react-markdown"
import remarkGfm from "remark-gfm"

import { markdownText } from "../../lib/markdown-text.ts"

const url = "https://github.com/example/project/pull/1"
const render = (source) =>
  renderToStaticMarkup(createElement(Markdown, { remarkPlugins: [remarkGfm] }, source))

for (const title of [
  "Fix A &amp; B and &#60;",
  "1. Fix the first item",
  "2) Fix the next item",
  "- Fix a list",
  "+ Fix a list",
  "[x] Preserve a task marker",
  "Keep [link](/unrelated), <b>, and `code` literal"
]) {
  test(`upstream Markdown renders a literal contribution title: ${title}`, () => {
    const text = markdownText(title)
    const expected = renderToStaticMarkup(
      createElement("li", null, title, " — ", createElement("a", { href: url }, "PR"))
    )
    assert.equal(render(`- ${text} — [PR](${url})`), `<ul>\n${expected}\n</ul>`)
    const link = createElement("a", { href: url }, title)
    assert.equal(render(`[${text}](${url})`), renderToStaticMarkup(createElement("p", null, link)))
  })
}
