# Definition of Done

Áp dụng cho mỗi lát phần mềm; enabler tài liệu cần đầu ra được review và kiểm phù hợp, không được tính như Increment tính năng.

1. AC của phạm vi được chọn đáp ứng và liên kết tới yêu cầu/use case.
2. UI, logic, quyền và dữ liệu của lát đã tích hợp; không có nút giả hoặc giả lưu.
3. Test theo rủi ro đã chạy và có kết quả theo commit; test chưa chạy ghi rõ.
4. UI ảnh hưởng được kiểm trình duyệt/mobile/phím; lỗi/loading/rỗng/quyền xử lý phù hợp.
5. Dữ liệu/định dạng và quyền đọc/ghi đáp ứng; không lộ nháp, credential hoặc thông tin chưa được phép.
6. Source/config/schema/lockfile thay đổi cùng nhau khi cần; diff được review, không có lỗi chặn đã biết bị bỏ qua.
7. Preview hoặc môi trường kiểm chứng có thể tạo lại; CI/release chỉ ghi đạt khi có run thật.
8. Tài liệu liên quan và truy vết được cập nhật trong cùng thay đổi; không sao chép tiến độ sang nhiều nơi.
9. Bằng chứng/lệnh/giới hạn được bàn giao; người duyệt/người thử được ghi đúng thực tế.
10. Nếu phát hành: đạt release gate, có rollback/restore phù hợp; Done của story không tự cho phép public launch.

Có code, có màn hình, có README hoặc có bản thiết kế chưa đồng nghĩa Done. Nếu một story gồm phần private và public, phải chia phạm vi trước khi đánh Done phần nhỏ; không đánh cả story hoàn tất trong khi phần còn lại chưa triển khai.

DoD là quy tắc chất lượng của dự án, không phải mọi chức năng bắt buộc kiểm toàn hệ thống mỗi lần. Xem [test strategy](test-strategy.md) và [quality/release](quality-and-release.md).
