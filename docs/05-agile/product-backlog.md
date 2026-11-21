# Product Backlog

Phiên bản 2.0, 21/11/2026. Đây là backlog dùng để điều hành; thay thế bảng công việc trong kế hoạch 1.x.

**Product Goal:** Sơn vận hành được luồng biên tập đến người đọc, đồng thời trình bày hồ sơ phát triển phần mềm, dự án, bài viết/video và bản thân.

## Quy ước

Thứ tự trong bảng là thứ tự xem xét hiện tại, có tính phụ thuộc. Now là nhóm chuẩn bị gần; Next là việc hướng tới R1 sau lát đầu; Later chưa có cam kết thực hiện. Epic không phải story để kéo nguyên khối vào Sprint.

S/M/L là cỡ tương đối sơ bộ phục vụ chia việc, không phải số giờ hoặc velocity. Người thực hiện xác định lại tại Planning; L phải chia nhỏ. Các tiêu chí ở dưới là tiêu chí thực thi của bộ kế hoạch, dựa trên mục tiêu đã nêu; bộ định dạng và lựa chọn kỹ thuật còn mở được chốt qua PW-15.

Trạng thái story chỉ cập nhật tại bảng này. Task của Sprint nằm trong Sprint Backlog. Done cần liên kết bằng chứng.

## Danh sách được sắp thứ tự

