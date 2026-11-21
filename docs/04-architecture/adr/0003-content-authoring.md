# ADR 0003 Tách nội dung và cơ chế biên tập

Ngày: 21/11/2026. Trạng thái: yêu cầu tạo/định dạng được Sơn xác nhận; phương án kỹ thuật chưa quyết định.

## Bối cảnh

Các bài mẫu hiện được viết trực tiếp trong HTML. Sơn yêu cầu có cơ chế tạo và định dạng bài viết mà không sửa HTML/CSS từng bài.

## Nguyên tắc cần đáp ứng

Tách phần soạn/lưu nội dung khỏi mẫu giao diện đọc bài. HTML/CSS vẫn là phần trình bày; việc có HTML đầu ra không đồng nghĩa Sơn phải biên tập bằng HTML.

## Phương án để lựa chọn

- Trình soạn trực quan đi cùng một cơ chế quản lý nội dung.
- Markdown hoặc tệp nội dung được xử lý thành trang từ mẫu chung.
- Cơ chế khác nếu đáp ứng thao tác Sơn thực sự muốn dùng.

Trình soạn thảo là cách nhập nội dung; CMS là một khả năng quản lý nội dung; cách lưu và tạo trang là quyết định riêng. Chưa chọn thư viện, provider, backend, database hoặc schema.

## Hệ quả với kế hoạch

Phải kiểm chứng cách tạo/định dạng/hiển thị bài trước khi nhân rộng kho nội dung. PW-15/PW-16 được đề xuất đưa vào refinement gần, cùng luồng đọc bài.

ADR 0002 giữ baseline static chỉ là quyết định phục hồi nguồn; không ngăn việc bổ sung cơ chế biên tập.

## Bằng chứng cần có trước khi chốt giải pháp

Sơn chọn được cách soạn phù hợp và thử một bài đại diện. Ghi rõ thao tác lưu/xuất bản, cách hiển thị, phần phải duy trì và giới hạn. Cần thiết kế quyền ghi và xử lý nội dung phù hợp với giải pháp được chọn.

Xem [yêu cầu biên tập](../../01-product/content-authoring.md).
