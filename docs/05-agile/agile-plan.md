# Kế hoạch Agile/Scrum trong SDLC

Phiên bản 3.0. [SDLC plan](sdlc-plan.md) là khung vòng đời; file này quy định cách giao phần mềm theo kỳ. Không dùng Scrum để bỏ qua phân tích/thiết kế, cũng không biến SDLC thành bảy đợt thác nước.

## Product Goal

Sơn có thể quản lý nội dung qua cơ chế biên tập; người ngoài tìm hiểu năng lực phát triển phần mềm, dự án, bài/video và bản thân từ một website thống nhất.

## Chuẩn bị lần đầu

PW-33/34/35/36 tạo nền khả thi/yêu cầu/UX/kỹ thuật/vận hành. Đây là công việc chuẩn bị, không gọi “Sprint 0” hoặc Increment phần mềm đã Done. PW-15 kiểm các giả thuyết kỹ thuật lớn trước tích hợp.

Một thiết kế đề xuất có thể được review mà chưa có quyết định thuê dịch vụ. Chỉ phần phụ thuộc quyết định material bị chặn; không chờ toàn bộ tiểu sử hoặc chiến lược marketing trước khi thử editor.

## Nhịp Scrum đề xuất

Timebox mặc định được đề xuất là hai tuần khi dự án hoạt động theo Sprint. Đây là cách tổ chức được đề xuất, không phải thời gian Sơn đã cam kết. Planning phải xác định người làm, sức chứa và ngày bắt đầu/kết thúc trước Active.

Planning chọn một Goal và các lát đủ nhỏ để đạt Goal, gồm cả phân tích/thiết kế còn cần, code, test và preview. Không kéo toàn bộ epic hoặc sáu story M vào một kỳ chỉ vì chúng cùng chủ đề.

Daily Scrum tối đa 15 phút khi có đội; dự án một người dùng rà soát ngắn vào ngày làm việc và ghi trở ngại. Review kiểm sản phẩm bằng thao tác/bằng chứng và nhận phản hồi; Retro chọn một cải tiến cách làm. Không coi nhật ký AI là phản hồi của Sơn.

## Cách chia lát

| Kỳ dự báo | Kết quả có thể dùng | Phân tích/thiết kế nằm trong kỳ |
|---|---|---|
| S01 | Chủ nội dung tạo/định dạng/lưu/mở lại nháp và preview riêng tư | Chốt bộ định dạng, mapping CMS, access và trạng thái lỗi của lát |
| S02 | Xuất bản/cập nhật và người ngoài đọc/tìm nội dung công khai | Quy tắc bản public/nháp mới, URL, metadata, lỗi đồng bộ |
| Kỳ sau S02 | Hồ sơ/dự án và video theo nguồn được chọn | Nội dung/credit, template case study, media/privacy và fallback |
| Kỳ chuẩn bị ra mắt | Release có backup/rollback, nội dung đúng và khả năng duy trì | Ngân sách, môi trường, vận hành, phép thử người dùng |

Đây là forecast theo kết quả, không phải đã cam kết số Sprint hoặc ngày giao. Nếu S01 quá lớn so với capacity, chia lát và chọn lại Goal trước khi Active; không kết thúc kỳ chỉ có editor đẹp không lưu được rồi gọi đạt Goal.

## Trạng thái, thay đổi và chất lượng

[Product Backlog](product-backlog.md) giữ thứ tự/trạng thái story; Sprint file giữ task và Goal. Chỉ một story In Progress cho một người. Thay đổi qua [change control](change-control.md); người dùng giao rõ là căn cứ thực hiện, không xin lại xác nhận cho việc thường lệ.

Story Done cần AC và [DoD](definition-of-done.md), không chỉ code merge hoặc demo nội bộ. Phần chưa Done quay lại backlog đúng trạng thái, không tự chuyển tất cả sang Sprint kế tiếp.

Ước lượng sau khi hiểu lát và môi trường; tính cả thiết kế/test/fix. Dùng dữ liệu cycle time/sản phẩm đã giao để điều chỉnh, không đặt velocity từ trí nhớ. Không có hạn toàn dự án không đồng nghĩa không quản lý từng công việc.
