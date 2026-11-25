# Ưu tiên hiện hành — nội dung thật của Quang Sơn, 25/11/2026

Sơn yêu cầu lấy thông tin thật, đưa lên trang rồi loại bỏ phần thử nghiệm/test/seed trên website. Câu trả lời đã xác nhận tên, lĩnh vực, giọng giới thiệu, mục đích liên hệ, Facebook và FIDO cá nhân; [hồ sơ nguồn](../01-product/confirmed-profile.md) ghi phạm vi, ảnh và quyết định còn mở. Không hỏi lại LinkedIn/FIDO; không bịa thành tích.

## Đầu ra hiện có

Hồ sơ Quang Sơn và FIDO đã cập nhật qua native Payload trên DB Preview. LinkedIn ẩn, Facebook dùng URL được cung cấp. Hai bài mẫu và ba dự án mẫu được xóa theo manifest có guard; bài thật 9, hai versions và tài khoản được giữ. Banner, hai route thử và seeder cũ được gỡ; giữ Studio/motion và bổ sung ảnh giao diện FIDO.

URL FIDO tìm thấy trả 404 nên chưa có nút bản chạy. Hai ảnh chân dung Sơn gửi còn chờ xử lý vì môi trường tệp không sử dụng được; đây là phần chưa hoàn tất, không phải thiếu quyền dùng ảnh.

E-REAL-CONTENT-10 trong [delivery register](delivery-register.md) và [receipt](../04-architecture/evidence/real-content-verification.json) giữ nguồn/bản chạy/check cụ thể. Web deploy thường lệ chỉ đọc DB, các bộ fixture giữ để kiểm riêng khi có nhu cầu.

## Tiếp theo

Hoàn tất ảnh chân dung từ hai tệp đã có khi môi trường trở lại; kiểm trực tiếp candidate ở 360/768/1280px, hover/phím/lời chào/theme/reduced-motion và lấy phản hồi cảm xúc của Sơn. Không nhận HTTP/SSR là browser/UAT hoặc đã nghiệm thu visual. [Readiness](v1-launch-readiness.md) giữ cổng editor/mobile/performance/recovery/Production; VIS-01 vẫn Forecast, story status chỉ ở [backlog](product-backlog.md).
