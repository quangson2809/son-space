# Triển khai đến trước bước 6 — 25/11/2026

Sơn giao tiếp tục các bước 1–5 và dừng khi bước sang chuẩn bị ra mắt V1. Đây là đợt triển khai theo chỉ dẫn trực tiếp, không tự kích hoạt Sprint hoặc gán lịch/capacity. Kiểm thao tác browser/editor/mobile/clipboard đã được Sơn tạm hoãn; giữ nguyên nghĩa vụ kiểm trước nghiệm thu, không đổi thành PASS.

## Phạm vi thực hiện

1. Đối chiếu source d7720fd và requirements/use cases/screens; tái sử dụng Next/Payload/React/PostgreSQL đã chọn.
2. Tích hợp runtime từ spikes/pw15 vào root; giữ prototype tĩnh tại prototype, cập nhật CI/config/checker tương ứng.
3. Hoàn thiện biên tập/publish: trường công khai, slug ổn định sau publish, mốc publish do server quản lý; giữ phiên bản public khi sửa nháp.
4. Danh sách/tìm kiếm chỉ lấy bản public, tìm tiếng Việt có/không dấu, phân trang và trạng thái rỗng/lỗi.
5. Homepage, trang đọc, dự án, giới thiệu và liên hệ dùng template chung. Projects và SiteProfile dùng collection/global chuẩn Payload; không tự công khai email quản trị, dữ kiện cá nhân hoặc thành tích mẫu. Khi chưa có nội dung được publish thì có trạng thái rỗng thật.

Native migration được sinh từ collections/globals, review trước áp dụng vào son-space-dev; thêm RLS/revoke cho bảng mới. Không tạo DB/provider/package mới, không thay Production hoặc merge. Giữ dữ liệu bài thật; các phép ghi thử dùng fixture riêng và dọn đúng ID.

## Điểm dừng

Khi các chức năng 1–5 đã triển khai, kiểm tự động theo phần ảnh hưởng và có Preview đúng source: bàn giao ở **bước 6 — chuẩn bị ra mắt V1**. Chưa thực hiện public launch, bật index, đổi alias Production, lựa chọn media/provider mới hoặc giả lập nghiệm thu. Kiểm browser đã hoãn, nội dung thật/kênh công khai, vận hành/backup/restore và các cổng release tiếp tục là đầu vào của bước 6.

Kết quả chạy và commit/Preview được ghi tại [delivery register](delivery-register.md); trạng thái story tại [backlog](product-backlog.md).

## Bản bàn giao

Các đầu ra source bước 1–5 ở Review; dừng khi sang bước 6. [Điểm tiếp tục](v1-launch-handoff.md), E-V1-IMPLEMENT-05 trong delivery register và README trỏ đúng source/Preview. Chưa đổi browser/UAT đã hoãn thành PASS hoặc nhận V1 đã ra mắt.
