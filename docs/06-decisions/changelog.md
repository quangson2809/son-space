# Nhật ký thay đổi

## 21/11/2026 Chuẩn bị repository

- Tạo docs theo sáu nhóm Sơn yêu cầu.
- Nhập kế hoạch Agile và nghiên cứu bốn website.
- Tách các đầu vào UX, UI, motion và danh mục mẫu để tra cứu.
- Phục hồi baseline static vào src từ bản xuất nguồn của Vercel.
- Thêm hướng dẫn chạy local và kiểm tra tĩnh.
- Ghi trạng thái chờ tạo/push remote; chưa khởi động sprint hoặc thay đổi production.

Bằng chứng kỹ thuật được ghi riêng trong [verification](../04-architecture/verification.md).

## 21/11/2026 Nhập nguồn vào son-space

- Sơn cung cấp repository private quangson2809/son-space.
- Khôi phục 59 tệp từ manifest đã lưu, cập nhật tên repository và các trạng thái đang chờ tạo remote.
- Kiểm tra lại nguồn trên môi trường Linux trước khi nhập main.
- Git trở thành nơi cập nhật mã và tài liệu hiện hành; các bản ChatGPT giữ vai trò truy nguồn lịch sử.
- Giữ sprint, nội dung mẫu và các quyết định chưa xác nhận đúng trạng thái. Chưa kết nối Vercel hoặc thay đổi production.

## 21/11/2026 Làm rõ mục tiêu từ trao đổi với Sơn

- Ghi nhận nhà tuyển dụng IT là nhóm mục tiêu đã được nêu; vị trí và cấp độ còn mở.
- Xác nhận mục tiêu chia sẻ kiến thức/trải nghiệm bằng bài viết, video; dự án đã làm và đang làm; nội dung về bản thân.
- Ghi nhận chất liệu ngoài lập trình: xã hội, trải nghiệm, góc nhìn cuộc sống, bảo hiểm, tài chính và các chủ đề khác.
- Ghi nhận dự án không có hạn hoàn thành cố định; chưa suy ra sức chứa hoặc chọn lại phương pháp làm việc.
- Đồng bộ brief, yêu cầu, ghi chú kế hoạch, roadmap, trạng thái sprint và decision log. Chưa khởi động sprint hoặc triển khai tính năng.

## 21/11/2026 Bổ sung hướng nghề nghiệp và chủ đề

- Sơn xác nhận hướng vị trí phát triển phần mềm; cấp độ và chuyên hướng còn mở.
- Làm rõ chủ đề ngoài lập trình: tâm lý học, bán hàng, hoạch định tài chính – bảo hiểm.
- Cập nhật brief, yêu cầu và decision log; chưa đặt thêm phạm vi tính năng hoặc thay đổi mã ứng dụng.

## 21/11/2026 Xác nhận cơ chế tạo và định dạng bài viết

- Sơn yêu cầu tạo/định dạng bài qua cơ chế riêng, không sửa HTML/CSS từng bài.
- Đối chiếu source: nội dung bài và danh sách hiện nằm trong HTML, tìm kiếm dùng JSON; chưa có trình soạn.
- Ghi yêu cầu sản phẩm, ADR giải pháp còn mở và ảnh hưởng tới kiến trúc.
- Đề xuất PW-15/PW-16 vào refinement gần; kiểm chứng cơ chế cùng bài thật đầu tiên, trước khi mở rộng nội dung.
- Các công cụ định dạng và bước nháp/xem trước/xuất bản trong tài liệu mới là đề xuất để lựa chọn; chưa chọn editor, CMS, database hoặc provider.
- Chưa triển khai tính năng, thay đổi source ứng dụng hay deployment.

## 21/11/2026 Tái lập kế hoạch điều hành 2.0

- Thay kế hoạch 1.x bằng một bộ điều hành có Product Goal, backlog có thứ tự, phạm vi R1 và roadmap theo mốc.
- Giữ các ID PW gốc, chia nguồn/release và cơ chế biên tập thành các lát có tiêu chí. Chỉ phần nhập nguồn được tính Done với bằng chứng đã có.
- Chuẩn bị S01 soạn/lưu/đọc thử và S02 xuất bản đến người đọc, gồm task, phụ thuộc và kiểm chứng.
- Thiết lập working agreement, DoD, quality/release, decision/risk register, delivery register và change control.
- Đồng bộ baseline yêu cầu, tài liệu kiến trúc và điểm bắt đầu. Thêm hướng dẫn làm việc trong AGENTS.md để giữ quy trình qua các phiên.
- Ngừng cập nhật rải rác theo từng câu chat; thay đổi được đánh giá và bàn giao theo bộ có ý nghĩa.
- Chưa kích hoạt Sprint, thiết lập CI, chọn provider hoặc triển khai chức năng trong lần bàn giao kế hoạch này.

