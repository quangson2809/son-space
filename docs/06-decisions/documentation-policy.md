# Quản lý baseline và tài liệu

Nguồn chuẩn là repository quangson2809/son-space. Baseline hiện hành: SDLC 3.0. Mục lục docs/README.md chỉ ra nơi giữ từng loại thông tin; không sao chép cùng trạng thái sang nhiều file.

## Quyền sở hữu thông tin

[Project rules](project-rules.md) là danh mục quy tắc làm việc có mã, phạm vi và cách kiểm; [AGENTS](../../AGENTS.md) là điểm vào bắt buộc. Các tài liệu chuyên môn dưới đây giữ chi tiết tương ứng; không sao chép toàn bộ quy định sang bộ rules thứ hai.

Requirements giữ nhu cầu đã xác nhận và đặc tả đề xuất có nhãn. Use case giữ hành vi/lỗi/quyền. Screen/architecture/data giữ thiết kế, ADR giữ lựa chọn và căn cứ. Product Backlog giữ thứ tự/trạng thái; Sprint file giữ Goal/task. Test strategy/traceability giữ test intent; delivery register giữ kết quả chạy theo phiên bản.

Traceability JSON là mapping chuẩn; không tự tạo bảng mapping khác không đồng bộ. npm run check:plan kiểm ID/liên kết/phụ thuộc, không xác nhận tính đúng của yêu cầu hay việc đã triển khai.

## Thay đổi có căn cứ

Theo change control. Người dùng giao rõ là căn cứ thực hiện trong phạm vi; không thêm xác nhận thường lệ. Phân loại làm rõ/đổi scope/quyết định kỹ thuật/lỗi/ý tưởng trước khi cập nhật một bộ thay đổi nhất quán.

Không commit nhiều tài liệu sau mỗi câu chat. Chỉ cập nhật phần chịu tác động, nối tới nguồn thay vì lặp nội dung. Khi đổi stack/schema/luồng, sửa thiết kế, source, test và hướng dẫn trong cùng PR phù hợp.

## Trạng thái và bằng chứng

Phân biệt Confirmed need / Proposed design / Accepted decision / Implemented / Verified / User accepted. Có Proposed design không có nghĩa đã được Sơn duyệt. Báo cáo test chỉ ghi PASS sau khi chạy; CI/browser/UAT/deploy/restore cần bằng chứng riêng.

Không sửa báo cáo lịch sử thành kết quả mới. Review hoặc Done có tiêu chí và nguồn bằng chứng; không tự ghi người khác đã tham gia.

## Lịch sử và tài nguyên

SDLC 3.0 thay thế phần điều hành 1.x/2.0. Dùng Git để xem bản trước, không chạy hai kế hoạch song song. Nghiên cứu cũ giữ nguồn/ngày/giới hạn; src/KE_HOACH.md, VERIFICATION.md, SOURCE.json là snapshot prototype.

Source prototype giữ để đối chiếu cho đến khi thay nền có kiểm chứng. DB và media không được coi là đã backup chỉ vì source nằm trong Git. Không đưa credential, dữ liệu chưa được phép công khai hoặc tài sản tham khảo chưa có quyền vào repository.
