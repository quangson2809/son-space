# Kế hoạch điều hành phát triển Son's Space

Phiên bản 2.0 — 21/11/2026. Đây là kế hoạch điều hành hiện hành, thay thế bản 1.x. Người yêu cầu tái lập quy trình: Sơn. Việc xác nhận giải pháp kỹ thuật và lịch Sprint vẫn theo các điểm quyết định trong kế hoạch.

## 1 Mục tiêu sản phẩm

Xây một phần mềm website cá nhân để Sơn tự tạo, định dạng và xuất bản nội dung; người xem tìm hiểu hồ sơ phát triển phần mềm, dự án đã làm/đang làm, bài viết, video và những chia sẻ về bản thân.

**Product Goal đang theo đuổi:** có một phiên bản vận hành được từ biên tập đến người đọc: Sơn tạo và lưu nội dung qua cơ chế riêng, xuất bản/sửa bài, người xem đọc được trên website và khám phá được hồ sơ/dự án liên quan.

Đây là định hướng triển khai từ các mục tiêu đã nêu. Chưa chọn editor, CMS, database hoặc provider. Mục tiêu tuyển dụng cụ thể không phải điều kiện chặn việc xây cơ chế nội dung.

## 2 Đường cơ sở thực tế

Mốc đối chiếu: commit 2a0629dd234504e094828460db241ea4188ea3fb.

| Thành phần | Đã có | Còn thiếu để coi là phần mềm vận hành |
|---|---|---|
| Nguồn | Repository private, HTML/CSS/JS, hướng dẫn local | Preview tái tạo từ Git, quy trình phát hành được thử |
| Nội dung | Trang mẫu và chỉ mục JSON | Cơ chế tạo, lưu, định dạng và xuất bản |
| Chất lượng | Có script kiểm tra tĩnh và báo cáo HTTP lần nhập | CI tự động, kiểm tra UI và luồng nghiệp vụ mới |
| Dữ liệu | Tệp tĩnh trong source | Quyết định nơi lưu và bảo vệ nội dung biên tập |
| Cá nhân/dự án | Có phác thảo và nhãn mẫu | Nội dung thật được Sơn duyệt |
| Production | Bản phác thảo trên Vercel, noindex | Chưa xác minh triển khai từ repository mới |

Nguồn: [kiến trúc](../04-architecture/architecture.md), [kiểm chứng nhập nguồn](../04-architecture/verification.md). Báo cáo cũ là bằng chứng của lần kiểm tra đó; không suy ra các luồng mới đã hoạt động.

## 3 Nguồn sự thật và tài liệu dùng để làm việc

| Nội dung cần quyết định | Nguồn hiện hành |
|---|---|
| Mục tiêu/phạm vi đã xác nhận | [Yêu cầu sản phẩm](../01-product/requirements.md) |
| Việc cần làm, thứ tự, trạng thái story | [Product Backlog](product-backlog.md) |
| Mốc sản phẩm và điều kiện chuyển mốc | [Roadmap](roadmap.md) |
| Sprint Goal, lựa chọn công việc và kế hoạch thực hiện | [Sprint S01](sprints/S01.md), [Sprint S02](sprints/S02.md) |
| Nhịp làm việc, quyền quyết định, luồng task | [Working agreement](working-agreement.md) |
| Tiêu chuẩn hoàn thành | [Definition of Done](definition-of-done.md) |
| Kiểm tra và phát hành | [Quality và release](quality-and-release.md) |
| Quyết định/rủi ro/phụ thuộc | [Decision register](decision-register.md) |
| Yêu cầu thay đổi | [Change control](change-control.md) |
| Bằng chứng và tiến độ thật | [Delivery register](delivery-register.md), [trạng thái Sprint](sprint-status.md) |

Tài liệu không được dùng làm thước đo thay cho chức năng chạy được. Có một backlog dùng để điều hành; các bảng PW trong lịch sử 1.x đã được thay thế.

## 4 Phạm vi phiên bản đầu R1

R1 phục vụ ba hành trình:
1. Chủ nội dung tạo/định dạng/lưu/xem trước/xuất bản/sửa bài qua cơ chế được chọn.
2. Người đọc mở bài và video theo cách được chọn, xem danh sách/tìm nội dung đã công khai.
3. Nhà tuyển dụng/người quan tâm xem giới thiệu, dự án và thông tin kết nối Sơn cho phép.

Bộ định dạng, cách lưu video, kênh liên hệ và thông tin công khai được chốt tại điểm quyết định liên quan. Chưa đưa CMS tự viết, hạ tầng streaming video, tài khoản người đọc, thanh toán, newsletter hay bình luận vào R1.

## 5 Cách vận hành Agile Scrum

Scrum Guide 2020 là nguồn đối chiếu về Product Goal, Sprint Goal và Definition of Done. Các quy ước vận hành dưới đây do dự án chọn.

