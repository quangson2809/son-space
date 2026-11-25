# Ưu tiên hiện hành — nội dung thật của Quang Sơn, 25/11/2026

Sơn yêu cầu lấy thông tin thật, đưa lên trang rồi loại bỏ phần thử nghiệm/test/seed trên website. Câu trả lời đã xác nhận tên, lĩnh vực, giọng giới thiệu, mục đích liên hệ, Facebook và FIDO cá nhân; [hồ sơ nguồn](../01-product/confirmed-profile.md) ghi phạm vi, ảnh và quyết định còn mở. Không hỏi lại LinkedIn/FIDO; không bịa thành tích.

## Đầu ra hiện có

Hồ sơ Quang Sơn và FIDO đã cập nhật qua native Payload trên DB Preview. LinkedIn ẩn, Facebook dùng URL được cung cấp. Hai bài mẫu và ba dự án mẫu được xóa theo manifest có guard; bài thật 9, hai versions và tài khoản được giữ. Banner, hai route thử và seeder cũ được gỡ; giữ Studio/motion và bổ sung ảnh giao diện FIDO.

URL FIDO tìm thấy trả 404 nên chưa có nút bản chạy. Hai ảnh thật đã tích hợp trong registry; website dùng Manrope/Newsreader local và motion cấu hình riêng. ProjectCard được Home/danh sách dùng chung; khối kết nối tối có đường cong và phản hồi theo chuột.

E-HOME-MOTION-14 trong [delivery register](delivery-register.md) và [receipt](../04-architecture/evidence/home-intro-hero-verification.json) giữ source/Preview/CI/HTTP và phạm vi browser QA mới. E-REAL-CONTENT-10 giữ bằng chứng thao tác CMS lịch sử. Web deploy thường lệ chỉ đọc DB, các bộ fixture giữ để kiểm riêng khi có nhu cầu.

## Tiếp theo

Component thật đã kiểm trên browser QA dùng snapshot public: desktop 1348px, khung 360/768px, pointer, focus, lời chào bằng Enter và light/dark. Tiếp theo kiểm trên candidate có quyền xem, thiết bị mobile thật, thay reduced-motion hệ điều hành, editor/clipboard và lấy phản hồi cảm xúc của Sơn. Không nhận HTTP/SSR là browser/UAT hoặc đã nghiệm thu visual. [Readiness](v1-launch-readiness.md) giữ cổng editor/mobile/performance/recovery/Production; VIS-01 vẫn Forecast, story status chỉ ở [backlog](product-backlog.md).

Theo yêu cầu mới, Studio đã có màn chào một lần/tab, mask tên/nhịp ảnh, chuyển trang native và decor quỹ đạo có pause/ghi nhớ trong tab. Browser QA đã kiểm intro → nội dung, chuyển Dự án/Back/quay Home, aria-current, pause được giữ và dark/narrow. Chưa nhận thiết bị thật/reduced-motion hệ điều hành hoặc browser được bảo vệ là PASS.

Đánh giá tiếp từ video Contact: curtain nhãn đích 900ms thay cách dịch toàn trang trước đây; menu nổi/native dialog, magnetic nền/chữ và fill có hướng đã áp dụng. Browser QA kiểm lại Escape/backdrop/focus, mobile layout, Home/Dự án, Back/Forward, và trạng thái sau hiệu ứng; bản QA kéo dài chỉ dùng để xem khung, đã trả về 900ms. Chi tiết ở [phân tích video](../02-research/contact-video-motion-20261125.md).

Video Home mới dẫn tới intro ba lời chào1900ms, marquee tên linear26s có pause, hover tên trong mask và bộ CTA tab/capsule/tròn dùng chung. Browser QA đã kiểm lần đầu/reload, pause giữ qua Dự án/Back, offscreen pause, hover/focus, light/dark và narrow. Nguồn/timing ở [phân tích Home](../02-research/home-intro-buttons-marquee-20261125.md); các cổng còn lại giữ nguyên.
