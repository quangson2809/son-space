# Ưu tiên hiện hành — review candidate và chuẩn bị ra mắt V1, 26/11/2026

Sơn yêu cầu học bố cục/chức năng Contact của Dennis và làm chuyển trang/sidebar chậm, mượt hơn. Khi làm rõ nơi nhận yêu cầu, Sơn chọn lưu trong hộp thư CMS. Giữ hero/intro/icon/scroll của các bản trước; không đổi Production/provider hoặc nội dung hồ sơ/bài/dự án.

## Đầu ra hiện có

StudioContact có headline lớn, form01–05 và cột ảnh/kênh/dịch vụ thật. ContactForm dùng native server action, lưu ContactMessages riêng và chỉ báo nhận sau persistence; lỗi giữ input. Owner đọc/đánh dấu Đã xử lý trong native Admin; guest bị chặn đọc/ghi API hộp thư. RLS/revoke giữ mô hình app role. Migration additive/job thử riêng đã chạy; web build thường lệ vẫn chỉ đọc DB.

Route curtain1400ms; sidebar mở720/đóng560/stagger70ms. Đóng sớm bắt đầu từ transform hiện tại; cleanup/reduced-motion giữ hành vi native dialog/anchor. Lời nhắn chuẩn hóa xuống dòng và mã lượt gửi unique để retry không tạo trùng.

E-CONTACT-INBOX-17 trong [delivery register](delivery-register.md) và [receipt](../04-architecture/evidence/contact-inbox-verification.json) giữ source/job/Preview/CI/HTTP/giới hạn. [Thiết kế](../02-research/contact-inbox-layout-20261126.md) và [bảo trì](../03-design/presentation-maintenance.md) chỉ field/copy/timing và job schema riêng. Các bằng chứng E-HERO-SCROLL-16/E-FULL-HERO-15 giữ lịch sử của các lớp hero.

Góp ý review mới nhất của Sơn đã áp dụng: Home bỏ icon/nút Vẫy tay chào cùng logic/style riêng; Về mình đổi tiêu đề “Những điều mình quan tâm” thành “Mình có thể giúp những gì”. Chỉ đổi nhãn trình bày, các mục CMS giữ nguyên. E-COPY-19 trong [delivery register](delivery-register.md) giữ candidate và kiểm tương ứng. Vẫn ở bước1, chưa nhận là đã chốt nội dung V1.

## Tiếp theo — trình tự ra mắt sáu bước

Sơn đã đưa thứ tự ra mắt ngày26/11. [Readiness](v1-launch-readiness.md) là nguồn duy nhất cho bảng sáu bước, kết quả chuyển bước và cổng còn thiếu; không giữ một thứ tự hoặc bảng trạng thái ra mắt khác ở đây.

Công việc hiện tại: Sơn review candidate đang có để chốt nội dung V1. Hồ sơ, FIDO, Facebook và quyền dùng ảnh đã có xác nhận; không hỏi lại dữ kiện hoặc tải lại tài nguyên. Sau khi chốt bản V1, đi vào kiểm website/CMS desktop/mobile theo test strategy/editor checklist, ghi lỗi thật và sửa. Chỉ chuẩn bị độc lập khi không cần quyết định còn mở; không nhận CI/HTTP là UI/UAT hoặc phê duyệt của Sơn.

Browser vẫn có giới hạn truy cập đã ghi trong receipt; không đi vòng. DB Production/phục hồi/domain và quyết định ra mắt xử lý tại các bước tương ứng trong readiness. VIS-01 vẫn Forecast, trạng thái story chỉ ở [backlog](product-backlog.md); không tự kích hoạt Sprint hoặc phát hành.
