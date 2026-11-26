# Phác thảo 01 — kết quả kiểm tra

Website: https://son-personal-web.vercel.app/
Nền tảng: Vercel, production, dự án son-personal-web.

## Đã kiểm tra
- Phân tích cú pháp JavaScript: PASS.
- JSON cấu hình và tìm kiếm hợp lệ.
- 13 trang HTML; 194 liên kết nội bộ; không có liên kết đích thiếu.
- 113 thuộc tính id được kiểm tra; không có id trùng trong từng trang.
- Không đưa email riêng tư, khách hàng hoặc thành tích tự tạo vào website.
- Trang chủ, dự án FIDO, bài viết, kế hoạch, app.js, search-index.json trả HTTP 200; nội dung khớp mã nguồn đã chuẩn bị.
- styles.css, SOURCE.json và liên hệ trả HTTP 200.
- URL không tồn tại trả HTTP 404 và đúng nội dung trang lỗi riêng.
- SOURCE.json tải được và chứa toàn bộ các tệp nguồn (không tự chứa chính nó).

## Chưa kiểm tra trực tiếp
- Hiển thị và tương tác trên trình duyệt, mobile thật, bàn phím.
- Core Web Vitals với dữ liệu sử dụng thật.
- Khả năng gửi email: chưa triển khai, biểu mẫu chỉ sao chép hoặc tải nội dung.

Nguyên nhân giới hạn kiểm tra: môi trường thực thi của phiên làm việc hiện không khả dụng. Không tuyên bố đã kiểm tra hình ảnh hoặc thao tác trên trình duyệt.
