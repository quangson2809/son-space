# Bước 6 — chuẩn bị ra mắt V1, 25/11/2026

Sơn đã yêu cầu chuyển sang bước 6 sau bản bàn giao bước 1–5 tại 802a9cc. Đây là task chuẩn bị được giao trực tiếp, không tự kích hoạt Sprint. Story status chỉ ở [backlog](product-backlog.md).

## Mục tiêu

Rà soát candidate theo [release gate](quality-and-release.md), sửa phần kỹ thuật đã rõ, thu bằng chứng và làm rõ quyết định còn thiếu trước ra mắt. Không tự public thông tin cá nhân, bật index, merge, promote Production hoặc thêm provider/DB trả phí.

| Việc | Đầu ra / nơi ghi |
|---|---|
| Đối chiếu source, cổng phát hành và tài nguyên | [Readiness](v1-launch-readiness.md), nguồn đầu vào 802a9cc |
| Metadata public | Title/description/OpenGraph theo published, giữ slug và noindex; CI/HTTP kiểm thật |
| Quyền/nháp/dữ liệu | Giữ test nền/V1/HTTP; đối chiếu bài thật và cleanup fixture |
| Browser/mobile/clipboard | Thử các công cụ sẵn có; ghi đúng kết quả, không nhận kết nối CDP là UI đã kiểm |
| Hiệu năng | Chưa có kết quả browser đủ điều kiện; không tự đặt điểm số hoặc đánh PASS |
| Phụ thuộc/DB/vận hành | Review audit/advisors, đối chiếu Production settings và khả năng restore; không drop index/đổi RLS chỉ vì thông báo INFO |
| Nội dung và phát hành | D-04/D-05/D-07/D-08/D-23 còn cần quyết định; candidate cụ thể và checklist để Sơn review |

Source/Preview/checks thực tế tại E-V1-LAUNCH-06 trong [delivery register](delivery-register.md). [Readiness](v1-launch-readiness.md) giữ cổng PASS/chưa đạt và đầu vào còn thiếu. Mốc [bàn giao đầu bước 6](v1-launch-handoff.md) giữ lịch sử bước 1–5.

Không tự đánh Done/UAT hoặc hứa tác vụ tiếp tục chạy ngầm sau phiên.
