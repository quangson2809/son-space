# Review G0 — Phạm vi phiên bản R1

Ngày rà soát: **22/11/2026**. Trạng thái: **đề xuất phạm vi để Sơn review**, chưa là quyết định khóa R1 hoặc kích hoạt Sprint. Đây là đầu ra bước Review G0 theo chỉ dẫn hiện tại.

## 1. Căn cứ và giới hạn kết luận

Đã đối chiếu [Product brief](product-brief.md), [đánh giá khả thi](feasibility.md), [requirements](requirements.md), [nhật ký quyết định](../06-decisions/decision-log.md) và [kết quả PW-15](../05-agile/delivery-register.md). Nguồn làm việc: repository `quangson2809/son-space`, nhánh `feature/pw15-authoring-spike`, đầu vào tại commit `4b9d51c847e4f9a64da3bcb44679196d621ae76b`. PR còn draft; nội dung này chưa nằm trên main.

Bản này tổng hợp nhu cầu đã xác nhận và **đề xuất** phạm vi/điều kiện kiểm chứng. Không tự đổi yêu cầu, AC, lựa chọn công nghệ hoặc quyết định chi phí thành đã được Sơn chấp nhận. R1 là phiên bản ra mắt; **không mặc định là phạm vi một Sprint**.

## 2. Mục tiêu Sơn đã xác nhận

| Căn cứ | Mục tiêu/định hướng đã có | Điều chưa được suy ra |
|---|---|---|
| REQ-01; D-01/D-16 | Nhà tuyển dụng IT biết, đọc và đánh giá Sơn theo hướng phát triển phần mềm | Chưa chốt cấp độ/chuyên hướng hoặc ưu tiên hơn mọi nhóm khác |
| REQ-02/03; D-13 | Chia sẻ kiến thức, trải nghiệm bằng bài viết và video | Chưa chọn nền tảng video, lịch đăng, taxonomy hoặc số lượng nội dung |
| REQ-04; D-13 | Trình bày dự án đã làm và đang làm | Chưa xác nhận mọi vai trò/kết quả/quyền công khai; không tự tạo thành tích |
| REQ-05; D-15 | Chia sẻ bản thân/góc nhìn; chất liệu ngoài lập trình gồm tâm lý học, bán hàng, hoạch định tài chính – bảo hiểm | Không đồng nghĩa cung cấp dịch vụ, có chứng nhận hoặc phải tạo từng chuyên mục |
| REQ-06; D-17 | Có cơ chế tạo và định dạng bài, không sửa HTML/CSS cho từng nội dung | Chưa chọn editor, CMS hoặc nhà cung cấp vận hành |
| REQ-07; D-14 | Phát triển dài hạn, chưa đặt hạn hoàn thành cố định | Không suy ra có capacity không giới hạn hoặc Sprint tự có lịch |

Các REQ giữ ở requirements; bảng này đối chiếu mục tiêu, không tạo một bộ mã yêu cầu mới.

## 3. Người dùng và ưu tiên giá trị còn cần chọn

| Nhóm | Việc website cần hỗ trợ | Mức căn cứ |
|---|---|---|
| Nhà tuyển dụng IT | Hiểu hướng nghề nghiệp, xem dự án và đánh giá phần Sơn thực hiện | Nhóm đã được Sơn nêu |
| Người đọc/người xem | Tìm, đọc/xem và hiểu một chia sẻ; có đường tiếp tục phù hợp | Nhóm đã được Sơn nêu |
| Bạn bè/người quan tâm | Hiểu thêm về Sơn, góc nhìn và cách kết nối | Theo mục tiêu chia sẻ bản thân trong Product brief |
| Sơn, chủ nội dung | Tự tạo, định dạng, duy trì và chia sẻ nội dung | Nhu cầu đã xác nhận |
| Đối tác/khách hàng | Có thể tìm hiểu khả năng cộng tác | Giả thuyết từ tầm nhìn; chưa có dịch vụ/quy trình bán hàng được xác nhận |

**Đề xuất để review:** R1 phục vụ cả hành trình tìm hiểu năng lực và hành trình đọc/xem; đầu tư nền biên tập trước vì đây là phụ thuộc dùng chung. Thứ tự triển khai kỹ thuật không tự quyết định nhóm người dùng nào quan trọng hơn. Sơn chọn ưu tiên giá trị và mức đầu tư giữa các hành trình tại D-01/PW-01.

## 4. Phạm vi ra mắt R1 đề xuất và phần để sau

