# Nhật ký quyết định

| ID | Ngày | Nội dung | Trạng thái và căn cứ |
|---|---|---|---|
| D-03 | 21/11/2026 | Repository riêng quangson2809 với docs sáu nhóm, src và README | Sơn đã yêu cầu và cung cấp repository quangson2809/son-space |
| D-09 | 21/11/2026 | Giữ tên hiển thị Son's Space, dùng repository son-space | Tên thực tế trong liên kết do Sơn cung cấp |
| D-10 | 21/11/2026 | Repository private | Đã đối chiếu metadata repository; giữ quyền truy cập hiện tại |
| D-11 | 21/11/2026 | Phục hồi baseline static, giữ noindex | Phù hợp phạm vi nhập nguồn; không đổi production |
| D-01 | 21/11/2026 | Nhà tuyển dụng IT và người đọc/người xem là các nhóm mục tiêu được Sơn nêu | Đã xác nhận mục tiêu và hướng phát triển phần mềm; cấp độ, chuyên hướng và thứ tự đầu tư còn mở |
| D-13 | 21/11/2026 | Chia sẻ bằng bài viết/video, trình bày dự án đã làm/đang làm và bản thân | Sơn trực tiếp nêu; phương thức kỹ thuật chưa quyết định |
| D-14 | 21/11/2026 | Không cố định thời gian phát triển dự án | Chưa đặt hạn hoàn thành; sức chứa và nhịp làm việc vẫn mở |
| D-15 | 21/11/2026 | Chủ đề ngoài lập trình được làm rõ: tâm lý học, bán hàng, hoạch định tài chính – bảo hiểm | Sơn trực tiếp bổ sung; kinh nghiệm và dạng nội dung từng lĩnh vực còn cần khai thác |
| D-17 | 21/11/2026 | Có cơ chế tạo và định dạng bài viết mà không sửa HTML/CSS từng bài | Yêu cầu đã được Sơn xác nhận; trình soạn và cách quản lý/lưu/xuất bản còn mở |
| D-18 | 21/11/2026 | Tái lập bộ kế hoạch điều hành 2.0, thay thế 1.x | Theo yêu cầu Sơn: phát triển dựa trên kế hoạch; chat đi qua change control |
| D-19 | 21/11/2026 | Chọn cách chia sẻ video qua task có bằng chứng | Chưa chọn giải pháp; xử lý trước PW-31 |
| D-16 | 21/11/2026 | Hướng vị trí tuyển dụng: phát triển phần mềm | Đã được Sơn nêu; cấp độ và chuyên hướng chưa chốt |
| D-12 | 21/11/2026 | Git là nguồn cập nhật mã và tài liệu hiện hành | Nhập bộ nguồn vào repository do Sơn cung cấp |

Các điểm còn mở được điều hành theo [decision register](../05-agile/decision-register.md). Các mã từ kế hoạch: D-01 cấp độ/chuyên hướng tuyển dụng và thứ tự đầu tư giữa các mục tiêu; D-02 sức chứa/nhịp làm việc; D-04 thông tin công khai; D-05 kênh liên hệ/provider; D-06 cách soạn, quản lý/lưu và xuất bản sau yêu cầu D-17; D-07 public launch/index; D-08 ngân sách.

Nhật ký này cập nhật lựa chọn repository và mục tiêu sản phẩm so với mốc kế hoạch 20/11. Không suy ra các quyết định còn mở đã được chốt.

Mỗi dòng mới cần: câu hỏi, người quyết định, căn cứ, trạng thái, tài liệu/story chịu ảnh hưởng và điều kiện xem lại khi có.

## Quy tắc sau khi tái lập

Baseline SDLC 3.0 thay thế bộ điều hành 1.x/2.0. Mỗi thông tin mới được phân loại và đi qua change control, không tự động trở thành một đợt sửa mọi tài liệu. Sức chứa, lựa chọn giải pháp và nội dung công khai được quyết định tại đúng công việc phụ thuộc.

## Đợt tái lập theo SDLC

| ID | Ngày | Quyết định hoặc đề xuất | Trạng thái/căn cứ |
|---|---|---|---|
| D-20 | 21/11/2026 | Làm lại baseline phát triển theo toàn bộ SDLC, dùng chất liệu cũ có giá trị | Sơn yêu cầu rà soát và làm lại; thực hiện qua audit, không xóa lịch sử/source tùy tiện |
| D-24 | 21/11/2026 | Next.js + Payload + Lexical + PostgreSQL là phương án để kiểm chứng | Proposed tại ADR 0003; chưa cài, chưa được coi là Accepted hoặc dịch vụ đã thuê |
| D-25 | 21/11/2026 | S01/S02 là Forecast sau chuẩn bị yêu cầu/thiết kế/spike | Cách tổ chức của baseline 3.0; chưa có Sprint Active/capacity/ngày được xác nhận |

D-18 là mốc lịch sử của 2.0, được D-20 thay thế về baseline điều hành. D-24 không thay D-06: quyết định editor/lưu vẫn cần bằng chứng PW-15 và đánh giá thao tác/chi phí liên quan. D-21/22/23 là các câu hỏi material đang mở ở decision register, chưa phải hành vi được chốt.

Không xóa quyết định lịch sử; khi thay một lựa chọn, ghi mốc và lý do thay để truy vết.
