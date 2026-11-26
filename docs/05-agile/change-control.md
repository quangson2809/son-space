# Quản lý yêu cầu thay đổi

Mục tiêu: tiếp nhận thông tin mới mà vẫn giữ một kế hoạch triển khai thống nhất.

## Quy tắc

Tin nhắn là đầu vào. Người thực hiện không tự biến mọi phát biểu thành yêu cầu đã duyệt, thay lịch Sprint hoặc commit nhiều tài liệu sau mỗi câu chat.

Gộp thông tin vào một yêu cầu thay đổi hoặc ghi chú trao đổi trong phiên làm việc. Chỉ cập nhật baseline khi đã phân loại và xác định tác động. Sửa lỗi tài liệu hiển nhiên vẫn có thể làm ngay trong phạm vi được giao.

## Phân loại

| Loại | Xử lý |
|---|---|
| Làm rõ, không đổi hành vi/phạm vi | Cập nhật story/tài liệu liên quan khi refinement hoặc bàn giao cùng thay đổi |
| Thêm/đổi chức năng | Ghi CR, đánh giá, Product Owner chọn thứ tự backlog |
| Quyết định kiến trúc | Ghi lựa chọn/đánh đổi và ADR, xử lý phụ thuộc trước khi tích hợp |
| Lỗi cản trở/an toàn dữ liệu | Triage ngay, ghi lý do ưu tiên và ảnh hưởng Sprint Goal |
| Ý tưởng chưa rõ | Inbox; chưa hứa lịch, chưa viết như yêu cầu chính thức |

## Trước khi nhận vào kế hoạch

Ghi người dùng/vấn đề, kết quả mong muốn, tiêu chí, phần ngoài phạm vi, story bị ảnh hưởng, phụ thuộc, chi phí vận hành/dữ liệu nếu có và cách kiểm chứng.

Sơn quyết định giá trị/thứ tự/phạm vi. Người phát triển xác định cách làm và dự báo theo sức chứa. Thông tin đã xác nhận vẫn cần được chia thành công việc đủ nhỏ để thực hiện.

## Khi Sprint đang chạy

Mặc định đưa tính năng mới vào Product Backlog cho kỳ sau. Nếu ảnh hưởng trực tiếp mục tiêu đang theo đuổi, thống nhất phần làm rõ hoặc hoán đổi phạm vi và ghi lại.

Không âm thầm mở rộng Sprint Goal, giảm chất lượng hoặc đổi tiêu chí để hợp thức hóa công việc. Khi mục tiêu không còn giá trị, Product Owner quyết định hủy Sprint và ghi lý do.

## Cập nhật có kiểm soát

Một bộ thay đổi gồm CR/quyết định, story, yêu cầu/UX/ADR chịu ảnh hưởng, kiểm tra và release note nếu có. Giữ tài liệu đúng trách nhiệm; liên kết thay vì sao chép trạng thái khắp nơi.

Không sửa mọi tài liệu chỉ để lặp lại một thông tin mới. Ghi changelog cho một đợt thay đổi có ý nghĩa.

## Mẫu CR

- CR-ID và ngày:
- Nguồn/người đề nghị:
- Vấn đề và kết quả:
- Thay đổi so với baseline:
- Story/thiết kế/API/dữ liệu chịu ảnh hưởng:
- Cách kiểm chứng:
- Chi phí/rủi ro/phụ thuộc:
- Quyết định của Product Owner:
- Nhận vào backlog/Sprint nào:
- Phiên bản áp dụng:

Chưa có yêu cầu thay đổi mới được coi là đã chấp thuận chỉ nhờ mẫu này tồn tại.

## CR-20261126-SPACES — Được Sơn giao triển khai

Sơn muốn ba không gian cho từng nhóm tiếp cận; sau đánh giá tác động đã xác nhận một bài thuộc nhiều không gian và nói “Tiến hành đi”. REQ-09/FR-15, UC-11/UI-08, PW-40/T-17 ghi scope này. Một website/CMS, quan hệ native, giới thiệu tự biên tập, filter/search/context và canonical ổn định. Quyền Preview/schema cần thiết đã thuộc task; không suy ra Production, provider mới, thay protection hoặc commitment Sprint. [Thiết kế cập nhật](../03-design/content-spaces-impact-20261126.md) giữ hợp đồng; delivery register sẽ giữ kết quả đúng phiên bản.
