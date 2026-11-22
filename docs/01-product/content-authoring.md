# Cơ chế biên tập và các nguồn nhập nội dung

Yêu cầu gốc REQ-06: tạo và định dạng bài mà không sửa HTML/CSS. Ngày 22/11/2026, Sơn chọn **cả A/B/C** về cách soạn/nhập; ghi nhận thêm REQ-08. Source prototype chưa có editor/import/persistence.

## Những gì được xác nhận và còn mở

| Nội dung | Trạng thái |
|---|---|
| Bài đại diện “Tổng quan thị trường IT” | Sơn đã chọn làm mẫu phân tích biên tập |
| A — Viết trực tiếp hoặc sao chép/dán từ Word/Notion/CMS | Nhu cầu đã xác nhận |
| B — Ngoài A, nhập file Word .docx | Nhu cầu đã xác nhận |
| C — Ngoài A, nhập qua liên kết hoặc kết nối Notion/CMS khác | Nhu cầu đã xác nhận; chưa chọn nguồn/protocol đầu tiên |
| Thành phần ảnh/code/bảng/sơ đồ/video | Chưa có lựa chọn cụ thể cho bài mẫu |
| Cả ba phải hoàn thành trong R1/S01 | Chưa được quyết định |
| Kết nối phải tự đồng bộ hoặc ghi ngược về nguồn | Chưa có yêu cầu |
| Cách sửa bài đã public | Giữ bản public cũ tới publish cập nhật vẫn là đề xuất, cần đánh giá thao tác |

Không cần viết báo cáo thị trường IT hoặc tạo số liệu thị trường để phân tích chức năng này. Mẫu kỹ thuật có nhãn chỉ phục vụ kiểm chứng.

## Luồng chung được đề xuất

Các nguồn nhập đều hướng đến một cấu trúc nội dung của editor, cùng mẫu đọc và cùng quyền lưu/xuất bản. Dùng khả năng framework/editor hoặc bộ chuyển đổi phù hợp; không tạo kho bài và renderer riêng cho mỗi nguồn.

| Nguồn | Đầu vào | Xử lý cần phân tích | Đầu ra đề xuất |
|---|---|---|---|
| A — Viết/dán | Thao tác gõ hoặc nội dung clipboard | Chuẩn hóa về bộ định dạng được chọn, loại markup/hành vi nguy hiểm, chỉ ra phần không hỗ trợ | Nội dung sửa tiếp được trong editor; đi qua luồng lưu/preview |
| B — Word | File .docx do chủ nội dung chọn | Kiểm quyền và file; chuyển đổi các cấu trúc thuộc scope; báo phần thiếu hoặc sai khác | Kết quả nhập để chủ nội dung rà soát trước lưu/publish |
| C — Nguồn ngoài | Link/định danh bài hoặc kết nối tới nguồn cụ thể | Kiểm quyền truy cập, lấy nội dung trong phạm vi đã chọn, ánh xạ cấu trúc và báo lỗi chuyển đổi | Kết quả nhập để biên tập tiếp bằng cùng editor |

Đề xuất đưa kết quả nhập vào bản nháp để rà soát, không tự public hoặc ghi đè bài đang có. Đây là thiết kế cần xác nhận tại D-28, chưa là hành vi do Sơn đã mô tả đầy đủ.

## A — Viết trực tiếp và dán

Mở editor → nhập/gõ hoặc dán → xem cấu trúc được giữ → sửa → lưu → rời phiên/mở lại → preview. Các kiểu được nhận phải có renderer tương ứng.

Không hứa giữ nguyên font, màu, bố cục trang in hoặc mọi định dạng của nguồn. Khi chưa hỗ trợ một cấu trúc quan trọng, phải có cách nhận biết/chỉnh lại theo chính sách đã chọn. Nội dung dán không được thực thi script.

Phần viết trực tiếp nằm trong PW-16A; PW-37 tách việc kiểm chứng dán từ nguồn ngoài. Việc editor có paste cơ bản không tự chứng minh đáp ứng nội dung Word/Notion đại diện.

