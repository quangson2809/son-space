# Rà soát R1 trước PW-15

Ngày 21/11/2026. Đầu vào: main tại `6d0aa0f3e1e8d6c2857b93fed5e311d10e4baf65`, requirements/use cases, màn hình, data/API và chỉ dẫn thực hiện năm bước của Sơn. Làm rõ baseline SDLC 3.0, không tự mở rộng R1 hoặc kích hoạt Sprint.

## Phạm vi và thứ tự đề nghị

| Mảng | Nhu cầu đã xác nhận | Làm trước để kiểm chứng | Làm tiếp trong R1 đề xuất | Làm sau / điểm cần quyết định |
|---|---|---|---|---|
| Hồ sơ | REQ-01/05: giới thiệu Sơn, hướng phần mềm và góc nhìn | Template với fixture có nhãn | Nội dung thật đã duyệt, dẫn tới dự án/bài/kết nối | D-04: chức danh, ảnh/CV, thông tin public; không tự nhận cấp độ/chứng nhận |
| Dự án | REQ-04: dự án đã làm và đang làm | Mẫu case study: bối cảnh, vai trò, quyết định, bằng chứng, giới hạn | Danh sách/chi tiết từ dữ liệu; trạng thái đúng nguồn | D-04: đóng góp/quyền công khai; không tạo số liệu thành tích |
| Bài viết | REQ-02/06: viết/định dạng/chia sẻ không sửa HTML | PW-15: bài mẫu qua toàn bộ luồng biên tập | S01 nháp riêng tư; lát tiếp xuất bản/cập nhật/list/search | Editor do Sơn thử; taxonomy/series khi có kho thật |
| Video | REQ-03: chia sẻ video | Xác định vị trí trong bài và fallback | Link hoặc nhúng từ nguồn được chọn | D-19; D-21 nếu có file riêng tư; không tự xây streaming |
| Kết nối | Tầm nhìn, REQ-01/05; chưa xác nhận kênh cụ thể | Thiết kế đường mở kênh có nhãn đúng hành động | Kênh Sơn chọn và kiểm chứng | D-05/D-04; form máy chủ chỉ khi cần |
| Quản trị | REQ-06: cơ chế tạo/định dạng; nháp/quyền/preview là thiết kế đề xuất | CMS chuẩn, owner thử được tạo riêng; DB, mở lại, preview, publish mẫu, export/restore | Một chủ nội dung, không đăng ký admin public; sửa nháp giữ public cũ | D-06; nhiều tác giả/autosave/hẹn giờ/xóa/retention chưa chọn |

Thứ tự phụ thuộc: **làm rõ luồng → PW-15 → chọn nền/lập Sprint nháp riêng tư → xuất bản/tìm thấy → hồ sơ/dự án/video/kết nối → cổng ra mắt**. Chuẩn bị nội dung thật có thể đi song song, chưa mặc định được duyệt. Now/Next/Later và story status chỉ giữ tại [backlog](../05-agile/product-backlog.md).

## Phân loại điều chưa rõ

| Loại | Vấn đề | Cách xử lý |
|---|---|---|
| Tự tìm được | Rules/source, CMS/DB hiện có, phiên bản/hành vi draft/API | Đọc nguồn/tài liệu chính thức, cài và chạy bài thử |
| Có thể đảo ngược | Thư mục spike riêng, fixture bài chữ, đọc trực tiếp chưa cache, bootstrap local | Dùng trong spike; không tự thành quyết định production |
| Material | Thao tác editor có phù hợp Sơn; ngân sách/provider; media/video/xóa; capacity/ngày Sprint | Decision register; chỉ chặn phần phụ thuộc |

## Ranh giới đợt này

Đầu ra: rà soát này; [đặc tả biên tập](content-authoring.md); đối chiếu màn hình/dữ liệu/công nghệ; source/kết quả PW-15; S01 theo kết quả thử. Fixture không phải nội dung thật; spike không thay nghiệm thu PW-16A/B/C hoặc R1. Không đổi root deployment prototype.

Quyết định mở ở [decision register](../05-agile/decision-register.md); stack ở [ADR 0003](../04-architecture/adr/0003-content-authoring.md); hành vi/lỗi/quyền gốc ở [use cases](use-cases.md); mapping chuẩn ở [traceability](../05-agile/traceability.json).
