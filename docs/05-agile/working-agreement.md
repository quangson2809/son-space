# Quy ước vận hành dự án

Phiên bản 3.0, 21/11/2026. Vận dụng Scrum trong [kế hoạch SDLC](sdlc-plan.md); chưa có Scrum Team đầy đủ hoặc Sprint Active.

## Trách nhiệm

| Việc | Trách nhiệm thực tế |
|---|---|
| Xếp thứ tự giá trị, chọn phạm vi, duyệt thông tin cá nhân/chi phí | Sơn, chủ sản phẩm |
| Chia task, ước lượng, triển khai, kiểm tra, khôi phục | Người phát triển được ghi tại Planning; AI hỗ trợ theo phạm vi |
| Tổ chức nhịp và gỡ chướng ngại | Sơn hoặc người được giao; hiện chưa có người riêng |
| Thử sản phẩm và phản hồi | Sơn; người thử khác chỉ tính là đã tham gia khi có bằng chứng |
| Giữ trạng thái và tài liệu đồng bộ | Người thực hiện thay đổi, kiểm tra cùng lần bàn giao |

Không ghi một người đã review hoặc một người dùng đã thử khi họ chưa thực hiện.

## Chu kỳ làm việc

Đề xuất timebox hai tuần khi dự án hoạt động theo Sprint; Sơn/người làm xác nhận nhịp, ngày và capacity ở Planning. Không tự gán thời gian hoặc số giờ cho Sơn.

| Mốc | Đầu vào | Đầu ra bắt buộc |
|---|---|---|
| Planning đầu kỳ | Product Goal, backlog đã chia nhỏ, sức chứa và phụ thuộc | Sprint Goal; story được chọn; task/cách kiểm chứng; ngày bắt đầu/kết thúc |
| Daily Scrum mỗi ngày làm việc | Trạng thái thực tế và mục tiêu | Kế hoạch ngày, chướng ngại và điều cần phối hợp |
| Refinement trong kỳ | Ý tưởng/lỗi/thay đổi được triage | Story gần đủ rõ; lựa chọn và phụ thuộc cập nhật |
| Review cuối kỳ | Increment đạt Done, phần chưa Done và bằng chứng | Phản hồi về sản phẩm; quyết định thứ tự backlog |
| Retro cuối kỳ | Trở ngại trong cách làm | Một cải tiến cụ thể và cách kiểm tra ở kỳ sau |

Daily Scrum của Scrum là 15 phút. Khi một người tự làm, có thể dùng bản ghi ngắn để tự rà tiến độ; đó là cách vận dụng cho dự án nhỏ, không phải bằng chứng đã có đầy đủ một Scrum Team.

Planning cần trả lời: vì sao kỳ này đáng làm, làm được gì với sức chứa thực tế, thực hiện/kiểm chứng ra sao. Review và Retro giải quyết hai câu hỏi khác nhau: sản phẩm có ích không; cách làm có hiệu quả không.

## Sức chứa

Ghi các buổi/giờ có thể làm trong kỳ, công việc khác và thời gian kiểm tra/khắc phục. Chưa có số liệu thì ghi chưa biết; không tự tạo velocity.

Chọn ít story đủ hoàn thành trọn vẹn. Ước lượng có cả thiết kế, nội dung thử, code, kiểm tra, review và release liên quan. Không quy đổi điểm cố định thành giờ.

Dùng cycle time và số story Done của chính dự án để cải thiện dự báo sau khi có dữ liệu. Giảm phạm vi khi sức chứa thấp; giữ chuẩn chất lượng.

## Trạng thái công việc

Product Backlog giữ trạng thái story. Sprint Backlog giữ task của kỳ đã chọn; không duy trì một bảng story thứ hai với số liệu khác.

| Trạng thái | Điều kiện |
|---|---|
| Inbox | Đầu vào mới, chưa hứa làm |
| Refinement | Đang làm rõ lợi ích, phạm vi, tiêu chí hoặc phụ thuộc |
| Ready | Đủ nhỏ và rõ để chọn; có cách kiểm chứng, phụ thuộc cho phần thực hiện đã biết |
| In Progress | Được chọn vào Sprint, có người thực hiện và task |
| Review | Có kết quả cụ thể để kiểm tra diff/nội dung/thiết kế |
| Verify | Đang kiểm chứng tiêu chí trên bản tích hợp |
| Done | Đạt tiêu chí và Definition of Done, có bằng chứng |

Blocked là cờ kèm nguyên nhân, đầu mối giải quyết và công việc nào bị chặn. Không dùng Blocked để đánh dấu cả dự án ngừng khi còn task độc lập.

Một người chỉ giữ một story đang triển khai. Hoàn tất Verify trước khi kéo thêm việc, trừ khi có phụ thuộc được ghi rõ.

## Chuẩn bị story

Story được chọn phải có người dùng/kết quả, phạm vi, tiêu chí quan sát được, phụ thuộc, cách kiểm tra và kích thước đủ cho kỳ. Đây là quy ước Ready của dự án.

Chia nhỏ story theo hành trình có thể dùng. Không chia toàn bộ thành Sprint chỉ thiết kế, rồi chỉ backend, rồi chỉ frontend, cuối cùng mới test.

## Làm thay đổi

Đọc yêu cầu/ADR/source hiện hành trước. Bắt đầu từ task đã chọn. Dùng một nhánh công việc khi cần review độc lập; nhóm thay đổi theo mục tiêu, không mở nhiều nhánh cho cùng lát chức năng.

Trước cập nhật main phải review diff và kiểm tra phù hợp. PR là cách review ưu tiên cho tính năng; không tự merge/deploy nếu có chỉ dẫn riêng yêu cầu duyệt.

Đề xuất mới đi theo [change control](change-control.md). Kiểm tra bảo mật/riêng tư/chi phí gắn với dữ liệu và hành động thực tế, không tạo thêm luồng phê duyệt cho mọi sửa đổi nhỏ.

## Nghiệm thu và bằng chứng

Đối chiếu [Definition of Done](definition-of-done.md). Bản demo, log, kết quả kiểm tra và commit phải trỏ được tới cùng phiên bản.

Bài mẫu, dữ liệu thử và kết quả dự đoán phải được gắn nhãn. AI không thay người thử thật hoặc tự duyệt thông tin cá nhân của Sơn.