| Mảng | Đề xuất có trong lần ra mắt đầu | Ranh giới/phụ thuộc | Phần để sau |
|---|---|---|---|
| Trang chủ/hồ sơ | Giới thiệu Sơn, hướng nghề nghiệp, dẫn tới dự án/nội dung/kênh kết nối | Chỉ dữ liệu được duyệt; chưa mặc định bắt buộc ảnh, CV, số năm kinh nghiệm | Hồ sơ/dịch vụ nhiều tầng hoặc hiệu ứng lớn chưa có nhu cầu |
| Dự án | Danh sách và chi tiết theo mẫu chung: bối cảnh, đã làm/đang làm, đóng góp, bằng chứng và giới hạn | D-04; dự án đang làm không cần bịa kết quả cuối | Trình diễn phức tạp/3D không phục vụ đánh giá công việc |
| Bài viết và khám phá | Bài có URL trực tiếp, cấu trúc dễ đọc; danh sách/tìm kiếm cơ bản và liên kết đọc tiếp chỉ dùng nội dung công khai | FR-07/08; không tạo bộ lọc/chủ đề trống từ sở thích | Tìm kiếm nâng cao, series/taxonomy phức tạp, công cụ đọc nâng cao khi chưa có bài cần dùng |
| Video | Chia sẻ bằng link hoặc nhúng nguồn được chọn, có tiêu đề/ngữ cảnh và fallback | D-19; video vẫn là nhu cầu đã xác nhận, phương thức còn mở | Tự xây upload/encode/streaming hoặc thư viện video riêng |
| Kết nối | Một đường tới kênh Sơn cho phép công khai, nhãn đúng hành động mở/copy/gửi | D-04/D-05; form máy chủ là lựa chọn có điều kiện, không mặc định bắt buộc | Form/provider/CRM/đặt lịch hoặc quy trình bán hàng nếu chưa cần |
| Quản trị nội dung | Tạo/định dạng → lưu nháp → mở lại → preview riêng tư → publish → chỉnh sửa/cập nhật, dùng template chung | D-06; đề xuất một chủ nội dung, server kiểm quyền, nháp mới không tự thay public | Tài khoản người đọc, nhiều tác giả/phê duyệt, autosave, hẹn giờ, khôi phục lịch sử nâng cao |
| Chất lượng/vận hành | Kiểm luồng chính, quyền nháp/public, lỗi lưu, thiết bị/phím liên quan, nguồn tái tạo và phương án backup/restore phù hợp | [Release gate](../05-agile/quality-and-release.md); dữ liệu thật phải được duyệt | Mở rộng tải/SLA hoặc hệ thống giám sát chưa có nhu cầu/đo đạc |

Tài khoản độc giả, bình luận/cộng đồng, newsletter, thương mại/thanh toán, đặt lịch, đa ngôn ngữ và hiệu ứng từ website tham khảo **không nằm trong R1 đề xuất**. Chúng cần yêu cầu và ưu tiên riêng, không thêm chỉ vì CMS hỗ trợ.

Nội dung thật đại diện từng mảng cần được Sơn chọn/duyệt để kiểm hành trình; bản này không tự ấn định số bài, số dự án, số video hoặc ngày ra mắt. Nếu capacity không đáp ứng, Sơn quyết định thu hẹp phạm vi hoặc đổi thứ tự; không âm thầm bỏ nhu cầu đã xác nhận.

**Lát triển khai đầu được đề nghị:** tạo → định dạng → lưu → mở lại → preview riêng tư bằng bài chữ. Publish/list/search và các mảng hồ sơ/dự án/video/kết nối được thực hiện ở lát sau trong R1, theo [roadmap](../05-agile/roadmap.md). S01 là một phần của R1; task dự kiến ở [S01](../05-agile/sprints/S01.md), chưa là commitment.

## 5. Bằng chứng nào cho thấy R1 có ích

Các phép kiểm sau là **đề xuất nghiệm thu giá trị**, cần thực hiện trên nội dung và người thử phù hợp; không phải kết quả đã đạt.

