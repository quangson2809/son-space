# PW-15 — bài thử biên tập độc lập

Spike cho REQ-06 và UC-03/04/05/08, theo chỉ dẫn thực hiện ngày 21/11/2026. Không đổi `src` hoặc root Vercel output. Chỉ dùng fixture; không là CMS production hoặc nội dung được Sơn duyệt. [Đặc tả thao tác](../../docs/01-product/content-authoring.md), [ADR](../../docs/04-architecture/adr/0003-content-authoring.md), [bằng chứng](../../docs/05-agile/delivery-register.md).

## Chạy lại

Cần Node 24.22.3 tương thích package.json, npm, Linux/macOS/Windows có binary tương ứng của embedded-postgres và đủ khả năng chạy Chromium. PostgreSQL được chạy native ở loopback; wrapper beta chỉ phục vụ môi trường thử, không là provider production. Dùng adapter PostgreSQL thật, không thay bằng localStorage/SQLite.

Từ thư mục này:

```sh
npm ci
npx playwright install chromium
npm test
```

`npm test` tạo cluster thử mới, tạo owner riêng sau phép kiểm chặn bootstrap, chạy tích hợp, export/restore sang DB khác, restart DB, typecheck/build và browser trên bản production local. DB, web và test cùng process tree để hoạt động trong executor có loopback biệt lập. Cổng dùng: 55432/3100. Runtime/credential/log/screenshot nằm trong các đường bị ignore; không commit chúng. Không cần thuê dịch vụ.

`npm ci` phải chạy lifecycle postinstall để áp bản vá. Khi package manager chặn script, chạy `npm run postinstall` rồi kiểm lại; không bỏ qua lỗi patch. Lockfile giữ phiên bản chính xác.

## Thử thao tác trực tiếp

```sh
npm run demo
```

Mở http://127.0.0.1:3100/admin, lấy tài khoản thử từ file môi trường local do lệnh tạo, không dùng thông tin production. Mỗi lần demo dùng cluster mới. Ctrl+C dừng web/DB; dữ liệu thử giữ trên đĩa đến khi người vận hành dọn. Đây không phải cơ chế lưu/backup của sản phẩm production.

Sơn thử: tạo bài tiếng Việt; H2/H3/đậm/nghiêng/link/list/quote/code; lưu ngay sau gõ; rời và mở lại; preview; publish mẫu; lưu sửa nháp và mở URL bằng cửa sổ khách; publish cập nhật. Ghi thao tác khó, định dạng còn thiếu và có muốn dùng editor này. Không nhận đánh giá AI/test tự động là UAT của Sơn.

## Cấu hình và trách nhiệm

Payload xử lý Admin/auth/versions/REST/validation; Lexical soạn JSON; adapter PostgreSQL lưu dữ liệu. `src/Posts.ts` giữ access/validation và mốc public; `src/queries.ts` giữ truy vấn public với `overrideAccess: false`, `user: null`, `draft: false`; `Article.tsx` dùng chung cho public/preview. Route preview xác thực trước đọc nháp. GraphQL/upload không bật trong spike. Chỉ bootstrap local có context nội bộ được tạo owner; POST và first-register không được tự mở owner đầu.

Publish yêu cầu title/excerpt/slug/body; nháp được chưa đầy đủ. Slug lowercase/digits/hyphen là lựa chọn kỹ thuật cho fixture, không phải chính sách URL cuối. Sau public giữ slug; chưa triển khai delete/unpublish/retention. Không dùng cache public để giảm biến số invalidation.

## Bản vá cập nhật editor trước lưu

Test browser ban đầu tái hiện: gõ/định dạng rồi bấm Save Draft ngay, server trả thành công nhưng body null. `Field.js` của richtext-lexical 3.94.1 trì hoãn `setValue` bằng requestIdleCallback (timeout 500 ms). Save có thể chạy trước field state.

Patch trong `patches` cập nhật state form ngay khi Lexical thay đổi, đồng thời cập nhật prevValueRef theo đúng logic gốc. Không thêm editor/auth khác. Patch-package áp lại khi cài sạch và dừng nếu patch lỗi. Kịch bản browser giữ thao tác lưu ngay, không thêm thời gian chờ để che lỗi. Đây là chi phí bảo trì tạm: trước nâng package phải chạy regression và bỏ patch khi upstream sửa tương đương; nội dung dài cần đo tác động cập nhật đồng bộ.

Overrides happy-dom 21.0.4 và DOMPurify 3.4.18 xử lý advisory của dependency trong bộ cài khảo sát 21/11/2026. Không downgrade cả Payload theo gợi ý npm audit. Audit còn cảnh báo moderate ở chuỗi công cụ migration/esbuild, cần review trước tích hợp/production; không gọi môi trường này là đã hoàn tất hardening.

## Giới hạn export và kiểm chứng

Export là JSON của **bản public hiện hành và working copy**, rồi import qua CMS vào `pw15_restore`; kiểm body/title/slug/excerpt và quyền. ID/ngày được sinh lại, không khôi phục toàn bộ lịch sử, tài khoản hoặc media. Không gọi đây là diễn tập backup toàn hệ thống; PW-21 còn việc riêng.

Browser dùng Chromium local, màn hình public 360/768/1280 px; editor thử một luồng nhập và tại 360 px, focus Tab, lỗi mạng giả lập bằng chặn request PATCH thực. Chưa thử DB hỏng giữa transaction, hết phiên lúc gõ, Safari/Firefox/thiết bị vật lý, xung đột nhiều tab hoặc bài rất dài. Email/recovery/production migration/media không thuộc spike. Kết quả và trạng thái thật ở delivery register; S01 vẫn cần capacity và quyết định tương ứng trước Active.
