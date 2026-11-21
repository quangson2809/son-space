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
