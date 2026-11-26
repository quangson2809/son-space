# Kịch bản và quy tắc hành vi đề xuất

Đặc tả thiết kế cho R1; chưa phải tính năng đã nghiệm thu. Actor/quyền là đề xuất tối thiểu trong [requirements](requirements.md). Quy tắc chưa được Sơn chốt nằm tại [decision register](../05-agile/decision-register.md).

## UC-01 Nhà tuyển dụng đánh giá Sơn

- Vào trang chủ hoặc link thẳng dự án/giới thiệu; không bắt buộc xem animation.
- Đọc vai trò được công khai → chọn dự án → xem bối cảnh, phần Sơn làm, quyết định, demo/nguồn và giới hạn → mở kênh kết nối nếu muốn.
- Nếu chưa có số đo/kết quả: nói chưa đo, không thay bằng chỉ số trang trí. Link riêng tư không được coi là demo công khai.
- Nếu dự án đang làm: ghi trạng thái rõ; trang chi tiết vẫn có ích dù chưa có kết quả cuối.
- Hậu điều kiện: người xem tìm được bằng chứng và bước tiếp theo, không yêu cầu để lại dữ liệu mới xem được.

## UC-02 Người đọc tìm và đọc nội dung

- Vào bài từ tìm kiếm/link ngoài hoặc danh sách → đọc tiêu đề/tóm tắt → đọc nội dung → chọn bài/dự án liên quan.
- Tìm kiếm chỉ truy vấn nội dung đã công khai. Dự kiến hỗ trợ tìm tiếng Việt có/không dấu, kiểm chứng ở PW-11.
- Không kết quả: giữ từ khóa, gợi ý xóa lọc; lỗi nguồn: có thông báo và thử lại; URL không tồn tại: 404 với lối về nội dung.
- Video chưa tải/nguồn bị chặn: có tiêu đề, ngữ cảnh và liên kết nguồn hợp lệ, không autoplay.
- Người xem không cần đăng nhập.

## UC-03 Sơn tạo, định dạng và lưu nháp

Tiền điều kiện: chủ nội dung có quyền ghi; kết nối kho dữ liệu đã cấu hình; editor đã được chọn sau PW-15.

1. Mở quản trị, đăng nhập bằng cơ chế của CMS.
2. Chọn tạo bài; nhập trực tiếp hoặc dán nội dung từ nguồn ngoài, tiếp tục sửa và áp dụng bộ định dạng đã chọn. Nhập file .docx và lấy bài từ nguồn kết nối đi qua UC-09/UC-10.
3. Chọn lưu nháp. Server kiểm quyền, kiểm dữ liệu phù hợp với việc lưu nháp và ghi vào kho.
4. UI chỉ báo đã lưu sau đáp ứng thành công; cho biết thời điểm lưu gần nhất.
5. Rời trang/phiên, mở lại bài từ quản trị: lấy dữ liệu đã lưu và giữ cấu trúc định dạng.

Ngoại lệ: mạng/DB lỗi → giữ bản đang soạn, báo chưa lưu và có thử lại/sao chép; hết phiên → yêu cầu đăng nhập lại và không thông báo đã lưu; input không hợp lệ → lỗi gắn trường. Không hứa autosave hoặc phục hồi dữ liệu chưa lưu qua crash khi chưa triển khai.

Hậu điều kiện: nháp tồn tại qua phiên mới và không xuất hiện ở bề mặt public. Có thay đổi chưa lưu thì cảnh báo khi rời nếu nền tảng hỗ trợ; phải thử thực tế thay vì coi đó là bảo đảm tuyệt đối.

## UC-04 Xem trước riêng tư

- Từ một bản đã lưu, chủ nội dung mở preview.
- Server xác thực phiên, kiểm quyền bài; đọc bản nháp và render bằng cùng template với trang công khai.
- Preview không cache công khai và có noindex; không đưa secret dài hạn vào URL.
- Người ngoài/hết phiên không đọc được nháp, kể cả đoán ID/slug hoặc gọi thẳng API.
- Nếu có thay đổi chưa lưu, nói preview đang dùng bản lưu gần nhất. Bản nháp lỗi định dạng có thông báo, không hiển thị HTML thô nguy hiểm.

## UC-05 Xuất bản và cập nhật

