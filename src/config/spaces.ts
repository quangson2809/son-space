export const spaceDefinitions = [
  { slug: 'phat-trien-phan-mem', label: 'Phát triển phần mềm', shortLabel: 'Phần mềm', tone: 'software' },
  { slug: 'quan-tri-rui-ro-tai-chinh', label: 'Quản trị rủi ro tài chính', shortLabel: 'Tài chính', tone: 'finance' },
  { slug: 'phat-trien-con-nguoi', label: 'Phát triển con người', shortLabel: 'Con người', tone: 'people' },
] as const;

export const spacePresentation = {
  gateway: { eyebrow: 'BA GÓC NHÌN · MỘT QUANG SƠN', title: 'Bạn muốn khám phá điều gì?',
    introduction: 'Chọn một không gian để ghé xem những dự án, ghi chép và điều mình đang quan tâm.' },
  index: { title: 'Ba không gian', description: 'Khám phá các dự án và ghi chép của Sơn qua phần mềm, tài chính và con người.',
    introduction: 'Mỗi không gian là một cách để bắt đầu, từ công việc đến những điều mình đang học.' },
  navigation: { switch: 'Chuyển không gian', filter: 'Lọc theo không gian', all: 'Tất cả', related: 'Nội dung thuộc không gian', drawer: 'BA KHÔNG GIAN' },
  detail: { eyebrow: 'MỘT KHÔNG GIAN CỦA QUANG SƠN', body: 'Giới thiệu không gian',
    projectsEyebrow: 'TỪ Ý TƯỞNG ĐẾN THỰC HIỆN', projectsTitle: 'Những điều mình làm.', projectsLink: 'Tất cả dự án',
    postsEyebrow: 'GHI LẠI ĐỂ HIỂU THÊM', postsTitle: 'Những điều mình viết.', postsLink: 'Tất cả bài viết',
    projectsEmpty: 'Chưa có dự án công khai trong không gian này', projectsEmptyNote: 'Những dự án phù hợp sẽ xuất hiện tại đây khi được chia sẻ.',
    postsEmpty: 'Chưa có bài viết công khai trong không gian này', postsEmptyNote: 'Các ghi chép mới sẽ xuất hiện khi được xuất bản.',
    contactEyebrow: 'TỪ ĐỌC ĐẾN MỘT CUỘC TRÒ CHUYỆN', contactTitle: 'Mình cùng trao đổi thêm.', contactLink: 'Cùng kết nối' },
  preview: { banner: 'Xem trước riêng tư · Giới thiệu từ bản lưu gần nhất; dự án và bài viết đang công khai.', back: 'Tiếp tục biên tập' },
} as const;

export type SpaceSlug = typeof spaceDefinitions[number]['slug'];
export function spaceDefinition(slug: unknown) {
  return spaceDefinitions.find(space => space.slug === slug);
}
export function spacePath(slug: string) { return '/khong-gian/' + encodeURIComponent(slug); }
export function contentHref(kind: 'bai-viet' | 'du-an', slug: string, space?: string) {
  return '/' + kind + '/' + encodeURIComponent(slug) + (space ? '?' + new URLSearchParams({ 'khong-gian': space }) : '');
}
export function contentListHref(kind: 'bai-viet' | 'du-an', space?: string) {
  return '/' + kind + (space ? '?' + new URLSearchParams({ 'khong-gian': space }) : '');
}
