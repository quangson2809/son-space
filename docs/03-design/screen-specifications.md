# Đặc tả màn hình R1 đề xuất

Màn hình là đầu vào triển khai, chưa phải UI đã nghiệm thu. [Wireframe](wireframes.svg) minh họa UI-01, UI-05 và UI-03; các nhãn mô tả không phải dữ liệu cá nhân đã được Sơn duyệt.

## Danh mục và bố cục

| ID | Màn hình | Nội dung/điều khiển chính | Trạng thái cần làm | Liên quan |
|---|---|---|---|---|
| UI-01 | Trang chủ / | Header; giới thiệu ngắn; dự án nổi bật; nội dung gần đây; góc cá nhân; kết nối | Chưa có bài/dự án, menu mobile, dark/reduced motion nếu bật | FR-01/02, UC-01 |
| UI-02 | Danh sách bài /bai-viet | Tiêu đề; tìm kiếm; lọc khi có taxonomy; kết quả dạng hàng; phân trang khi cần | Đang tải, rỗng ban đầu, không kết quả, lỗi/thử lại | FR-08, UC-02 |
| UI-03 | Trang bài /bai-viet/:slug | Tiêu đề, tóm tắt, tác giả/ngày theo dữ liệu; body; mục lục nếu đủ dài; nguồn; nội dung liên quan | 404, media lỗi, code dài, preview riêng tư | FR-05/07/09 |
| UI-04 | Danh sách quản trị /admin | CMS shell; mục bài/dự án/hồ sơ; tạo mới; danh sách có trạng thái và sửa gần nhất | Chưa đăng nhập, hết phiên, rỗng, lỗi nguồn | FR-03/11 |
| UI-05 | Editor quản trị | Tiêu đề; tóm tắt; vùng rich text; slug; trạng thái; lưu nháp; preview; publish | Chưa lưu, đang lưu, lưu thành công, lỗi lưu/validation, hết phiên | FR-03/04/05/06 |
| UI-06 | Danh sách/chi tiết dự án | Bối cảnh, trạng thái, vai trò, quyết định, hình/demo/nguồn, giới hạn và kết quả có bằng chứng | Đang làm, chưa có số đo, link không công khai | FR-02, UC-01/06 |
| UI-08 | Ba không gian /khong-gian và /khong-gian/:slug | Giới thiệu riêng, chuyển không gian, dự án/bài phù hợp, đường kết nối; bộ lọc trong danh sách chung | Nội dung rỗng, không gian sai/chưa public, preview riêng, mobile/phím | FR-15, UC-11 |
| UI-07 | Giới thiệu và kết nối | Nội dung đã duyệt, chủ đề quan tâm, kênh cho phép công khai | Chưa chọn kênh: preview có nhãn; production không có CTA giả | FR-01/10, UC-07 |

Video được tích hợp trong bài/nội dung theo D-19; chưa tự thêm thư viện video hoặc một menu mới. Góc riêng nhiều tương tác là PW-17 Later.

## UI-05 Chi tiết tương tác editor

| Vùng | Thiết kế đề xuất | Kiểm tra |
|---|---|---|
| Tiêu đề/tóm tắt | Nhãn riêng, lỗi gắn trường; nháp có thể chưa đầy đủ | Nháp lưu chưa đủ trường; publish thiếu trường bị từ chối |
| Toolbar | Chỉ các định dạng được chốt sau spike, dùng khả năng CMS | Bàn phím, focus, kết quả renderer tương đương |
| Nội dung | Cấu trúc rich text; không cho nhập script/HTML tùy ý | Paste nội dung, link nguy hiểm, block không hỗ trợ |
| Slug | Gợi ý khi tạo, server kiểm duy nhất; khóa quy trình đổi sau công khai | Trùng slug, thao tác sửa bài đã publish |
| Lưu nháp | Tách rõ nút publish; báo trạng thái theo kết quả server | Mạng lỗi/hết phiên không mất nội dung đang nhập |
| Preview | Dùng bản lưu gần nhất, nhãn “Xem trước riêng tư” | Khách không xem được URL/API |
| Publish | Hành động có chủ đích, chỉ có khi được cấp quyền | Người ngoài gọi thẳng; dữ liệu không hợp lệ; cập nhật bản public |
| Rời trang | Cảnh báo nội dung chưa lưu khi khả thi | Back/đóng tab, thử thực tế trên môi trường được hỗ trợ |

Không thiết kế một editor mới từ đầu nếu CMS đáp ứng. Bố cục trong wireframe biểu đạt nhiệm vụ, cho phép dùng Admin UI chuẩn thay vì custom toàn bộ.

## UI-04/UI-05 Đầu vào từ nhiều nguồn