1. Chủ nội dung chọn xuất bản; server kiểm quyền và dữ liệu bắt buộc cho bản công khai.
2. Bản công khai có slug duy nhất, tiêu đề, tóm tắt, nội dung và thời điểm công khai. Bộ trường chính xác là đề xuất tại data/API.
3. Sau khi lưu thành công, URL bài và danh sách/tìm kiếm/metadata dùng dữ liệu công khai nhất quán theo cơ chế đã thiết kế.
4. Mở trang như người ngoài để xác minh, không dùng phiên admin làm bằng chứng duy nhất.
5. Khi sửa bài đã công khai, chọn giữ bản đang công khai cho đến khi chọn xuất bản cập nhật theo ADR 0004. Đây là mặc định thiết kế theo ủy quyền; phải qua test CMS, không suy từ nhãn UI.
6. Giữ slug sau lần công khai đầu. Đổi slug cần một quyết định riêng về redirect và liên kết cũ.

Ngoại lệ: slug trùng → từ chối và giữ dữ liệu nhập; lỗi lưu → bản công khai cũ giữ nguyên; lỗi làm mới cache sau khi DB đã lưu → thông báo đúng tình trạng và thử đồng bộ, không báo thất bại toàn bộ hoặc publish lặp mù quáng.

Chưa chọn quy tắc xóa/ẩn bài, thời gian lưu phiên bản hoặc hẹn giờ. Không triển khai xóa vĩnh viễn trước khi chốt D-22.

## UC-06 Chia sẻ dự án và video

Chủ nội dung chuẩn bị dự án có mô tả, trạng thái, vai trò và bằng chứng được phép công khai. Dùng mẫu case study thống nhất; không lấy bài mẫu trong prototype làm dữ kiện thật.

Với video: D-19 chọn link hoặc nhúng theo nguồn thực tế; không tự thêm dịch vụ encode/stream. Mọi khung nhúng cần giới hạn nguồn và fallback. Quyền riêng tư của nháp/video chưa công khai cần kiểm đến file/đường nguồn, không chỉ trang.

## UC-07 Kết nối

Người xem chọn kênh đã được Sơn công khai. Liên kết mở ứng dụng/email không đồng nghĩa đã gửi hoặc đã nhận. Nếu chỉ copy nội dung, ghi đúng “đã sao chép”. Ngày26/11 Sơn chọn nhận yêu cầu trong hộp thư CMS. Khách nhập tên/email/chủ đề/lời nhắn, tổ chức tùy chọn → server kiểm dữ liệu/giảm gửi lặp → lưu ContactMessages → trả xác nhận. Lỗi phải giữ nội dung và chỉ rõ trường hoặc thông báo thử lại, không nhận đã gửi khi lưu thất bại. Owner đọc và đánh dấu Đã xử lý trong native Admin; khách không đọc/sửa/xóa hộp thư. Không tự gửi email. [Thiết kế và giới hạn](../02-research/contact-inbox-layout-20261126.md) giữ field, guard, replay và schema.

## UC-08 Phục hồi và tiếp tục vận hành

Người vận hành tạo bản sao nội dung và media theo phạm vi đã chọn → khôi phục vào môi trường biệt lập → kiểm tra số bản ghi/tham chiếu và quyền nháp/public → mở một bài đại diện. Rollback code được thử riêng; không dùng nó thay cho restore dữ liệu.

## UC-09 Nhập file Word .docx

Nhu cầu nguồn nhập đã được Sơn xác nhận ngày 22/11/2026; mặc định xử lý được chọn theo ủy quyền tại ADR 0004, chưa triển khai/kiểm chứng.

Tiền điều kiện: chủ nội dung được phép nhập; bộ định dạng/mapping và chính sách file của lát đã được chọn.

1. Chọn nhập Word từ quản trị, cung cấp file .docx.
2. Kiểm quyền, nội dung file và giới hạn kỹ thuật tương ứng; không chỉ tin đuôi tên.
3. Chuyển đổi các cấu trúc được hỗ trợ sang cùng mô hình của editor.
4. Hiển thị nội dung và phần không chuyển được; chủ nội dung rà soát/chỉnh sửa.
5. Chọn lưu thành nháp mới theo UC-03, xem trước theo UC-04. Không tự publish hoặc ghi đè; nhập lại cũng tạo nháp mới theo ADR 0004.

Ngoại lệ: file sai/hỏng/quá giới hạn, hết phiên, lỗi chuyển đổi hoặc media/block không hỗ trợ. Không âm thầm làm mất nội dung hoặc ghi đè bản đang public. Đã chọn nhập/nhập lại thành nháp mới, không ghi đè; .docx dùng tạm, không lưu kho file nguồn lâu dài mặc định. Cách cleanup và mapping thực tế phải kiểm khi triển khai ADR 0004.

