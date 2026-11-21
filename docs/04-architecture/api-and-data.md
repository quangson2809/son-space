# API và dữ liệu

## Hiện có

- HTML, CSS, JavaScript và tài nguyên tĩnh.
- search-index.json là dữ liệu chỉ mục nội dung, không phải API nghiệp vụ.
- SOURCE.json là bản xuất nguồn lịch sử của phác thảo.
- Chưa có endpoint gửi liên hệ, tài khoản người đọc hoặc cơ sở dữ liệu nghiệp vụ trong nguồn phục hồi.

Không suy ra API từ form giao diện.

## Trước khi thêm API

Làm rõ hành động cần máy chủ, đầu vào tối thiểu, validation, phản hồi, lỗi, cách phục hồi và thông tin cần lưu. Kênh liên hệ, người nhận, provider và ngân sách phải được xác nhận trước phần phụ thuộc.

## Trước khi lưu dữ liệu

Chỉ rõ mục đích, người được truy cập, thời gian giữ, cách xóa và trách nhiệm vận hành. Chưa tạo schema hoặc hợp đồng API giả định.

Quyết định được ghi bằng [ADR](adr/README.md) và liên kết tới story tương ứng.

## Nội dung bài viết

Yêu cầu mới là tạo và định dạng bài mà không sửa HTML/CSS. Dữ liệu nội dung cần được quản lý riêng với giao diện; cách biểu diễn phần thân phụ thuộc lựa chọn trình soạn.

Chưa chọn tệp nội dung hay CMS/database, chưa thiết kế endpoint hoặc schema bài viết. Quyền chỉnh sửa, cách nháp/xuất bản và xử lý media cần làm rõ cùng giải pháp. Xem [ADR 0003](adr/0003-content-authoring.md).