- Một Product Goal dẫn thứ tự backlog. Mỗi Sprint có một mục tiêu và phần mềm có thể dùng để kiểm chứng.
- Chọn chu kỳ chuẩn hai tuần khi bắt đầu Sprint. Chưa có ngày bắt đầu hoặc cam kết ngày hoàn thành dự án.
- Không có hạn kết thúc toàn dự án vẫn có thể làm theo timebox ngắn. Sức chứa được lập từ thời gian thực tế của kỳ sắp tới.
- Sprint Planning chọn phạm vi; không coi toàn bộ bảng dự báo là cam kết.
- Khi học thêm, điều chỉnh việc thực hiện và thương lượng phạm vi để bảo vệ mục tiêu đang theo đuổi.
- Công việc chỉ được tính là Increment khi đạt Definition of Done. Release có thể diễn ra khi đủ điều kiện, không phải chờ hết Sprint.

Tham chiếu: [Scrum Guide](https://scrumguides.org/scrum-guide.html), [Agile Principles](https://agilemanifesto.org/principles.html). Chưa có bằng chứng dự án có đủ một Scrum Team được phân công; cách kiêm nhiệm hiện tại được ghi rõ trong working agreement, không tự gán AI thành một vai trò chịu trách nhiệm của Scrum.

## 6 Trách nhiệm thực tế

Sơn là chủ sản phẩm: quyết định giá trị/phạm vi, ngân sách, nội dung công khai và phản hồi nghiệm thu.

Người thực hiện được ghi trong Sprint Planning. AI hỗ trợ phân tích, code, kiểm tra và báo cáo trong phạm vi đã chọn. Sơn xác nhận việc mình trực tiếp làm và người cộng tác nếu có. Trách nhiệm tổ chức Planning/Review/Retro cần được Sơn giữ hoặc giao rõ; hiện chưa có Scrum Master riêng.

Không cần tuyển đủ nhân sự để chuẩn bị nguồn và làm spike. Khi vận hành một nhóm, phải phân công đủ các trách nhiệm thay vì chỉ đặt tên nghi lễ.

## 7 Kế hoạch triển khai gần

| Đợt | Mục tiêu | Đầu ra kiểm chứng |
|---|---|---|
| S01 | Tạo và lưu được một bản nháp có định dạng, xem lại trên preview | Một lát biên tập → lưu bền → mở lại → trang đọc thử |
| S02 | Nội dung đi từ chủ website đến người đọc | Xuất bản/sửa bài, bảo vệ nội dung chưa công khai, danh sách/tìm kiếm đồng bộ |
| Mốc sau | Hoàn thiện hồ sơ/dự án/video và ra mắt R1 | Phạm vi lựa chọn sau review S01/S02, theo roadmap |

S01 là kế hoạch chuẩn bị đủ để Planning, chưa Active. S02 là dự báo phụ thuộc kết quả S01. Không khóa tiếp 12 Sprint hoặc gắn sáu tháng vào phần việc chưa có dữ liệu năng lực.

## 8 Quy tắc bắt đầu và kết thúc công việc

Bắt đầu một story khi mục tiêu, tiêu chí, phụ thuộc và cách kiểm chứng đủ rõ. Quyết định còn mở chỉ chặn công việc phụ thuộc trực tiếp; không chặn mọi việc.

Trước khi sửa code: đọc story, nguồn liên quan, ADR và kiểm tra hiện có; chia task có đầu ra. Mỗi thay đổi phải gắn với backlog item hoặc lỗi đang xử lý.

Khi kết thúc: review diff, chạy kiểm tra phù hợp, kiểm tra preview theo phạm vi, ghi bằng chứng rồi cập nhật trạng thái. Công việc chưa đủ Done quay lại backlog với phần còn thiếu.

## 9 Cách xử lý thông tin mới

Trao đổi là đầu vào. Không sửa đồng loạt kế hoạch/tài liệu sau mỗi câu chat. Dùng change control để phân loại, xem tác động, chọn thời điểm và cập nhật một bộ thay đổi thống nhất.

Trong Sprint, không tự đưa một tính năng mới vào để làm song song. Tình huống khẩn xử lý có ghi nhận; phạm vi hoặc Sprint Goal chỉ thay đổi theo thẩm quyền tương ứng.

## 10 Cách dùng ngay bộ kế hoạch

1. Đọc backlog theo thứ tự từ trên xuống, đối chiếu S01.
2. Hoàn thành readiness của S01: sức chứa kỳ tới, đầu mối thực hiện và phạm vi tối thiểu.
3. Thực hiện PW-15 để chốt phương án bằng bằng chứng kỹ thuật/thao tác, sau đó triển khai lát soạn/lưu/đọc.
4. Demo phần mềm, ghi thiếu sót, cập nhật backlog trong Review; chọn một cải tiến cách làm ở Retro.
5. Lập Sprint tiếp theo từ kết quả đó. Không cần chốt thêm tiểu sử hoặc cấp độ tuyển dụng để bắt đầu spike nội dung.

Các việc chuẩn bị được chỉ rõ trong S01. Việc lập bộ kế hoạch này không tự làm story sản phẩm thành Done.

## Lịch sử

Bản 1.2 đã được thay thế. Có thể xem trong [lịch sử Git trước khi reset](https://github.com/quangson2809/son-space/blob/2a0629dd234504e094828460db241ea4188ea3fb/docs/05-agile/agile-plan.md). Không duy trì một bản kế hoạch 1.x song song với kế hoạch hiện hành.
