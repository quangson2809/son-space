# Ưu tiên hiện hành — Kết nối và hộp thư CMS, 26/11/2026

Sơn yêu cầu học bố cục/chức năng Contact của Dennis và làm chuyển trang/sidebar chậm, mượt hơn. Khi làm rõ nơi nhận yêu cầu, Sơn chọn lưu trong hộp thư CMS. Giữ hero/intro/icon/scroll của các bản trước; không đổi Production/provider hoặc nội dung hồ sơ/bài/dự án.

## Đầu ra hiện có

StudioContact có headline lớn, form01–05 và cột ảnh/kênh/dịch vụ thật. ContactForm dùng native server action, lưu ContactMessages riêng và chỉ báo nhận sau persistence; lỗi giữ input. Owner đọc/đánh dấu Đã xử lý trong native Admin; guest bị chặn đọc/ghi API hộp thư. RLS/revoke giữ mô hình app role. Migration additive/job thử riêng đã chạy; web build thường lệ vẫn chỉ đọc DB.

Route curtain1400ms; sidebar mở720/đóng560/stagger70ms. Đóng sớm bắt đầu từ transform hiện tại; cleanup/reduced-motion giữ hành vi native dialog/anchor. Lời nhắn chuẩn hóa xuống dòng và mã lượt gửi unique để retry không tạo trùng.

E-CONTACT-INBOX-17 trong [delivery register](delivery-register.md) và [receipt](../04-architecture/evidence/contact-inbox-verification.json) giữ source/job/Preview/CI/HTTP/giới hạn. [Thiết kế](../02-research/contact-inbox-layout-20261126.md) và [bảo trì](../03-design/presentation-maintenance.md) chỉ field/copy/timing và job schema riêng. Các bằng chứng E-HERO-SCROLL-16/E-FULL-HERO-15 giữ lịch sử của các lớp hero.

## Tiếp theo

Browser bị URL security policy chặn; không đi vòng. Cần kiểm trực tiếp Contact input/error/pending/success/focus/mobile, native Admin inbox và cảm giác/interrupt của sidebar/chuyển mục trên Preview có quyền xem. Native Local API/HTTP không thay browser/UAT. Không nhận rate window theo email là chống bot hoàn chỉnh hoặc full backup/restore đã chạy.

[Readiness](v1-launch-readiness.md) giữ cổng editor/mobile/performance/recovery/Production; VIS-01 vẫn Forecast, trạng thái story chỉ ở [backlog](product-backlog.md). Không tự kích hoạt Sprint hoặc phát hành.
