# Đặc tả thao tác biên tập cho lát đầu

Ngày 21/11/2026. Nhu cầu xác nhận là REQ-06: tạo/định dạng bài không sửa HTML/CSS. Dưới đây cụ thể hóa FR-03/04/05/06/11 và UC-03/04/05 để thử PW-15; chưa phải thiết kế được Sơn nghiệm thu. [Use cases](use-cases.md) giữ hành trình/quyền gốc; không thêm auth/editor riêng.

## Dữ liệu nhập

| Dữ liệu | Lưu nháp | Xuất bản mẫu để kiểm chứng | Ranh giới |
|---|---|---|---|
| title | Có thể chưa hoàn chỉnh | Văn bản có nội dung sau trim | Post; validation server |
| excerpt | Có thể trống | Văn bản có nội dung sau trim | Post |
| slug | Có thể chưa có; khi có phải hợp lệ/duy nhất | Slug đường dẫn duy nhất, giữ sau public đầu | Server/DB; D-22 nếu đổi |
| body | Rich text JSON, có thể chưa có nội dung | Có nội dung; chỉ node renderer hỗ trợ | Không lưu HTML toàn trang |
| Trạng thái/ngày | Không tin cờ client để cấp quyền | Mốc public do server đặt | CMS drafts/versions |
| ID/phiên bản/phiên | CMS cấp và kiểm | Không cấp quyền qua ID | Auth/access CMS |

Bộ định dạng thử: đoạn, H2/H3, đậm/nghiêng, link, danh sách, trích dẫn và code có ngôn ngữ. Bài chữ chưa có upload/nhúng: D-21/D-19 trước phần đó. Font/màu tùy ý, HTML, autosave và hẹn giờ chưa được chọn.

## Đặc tả từng thao tác

| Thao tác / đầu vào | Xử lý | Kết quả | Lỗi/phục hồi | Quyền / căn cứ |
|---|---|---|---|---|
| Tạo: mở quản trị, chọn bài mới | CMS xác thực, mở form chưa lưu | Editor trống, lưu nháp/publish riêng | Hết phiên: login; nguồn lỗi: thông báo, không tạo ID giả | Chủ nội dung; UC-03 |
| Định dạng: nhập/paste, toolbar/phím | Editor tạo JSON chỉ với bộ renderer hỗ trợ | Heading/marks/link/list/quote/code trong vùng soạn; chưa coi đã lưu | Link/node không hỗ trợ bị từ chối hoặc render an toàn; không chạy script | Chủ nội dung; UC-03, T-05/06 |
| Lưu: gửi bản soạn và phiên | Server kiểm quyền/cấu trúc/ràng buộc nháp, ghi DB/versions | Chỉ báo lưu sau response thành công, ID/mốc lưu server | Mạng/DB lỗi: giữ nhập trên trang, báo chưa lưu/thử lại; hết phiên: không ghi; validation: lỗi theo trường | Chủ nội dung; UC-03, T-01/02/03 |
| Mở lại: chọn ID, kể cả phiên mới | Xác thực, đọc nháp mới nhất từ kho | Giữ nội dung/định dạng lần lưu thành công, qua restart | Không tồn tại: not found; DB lỗi: thử lại; hết phiên: login; không âm thầm ghi đè bản mới hơn | Chủ nội dung; UC-03, T-01 |
| Preview: chọn bản đã lưu | Kiểm phiên trước query draft, cùng renderer public, no-store/noindex | Banner riêng tư, dùng bản lưu gần nhất, không publish | Chưa lưu: nhãn bản gần nhất; chưa ID: yêu cầu lưu; khách/hết phiên: chặn không trả nháp | Chủ nội dung; UC-04, T-03/04 |
| Xuất bản: publish có chủ đích | Kiểm quyền/trường public/slug/cấu trúc, ghi published, server đặt mốc | Khách mở URL thấy đúng bản; list/metadata cùng bản public | Thiếu trường/slug trùng: từ chối/giữ nhập; DB lỗi: public cũ không đổi; nếu thêm cache sau cần lỗi đồng bộ riêng | Chủ ghi, khách chỉ đọc; UC-05, T-07 |
| Chỉnh sửa: mở public, sửa, lưu nháp hoặc publish | Lưu phiên bản nháp mới; public query vẫn đọc published; publish cập nhật mới thay public | Preview thấy V2; khách thấy V1 tới khi publish lại; lưu nháp không đổi ngày public | Lỗi lưu/publish không đổi public; spike chặn đổi slug sau public; xung đột nhiều phiên cần thử trước tích hợp | Chủ nội dung; UC-05, T-07 |

UI: chưa lưu → đang lưu → đã lưu hoặc lỗi. “Đã lưu” chỉ nói về response server thành công. Cảnh báo rời trang phụ thuộc trình duyệt; không hứa phục hồi phần chưa lưu qua crash. PW-15 ghi đúng lỗi đã thử trực tiếp và phần chưa thử.

## Đối chiếu thiết kế

| Luồng | Màn hình | Dữ liệu/ranh giới | Công nghệ cần chứng minh |
|---|---|---|---|
| Tạo/định dạng | UI-04 → UI-05 | title/excerpt/slug/body JSON | Admin CMS/Lexical, không custom editor thứ hai |
| Lưu/mở lại | UI-05 ↔ UI-04 | Post/versions trong DB | Draft write/read qua restart |
| Preview | UI-05 → UI-03 route riêng | Phiên + draft query server, không shared cache | Cùng renderer, khách bị chặn |
| Publish/sửa | UI-05 → UI-03, UI-02 ở lát tiếp | Published và newer draft tách; ngày public riêng | Versions + validation; query public không nhận draft flag tùy ý |
| Quyền/phục hồi | Quản trị/private route, công cụ vận hành | Owner/session riêng, export/restore mẫu | Auth/access chuẩn; Git không thay backup DB |

Đầu vào đủ cho spike bài chữ, chưa đủ chốt media/video/xóa/provider/capacity. Bố cục ở [screens](../03-design/screen-specifications.md); contract logic ở [data/API](../04-architecture/api-and-data.md); lựa chọn ở [technology stack](../04-architecture/technology-stack.md) và [ADR 0003](../04-architecture/adr/0003-content-authoring.md).

## Bài thử và phép kiểm

Source thực tế: [spikes/pw15](../../spikes/pw15/README.md). Kết quả chạy và giới hạn: [E-PW15-01](../05-agile/delivery-register.md). Bản thiết kế này không thay thế bằng chứng hoặc đánh giá thao tác của Sơn.

Fixture tiếng Việt có nhãn; bài nháp mới và bài public V1 có nháp sửa V2. Tạo → định dạng → lưu → rời phiên/mở lại → preview → publish V1 → lưu V2 → khách vẫn V1 → publish V2. Thử REST/Local API/preview/versions trái quyền, thiếu trường/slug trùng/link nguy hiểm, lỗi lưu và export/restore sang DB biệt lập.

Kết quả nằm ở delivery register. Sơn tự thao tác trước khi D-06 được chọn về trải nghiệm. Không suy ra sở thích từ test tự động; không nhập nội dung thật hoặc thuê dịch vụ để thử.