## 21/11/2026 Tái lập baseline SDLC 3.0

- Audit source/config/docs tại commit 2dfa4ce; kết luận bản cũ chưa đủ cho triển khai.
- Giữ nghiên cứu bốn nguồn, provenance và source prototype; không reset lịch sử hoặc đổi production.
- Viết lại product brief/requirements; bổ sung khả thi, actor, FR/NFR, use case thành công/lỗi/quyền và phạm vi chưa chọn.
- Thiết kế IA, màn hình, wireframe, UI/motion; kiến trúc đích, công nghệ theo phần, data/API và ADR Proposed.
- Đặt SDLC làm khung vòng đời; chuẩn bị nền trước lát đầu, tổ chức Scrum theo Increment và capacity thật.
- Giữ ID backlog cũ, bổ sung enabler phân tích/thiết kế/vận hành, lập lại S01/S02 ở Forecast.
- Nối yêu cầu với use case/màn hình/story/test; thêm npm run check:plan để kiểm ID, đường dẫn và phụ thuộc.
- Bổ sung test strategy, deploy/migration/backup/rollback/maintenance và release gate; không nhận hướng dẫn chưa chạy là vận hành đã đạt.
- Công nghệ khuyến nghị chưa được cài/chốt; CMS/DB/API/R1/CI/UAT/deployment mới chưa được thực hiện trong đợt hồ sơ này.

## 21/11/2026 Thiết lập bộ quy tắc dự án 1.0

- Tập hợp các quy tắc hiện có thành PRJ-01–PRJ-24 tại project-rules.md: scope, source, quyết định, thiết kế, code, kiểm chứng, dữ liệu, Git và bàn giao.
- AGENTS yêu cầu đọc rules theo đúng branch/commit, xác định scope/unknown/checks, tự đối chiếu và bàn giao có bằng chứng.
- Làm rõ thứ tự chỉ dẫn, rule theo phạm vi, ngoại lệ và cách tiếp tục ở phiên mới; không dựa riêng vào memory.
- Giữ chi tiết SDLC/DoD/test/change control ở nguồn cũ bằng liên kết; không viết lại backlog hoặc yêu cầu sản phẩm.
- Phân biệt rules hướng dẫn, kiểm tra local, CI/required checks và review con người; chưa thiết lập CI hoặc bảo vệ nhánh.
- Không chốt công nghệ, quy ước framework hoặc chiến lược branch/merge chưa được lựa chọn.

## 21/11/2026 — Rà soát R1 và PW-15 có phần mềm thử

Làm rõ phạm vi xác nhận/đề xuất và từng thao tác tạo→định dạng→lưu→mở lại→preview→publish→sửa. Thêm spike riêng Next/Payload/Lexical/PostgreSQL, kiểm DB/REST/browser/restart/content restore. Sửa lỗi lưu nhanh bằng patch có regression, khóa phiên bản/overrides. Cập nhật ADR theo bằng chứng, giữ Proposed; chuẩn bị S01 một lát private và decision còn mở. Không Active Sprint, thay nền prototype, CI hoặc production. Kết quả chi tiết tại E-PW15-01; trạng thái ở Product Backlog.

## 22/11/2026 — Bàn giao Review G0/phạm vi R1

Đối chiếu Product brief/feasibility thành bản review R1 có mục tiêu đã xác nhận, người dùng, phạm vi ra mắt/phần sau, bằng chứng tính hữu ích, nguồn lực/rủi ro và quyết định theo đúng thời điểm phụ thuộc. Tách ưu tiên giá trị khỏi thứ tự kỹ thuật và R1 khỏi S01. Cập nhật feasibility theo PW-15, D-01/D-02 và trình tự SDLC; giữ quyền chọn ưu tiên/phạm vi/chi phí ở Sơn. Ngân sách production chưa biết không chặn nghiên cứu hoặc local. Đợt này chỉ đổi hồ sơ; kiểm chứng ở E-G0-01.
