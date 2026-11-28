# Hiệu năng trang chủ và phụ thuộc — 28/11/2026

Sơn giao bước 3 của chuẩn bị V1, ưu tiên tốc độ trang chủ. Source ban đầu 237f41f06298cba304af448caf82fb4899f9e306; mã tối ưu 0b211c631e7872dc58480be5a28e57e47f013550. [Receipt số đo](evidence/home-performance-20261128.json) và [audit phụ thuộc](evidence/dependency-audit-20261128.json) giữ mẫu và giới hạn; không dùng số SSR làm điểm Lighthouse.

## Đo như thế nào

Job Preview dùng Next production build và cùng Supabase dev đã được duyệt. Chạy next start trên loopback trong máy build; mỗi route /, /bai-viet, /ve-son lấy lần đầu của process và 5 lần warm tuần tự. Ghi cả thời gian nhận header và nhận xong body HTML; bảng dưới dùng body hoàn tất để không nhầm shell streaming với nội dung đầy đủ. Không có fixture, migration, publish hoặc ghi DB. Không mô phỏng tải đồng thời, mạng điện thoại, CDN hoặc cold start serverless thật.

Baseline job dpl_F6bYDPWEnSpkVp6ynR5N7t5o7LXx; tối ưu lượt 1 dpl_A87qWEsqwCDCQmkpN8Y95wJFahdq; lặp lại dpl_Bytj9Trse5BH9Bp9eCfKKabhxmXr. Vercel cắt dòng JSON dài ở hai lượt đầu; chỉ khôi phục hai object home/posts có dấu ngoặc hoàn chỉnh. Không tự dựng các phần bị thiếu. Harness đã chuyển sang từng dòng ngắn; lượt lặp giữ đủ ba route, asset và ảnh.

| Kịch bản | Trước | Sau lượt 1 | Sau lặp lại |
|---|---:|---:|---:|
| Home, lần đầu process | 4319.1 ms | 3558.2 ms | 3500.4 ms |
| Home, trung vị 5 warm | 1148.4 ms | 904.7 ms | 877.9 ms |
| Bài viết, trung vị 5 warm — đối chiếu | 908 ms | 895.4 ms | 864.5 ms |
| Về Sơn, trung vị 5 warm | Không khôi phục được log | Không khôi phục được log | 440.5 ms |

Home warm giảm khoảng 21–24% trong các lượt này. Route bài viết không đổi source nhưng dao động khoảng 1–5%, cho thấy có nhiễu môi trường; không quy toàn bộ chênh lệch thành tác động code hoặc cam kết thời gian thiết bị thật. Mỗi lượt đầu chỉ có một mẫu, không là phân bố cold start.

## Sửa có căn cứ

Home trước chờ posts/profile/spaces cùng xong rồi mới truy vấn dự án, và đọc profile depth 1 làm populate dự án dù chỉ cần ID. Nay Home đọc depth 0, bắt đầu lấy dự án ngay khi profile sẵn sàng, đồng thời với bài/Không gian còn đang chạy. readSiteProfile mặc định vẫn depth 1 cho trang cần nội dung/ảnh đầy đủ. Giữ chọn/thứ tự dự án, quyền published, fallback, metadata, media, video và HTML; không thêm cache chung hoặc thời gian nội dung cũ.

Không giảm/chặn intro, nền lá, hover, menu hoặc validation để làm số đẹp. Timeline intro hiện cấu hình 1900ms, contentDelay 1380ms, là thời gian animation từ lúc readiness chứ không là số tải mạng/LCP. Giữ theo yêu cầu Sơn.

## Tài nguyên

Lượt đo đủ ghi JS gzip tính từ HTML: 192006 bytes; CSS gzip cộng từng file: 14873 bytes. Đây là tổng asset được tham chiếu trong HTML, không là số byte browser thực tải hoặc toàn bộ dynamic import. Hai TTF tổng 239824 bytes gốc/110538 bytes gzip tính lại. Hero WebP tối ưu 640px: 32138 bytes; 1920px: 125174 bytes. Ảnh hero đã preload, ảnh dưới trang đang lazy; chưa có số browser chứng minh cần đổi font/ảnh hoặc chia bundle thêm. Không sửa tài nguyên chỉ dựa vào dung lượng gốc.

## Phụ thuộc

npm audit hiện 0 high/critical và 5 moderate, cùng chuỗi @payloadcms/db-postgres → drizzle-kit → @esbuild-kit/esm-loader → core-utils → esbuild 0.18.20. [Advisory chính chủ](https://github.com/evanw/esbuild/security/advisories/GHSA-67mh-4wv8-2f99) liên quan esbuild serve/CORS; module core-utils được kiểm dùng transform/transformSync, không thấy serve. Đây là kiểm source hẹp, không chứng minh mọi đường dependency an toàn.

npm audit không đưa safe fix; core-utils pin ~0.18.20. Không ép esbuild khác API vào loader, không chạy audit fix --force. Registry có Payload patch 3.94.2/SDK patch và các major TypeScript/types Node mới, nhưng chưa có căn cứ chúng giải chuỗi này hoặc tăng tốc Home; giữ bộ khóa đã kiểm. Override happy-dom 21.0.4 cũ vẫn giữ; CI tiếp tục chặn high/critical. Không nhận 5 moderate đã vá.

## Giới hạn và kiểm chứng

Local Node 24.22.3 typecheck, check nguồn/liên kết, check:resources, node --check và diff whitespace PASS. CI/runtime, web build và HTTP được ghi tại delivery register theo SHA thật. Job đo không thay nghiệm thu giao diện.

Browser/Lighthouse/LCP/INP/CLS/mobile/FPS còn BLOCKED/NOT_RUN: Chromium launcher thiếu binary; tải bản chính thức qua Playwright trả 403. Cloud Preview trước đó dừng ở đăng nhập Vercel. Không thay protection/share link hoặc đi vòng; không chạy Lighthouse lên trang đăng nhập. Bước 3 đã có phần SSR/audit và tối ưu có số đối chiếu; cổng browser performance chưa đóng, bước 1/2/4/5/6 không tự được nghiệm thu.