## UC-10 Nhập từ liên kết hoặc kết nối nguồn ngoài

Theo ủy quyền nghiên cứu/quyết định ngày 22/11/2026, chọn Notion API block và internal connection chỉ đọc. D-27 đã có lựa chọn thiết kế ở [ADR 0004](../04-architecture/adr/0004-content-import.md); không mặc định mọi CMS/URL đều được hỗ trợ.

1. Chủ nội dung chọn nhập Notion và cung cấp page ID hoặc link được nhận dạng để lấy ID; không fetch URL đầu vào tùy ý.
2. Kiểm quyền trong ứng dụng và quyền đọc nguồn; cấp kết nối nếu phương án được chọn cần.
3. Đọc page/block của trang được phép qua API Notion; xử lý pagination/block con cần thiết, không quét workspace hoặc tự nhập các trang được liên kết; ánh xạ về cấu trúc editor.
4. Hiển thị kết quả/cảnh báo để rà soát và sửa.
5. Rà soát rồi chọn lưu thành nháp mới, mở lại và preview qua luồng chung. Không tự publish, ghi ngược nguồn hoặc thay bài đã có; nhập lại tạo nháp mới.

Ngoại lệ: link không được hỗ trợ, không tìm thấy/không có quyền, credential hết hạn, nguồn tạm lỗi hoặc block không chuyển được. Không làm lộ credential, lấy dữ liệu ngoài quyền hoặc nhận “nhập xong” khi thất bại. Không tự bổ sung sync nền/hai chiều hoặc bulk import.

Chi tiết quyết định ở ADR 0004 và [content authoring](content-authoring.md); test intent T-14/T-15/T-16 chưa chạy. Baseline định dạng được chọn theo ủy quyền, không nhận là bộ importer đã hoạt động hoặc người dùng đã thử.

## Trạng thái biên tập tối thiểu để kiểm chứng

```mermaid
stateDiagram-v2
    [*] --> Draft: Tạo và lưu
    Draft --> Published: Xuất bản hợp lệ
    Published --> WorkingCopy: Sửa và lưu nháp mới
    WorkingCopy --> WorkingCopy: Lưu tiếp
    WorkingCopy --> Published: Xuất bản cập nhật
```

WorkingCopy là trạng thái trải nghiệm của “đã công khai, có nháp mới”, không mặc định là một enum thứ ba trong database. Khi có WorkingCopy, người ngoài vẫn đọc bản Published. Unpublish/delete/schedule không thuộc sơ đồ này vì chưa được chọn.

## Ma trận quyền tối thiểu đề xuất

| Thao tác/dữ liệu | Khách | Chủ nội dung |
|---|---|---|
| Đọc bản công khai | Có | Có |
| Đọc nháp, phiên bản, preview | Không | Có, theo phiên và quyền |
| Tạo/sửa/xuất bản nội dung | Không | Có |
| Đọc email quản trị/session/secret | Không | Chỉ phần tài khoản cần thiết; không trả secret |
| Đăng ký thành quản trị từ public | Không | Không mở; bootstrap qua quy trình riêng |

Kiểm quyền ở server cho UI, REST, Local API và media liên quan. Nhiều tác giả/role khác cần yêu cầu riêng.

## UC-11 Khám phá và biên tập theo không gian

Sơn giao triển khai26/11 và xác nhận một bài thuộc nhiều không gian. Home có ba lối vào, mỗi không gian có URL/giới thiệu/bài/dự án riêng. Người đọc lọc, tìm kiếm và phân trang trong ngữ cảnh đã chọn; vào chi tiết có đường quay lại cùng không gian và một canonical chuẩn. Không có nội dung thì hiện rỗng thật; không gian sai/chưa public trả404. Danh sách chung giữ cả nội dung chưa phân loại.

Owner sửa ba phần giới thiệu trong native CMS và gán nhiều Không gian trên bài/dự án. Save/reopen giữ lựa chọn; preview chỉ owner. Sửa phân loại hoặc giới thiệu trong nháp không đổi public đến khi publish. Khách không ghi hoặc đọc phiên bản/preview riêng. Cấu trúc và chuyển dữ liệu tại [phân tích cập nhật](../03-design/content-spaces-impact-20261126.md); không phát sinh tài khoản người đọc hoặc ba CMS.
