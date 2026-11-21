# Hướng dẫn làm việc với Son's Space

## Mục tiêu và nguồn chuẩn

Đọc README.md, docs/01-product/requirements.md, docs/05-agile/agile-plan.md và Product Backlog trước công việc mới. Sau đó đọc story/Sprint, ADR và source liên quan.

Bộ kế hoạch 2.0 thay thế 1.x. Git là nguồn chuẩn. Tài liệu nghiên cứu và bản xuất trong src không tự trở thành yêu cầu hoặc trạng thái hiện hành.

## Thực hiện công việc

- Gắn thay đổi với story/task hoặc yêu cầu rõ ràng của người dùng.
- Đọc source, xác định phụ thuộc và cách kiểm chứng trước khi sửa.
- Làm từng lát có thể dùng: UI/nội dung/lưu/đọc/quyền/kiểm tra cần tích hợp theo phạm vi story.
- Lựa chọn kỹ thuật vật chất chưa rõ đi qua task quyết định/ADR; không tự tạo quy tắc nghiệp vụ, schema, endpoint hoặc số liệu.
- Chưa rõ tiểu sử/cấp độ tuyển dụng không chặn task kỹ thuật độc lập.
- Chỉ một story đang triển khai cho một người; xử lý Verify trước khi mở thêm việc.

## Thay đổi yêu cầu

Theo docs/05-agile/change-control.md. Không tự commit nhiều tài liệu sau từng câu chat. Phân loại thông tin, xem tác động, đưa vào backlog và cập nhật một bộ thay đổi thống nhất khi có căn cứ.

Chỉ dẫn rõ của người dùng là căn cứ thực hiện trong phạm vi tương ứng; không thêm các lượt xin phép thường lệ. Quyết định chưa có căn cứ chỉ chặn phần phụ thuộc.

## Chất lượng và báo cáo

Áp dụng Definition of Done và quality-and-release. Test phần ảnh hưởng; mở rộng khi có rủi ro cụ thể, không mặc định test toàn bộ.

Không ghi PASS, Done, đã review, đã gửi liên hệ, đã lưu bền hoặc đã có phản hồi người dùng trước khi có bằng chứng. UI cần kiểm tra trực tiếp theo phạm vi; HTTP xanh không thay nghiệm thu UI.

Giữ nội dung thử có nhãn, thông tin cá nhân được duyệt, secret đúng nơi lưu. Giữ noindex của preview cho đến quyết định public launch.

## Bàn giao

Review diff, kiểm tra thích hợp, cập nhật bằng chứng/trạng thái và tài liệu thực sự chịu ảnh hưởng trong cùng đợt. Không sao chép tiến độ sang nhiều file. Không tự đổi quyền truy cập, kích hoạt dịch vụ trả phí hoặc thay production ngoài phạm vi được giao.
