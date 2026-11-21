# Quyết định rủi ro và phụ thuộc cần điều hành

Đây là danh sách cần xử lý để thực hiện công việc, không phải lý do chờ chốt toàn bộ trước khi bắt đầu.

## Điểm quyết định

| Mã | Cần chốt | Người chịu trách nhiệm | Hạn theo công việc | Công việc phụ thuộc | Việc vẫn làm được |
|---|---|---|---|---|---|
| D-06 | Cách soạn, lưu, render, xuất bản và phương án quyền ghi | Người phát triển đề xuất qua PW-15; Sơn xác nhận thao tác và chi phí | Trước khi tích hợp PW-16A/B và PW-32 | Cơ chế nội dung thật | Đọc source, dựng spike riêng, so sánh phương án, chuẩn bị kiểm tra |
| D-02 | Sức chứa và ngày Sprint | Sơn và người thực hiện | Kết thúc Planning | Kích hoạt Sprint và dự báo phạm vi | Chuẩn bị backlog, repo và spike giới hạn |
| D-04 | Nội dung cá nhân/dự án được phép công khai | Sơn | Trước xuất bản thông tin thật | PW-04, PW-13 và release công khai | Xây template bằng fixture có nhãn |
| D-05 | Kênh liên hệ và có cần form máy chủ | Sơn chọn kênh; người phát triển xác định giải pháp | Trước PW-05/PW-12 | Liên hệ thật | Luồng biên tập, đọc và hồ sơ mẫu |
| D-08 | Ngân sách, tài nguyên bên ngoài và quyền vận hành | Sơn | Trước kích hoạt dịch vụ phát sinh chi phí | Provider lưu nội dung/media/email nếu cần | So sánh chi phí, giới hạn và khả năng xuất dữ liệu |
| D-19 | Cách chia sẻ video | Sơn xác nhận nguồn nội dung; người phát triển đề xuất cách hiển thị | Trước PW-31 | Video trong bài/trang | Luồng bài chữ, fixture video công khai được phép dùng |
| D-07 | Public launch và mở index | Sơn | Trước PW-06 | Công khai bản R1 | Preview có noindex |

Không cần chốt cấp độ tuyển dụng, toàn bộ tiểu sử hoặc mọi chủ đề cá nhân trước khi xây luồng nội dung.

## Tiêu chí cho PW-15

So sánh phương án bằng: thao tác soạn/định dạng thực tế; lưu bền; quyền ghi/nháp; tích hợp trang đọc và URL; preview; export/backup; chi phí/vận hành; khả năng đổi công cụ.

Không chọn vì tên công nghệ phổ biến. Không yêu cầu viết CMS riêng nếu một giải pháp sẵn hoặc cách tổ chức đơn giản đáp ứng đúng nhu cầu.

Đầu ra: ADR 0003 được cập nhật bằng bằng chứng, một phương án chọn và lý do, kế hoạch tích hợp/kiểm tra, điều kiện xem lại. Nếu chưa chốt một quyết định vật chất, chỉ chặn task tích hợp tương ứng.

## Rủi ro hiện có

| Rủi ro | Dấu hiệu/ảnh hưởng | Cách xử lý | Đầu mối |
|---|---|---|---|
| Scope thay theo chat | Nhiều mục tiêu chen vào kỳ, không có Increment | Dùng CR và backlog, giữ một Sprint Goal | Sơn/người điều hành |
| Chưa rõ sức chứa | Sprint quá tải hoặc không có người Verify | Chọn ít việc và dự báo theo thời gian thật | Sơn/người thực hiện |
| Chọn editor nhưng chưa có đường lưu/xuất bản | Demo đẹp nhưng nội dung mất hoặc phải sửa HTML | PW-15 thử trọn một lát đến lưu/đọc | Người phát triển |
| Lưu dữ liệu ngoài Git không có phục hồi | Rollback code không cứu được bài | Kiểm tra export/backup/restore trong PW-21 | Người phát triển |
| Môi trường làm việc gián đoạn | Source/tài liệu chỉ còn trong phiên chat | Git là nguồn chuẩn, bàn giao có commit và bằng chứng | Người thực hiện |
| Thiếu nội dung thật | Template bị hiểu là hồ sơ đã duyệt | Dùng fixture có nhãn, tách cổng nội dung khỏi việc code | Sơn |
| Chưa có kiểm tra UI | HTTP xanh nhưng luồng không dùng được | Verify bằng trình duyệt, ghi môi trường thật | Người thực hiện |
| Phát sinh phí/phụ thuộc provider | Giải pháp không duy trì được | D-08 trước kích hoạt; có phương án export | Sơn/người phát triển |

Mỗi Review cập nhật rủi ro còn thực tế, tránh giữ một checklist cảnh báo cố định không gắn công việc.
