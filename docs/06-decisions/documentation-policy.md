# Quy tắc cập nhật tài liệu

## Nguồn chuẩn

Repository quangson2809/son-space quản lý source, yêu cầu, nghiên cứu, thiết kế, kiến trúc, kế hoạch và quyết định. README là điểm bắt đầu; docs/README là mục lục.

Chat có thể dùng để thảo luận, nhưng kết luận ảnh hưởng dự án phải được cập nhật thành tài liệu hoặc decision log. Memory và lịch sử chat không thay thế tài liệu dự án.

## Trạng thái

Dùng đúng nghĩa: đã xác nhận; đề xuất; chưa rõ; đang làm; blocked; đã kiểm chứng. Không gộp một ý tưởng tham khảo thành yêu cầu hoặc kết quả kiểm thử.

## Chọn nơi ghi

| Nội dung | Nơi cập nhật |
|---|---|
| Mục tiêu, người dùng, phạm vi, yêu cầu | 01-product |
| Quan sát, nguồn, giả thuyết thị trường | 02-research |
| Hành trình, UI, motion | 03-design |
| Ranh giới hệ thống, API/dữ liệu đã chọn, ADR | 04-architecture |
| Roadmap, story, sprint, nghiệm thu | 05-agile |
| Lý do, trạng thái quyết định và thay đổi | 06-decisions |

## Một thay đổi

Đọc tài liệu hiện hành; làm rõ điều ảnh hưởng; cập nhật phần có trách nhiệm; liên kết tới story/ADR khi có; kiểm tra tác động và liên kết. Không tạo nhiều bản hiện hành với trạng thái mâu thuẫn.

Bản nghiên cứu và báo cáo kiểm tra lịch sử giữ ngày và giới hạn. Tệp kế hoạch/verification trong src thuộc phác thảo cũ, không cập nhật thay tài liệu hiện hành.

## Tài nguyên và quyền truy cập

Tài nguyên lớn có thể lưu bên ngoài với link ổn định. Không commit credential, token, file môi trường riêng hoặc dữ liệu ngoài phạm vi cho phép. Không chọn giấy phép hoặc công khai repository thay Sơn khi chưa có quyết định phù hợp.
