# Audit bản Git trước khi tái lập SDLC

Ngày: 21/11/2026. Mốc đối chiếu: 2dfa4ce0bd050ea82097e9a179d3510633a63792 trên main; tree a0b3482c0e4ca0188aaa3e134acfe9e414fa07d7, 71 tệp. Đọc source, cấu hình và tài liệu; không dùng tên commit thay cho kiểm tra nội dung.

## Kết luận

Bộ cũ có nghiên cứu và quy ước Agile hữu ích nhưng **chưa đủ làm hồ sơ triển khai phần mềm**: đã lập Sprint biên tập trong khi đặc tả luồng, màn hình quản trị, dữ liệu/API và phương án công nghệ vẫn bỏ mở. Cần làm lại baseline điều hành/thiết kế một cách thống nhất. Không có căn cứ xóa source prototype hoặc bỏ toàn bộ nghiên cứu.

## Bằng chứng và xử lý

| Phần | Phát hiện từ tệp | Mức đáp ứng | Xử lý ở bản mới |
|---|---|---|---|
| Sản phẩm | Requirements nêu 6 nhóm mục tiêu; chưa có FR/NFR truy vết | Một phần | Tách nhu cầu xác nhận và đặc tả đề xuất; thêm use case/lỗi/quyền |
| Nghiên cứu | reference-study có R01–R20, J01–J06, nguồn và giới hạn | Chất liệu dùng lại | Giữ nghiên cứu, nối sang thiết kế và phép thử |
| Khả thi | market-questions chỉ có câu hỏi, chưa có phương án/chi phí | Thiếu đầu ra kế hoạch | So sánh phương án, mô hình chi phí, rủi ro và phép thử giá trị |
| UX/UI | ux/ui/motion là brief, chưa có màn hình biên tập hoặc trạng thái lỗi | Thiếu đặc tả lát đầu | Wireframe, đặc tả màn hình, luồng admin/reader và bộ token ban đầu |
| Kiến trúc | architecture là bảng trách nhiệm; api-and-data nói chưa đặc tả | Chưa đủ code | Kiến trúc đích, ranh giới, mô hình dữ liệu và hợp đồng dự kiến |
| Công nghệ | ADR 0003 chờ PW-15; chưa có matrix công nghệ ở từng phần | Chưa có lựa chọn có căn cứ | Bảng so sánh, phương án khuyến nghị, gate spike và khóa phiên bản |
| Source | package chỉ dev/check; 13 HTML, bài viết hardcode, search JSON | Prototype tĩnh | Giữ làm reference; không mở rộng bài bằng HTML |
| Liên hệ | app.js sao chép/lưu nội dung, không gửi đến server | Chưa có kênh nhận qua backend | Giữ mô tả trung thực, chọn kênh trước khi xây form |
| Kiểm thử | check.mjs kiểm JSON/JS/link/ID, chưa test authoring/API/quyền | Đủ cho kiểm tra nguồn tĩnh | Tách test strategy và truy vết; giữ kiểm tra source |
| Release/vận hành | Chưa có CI workflow, DB backup/restore hoặc runbook cụ thể | Chưa đủ vận hành R1 | Kế hoạch môi trường, migration, CI, rollback và restore có bằng chứng |
| Scrum | S01/S02 Prepared/Forecast, chưa có người/lịch/sức chứa | Chưa vận hành | Bổ sung chuẩn bị SDLC; Sprint chỉ bắt đầu khi đủ điều kiện |

## Giữ, thay, không suy diễn

Giữ nguyên nghiên cứu bốn nguồn và provenance; giữ prototype để đối chiếu UI/source. Viết lại kế hoạch điều hành, SRS, UX và kiến trúc bị thiếu; bổ sung công nghệ, hợp đồng, kiểm thử và runbook.

Không sửa source thành CMS trong đợt lập hồ sơ. Không gán Done cho tính năng mới, không tự chọn dịch vụ trả phí, không biến việc đọc source thành test browser/UAT.

Kiểm tra tĩnh trước chỉnh sửa trên snapshot hiện hành: npm run check PASS, 13 HTML, 220 liên kết nội bộ/fragment, 125 liên kết tài liệu. Đây chỉ là baseline cho đợt tái lập, không chứng minh tính năng biên tập hoặc hiệu quả thị trường.

## Chính sách lịch sử

Bản 3.0 thay thế điều hành 1.x/2.0. Giữ lịch sử bằng commit cha, không reset hoặc xóa repository. Source cũ không phải code sản phẩm đích; tài liệu xuất trong src không là kế hoạch hiện hành.