| ID | Kết quả công việc | Nhóm | Trạng thái | Cỡ | Phụ thuộc hoặc bằng chứng |
|---|---|---|---|---|---|
| PW-02A | Có nguồn chuẩn trong Git và chạy lại được baseline local | Nền đã có | Done | S | [E-BASE-01/02](delivery-register.md), chỉ hoàn thành phần nhập nguồn |
| PW-02B | Có kiểm tra tự động, preview từ Git và thử khôi phục bản chạy | Now | Ready | M | PW-02A; quyền môi trường được đối chiếu khi làm |
| PW-15 | Chọn và kiểm chứng cách soạn/lưu/render bằng một lát thử | Now | Ready | S | [D-06](decision-register.md); đầu ra là quyết định/spike |
| PW-16A | Tạo và định dạng nội dung qua cơ chế soạn đã chọn | Now | Refinement | M | PW-15; chốt bộ định dạng tối thiểu |
| PW-16B | Lưu bền và mở lại được một bản nháp | Now | Refinement | M | PW-15, PW-16A; nơi lưu/quyền ghi |
| PW-07 | Đọc/xem trước được nội dung theo cấu trúc đã lưu | Now | Refinement | M | PW-16A, PW-16B; chia lát preview và public |
| PW-32 | Quyền soạn/xuất bản và nháp được bảo vệ | Now | Refinement | M | PW-15; giải pháp có thể đáp ứng bằng quyền CMS/Git hoặc cơ chế phù hợp |
| PW-16C | Xuất bản bài và cập nhật bài đã công khai theo kết quả thật | Next | Refinement | M | PW-16B, PW-07, PW-32 |
| PW-11 | Danh sách/tìm kiếm phản ánh nội dung đã công khai | Next | Refinement | M | PW-16C; giữ tìm tiếng Việt có/không dấu theo nhu cầu |
| PW-01 | Chọn phạm vi kỳ gần và sức chứa từ mục tiêu đã xác nhận | Now | Refinement | S | Sơn và người thực hiện; không chặn spike bằng thông tin tiểu sử |
| PW-13 | Hồ sơ/giới thiệu đúng vai trò và thông tin Sơn cho phép | Next | Refinement | S | D-04; template có thể làm bằng fixture |
| PW-04 | Trình bày dự án đã làm/đang làm với đóng góp và bằng chứng | Next | Refinement | M | D-04; trạng thái dự án và chất liệu thật |
| PW-03 | Trang chủ và điều hướng dẫn được đến hồ sơ/dự án/nội dung | Next | Refinement | M | Các lát đọc/hồ sơ có dữ liệu; thiết kế và code cùng luồng |
| PW-31 | Chia sẻ/xem video theo phương án đã chọn | Next | Refinement | M | D-19; không mặc định xây streaming/upload riêng |
| PW-18 | Theme và giảm chuyển động hoạt động ở luồng bị ảnh hưởng | Next | Refinement | S | Gắn vào từng story UI, không đợi cuối dự án |
| PW-19 | Luồng chính dùng được bằng chạm/bàn phím, focus rõ | Next | Refinement | M | Gắn vào từng story UI và release gate |
| PW-20 | Có baseline hiệu năng và xử lý vấn đề cản trở | Next | Refinement | M | Có preview và kịch bản đo; không tự ghi số liệu |
| PW-21 | Phát hành lại, rollback code và phục hồi nội dung được thử | Next | Refinement | M | PW-02B, PW-15; phân biệt code và dữ liệu |
| PW-22 | URL và thông tin chia sẻ phản ánh nội dung công khai | Next | Refinement | S | PW-16C và nội dung được duyệt |
| PW-05 | Người quan tâm dùng được kênh kết nối Sơn chọn | Next | Refinement | S | D-05, D-04; không bắt buộc form máy chủ |
| PW-23 | Thử hành trình với Sơn/người phù hợp, ghi vấn đề thật | Next | Refinement | S | Có preview; người thử bên ngoài chỉ ghi khi đã tham gia |
| PW-06 | Ra mắt R1 khi đạt cổng sản phẩm/nội dung/vận hành | Next | Refinement | M | [Release gate](quality-and-release.md), D-07 |
| PW-09 | Bài/dự án có đường đọc tiếp phù hợp | Next | Refinement | S | Có quan hệ nội dung thật |
| PW-08 | Bài dài có công cụ đọc cần thiết | Later | Inbox | M | Mục lục/code/bảng tùy bài thật, không dựng thừa |
| PW-10 | Chủ đề/series có hành trình biên tập | Later | Inbox | M | Có đủ chất liệu thật |
| PW-12 | Form máy chủ nếu kênh liên hệ cần đến | Later | Inbox | M | D-05; validation/nhận thật/lỗi/giữ nội dung |
| PW-14 | Cập nhật cá nhân có thời điểm và chuyện để khám phá | Later | Inbox | S | Sơn chọn nội dung; không chặn R1 bằng nhật ký chưa có |
| PW-16D | Khôi phục phiên bản/chức năng biên tập nâng cao khi cần | Later | Inbox | M | Nhu cầu sau sử dụng; backup vận hành cơ bản đã thuộc PW-21 |
| PW-17 | Tương tác đặc trưng giúp hiểu công việc/con người | Later | Inbox | M | Prototype có mục đích, không cản luồng chính |
| PW-24 | RSS nếu chọn cách theo dõi này | Later | Inbox | S | Luồng nội dung ổn định |
| PW-25 | Đo lường tối thiểu theo kết quả cần học | Later | Inbox | M | Định nghĩa sự kiện và cách xử lý dữ liệu |
| PW-26 | Đánh giá kết quả R1 và chọn Product Goal tiếp | Next | Refinement | S | Review bằng chứng, chi phí và phản hồi |
| PW-27 | Newsletter có vận hành đăng ký/hủy | Later | Inbox | L | Nhu cầu, nội dung, ngân sách và vận hành |
| PW-28 | Bình luận/sổ lưu bút có kiểm duyệt nếu cần | Later | Inbox | L | Nhu cầu và người duy trì |
| PW-29 | Nghiên cứu bán tài nguyên/đặt lịch/thanh toán khi có nhu cầu | Later | Inbox | L | Nghiệp vụ chưa xác nhận |
| PW-30 | Ngôn ngữ thứ hai nếu có nhóm người đọc cần | Later | Inbox | L | Khả năng biên tập |
| PW-02 | Nguồn và release, gồm PW-02A/PW-02B | Epic | Epic | L | Giữ ID gốc; chưa Done toàn bộ |
| PW-16 | Cơ chế biên tập, gồm PW-16A/B/C/D | Epic | Epic | L | Không kéo nguyên Epic vào Sprint |

