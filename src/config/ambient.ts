// Cấu hình chuyển động và hình lá tập trung, không phụ thuộc nội dung CMS.
export const leafSettings = {
  desktopCount: 24, mobileCount: 12, mobileWidth: 768,
  maximumPixelRatio: 1.5, frameInterval: 1000 / 30,
  fallSpeed: 23, windSpeed: 22, gustStrength: 19,
  shapes: [
    'M50 5C15 19 9 54 45 82L49 96L53 95L51 81C88 64 88 27 50 5Z',
    'M49 7L40 29L22 18L26 40L7 39L25 56L17 68L44 78L48 96L52 95L51 77L79 66L72 55L92 37L72 39L77 17L59 29Z',
    'M49 84C30 72 8 56 12 35C20 11 39 21 50 7C62 22 81 11 89 35C93 56 71 73 53 84L53 96L49 96Z',
  ],
  palette: ['#b88b36', '#a6653d', '#8d9a60'],
} as const;