| Kết quả cần thấy | Cách kiểm chứng | Bằng chứng cần lưu | Hiện đã biết gì |
|---|---|---|---|
| Người đánh giá hiểu đúng Sơn và đóng góp trong dự án | Người thuộc nhóm phù hợp mở hồ sơ/dự án và nói lại hướng nghề nghiệp, vai trò, bằng chứng và giới hạn | Nhiệm vụ, người/nhóm thử thực tế, điểm hiểu sai hoặc còn thiếu | Chưa có bằng chứng review của nhà tuyển dụng/người thử tương ứng |
| Người đọc/người xem dùng được nội dung | Mở URL trực tiếp, đọc/xem nội dung đại diện, thử link đọc tiếp và fallback video | Nội dung/thiết bị, lỗi cản trở, phản hồi về điều hữu ích hoặc còn khó hiểu | Spike kiểm được renderer bài chữ; chưa chứng minh giá trị nội dung thật/video |
| Sơn tự duy trì bài mà không sửa giao diện | Sơn tự tạo/định dạng/lưu, rời phiên/mở lại, preview, publish và sửa; ghi bước khó/thời gian thao tác nếu đo | Quan sát thao tác thật, khó khăn, định dạng cần và nhận xét có muốn tiếp tục dùng | PW-15 có kiểm kỹ thuật local; Sơn chưa UAT editor |
| Người quan tâm tới đúng kênh kết nối | Tìm và mở đúng kênh đã chọn; nếu chọn form gửi thì phải kiểm đến đầu nhận | Kênh/đích được duyệt và kết quả thực tế | Chưa chọn kênh; nhấp link/copy không được gọi là đã gửi/đã nhận |
| Nội dung duy trì được và không bị lộ/mất trong phạm vi đã chọn | Kiểm nháp/public, lỗi lưu, tái tạo và restore phù hợp release | Kết quả theo phiên bản/môi trường và các giới hạn còn lại | PW-15 đã thử quyền/restart/export hai bản của một bài; chưa là backup/vận hành R1 đầy đủ |

R1 có cơ sở coi là có ích khi các hành trình trong phạm vi được chọn hoàn thành được và người dùng tìm/hiểu được điều họ cần; lỗi cản trở được xử lý hoặc có quyết định thu hẹp trước ra mắt. Số trang, số commit, lượt nhấp hay điểm công cụ không thay các kết quả này. Chưa có căn cứ hứa traffic, chuyển đổi, doanh thu hoặc product–market fit.

Tính hữu ích và khả năng phát hành là hai phần phải cùng đối chiếu: vẫn cần release gate trước public launch, dù một hành trình đã nhận phản hồi tốt. AI không thay Sơn hoặc người dùng thật nghiệm thu giá trị/thao tác.

## 6. Tự rà soát khả thi, nguồn lực và rủi ro

| Khía cạnh | Kết luận từ nguồn đã đọc | Hệ quả cho việc gần nhất |
|---|---|---|
| Nhất quán mục tiêu/phạm vi | Sáu nhóm hồ sơ/dự án/bài/video/kết nối/quản trị phù hợp brief; nhiều chức năng cụ thể vẫn là FR đề xuất | Có thể phân tích lát bài chữ; không ghi toàn R1 đã được Sơn duyệt |
| Kỹ thuật | PW-15 giảm bất định luồng bài chữ/CMS/DB/quyền ở local, có patch editor tạm; chưa chứng minh toàn R1 hoặc vận hành production | Dùng lại bằng chứng, giải D-06 trước tích hợp; không chạy lại spike chỉ để hoàn thành thứ tự trên giấy |
| Nhu cầu/giá trị | Nhóm mục tiêu và ý định chia sẻ đã rõ; chưa có nghiên cứu định lượng hoặc quan sát sử dụng thật | Chuẩn bị phép thử giá trị, không suy từ test kỹ thuật ra thị trường |
| Thời gian/người làm | Chưa xác nhận người thực hiện, giờ/buổi và ngày Sprint; AI là hỗ trợ trong phạm vi được giao | Giữ S01 Forecast; chốt capacity tại Planning, không tự lấy nguồn lực từ dự án khác |
| Nội dung | Có chất liệu/prototype, chưa đồng nghĩa nội dung thật/quyền công khai đã được duyệt | D-04 trước công khai; dùng fixture có nhãn khi nghiên cứu/thiết kế |
| Chi phí/vận hành | Chưa chọn ngân sách/provider production, backup/recovery và người vận hành | D-08/D-23 trước thuê/phát hành; không chặn review, phân tích hoặc thử local |

| Rủi ro thực tế | Biện pháp gắn với bước kế tiếp |
|---|---|
| R1 quá rộng so với capacity | Sơn chọn thứ tự giá trị/phạm vi; triển khai theo lát, không kéo cả R1 vào S01 |
| Editor hoạt động nhưng Sơn không muốn dùng, hoặc patch khó duy trì | Sơn thử demo; xem lại ADR khi chọn nền, đo thao tác/bài dài trước mở rộng |
| Thiếu nội dung/bằng chứng thật | Tách template và fixture khỏi nội dung được duyệt; kiểm nguồn/quyền trước publish |
| Nháp/file bị lộ, hoặc mất nội dung | Kiểm server access trong từng lát; D-21 trước upload, backup/restore riêng với rollback code |
| Chọn provider/chi phí quá sớm | Giữ phương án local có thể đảo ngược; chỉ đánh giá báo giá/giới hạn khi phần phụ thuộc cần đến |
| Chỉ có kiểm kỹ thuật, chưa biết người xem nhận được gì | Chuẩn bị nhiệm vụ và lưu phản hồi thực tế; ghi chưa kiểm nếu chưa có người thử |