## Tiêu chí chi tiết cho công việc gần

### PW-02B Preview và kiểm tra từ nguồn chuẩn

Người phát triển cần tạo lại và kiểm tra bản chạy từ Git để mỗi thay đổi có nơi tích hợp và cách quay về.

- Từ một phiên bản Git xác định, tạo lại được bản preview bằng lệnh/cấu hình đã ghi.
- Kiểm tra tự động tối thiểu chạy được trên thay đổi và kết quả truy vết được; nếu quyền CI bị chặn, ghi đúng Blocked, không ghi xanh.
- Trang đọc/asset liên quan mở được; giữ trạng thái noindex của môi trường thử.
- Xác định bản đang chạy và thử quay về phiên bản trước trong môi trường phù hợp.
- Không thay đổi production ngoài phạm vi release đã chọn.

Đầu ra: cấu hình/quy trình, URL preview, kết quả kiểm tra và bản ghi thử khôi phục. Không chỉ là tài liệu hướng dẫn chưa chạy.

### PW-15 Quyết định cơ chế nội dung

Sơn cần một cách viết/lưu thực sự phù hợp, còn người phát triển cần quyết định đủ rõ để tích hợp mà không phải xây lại toàn bộ.

- Dùng một bài thử có nhãn để đi qua soạn/định dạng/lưu/đọc ở các phương án được khảo sát.
- So sánh theo tiêu chí D-06: trải nghiệm nhập, lưu bền/quyền, tích hợp, backup/export, chi phí và vận hành.
- Ghi phương án chọn cùng đánh đổi vào ADR 0003; xác định task tích hợp và kiểm tra.
- Quyết định về thao tác/chi phí cần Sơn xác nhận được ghi rõ; không biến sự im lặng thành chấp thuận.
- Kết quả chỉ hoàn thành spike. Chức năng PW-16 vẫn cần triển khai và kiểm chứng.

### PW-16A Soạn và định dạng

Với vai trò chủ nội dung, Sơn tạo và định dạng bài qua cơ chế soạn để tập trung vào nội dung.

- Tạo nội dung mới qua cơ chế đã chọn; không cần sửa HTML/CSS của từng bài.
- Bộ định dạng tối thiểu được ghi cụ thể sau PW-15 và thể hiện đúng ở vùng soạn/xem trước.
- Lát đầu ưu tiên đoạn/đề mục và định dạng văn bản cần thiết; ảnh, video, bảng hoặc code được chọn theo ví dụ thật, không tự nhận tất cả editor capability vào scope.
- Có đường chuyển nội dung sang PW-16B/PW-07, không chỉ dựng thanh công cụ không hoạt động.
- Dữ liệu không hỗ trợ hoặc thao tác thất bại có phản hồi phù hợp.

### PW-16B Lưu bền và mở lại

Với vai trò chủ nội dung, Sơn mở lại bài đang viết ở phiên sau mà không phải tự giữ một bản HTML riêng.

- Lưu một bản nháp, rời phiên làm việc và mở lại từ nơi lưu đã chọn; nội dung/định dạng vẫn đúng.
- Kết quả lưu phản ánh nơi lưu thực tế; không báo thành công giả.
- Thử một lỗi lưu; nội dung đang soạn có cách phục hồi phù hợp với phương án.
- Không dùng việc chỉ giữ trong bộ nhớ/tab hoặc localStorage đơn lẻ để tuyên bố đã có kho nội dung bền vững.
- Có quyền ghi và ranh giới dữ liệu phù hợp; liên kết PW-32.

### PW-07 Trang đọc và preview

Người xem cần đọc đúng cấu trúc bài; Sơn cần nhìn thấy kết quả trước khi công khai.

