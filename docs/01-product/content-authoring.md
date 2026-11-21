# Cơ chế tạo và định dạng bài viết

## Yêu cầu đã được xác nhận

Sơn muốn tạo và định dạng bài qua một cơ chế riêng, không sửa HTML/CSS cho từng bài. Nội dung cần được tách khỏi mẫu giao diện.

## Khoảng cách với source hiện tại

Bài mẫu và danh sách đang nằm trong HTML; tìm kiếm dùng search-index.json. Nguồn đã đối chiếu chưa có trình soạn hoặc luồng xuất bản. Phác thảo dùng để tái sử dụng giao diện và kiểm chứng, chưa đáp ứng yêu cầu này.

## Phạm vi thực hiện gần

[Kế hoạch 2.0](../05-agile/agile-plan.md) đặt luồng nội dung ở phần nền của phiên bản đầu:

- PW-15 kiểm chứng và chọn cách soạn/lưu/render.
- PW-16A tạo/định dạng.
- PW-16B lưu bền và mở lại nháp.
- PW-07 hiển thị/preview theo mẫu dùng chung.
- PW-32 quyền ghi và nội dung chưa công khai.
- PW-16C xuất bản/sửa, PW-11 đồng bộ danh sách/tìm kiếm.

Các tiêu chí, trạng thái và phạm vi thật nằm tại [Product Backlog](../05-agile/product-backlog.md), không duy trì một bảng chức năng cam kết khác ở đây.

## Cần quyết định qua PW-15

Cách soạn trực quan/Markdown/cơ chế khác; bộ định dạng tối thiểu; nơi quản lý và lưu; quyền biên tập; cách render, preview và xuất bản; backup/export; chi phí.

Dùng một bài đại diện để thử. Lát đầu có thể giới hạn định dạng; ảnh/video/code/bảng được chọn theo nội dung thật. Tự lưu, hẹn giờ, nhiều vai trò và lịch sử biên tập nâng cao không tự trở thành scope đầu.

## Nguyên tắc kỹ thuật

HTML/CSS vẫn là phần trình bày. Có HTML đầu ra không đồng nghĩa người viết phải sửa HTML. Nơi lưu có thể là CMS, tệp nội dung hoặc hệ thống phù hợp; không mặc định phải tự viết CMS hoặc database.

Xem [ADR 0003](../04-architecture/adr/0003-content-authoring.md) và [D-06](../05-agile/decision-register.md).
