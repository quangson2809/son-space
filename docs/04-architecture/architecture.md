# Kiến trúc hiện tại

## Đường cơ sở

Bản phác thảo HTML/CSS/JavaScript tĩnh được phục hồi vào src. Trình duyệt tải trang, styles.css, app.js và search-index.json. Hiện không có máy chủ nghiệp vụ, API gửi email hoặc database trong gói nguồn.

package.json chỉ cung cấp lệnh chạy local và kiểm tra bằng Node.js; không thêm framework hay dependency.

## Trách nhiệm thư mục

| Vị trí | Trách nhiệm |
|---|---|
| src | Tệp website và tài nguyên của phác thảo |
| scripts/serve.mjs | HTTP local, URL sạch, 404 |
| scripts/check.mjs | Kiểm tra tĩnh nguồn và liên kết |
| vercel.json | Cấu hình triển khai từ src, giữ noindex |
| docs | Tài liệu phát triển hiện hành |

## Luồng hiện có

- Trang liên kết trực tiếp đến trang dự án/bài viết.
- app.js xử lý các tương tác frontend và chỉ mục tìm kiếm.
- Liên hệ hỗ trợ soạn/sao chép/tải lời nhắn; chưa chứng minh có yêu cầu nào được gửi tới Sơn.
- Các bài mẫu và cấu hình noindex vẫn giữ nguyên như phác thảo.

## Điều chưa quyết định

Cách xuất bản, nhu cầu generator/CMS, form máy chủ, provider, database và đa ngôn ngữ. Các lựa chọn nằm trong kế hoạch Agile; chưa chốt chỉ từ việc tổ chức repository.

## Triển khai

Vercel hiện tại là một bản production trước khi có repository này. Cấu hình tại root phục vụ cấu trúc mới nhưng chưa được deploy hoặc kiểm chứng bằng build Vercel mới. Chưa bật tự động triển khai từ Git.

Xem [ADR](adr/README.md) và [nguồn gốc](source-provenance.md).
