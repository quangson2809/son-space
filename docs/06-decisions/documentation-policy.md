# Quản lý tài liệu và baseline

Nguồn chuẩn: repository quangson2809/son-space. README dẫn tới sản phẩm, kiến trúc và bộ kế hoạch hiện hành.

## Một nguồn cho mỗi trách nhiệm

- Yêu cầu đã xác nhận: docs/01-product/requirements.md.
- Công việc, thứ tự và trạng thái story: docs/05-agile/product-backlog.md.
- Sprint Goal/task: file Sprint tương ứng.
- Chất lượng chung: Definition of Done.
- Quyết định kỹ thuật: ADR; trạng thái phụ thuộc cần điều hành: decision register.
- Kết quả kiểm chứng: delivery register và báo cáo gắn phiên bản.

Không sao chép một bảng tiến độ sang nhiều tài liệu. Bản nghiên cứu và báo cáo lịch sử giữ ngày, nguồn và giới hạn; không tự coi là trạng thái sản phẩm hiện hành.

## Từ trao đổi đến thay đổi

Dùng [change control](../05-agile/change-control.md). Ghi nhận và phân loại thông tin, đánh giá tác động, rồi cập nhật một bộ thay đổi có ý nghĩa. Không tự sửa/commit nhiều tài liệu sau từng câu chat.

Việc người dùng giao rõ là căn cứ thực hiện trong phạm vi được giao; không xin lại quyền cho các thao tác thường lệ đã được cho phép. Quyết định vật chất chưa rõ chỉ chặn phần phụ thuộc.

## Một lần bàn giao

Chỉ sửa tài liệu chịu ảnh hưởng, liên kết tới nguồn thay vì lặp nội dung. Review tính nhất quán, đường dẫn và trạng thái; ghi changelog cho thay đổi có ý nghĩa.

Không cập nhật PASS/Done/lịch giao hoặc người đã duyệt khi chưa có bằng chứng. Phân biệt yêu cầu, phương án và kết quả thực hiện.

## Lịch sử

Bộ kế hoạch 1.x được thay thế bởi 2.0. Dùng Git để xem mốc trước; không vận hành hai bộ kế hoạch song song. Các tệp KE_HOACH.md/VERIFICATION.md/SOURCE.json trong src thuộc bản xuất nguồn cũ, không là kế hoạch hiện hành.

## Tài nguyên

Tài nguyên lớn có thể lưu bên ngoài với link ổn định. Không đưa credential, token hoặc dữ liệu chưa được phép công khai vào Git. Quyền truy cập repository và tài nguyên chỉ đổi trong phạm vi người dùng yêu cầu.
