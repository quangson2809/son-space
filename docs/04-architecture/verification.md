# Kiểm chứng nhập nguồn

Ngày: 21/11/2026. Môi trường: Windows, Node.js 24.14.1.

## Kết quả chuẩn bị trên Windows

| Phần | Kết quả và phạm vi |
|---|---|
| Phục hồi | 22 tệp trong bundle khớp bản xuất SOURCE.json được tạo lại |
| HTML | 13 trang |
| Kiểm tra tĩnh | PASS: JSON, cú pháp JavaScript, ID, 220 liên kết nội bộ và fragment |
| Tài liệu | PASS: 71 liên kết tương đối tới tệp/thư mục tồn tại |
| Nghiên cứu | Có đủ R01–R20 và J01–J06 |
| Kế hoạch Agile | 44769 byte UTF-8, giữ nội dung nguồn đã lưu |
| HTTP local | 22 đường dẫn trả 200; có kiểm tra trang HTML và tài nguyên |
| Cạnh lỗi server local | URL thiếu và traversal trả 404; HEAD trả 200 không có body; URL mã hóa sai trả 400 |

Lệnh kiểm tra tĩnh: npm run check. HTTP được thử với scripts/serve.mjs trên 127.0.0.1:4173, tiến trình thử đã dừng sau kiểm tra.

SHA-256 của kế hoạch Agile: 9d0f228f6586bb212f54f8f95c7f2972ce9023e343ec160d87617866dbc7ede4.

## Repository đã xác nhận

Ngày 21/11/2026 Sơn cung cấp https://github.com/quangson2809/son-space. Repository private, chưa có nhánh ở lần kiểm tra đầu; tài khoản kết nối có quyền ghi. Nhập nguồn qua kết nối GitHub, không phụ thuộc credential Git của máy cũ. Chưa thiết lập CI tự động.

## Kiểm tra nhập nguồn trên Linux

Môi trường: Linux, Node.js v24.22.3. Kiểm tra trên bộ nguồn phục hồi trước khi nhập main.

| Phần | Kết quả |
|---|---|
| npm run check | PASS: 13 HTML, 220 liên kết nội bộ và fragment, 71 liên kết tài liệu, cú pháp JS và JSON |
| Nguồn phác thảo | 22 tệp khớp dữ liệu trong src/SOURCE.json |
| Kế hoạch Agile | Giữ nguyên 44769 byte và SHA-256 của bản đã lưu |
| HTTP local | 22 đường dẫn trả 200, giữ noindex |
| Cạnh lỗi | URL thiếu/traversal: 404; URL mã hóa sai: 400; HEAD: 200, không body |

Không có lỗi kiểm tra được ghi nhận trong phạm vi trên. Kiểm tra tĩnh và HTTP không thay thế kiểm tra giao diện/mobile.

## Chưa kiểm chứng

Giao diện và thao tác trực tiếp trong trình duyệt/mobile, Web Vitals, nhận email, deployment Vercel theo cấu trúc mới. Chưa thay đổi production.

Kết quả trong src/VERIFICATION.md thuộc bản phác thảo trước đây, không được coi là kết quả chạy lại trong lần nhập này.
