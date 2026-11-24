# PW-15 — Chuẩn bị phép thử nền biên tập

Cập nhật 24/11/2026. Sơn đã chọn phương án A (Next.js + Payload + PostgreSQL), chọn GitHub Actions và thay provider DB thử từ Neon sang Supabase PostgreSQL ngày 24/11. Đây là lựa chọn công nghệ để triển khai/kiểm chứng; chưa phải kết quả chứng minh editor, persistence, quyền hoặc sản phẩm production đã đạt.

## Điều đã kiểm tra

| Thành phần | Kết quả có bằng chứng | Trạng thái sử dụng |
|---|---|---|
| Node local | Windows ban đầu 24.14.1 không đạt engine của Payload hiện tại; đã tải bản portable 24.22.3 từ nodejs.org, so SHA256 với manifest chính thức và chạy ra đúng phiên bản | Runtime tương thích đã có trong workspace; không đổi cài đặt Node toàn máy |
| Payload / @payloadcms/next | npm registry trả 3.94.1; engine ^22.23.5 hoặc ^24.22.3 hoặc >=26.13.1; Next peer gồm >=16.4.5 <17 | Ứng viên khóa trong phép thử, chưa cài/lockfile |
| Next.js | npm registry trả 16.4.6, nằm trong dải peer của @payloadcms/next 3.94.1 | Metadata tương thích; chưa build ứng dụng |
| Lexical của Payload | Registry trả 3.94.1; cần đi cùng payload và @payloadcms/next 3.94.1 | Chưa tích hợp editor |
| React | Registry trả 19.3.1; nằm trong peer của Lexical hiện tại | Ứng viên, chưa cài |
| TypeScript | Registry latest trả 7.0.2 | Chưa chọn version chỉ vì là latest; kiểm template/type/build trước khóa |
| Supabase | Project son-space-dev, uozuwvafdlpdupuzgtnb, Singapore; ACTIVE_HEALTHY, PostgreSQL 17.12; query qua connector thành công, public chưa có bảng ứng dụng | Còn server connection string cho Payload; chưa có test persistence CMS |
| GitHub Actions | Workflow kiểm source/plan/build được chuẩn bị bằng actions có SHA cố định, quyền contents: read | Chỉ ghi PASS khi có run hoàn tất; không dùng secret DB/production trong job hiện tại |

Các package đã duyệt ở mức stack không được nhận là đã cài chỉ từ npm view. Không dùng --force/legacy-peer-deps để bỏ qua xung đột. Bộ version và lockfile cuối cùng chỉ ghi sau install sạch, type/build và test tích hợp.

## Lát thử và kết quả quan sát

| Bước | Thao tác / dữ liệu thử | Kết quả cần xác minh |
|---|---|---|
| Chuẩn bị | DB Supabase thử riêng; cấu hình server env và bootstrap owner qua quy trình riêng | Kết nối đúng DB; không lộ credential; không mở đăng ký admin công khai |
| Viết/lưu | Bài fixture “Tổng quan thị trường IT”, heading/list/link/quote/code/bảng đơn giản theo bộ hỗ trợ | Lưu vào DB, rời phiên/mở lại giữ cấu trúc; không sửa HTML từng bài |
| Preview/quyền | Owner preview; khách gọi trực tiếp UI/REST/server/version | Owner đọc được; khách không đọc/ghi nháp; không dựa vào noindex để bảo vệ |
| Publish | Publish lần đầu; tạo nháp sửa; đọc bằng khách; publish cập nhật | Khách thấy bản cũ đến khi publish lại; list/search/metadata theo bản public |
| Lỗi | Ngắt kết nối DB/hết phiên/dữ liệu không hợp lệ/slug trùng | Không báo lưu thành công giả; không tự public; lỗi có thể hiểu và sửa |
| Phục hồi | Export một bài thử, restore vào kho thử khác | Giữ cấu trúc, phiên bản/phần trong scope và ranh giới quyền |

Đây là thiết kế phép thử theo AC PW-15/T-01–T-05/T-10, chưa có test tích hợp nào trong bảng được chạy. Không cài importer/media/test runner mới trước quyết định tương ứng; không thay PostgreSQL bằng mock hoặc localStorage để báo lưu bền.

## Kết nối ứng dụng tiếp theo

Supabase connector đã hoạt động và project thử riêng đã được tạo; không còn yêu cầu cài Neon. [Supabase PostgreSQL](supabase-postgres.md) ghi định danh, gói/giới hạn, cách lấy connection string và ranh giới quyền. Payload cần DATABASE_URL và PAYLOAD_SECRET chỉ ở server env; mật khẩu/connection string đầy đủ không gửi vào chat hoặc Git. Query qua connector chưa thay kiểm tra app kết nối DB. Chưa có credential ứng dụng hoặc CMS để nhận persistence đã đạt.

Không cần kết nối lại GitHub/Vercel/Supabase đang hoạt động. Chưa thay project cũ, quyền tài khoản, production hoặc schema DB.

## Nguồn và bằng chứng

- [Payload installation](https://payloadcms.com/docs/getting-started/installation); metadata đọc bằng npm view cho payload, @payloadcms/next, @payloadcms/richtext-lexical, next, react và typescript ngày 23/11/2026.
- [Node distribution/checksums](https://nodejs.org/dist/v24.22.3/SHASUMS256.txt).
- [GitHub checkout](https://github.com/actions/checkout/tree/d23441a48e516b6c34aea4fa41551a30e30af803), [setup-node](https://github.com/actions/setup-node/tree/249970729cb0ef3589644e2896645e5dc5ba9c38): đã đọc README từ đúng SHA.
- [ADR 0003](adr/0003-content-authoring.md), [test strategy](../05-agile/test-strategy.md), [delivery register](../05-agile/delivery-register.md).

## Mã thử và Preview configuration — 24/11/2026

Bộ thử cô lập ở spikes/pw15, dùng route Admin/REST chuẩn từ template Payload v3.94.1, collections Users/Posts, Lexical và adapter PostgreSQL. Package khóa phiên bản cùng package-lock; TypeScript 5.9.3 và type declarations được ghi chính xác trong package. push=false tránh tự đổi schema, thiếu DATABASE_URL/PAYLOAD_SECRET thì khởi tạo báo lỗi rõ. Chưa tạo migration/schema hoặc bootstrap owner.

Vercel PAYLOAD_SECRET đã được tạo dạng sensitive chỉ target preview; không lấy/đổi secret Production. DATABASE_URL vẫn thiếu tại lần kiểm. Supabase integration hiện có trên Vercel là Free và projects=[]; các công cụ hiện có không có thao tác link integration resource hoặc đọc pooler config. Cần hostname shared pooler của son-space-dev để tiếp tục cấu hình đúng, không tự ghép host từ region hoặc lấy API URL thay PostgreSQL URL.

Lần install đầy đủ trên Windows bị gián đoạn; đã resolve package-lock thành công bằng package-lock-only. Typecheck trên node_modules chưa hoàn chỉnh báo thiếu declaration của Next; không thêm declaration giả để che lỗi. Workflow bổ sung npm ci sạch và typecheck cho bộ thử; kết quả CI được kiểm riêng. Build/import map/DB persistence/quyền/browser vẫn chưa đạt kiểm chứng.
