# ADR 0004 — Nhập nội dung từ Notion, Word và clipboard

Ngày: 22/11/2026. **Accepted cho lựa chọn thiết kế theo ủy quyền của Sơn**; chức năng chưa Implemented/Verified. D-27/D-28 được giải ở mức thiết kế trong phạm vi dưới đây. Không chuyển ADR 0003 hoặc PW-15 sang Done/Accepted chỉ nhờ ADR này.

## Bối cảnh và quyền quyết định

Sơn đã xác nhận cả A: viết/dán, B: .docx, C: link/kết nối Notion/CMS, rồi giao “Nghiên cứu và quyết định đi”. Quyết định này dùng quyền được giao để chọn hướng tích hợp và mặc định chuyển đổi, không hỏi lại tên provider khi đã có đủ căn cứ chọn cho dự án.

[Nghiên cứu nguồn chính thức](../../02-research/content-input-research.md) ghi căn cứ và giới hạn. Chưa biết Sơn có workspace đủ quyền hay token; đó là điều kiện triển khai kết nối sau này, không phải bằng chứng đã có integration.

## Quyết định 1 — Notion trước cho nguồn C

- Chọn Notion API block, đọc một trang theo ID ổn định và quyền đã cấp. UI có thể nhận ID hoặc chuyển link hỗ trợ thành ID; link không nhận dạng được phải hướng dẫn lấy ID, không tự fetch URL tùy ý.
- Kết nối nội bộ của một workspace, cấp Read content và quyền trang cần nhập. Token chỉ ở server/secret store. Không yêu cầu quyền ghi hay đọc danh bạ để nhập bài.
- Dùng GET page metadata và GET block children có pagination/recursion cần thiết cho nội dung trang. Không tự nhập các trang con/database được liên kết thành nhiều bài hoặc quét workspace.
- Đặt mốc Notion-Version để thử là 2026-03-11 theo tài liệu hiện hành; SDK/package được khóa sau khi thử tương thích. Không dựa vào SDK default hoặc chữ latest.
- Tôn trọng 429/Retry-After và giới hạn tài nguyên. Không coi mọi lỗi 404 là một trang chắc chắn không tồn tại; có thể thiếu quyền.
- Chỉ đọc theo thao tác nhập của chủ nội dung. Không sync nền/hai chiều, webhook hoặc ghi ngược Notion.

Đã xem Markdown API hiện có nhưng chọn block API để kiểm soát ánh xạ/cảnh báo theo cấu trúc và asset. WordPress là ứng viên adapter sau khi có nguồn thật, chưa nhận làm provider thứ hai bắt buộc hoặc lập website WordPress mới.

## Quyết định 2 — Một luồng biên tập, một bản nháp mới

A/B/C dùng cùng mô hình nội dung của editor được chọn, cùng validation, quyền và renderer. Mỗi nguồn có bộ chuyển đổi nhỏ theo nhu cầu thực; không xây engine plugin/CMS tổng quát.

Nhập → kiểm/ánh xạ → rà soát nội dung và cảnh báo → người viết chọn lưu → **tạo bản nháp mới** → mở lại/preview → publish bằng hành động riêng.

- Import không tự publish, không ghi đè bài có sẵn.
- Nhập lại tạo một nháp mới; có thể nhận biết nguồn trùng và cảnh báo, không tự merge/xóa/thay bản public.
- Khi sửa bài đã công khai, lưu nháp giữ bản public cũ; chỉ thao tác publish cập nhật thay bản public. Đây là mặc định thiết kế được chọn theo ủy quyền, vẫn cần kiểm chứng CMS.
- Bản chuyển đổi trước khi chọn lưu không được gọi là dữ liệu đã lưu bền. Lưu thất bại phải giữ trạng thái lỗi đúng thực tế.

## Quyết định 3 — Giữ cấu trúc có nghĩa, không sao chép layout nguồn

Baseline kỹ thuật để thử:

| Thành phần | Phạm vi ban đầu | Chuyển đổi/phần không hỗ trợ |
|---|---|---|
| Văn bản/heading | Đoạn, H2/H3, đậm/nghiêng, link, danh sách, trích dẫn | Tiêu đề bài là H1 của template; heading nội dung ánh xạ về H2/H3 và thông báo nếu phải hạ cấp |
| Code | Inline code, code block có nhãn ngôn ngữ nếu nguồn có | Giữ nội dung, không thực thi code; highlight không là điều kiện đầu tiên |
| Bảng | Hàng/cột đơn giản, nội dung ô cơ bản, có header nếu nguồn có | Không hứa giữ ô gộp, công thức hoặc styling phức tạp; cảnh báo và để biên tập lại khi không ánh xạ đủ |
| Ảnh | Ảnh raster có tham chiếu media bền, alt/chú thích có sẵn | Không bịa alt/nguồn; ảnh chưa lấy/lưu được phải hiện cảnh báo/vị trí thiếu |
| Sơ đồ | Ảnh của sơ đồ | Không mở bộ vẽ/renderer sơ đồ hoặc thực thi mã nhúng trong lát đầu |
| Video | Tiêu đề/ngữ cảnh và link HTTPS nguồn | Chưa tự tạo streaming, upload video hoặc mọi iframe player; nhúng cụ thể là nâng cấp riêng |

