import { convertHTMLToLexical, editorConfigFactory } from '@payloadcms/richtext-lexical';
import { withDOM } from '@lexical/headless/dom';
import config from '../src/payload.config';

export async function richTextFromHTML(html: string) {
  const editorConfig = await editorConfigFactory.default({ config: await config });
  const converted = withDOM(window => {
    class DOMInput {
      window: { document: Document };
      constructor(source: string) {
        this.window = { document: new window.DOMParser().parseFromString(source, 'text/html') };
      }
    }
    return convertHTMLToLexical({ editorConfig, html, JSDOM: DOMInput });
  });
  return JSON.parse(JSON.stringify(converted)) as typeof converted;
}
