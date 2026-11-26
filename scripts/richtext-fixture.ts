import { richTextFromHTML } from './richtext-from-html';

export async function createRichTextFixture() {
  const html = '<h2>Fixture — Tổng quan thị trường IT</h2>' +
    '<p>Đoạn <strong>in đậm</strong>, <em>in nghiêng</em>, ' +
    '<code>&lt;script&gt;fixture&lt;/script&gt;</code> và ' +
    '<a href="https://example.com/reference">nguồn tham khảo</a>.</p>' +
    '<ul><li>Danh sách gạch đầu dòng</li></ul>' +
    '<ol><li>Danh sách đánh số</li></ol>' +
    '<blockquote><p>Góc nhìn cá nhân dùng để kiểm chứng.</p></blockquote>';
  return richTextFromHTML(html);
}
