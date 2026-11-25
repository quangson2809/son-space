# Ưu tiên hiện hành — Studio có cá tính và motion, 25/11/2026

Sơn đã chọn Studio và phản hồi prototype ban đầu có cảm giác AI, thiếu cảm xúc, quá tĩnh và thiếu hover. Không hỏi lại A/B. Hướng source hiện hành: [Studio/motion](../03-design/studio-motion-20261125.md); story status chỉ ở [backlog](product-backlog.md), VIS-01 vẫn Forecast.

## Đầu ra đã có

Homepage đã dùng Studio, phần mở đầu với artwork nguyên gốc/nét mực, giọng copy gần gũi, bìa dự án phản hồi pointer/focus, reveal khi cuộn và lời chào tương tác. CMS published readers, dữ kiện mẫu, thứ tự dự án, bài thật/quyền/slug giữ nguyên. Không thêm library/provider hoặc dựng tính năng gửi tin giả.

E-STUDIO-MOTION-09 trong [delivery register](delivery-register.md) và [receipt](../04-architecture/evidence/studio-motion-verification.json) giữ commit/Preview/check thực tế. [Hai prototype ban đầu](../03-design/visual-proposals-20261125.md) giữ bối cảnh; Notebook không phải lựa chọn cần hỏi lại.

## Việc tiếp theo

Kiểm trực tiếp candidate tại 360/768/1280px: chuyển động, hover, bàn phím/focus, lời chào, theme và reduced motion; chụp trước/sau, sửa lỗi rồi lấy phản hồi cảm xúc thật của Sơn. Browser mới tới màn hình Vercel login, chưa có phiên xem Preview; local fixture chưa có browser render pass. HTTP/SSR và source có motion không thay kiểm trực tiếp.

Không đánh toàn bộ VIS-01/visual/UAT Done. Các cổng [readiness](v1-launch-readiness.md) về nội dung thật/public, browser/editor/performance, recovery và Production còn mở; chưa merge/promote/index hoặc thêm dịch vụ. Không hứa tiếp tục chạy nền sau phiên.
