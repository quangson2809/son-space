# ADR 0002 Giữ baseline static khi nhập nguồn

Ngày: 21/11/2026. Trạng thái: lựa chọn phục hồi, chưa quyết định nền tảng dài hạn.

## Bối cảnh

Nguồn xuất từ bản phác thảo dùng HTML/CSS/JavaScript, không cần cài thư viện. Chưa có vấn đề được kiểm chứng buộc phải đổi framework.

## Quyết định

Phục hồi nguồn vào src, giữ hành vi và noindex. Thêm công cụ local và kiểm tra tĩnh không dependency để có thể đọc và chạy lại. Không đổi stack trong công việc nhập repository.

## Hệ quả

Giữ được điểm xuất phát nhỏ. Các trang HTML vẫn có phần lặp; generator hoặc CMS chỉ lựa chọn khi có bằng chứng về khó khăn xuất bản. Cấu hình triển khai theo bố cục mới còn cần preview và kiểm chứng Vercel.

## Khi xem lại

Khi thực hiện PW-15, khi cần API liên hệ hoặc khi quy trình tạo bài mới có vướng mắc được ghi nhận.
