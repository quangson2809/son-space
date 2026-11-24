import assert from 'node:assert/strict';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { RichText } from '@payloadcms/richtext-lexical/react';
import { createRichTextFixture } from './richtext-fixture';

const fixture = await createRichTextFixture();
const html = renderToStaticMarkup(createElement(RichText, { data: fixture }));
for (const tag of ['h2', 'strong', 'em', 'code', 'ul', 'ol', 'li', 'blockquote']) {
  assert.match(html, new RegExp('<' + tag + '(?:>|\\s)'));
}
assert.match(html, /href="https:\/\/example.com\/reference"/);
assert.match(html, /&lt;script&gt;fixture&lt;\/script&gt;/);
assert.doesNotMatch(html, /<script(?:>|\s)/i);
assert.ok(JSON.stringify(fixture).includes('Tổng quan thị trường IT'));
console.log(JSON.stringify({ result: 'PASS', scope: 'Payload HTML-to-Lexical and React renderer compatibility; no browser or DB test', formats: ['heading', 'bold', 'italic', 'inline-code', 'link', 'unordered-list', 'ordered-list', 'quote'], codeEscaped: true }));
