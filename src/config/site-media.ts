export type SiteImage = {
  src: string;
  alt: string;
  width: number;
  height: number;
  position: string;
};

export const siteMedia = {
  portrait: { src: '/images/quang-son-portrait.webp', alt: 'Quang Sơn đứng trước thác nước',
    width: 1000, height: 1500, position: '50% 68%' },
  landscape: { src: '/images/quang-son-landscape.webp', alt: 'Quang Sơn giữa khung cảnh cây xanh và núi',
    width: 1600, height: 1200, position: '42% 50%' },
} as const satisfies Record<string, SiteImage>;

// Khóa trùng slug đã publish; thay ảnh tại đây mà không sửa template dự án.
export const projectMedia: Readonly<Record<string, SiteImage>> = {
  fido: { src: '/images/fido-home.png', alt: 'Giao diện trang chủ FIDO',
    width: 1440, height: 3426, position: '50% 0%' },
};