## B — Nhập Word .docx

Chọn file → kiểm file/quyền → chuyển đổi → xem nội dung và cảnh báo → sửa/xác nhận lưu → preview. Kiểm file không chỉ dựa vào đuôi tên; giới hạn kích thước/tài nguyên và cách giữ/xóa file nguồn được xác định theo giải pháp, không tự đặt quota nghiệp vụ.

Lỗi cần đặc tả: file sai/hỏng, chuyển đổi thất bại, định dạng không hỗ trợ, media chưa chuyển được, hết phiên và lưu thất bại. Không được báo “nhập hoàn tất” khi nội dung bị mất mà không thông báo.

Ảnh nhúng, bảng, code, sơ đồ và video chỉ thuộc scope khi bộ thành phần/mapping được chọn. Chính sách media nháp ở D-21 vẫn áp dụng, không tự public file sau upload. Việc lưu file nguồn và nhập trùng/ghi đè là D-28.

## C — Nhập từ liên kết/kết nối Notion hoặc CMS

Chọn nguồn đã được hỗ trợ → cung cấp link/định danh hoặc cấp quyền phù hợp → đọc nội dung → ánh xạ → rà soát kết quả → lưu và tiếp tục biên tập.

D-27 phải xác định nguồn đầu tiên, bản public/private cần truy cập, cách cấp quyền và cách chọn bài. Không mặc định một URL bất kỳ đều nhập được; không tự thiết kế API của một CMS chưa được nêu tên.

Lỗi cần đặc tả: link không hỗ trợ, nguồn không tồn tại/không có quyền, credential hết hạn, nguồn tạm lỗi và block chưa ánh xạ được. Credential chỉ ở nơi phù hợp phía server; việc nhập không mặc định có quyền sửa/xóa nội dung nguồn.

Nhập một lần và đồng bộ liên tục/hai chiều là các hành vi khác nhau. Chưa có yêu cầu sync nền, ghi ngược hoặc nhập hàng loạt; không thêm vào phạm vi được xác nhận.

## Kiểm chứng và quyết định công nghệ

Payload/Lexical/Next.js vẫn là ứng viên Proposed. Không khẳng định CMS/editor có sẵn chức năng nhập .docx hoặc Notion/CMS khi chưa thử. [ADR 0003](../04-architecture/adr/0003-content-authoring.md) bổ sung tiêu chí tương thích nguồn nhập.

PW-15 vẫn thử trọn lát soạn/lưu/mở lại/preview/publish/quyền/export. Kiểm khả năng mở rộng/chuyển đổi là đầu vào chọn nền; các connector/import production được chia thành PW-37/38/39, không ép hoàn tất tất cả trước khi chọn S01.

T-14/T-15/T-16 là test intent mới, chưa được chạy. Tập thử cần chọn bộ thành phần, đối chiếu bản nguồn với kết quả chuyển đổi và ghi rõ phần được giữ/không hỗ trợ; không cam kết giống hệt mọi nguồn.

## Điểm cần chốt trước phần phụ thuộc

- D-27: nguồn Notion/CMS cụ thể, link hay kết nối, quyền truy cập và thứ tự triển khai.
- D-28: bộ định dạng cần giữ, hành vi với phần không hỗ trợ, tạo mới/nhập lại/ghi đè và cách giữ file nguồn.
- D-21/D-19: media/video nếu thuộc scope đã chọn.
- D-06: lựa chọn editor/CMS dựa trên bằng chứng; không coi việc xác nhận ba nguồn nhập là chấp nhận stack.
- D-02 và phạm vi R1: giải quyết trước Sprint/ra mắt tương ứng; chưa tự đổi S01/S02.

Kịch bản và quyền ở [use cases](use-cases.md); hợp đồng đề xuất ở [data/API](../04-architecture/api-and-data.md); trạng thái công việc ở backlog, kết quả thực hiện ở delivery register.