Rủi ro chi tiết và đầu mối vẫn ở [decision register](../05-agile/decision-register.md); bản rà soát không tự đóng rủi ro bằng một bảng kế hoạch.

## 7. Quyết định còn thiếu, tác động và thời điểm

[Decision register](../05-agile/decision-register.md) giữ chi tiết hiện hành. Bảng dưới cho biết quyết định nào ảnh hưởng cổng nào; không tạo bảng trạng thái story thứ hai.

| Mốc cần giải quyết | Quyết định còn thiếu | Tác động nếu chưa giải | Việc vẫn tiếp tục được |
|---|---|---|---|
| Trước khóa phạm vi/ưu tiên R1 | D-01/PW-01: mức ưu tiên giữa các hành trình, phạm vi ra mắt; cấp độ/chuyên hướng chỉ khi ảnh hưởng nội dung | Chưa cam kết toàn bộ bảng R1 là scope đã được chọn | Review này, phân tích nhu cầu chung và chuẩn bị phương án/fixture |
| Trước tích hợp nền biên tập | D-06: Sơn thử editor, chọn cơ chế và chấp nhận/đổi phương án có patch | Chưa coi CMS/stack là Accepted cho sản phẩm chính | Dùng lại PW-15, làm rõ use case, thiết kế và so sánh có mục đích |
| Trước Active S01 | D-02: người làm, capacity, nhịp/ngày và lượng việc được chọn | Chưa có lịch hoặc Sprint commitment có căn cứ | Chia task/AC, review thiết kế và chuẩn bị kiểm chứng |
| Trước công khai nội dung/xây phần tương ứng | D-04: thông tin/quyền/credit; D-05: kênh kết nối; D-19: nguồn/cách chia sẻ video | Chưa công khai dữ liệu thật hoặc mặc định một kênh/provider/kiểu video | Template, bài chữ và thiết kế phần không phụ thuộc |
| Trước upload hoặc chức năng thay đổi/xóa dữ liệu tương ứng | D-21: quyền file/kho; D-22: ẩn/xóa/đổi URL/retention | Chưa triển khai thao tác phụ thuộc hoặc mặc định file nháp public | Lát bài chữ, giữ slug và dữ liệu thử theo giới hạn spike |
| Trước phát sinh phí/public launch | D-08: ngân sách/provider; D-23: vận hành/recovery/backup; D-07: launch/index | Chưa thuê tài nguyên hoặc coi bản thử là sẵn sàng production | Review G0, phân tích/thiết kế, thử local và preview trong phạm vi đã được giao |

**Sơn quyết định** ưu tiên giá trị, phạm vi, thông tin được công khai, thao tác chấp nhận và chi phí. **Người thực hiện/AI tự kiểm** nguồn, tính nhất quán, khả thi kỹ thuật, đề xuất và bằng chứng trong phạm vi được giao. Không hỏi lại quyền thường lệ; chỉ đưa lựa chọn material về đúng người quyết định trước phần phụ thuộc.

## 8. Đầu ra G0 và cách chuyển bước

Bản review đã nêu đủ căn cứ mục tiêu/người dùng, phạm vi đề xuất và phần để sau, phép kiểm hữu ích, nguồn lực/rủi ro và tác động của các quyết định mở. **Kết luận tự rà soát: có cơ sở tiếp tục phân tích lát đầu trong ranh giới đề xuất; chưa ghi G0 đã được Sơn chấp nhận hoặc toàn R1 đã khả thi về thời gian/ngân sách.**

Thứ tự làm việc tiếp:

1. Sơn review/chọn ưu tiên và phạm vi R1 từ bản này; chỉ phần chưa được chọn mới cần làm rõ về giá trị.
2. Phân tích các chức năng gần thành use case/AC đủ dữ liệu, thao tác, kết quả, lỗi và quyền; dùng [đặc tả biên tập](content-authoring.md) làm đầu vào đã có.
3. Review UX/UI/data/API với hành vi; dùng lại PW-15 và giải các khoảng trống của lát, không thay kiểm kỹ thuật bằng niềm tin vào công cụ.
4. Planning S01 khi có người/capacity/lịch, lựa chọn kỹ thuật và cách kiểm rõ; sau đó mới chọn lượng việc để Active.

Không yêu cầu hoàn tất mọi quyết định xa mới được làm phần độc lập. **Ngân sách production chưa chốt không chặn review G0, nghiên cứu hoặc thử nghiệm local.** Bằng chứng công việc ở delivery register; story status chỉ ở backlog; Sprint giữ Goal/task; ADR giữ lựa chọn.
