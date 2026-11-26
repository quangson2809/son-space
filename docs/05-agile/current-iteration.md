# Ưu tiên hiện hành — hero tràn màn hình, 26/11/2026

Sơn yêu cầu hero theo bố cục Dennis: ảnh phủ màn hình đầu, tên chạy và headline nằm trên ảnh; introduction và CTA nằm dưới. Đồng thời giữ yêu cầu bỏ nút dừng và intro nhìn thấy khi mở trực tiếp/reload Home. Source mới tích hợp trên9d55ca87 để giữ hover/reveal/parallax đang có; không đổi CMS/schema/provider.

## Đầu ra hiện có

Hero dùng ảnh Sơn cung cấp, crop desktop/mobile ở siteMedia.hero. Nội dung tên/headline/introduction vẫn từ CMS. Header overlay; nội dung giới thiệu, nút tròn và ảnh phụ nằm sau hero. Intro pending chờ DOM + hai frame rồi mới playing; không khóa bằng sessionStorage. Marquee/decor không có nút dừng, vẫn tự dừng theo viewport/tab/reduced-motion.

E-FULL-HERO-15 trong [delivery register](delivery-register.md) và [receipt](../04-architecture/evidence/full-screen-hero-verification.json) giữ source/Preview/CI/HTTP/giới hạn. [Phân tích video](../02-research/fullscreen-hero-20261126.md) và [hướng dẫn bảo trì](../03-design/presentation-maintenance.md) chỉ nguồn dữ liệu/cấu hình.

Hồ sơ Quang Sơn/Facebook/FIDO và bài thật được bảo toàn; LinkedIn ẩn, URL FIDO chưa có nút Production vì URL tìm thấy404. Các lần chuyển nội dung CMS và browser QA trước là bằng chứng lịch sử, không là PASS cho bố cục hero mới. Web deploy mặc định chỉ đọc DB; không chạy fixture/seeder.

## Tiếp theo

Browser đợt này BLOCKED bởi URL security policy của công cụ, không dùng đường vòng. Cần quan sát hero/crop/name-summary/intro/reload/header/menu trên Preview có quyền xem, khung360/768/desktop, keyboard/light-dark/reduced-motion và thiết bị touch thật. Các phép kiểm source/logic/SSR không thay browser/UAT.

[Readiness](v1-launch-readiness.md) giữ cổng editor/mobile/performance/recovery/Production; VIS-01 vẫn Forecast và story status chỉ ở [backlog](product-backlog.md). Chưa phát hành hoặc thay protection.
