import { convertHTMLToLexical, editorConfigFactory } from '@payloadcms/richtext-lexical';
import { withDOM } from '@lexical/headless/dom';
import config from '../src/payload.config';

export async function createRichTextFixture() {
  const editorConfig = await editorConfigFactory.default({ config: await config });
  const html = '<h2>Fixture — Tổng quan thị trường IT</h2>' +
    '<p>Đoạn <strong>in đậm</strong>, <em>in nghiêng</em>, ' +
    '<code>&lt;script&gt;fixture&lt;/script&gt;</code> và ' +
    '<a href="https://example.com/reference">nguồn tham khảo</a>.</p>' +
    '<ul><li>Danh sách gạch đầu dòng</li></ul>' +
    '<ol><li>Danh sách đánh số</li></ol>' +
    '<blockquote><p>Góc nhìn cá nhân dùng để kiểm chứng.</p></blockquote>';
  const fixture = withDOM(window => {
    class DOMInput {
      window: { document: Document };
      constructor(source: string) {
        this.window = { document: new window.DOMParser().parseFromString(source, 'text/html') };
      }
    }
    return convertHTMLToLexical({ editorConfig, html, JSDOM: DOMInput });
  });
  // Nội dung qua HTTP/JSONB không có giá trị undefined; chuẩn hóa đúng đầu vào JSON.
  return JSON.parse(JSON.stringify(fixture)) as typeof fixture;
}
