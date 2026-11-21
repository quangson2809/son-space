# Kiến trúc và đường cơ sở triển khai

## Hiện trạng đã đối chiếu

Nguồn trong src là baseline HTML/CSS/JavaScript tĩnh. Nội dung bài nằm trực tiếp trong HTML; app.js xử lý tương tác và đọc search-index.json. Chưa có cơ chế soạn/lưu/xuất bản, API nghiệp vụ hoặc database trong gói này.

package.json có lệnh chạy local và kiểm tra tĩnh. Chưa có CI tự động hoặc bằng chứng triển khai lại từ repository. Bản Vercel trước đây vẫn là phác thảo noindex.

## Ranh giới cần hình thành để đáp ứng sản phẩm

| Trách nhiệm | Điều cần đạt | Quyết định thực hiện |
|---|---|---|
| Biên tập | Tạo và định dạng qua cơ chế riêng | PW-15/PW-16A |
| Lưu nội dung | Dữ liệu tồn tại qua phiên, mở lại và xuất được | PW-15/PW-16B/PW-21 |
| Quyền/trạng thái | Chỉ người được phép ghi; nháp không lộ ra dữ liệu public | PW-32 |
| Render | Trang đọc dùng cùng mẫu từ dữ liệu nội dung | PW-07 |
| Xuất bản và khám phá | Người xem nhận đúng nội dung đã công khai | PW-16C/PW-11/PW-22 |
| Vận hành | Preview, kiểm tra, deploy và phục hồi truy vết được | PW-02B/PW-21 |

Đây là trách nhiệm cần đáp ứng, chưa phải cấu trúc service, database hoặc schema đã chọn. Không suy ra cần microservice, tài khoản người đọc hoặc CMS tự viết.

## Điểm quyết định kỹ thuật

PW-15 thử một lát soạn/lưu/render, đối chiếu khả năng preview, quyền, export và chi phí rồi cập nhật ADR 0003. Chỉ thiết kế hợp đồng API/dữ liệu cụ thể cho phần chuẩn bị tích hợp sau quyết định đó.

Giữ phần giao diện/tài nguyên hiện có có ích; thay phần nhúng cứng nội dung theo lát chức năng. Không đổi toàn bộ stack chỉ để tổ chức lại thư mục, cũng không giữ baseline static làm lý do từ chối cơ chế nội dung đã được yêu cầu.

## Nguồn thao tác

src: baseline ứng dụng. scripts: công cụ local/kiểm tra hiện có. vercel.json: cấu hình nguồn, noindex. docs: yêu cầu, kiến trúc và điều hành.

Mỗi story phải cập nhật kiểm tra theo kiến trúc thực tế; assertion 13 trang trong baseline không phải tiêu chuẩn bất biến của sản phẩm.

Xem [API và dữ liệu](api-and-data.md), [ADR](adr/README.md), [kế hoạch](../05-agile/agile-plan.md), [nguồn gốc](source-provenance.md).
