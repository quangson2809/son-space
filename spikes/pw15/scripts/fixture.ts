import type { Post } from '../payload-types';
const text = (value: string, format = 0) => ({ type: 'text', version: 1, text: value, format, detail: 0, mode: 'normal', style: '' });
const element = (type: string, children: object[], extra = {}) => ({ type, version: 1, children, direction: null, format: '', indent: 0, ...extra });
export function sampleBody(marker = 'Nội dung V1'): NonNullable<Post['body']> {
  return { root: element('root', [
    element('paragraph', [text(marker + ' · BÀI THỬ PW-15')]),
    element('heading', [text('Mục H2')], { tag: 'h2' }),
    element('heading', [text('Mục H3')], { tag: 'h3' }),
    element('paragraph', [text('Chữ đậm', 1), text(' và '), text('chữ nghiêng', 2)]),
    element('paragraph', [element('link', [text('Nguồn tham khảo')], { fields: { linkType: 'custom', url: 'https://example.com', newTab: false } })]),
    element('list', [element('listitem', [text('Một ý trong danh sách')], { value: 1 })], { listType: 'bullet', tag: 'ul', start: 1 }),
    element('quote', [text('Một trích dẫn để thử bố cục.')]),
    { type: 'block', version: 2, format: '', fields: { id: '000000000000000000000015', blockType: 'code', language: 'java', code: 'System.out.println("<script>không thực thi</script>");' } },
  ]) } as NonNullable<Post['body']>;
}