Bổ sung thiết kế đề xuất sau xác nhận A/B/C ngày 22/11/2026. Không coi wireframe cũ đã thể hiện đầy đủ chức năng import.

| Luồng | Điều khiển/dữ liệu vào dự kiến | Trạng thái/kết quả cần thể hiện |
|---|---|---|
| Viết/dán | Editor hiện có, nhận clipboard theo bộ hỗ trợ | Nội dung được chuẩn hóa, phần không hỗ trợ theo policy; sửa/lưu/preview như bài viết trực tiếp |
| Nhập Word | Chọn file .docx, thao tác nhập có nhãn rõ | Kiểm file, đang xử lý, lỗi, kết quả chuyển đổi/cảnh báo và rà soát trước lưu |
| Nhập nguồn ngoài | Notion trước: page ID/link hỗ trợ, trạng thái quyền Read content của kết nối nội bộ | Chưa cấp quyền, đang lấy, lỗi nguồn/quyền, kết quả/cảnh báo và lưu thành nháp mới |

Theo [ADR 0004](../04-architecture/adr/0004-content-import.md), đặt lối nhập từ danh sách quản trị và tạo nháp mới sau khi rà soát/chọn lưu. Không có ghép/ghi đè tự động vào bài đang soạn/public; nhập lại thành một nháp mới. Thao tác chuyển đổi không được báo là đã lưu hoặc đã xuất bản.

FR-03/13/14, UC-03/09/10 và T-14/15/16 nối vào UI-04/UI-05. Notion và baseline kỹ thuật đã được chọn cho thiết kế, nhưng chưa có integration/UI chạy thật; không mô phỏng thành nút “kết nối thành công” giả. Bảng đơn giản cần UI/renderer được kiểm chứng, không mặc định feature bảng thử nghiệm đã đủ dùng.

## UI-03 Trang đọc

Cột nội dung khoảng 65–75 ký tự, thứ tự heading hợp lý, code được cuộn riêng. Mục lục là nâng cấp khi bài cần, không bắt buộc mọi bài. Ảnh có kích thước/alt, video tải theo chủ đích và có nguồn thay thế. Link liên quan dựa trên dữ liệu thật, không bịa danh sách bài.

Public không nhận body nháp hoặc email/tài khoản admin. Preview dùng đúng renderer nhưng có banner, không public cache. Khi nháp có sửa chưa publish, người ngoài vẫn thấy bản cũ.

## Nghiệm thu thiết kế và nội dung

Kiểm tra với nội dung tiếng Việt dài/ngắn, link/dự án đang làm, bài có code và lỗi lưu. Sơn duyệt thao tác editor và thông tin cá nhân; người phát triển kiểm trạng thái, responsive và quyền.

Ảnh chân dung, CV, tên chức danh, số kinh nghiệm, số khách hàng và thành tích không được tự điền từ mẫu. Template có thể triển khai bằng fixture có nhãn; fixture không tự đi vào production.

## UI-07 Kết nối — cập nhật26/11

Sơn chọn form nhận yêu cầu trong CMS. Bố cục theo [nghiên cứu Contact](../02-research/contact-inbox-layout-20261126.md): headline lớn, form hàng01–05, thông tin thật/ảnh bên cạnh. Tên/email/chủ đề/lời nhắn required, tổ chức optional. Field error/pending/success/failure phản ánh server; lỗi giữ input, success sau lưu mới thay form. Owner xem Hộp thư liên hệ trong UI-04 native Admin và đánh dấu Đã xử lý; không có danh sách lời nhắn công khai. Reduced-motion và khung hẹp giữ chức năng.

## UI-01/UI-02 — cập nhật bài viết và video26/11

Mục bên dưới mô tả phiên bản cũ. Yêu cầu mới nhất chuyển sang Videos độc lập, chọn nguồn qua YouTube API; bài/video có phân trang riêng. Trang đọc có header giữa, mục lục tự sinh và video liên quan qua relationship. Xem [thiết kế hiện hành](../02-research/youtube-library-20261126.md).

Theo [nghiên cứu Wecommit và nền lá](../02-research/falling-leaves-resources-20261126.md), UI-02 dùng bài nổi bật/lưới thẻ thay các hàng chữ; giữ tìm kiếm, Không gian và phân trang. Thanh Bài viết/Video bám cuộn trong trang; video nhận từ link YouTube hợp lệ trong body bài đã publish và đi cùng bộ kết quả/trang hiện tại. Trình phát chỉ tải sau click, có nguồn thay thế/bài đi cùng và trạng thái rỗng. Không thêm kho video hoặc dữ liệu kênh. UI-01 tái dùng thẻ bài; chỉ hiện video khi có nguồn thật. Ảnh bìa hiện là đồ họa SVG trang trí vì schema chưa có ảnh bìa. Mobile về một cột; article/editor/private preview không có lá bay.