Màu, font, bố cục Word/Notion không là nguồn style của website. Không hứa bảo toàn 100% source. Block chưa hỗ trợ có cảnh báo kèm vị trí/nguồn; giữ phần văn bản đọc được khi phù hợp, không âm thầm bỏ nội dung quan trọng.

Bảng được đưa vào tập thử vì bài tổng quan thị trường có thể cần trình bày so sánh; đây là lựa chọn thiết kế, không phải bịa dữ liệu thị trường. Nếu chọn Payload, dùng block bảng đơn giản của ứng dụng qua BlocksFeature/fields phù hợp; không phụ thuộc bắt buộc vào EXPERIMENTAL_TableFeature. UX và mapping bảng cần được thử trước khi chấp nhận nền ở ADR 0003.

## Quyết định 4 — Đường chuyển Word/clipboard

- Chọn Mammoth làm bộ chuyển .docx để kiểm chứng: cấu trúc ngữ nghĩa → HTML đã làm sạch → cấu trúc editor.
- Nội dung clipboard HTML cũng phải qua allowlist/normalization phù hợp trước khi đi vào editor; không lưu HTML thô làm nguồn trang.
- Không bật externalFileAccess cho converter, không đọc file hệ thống từ tài liệu. Giới hạn CPU/bộ nhớ/thời gian/file được xác định trong phép thử và cấu hình theo môi trường.
- Thư viện làm sạch và bộ phiên bản được khóa khi tích hợp; việc chọn Mammoth không có nghĩa đã cài hoặc đã kiểm converter production.
- File .docx và raw response nguồn chỉ dùng tạm cho lần chuyển đổi; không giữ kho file nguồn/raw JSON lâu dài mặc định. Dọn dữ liệu tạm của ứng dụng sau hoàn tất/hủy/lỗi theo vòng đời đã triển khai; không xóa file gốc trên thiết bị hoặc nguồn ngoài.

## Quyết định 5 — Media và thông tin nguồn

URL ảnh tạm của Notion không phải URL lưu lâu dài trong bài. Khi importer hỗ trợ ảnh, lấy bản được phép dùng sang storage bền của ứng dụng, giữ riêng tư khi còn nháp. Nếu storage chưa có thì đánh dấu media chưa nhập, không hotlink ảnh riêng tư hoặc nhận đã hoàn tất ảnh.

Media provider/chi phí chưa được chọn; D-21/D-08 vẫn mở phần tài nguyên/vận hành. Chính sách riêng tư và xử lý URL hết hạn trong ADR này là căn cứ thiết kế.

Bài nhập có thông tin nguồn tối thiểu: loại nguồn, ID/tham chiếu ổn định nếu có và mốc nhập. Metadata phục vụ biên tập nằm ngoài projection public mặc định; không lưu token hoặc URL ảnh tạm có chữ ký vào phần public/provenance. Shape dữ liệu/schema chính xác theo CMS được chốt ở PW-15.

## Thứ tự thực hiện

**A nền biên tập → B chuyển .docx → C Notion** là thứ tự kỹ thuật được chọn để tái dùng lưu/quyền/renderer. Có thể nghiên cứu hoặc kiểm converter bằng fixture độc lập trước đó.

Đây không phải cam kết ngày, không tự đưa cả ba vào S01, không thay quyết định giá trị/phạm vi R1 của Sơn. S01 tiếp tục Goal nháp riêng tư; test nhập tách vào PW-37/38/39 theo scope được chọn.

## Kiểm chứng bắt buộc khi triển khai

- T-14: clipboard an toàn, định dạng thuộc baseline giữ được qua lưu/mở lại/preview.
- T-15: .docx đại diện có văn bản, bảng và ảnh; cảnh báo phần phức tạp; lỗi/hủy không ghi đè dữ liệu.
- T-16: Notion có page quyền hợp lệ/không có quyền; đọc đủ pagination/children; hết hạn token/rate limit; unknown block; ảnh URL hết hạn; nhập lại không đổi public.
- T-03/T-07/T-10 theo phần quyền, bản public/nháp và phục hồi.
- Không có token/source thật thì test live Notion ghi NOT_RUN/BLOCKED, không tạo kết quả giả. Test fixture không thay live API, UI hay persistence.

## Đánh đổi, điều kiện xem lại

Lát đầu chưa đồng bộ source và có thể tạo nhiều nháp khi nhập lại; đổi lại không làm mất bản đang viết/public. Cần mapping bảng và media có kiểm chứng, không giả định thư viện làm mọi việc.

Xem lại khi có nguồn CMS thật ưu tiên hơn, quyền Notion không khả thi, kết quả thử editor/converter không đạt, hoặc nhu cầu sync/ghi đè/nhiều workspace xuất hiện. Các lựa chọn trả phí, quyền tài khoản và nội dung public không được mở rộng từ ủy quyền nghiên cứu này.
