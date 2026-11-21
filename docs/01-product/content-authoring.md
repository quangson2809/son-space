# Cơ chế biên tập nội dung

Yêu cầu gốc là REQ-06: tạo và định dạng bài mà không sửa HTML/CSS. Source hiện tại chưa đáp ứng: bài mẫu nằm ở src/bai-viet/*.html, danh sách và search-index.json phải đồng bộ thủ công.

## Giải pháp đang đề xuất

Quản trị CMS có editor → dữ liệu nội dung có cấu trúc trong database → renderer/template dùng chung → danh sách, trang bài và tìm kiếm chỉ đọc bản công khai. Không lưu cả trang giao diện làm nguồn bài.

Ứng viên khuyến nghị là Payload với Lexical trong Next.js; lựa chọn này **chưa được thử và chưa được Sơn chấp nhận về thao tác**. [So sánh công nghệ](../04-architecture/technology-stack.md) và [ADR 0003](../04-architecture/adr/0003-content-authoring.md) chỉ ra điều kiện quyết định.

## Mẫu thử bắt buộc của PW-15

Dùng bài thử có nhãn gồm đoạn/H2/H3, đậm/nghiêng, link, danh sách, trích dẫn và một đoạn code. Nếu bài thật cần ảnh/video thì thêm mẫu có quyền sử dụng; không nhập kho nội dung thật vào công cụ trước khi chứng minh export/restore.

Thử tạo → lưu → đóng/mở phiên → preview → publish → sửa nháp mà bản công khai giữ nguyên → publish lại. Thử lỗi lưu, người ngoài gọi API và tìm nháp. Sơn đánh giá thao tác; người phát triển kiểm chứng dữ liệu/quyền và chi phí.

## Phạm vi và điều kiện mở rộng

Bộ định dạng tối thiểu là đề xuất trong [requirements](requirements.md); chỉ bật các tính năng renderer hỗ trợ. CMS có autosave, hẹn giờ hoặc nhiều role không đồng nghĩa R1 phải dùng.

Ảnh upload của nháp có thể bị lộ qua URL storage công khai dù bài được bảo vệ. Phải chọn chính sách media tại D-21 trước khi triển khai upload. Video chọn nguồn ở D-19. Quy tắc xóa/ẩn và giữ phiên bản chốt tại D-22.

Kịch bản, lỗi và quyền: [use cases](use-cases.md). Bằng chứng hoàn thành nằm ở delivery register; một editor demo không có kho lưu chưa đáp ứng REQ-06.
