# ADR 0003 Cơ chế biên tập và nội dung tách giao diện

Trạng thái: yêu cầu đã xác nhận; giải pháp chờ kết quả PW-15. Cập nhật theo kế hoạch 2.0 ngày 21/11/2026.

## Bối cảnh

Bản phác thảo chứa nội dung bài trong HTML. Sơn yêu cầu cơ chế tạo/định dạng để không sửa HTML/CSS từng bài. Giữ baseline ở ADR 0002 là quyết định phục hồi, không phải lựa chọn nền tảng dài hạn.

## Điều cần đáp ứng

Một lát có thể dùng từ soạn/định dạng đến lưu bền và render, sau đó xuất bản/sửa cho người đọc. Tách dữ liệu, giao diện và quyền/trạng thái phù hợp. Chưa chọn editor, CMS, nơi lưu, provider, schema hoặc API.

## Việc phải thực hiện để quyết định

PW-15 so sánh phương án bằng thao tác thực tế và các tiêu chí tại D-06. Người phát triển chuẩn bị bằng chứng/đánh đổi, Sơn xác nhận trải nghiệm và chi phí thuộc thẩm quyền.

Có thể dùng trình trực quan hoặc cơ chế tệp nội dung phù hợp; chọn bằng kết quả, không bằng việc hỏi tên công nghệ rồi chốt ngay.

## Bản ghi khi chốt

Phương án; bộ định dạng lát đầu; mẫu dữ liệu cần render; đường lưu/quyền; preview/xuất bản; backup/export; chi phí/vận hành; kế hoạch tích hợp và kiểm tra; hạn chế; khi xem lại.

Không mở task tích hợp phụ thuộc trước khi có quyết định tương ứng. Các task nghiên cứu/môi trường/fixture độc lập vẫn làm được.

Liên quan: [yêu cầu biên tập](../../01-product/content-authoring.md), [PW-15 và story liên quan](../../05-agile/product-backlog.md), [decision register](../../05-agile/decision-register.md).
