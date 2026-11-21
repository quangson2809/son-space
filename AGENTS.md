# Hướng dẫn làm việc với Son's Space

## Nguồn chuẩn và đọc trước công việc

Baseline hiện hành: **SDLC 3.0**. Git là nguồn mã/tài liệu. Đọc README, docs/05-agile/sdlc-plan.md, requirements, use case, backlog và thiết kế/ADR liên quan trước code.

Source hiện tại là prototype tĩnh. Next.js/Payload/PostgreSQL là phương án đề xuất, không tự coi đã chốt hoặc đã cài. ADR Proposed chỉ được Accepted khi có căn cứ tương ứng. Không mở rộng bài viết mới bằng HTML hardcode.

## Thực hiện và quyết định

Gắn thay đổi với story/task hoặc yêu cầu rõ của người dùng. Đọc source và ràng buộc, thiết kế lát nhỏ, triển khai tích hợp, kiểm chứng và bàn giao. Không tự tạo nghiệp vụ, thành tích, schema/API hiện hữu hoặc acceptance đã được duyệt.

Phân biệt nhu cầu xác nhận, thiết kế đề xuất, quyết định material và bằng chứng. Quyết định chưa rõ chỉ chặn phần phụ thuộc; vẫn làm task độc lập. Chỉ dẫn rõ của người dùng là căn cứ hành động trong scope, không xin phép lại cho sửa đổi thường lệ.

Một người chỉ có một story In Progress; hoàn tất Verify trước mở thêm. Không coi số tài liệu, branch hoặc commit là Increment. Sprint chưa có người/lịch/capacity thì chưa Active.

## Chất lượng và thay đổi

Theo change control, DoD, test strategy và release gate. Cập nhật một bộ thay đổi nhất quán; không sửa nhiều tài liệu tự động sau từng câu chat. Trạng thái story chỉ ở Product Backlog; test intent ở test strategy/traceability; kết quả ở delivery register.

Chạy kiểm tra phần bị ảnh hưởng; mở rộng khi có rủi ro. Khi đổi nền phải đổi checker/config tương ứng; assert 13 HTML chỉ mô tả prototype, không là ràng buộc R1.

Không ghi PASS/Done/UAT/CI xanh/đã gửi/đã lưu bền/đã deploy khi chưa có bằng chứng. UI cần kiểm trực tiếp theo scope; HTTP không thay UI. Phân biệt người review thật với AI tự kiểm.

## Dữ liệu, triển khai và bàn giao

Giữ nhãn nội dung thử, không tự public thông tin cá nhân. Không đưa credential vào Git/client/log. Kiểm quyền ở server và mọi đường nháp/file. Noindex không thay auth.

Git lưu code/schema/tài liệu; DB/media cần backup/restore riêng. Không thay quyền repo, tạo dịch vụ trả phí hoặc đổi production ngoài phạm vi được giao.

Bàn giao gồm diff, commit/môi trường, kiểm tra và giới hạn thực tế. Giữ lịch sử cũ trong Git, không vận hành kế hoạch 1.x/2.0 song song với 3.0.