- Hiển thị từ dữ liệu nội dung đã lưu bằng mẫu dùng chung.
- Các định dạng thuộc scope hiển thị đúng; mở URL trực tiếp và điều hướng liên quan dùng được.
- Preview của nội dung chưa công khai chỉ dành cho người/cơ chế được phép.
- Thử đọc trên desktop/mobile và bằng bàn phím theo phần UI thay đổi.
- Nội dung đưa vào không thực thi script hoặc markup nguy hiểm ngoài khả năng đã cho phép.

### PW-32 Quyền và nội dung chưa công khai

Sơn cần kiểm soát ai được sửa nội dung và giữ phần chưa công khai ngoài dữ liệu public.

- Người chưa được cấp quyền không tạo/sửa/xuất bản bằng UI hoặc đường gọi trực tiếp.
- Nội dung nháp không xuất hiện trong dữ liệu công khai, danh sách/tìm kiếm hay bundle public.
- Secret hoặc credential không xuất hiện trong frontend.
- Phương án quyền có thể dùng khả năng của công cụ đã chọn; không mặc định thêm nhiều vai trò, tài khoản người đọc hoặc tự viết hệ thống auth.

### PW-16C Xuất bản và sửa bài

Sơn cần đưa một bài đã soạn đến người đọc và cập nhật nó qua cùng cơ chế nội dung.

- Từ nội dung đã lưu, người được phép xuất bản bài và người đọc mở được phiên bản công khai.
- Sửa nội dung và kiểm chứng trang đọc theo cơ chế cập nhật đã ghi; không phải tự sửa từng trang HTML.
- Danh sách/tìm kiếm/metadata được cập nhật trong phạm vi tích hợp đã chọn.
- Lỗi xuất bản/cập nhật được phản hồi theo kết quả thật, không làm nháp bị công khai ngoài ý định.
- Bảo toàn URL hoặc có quyết định chuyển hướng khi thay đổi URL; không tự đổi link đang dùng.

### PW-31 Video

Người xem cần tiếp cận nội dung video Sơn chia sẻ theo một cách hoạt động trên thiết bị của họ.

- Chốt cách dùng video và một ví dụ có quyền sử dụng trước khi triển khai.
- Người xem mở/xem video theo cách được chọn trên desktop/mobile.
- Có cách hiểu và tiếp tục đọc khi video không tải hoặc liên kết không dùng được.
- Không tự mở rộng thành dịch vụ lưu/encode/stream video riêng.

## Các kiểm tra gắn với mọi story

Đối chiếu [Definition of Done](definition-of-done.md), [quality/release](quality-and-release.md), và phụ thuộc trong [decision register](decision-register.md).

Tiêu chí chi tiết cho các story Next được chia nhỏ khi chuẩn bị kỳ kế tiếp; không lấy một dòng trong bảng làm đặc tả đủ để code. Story cần dữ liệu cá nhân có thể làm template bằng fixture, phần công khai phải đợi duyệt nội dung.

## Truy vết mục tiêu

| Mục tiêu đã nêu | Nhóm công việc |
|---|---|
| REQ-01 Nhà tuyển dụng tìm hiểu người phát triển phần mềm | PW-13, PW-04, PW-03, PW-05 |
| REQ-02 Chia sẻ bài viết/kiến thức/trải nghiệm | PW-15, PW-16A/B/C, PW-07, PW-11 |
| REQ-03 Chia sẻ video | PW-31, phần media tương ứng trong cơ chế nội dung |
| REQ-04 Dự án đã làm/đang làm | PW-04 |
| REQ-05 Chia sẻ bản thân và các chủ đề ngoài lập trình | PW-13, nội dung bài viết; PW-14 khi có cập nhật |
| REQ-06 Tạo/định dạng không sửa HTML/CSS | PW-15, PW-16A/B/C, PW-07 |
| Phát triển dài hạn không có hạn hoàn thành | Sprint theo sức chứa và roadmap theo mốc; không đặt ngày giao toàn bộ |
