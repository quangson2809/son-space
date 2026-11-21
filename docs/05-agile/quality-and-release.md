# Chất lượng và phát hành

## Tình trạng hiện tại

Có npm run check cho baseline static và báo cáo kiểm tra lúc nhập nguồn. Chưa có CI tự động hoặc bằng chứng preview từ repository mới. Các bước thiết lập nằm ở PW-02B; tài liệu này chưa tuyên bố chúng đã chạy.

## Kiểm tra theo phạm vi

| Phần thay đổi | Kiểm tra cần thiết |
|---|---|
| Lưu/đọc nội dung | Tạo → lưu → tải lại → mở lại; dữ liệu và định dạng còn đúng |
| Soạn thảo | Bộ định dạng đã chọn, dán nội dung đại diện, liên kết, dữ liệu không hỗ trợ |
| Xuất bản/sửa | Trang đọc và danh sách/tìm kiếm đúng phiên bản; phản hồi theo kết quả thật |
| Quyền biên tập | Người chưa được phép không ghi hoặc đọc nháp bằng URL/API trực tiếp |
| Hình/video | Đường dẫn hợp lệ, tải chậm/lỗi, bố cục và cách đọc/xem trên mobile |
| UI chung | Điều hướng, focus, bàn phím/chạm, theme/reduced motion liên quan |
| URL và chia sẻ | URL trực tiếp, metadata của nội dung công khai, link cũ nếu bị đổi |
| Triển khai/dữ liệu | Build/preview, smoke luồng liên quan, backup/restore theo thay đổi |

Không mặc định chạy toàn bộ kiểm tra sau mọi chỉnh sửa. Mở rộng khi có thay đổi nền tảng chung, lỗi mới hoặc phạm vi ảnh hưởng chưa được giải quyết.

## Luồng tích hợp dự kiến

Story → thay đổi trên nhánh công việc → review diff → kiểm tra tự động phù hợp → preview → kiểm chứng story → tích hợp → smoke → ghi bằng chứng.

PW-02B thiết lập CI tối thiểu dựa trên lệnh hiện có. Khi kiến trúc thay đổi, kiểm tra phải phản ánh hệ thống mới; không giữ assertion baseline 13 trang làm tiêu chuẩn cho mọi phiên bản tương lai.

## Điều kiện ra mắt R1

- Luồng soạn/định dạng/lưu/xuất bản/đọc và sửa nội dung hoạt động theo phương án đã chọn.
- Có nội dung thật được Sơn duyệt để giới thiệu hồ sơ/dự án và kiểm chứng luồng đọc.
- Video được chia sẻ theo phương án đã chọn, có trường hợp xem thực tế để kiểm tra.
- Nháp/quyền ghi không bị lộ, dữ liệu được lưu bền và có cách sao lưu/khôi phục.
- Đã thao tác UI trên desktop/mobile và kiểm tra những chế độ liên quan.
- Không còn lỗi cản trở hành trình hoặc lỗi an toàn dữ liệu chưa được xử lý.
- Có baseline hiệu năng và ghi nhận vấn đề; không tự đặt điểm hoặc số đo giả.
- Kênh kết nối và thông tin công khai được Sơn xác nhận.
- Sơn quyết định việc mở index; HTML, header và robots đồng bộ theo quyết định đó.
- Xác định phiên bản chạy, cách triển khai lại và người xử lý sự cố.

Các mốc nhỏ vẫn có thể release nội bộ/preview trước khi đạt cổng public launch.

## Khôi phục

Phân biệt rollback mã ứng dụng và khôi phục nội dung. Nếu dữ liệu nằm ngoài Git, phải có cơ chế backup/export và thử phục hồi ở môi trường phù hợp. Không giả định rollback deployment tự phục hồi dữ liệu đã sửa.

## Mẫu bằng chứng release

Release ID; commit; phiên bản dữ liệu/config; môi trường; story trong phạm vi; kiểm tra đã chạy; hạn chế; quyết định index; thao tác khôi phục; kết quả smoke; đầu mối vận hành.

Không tự tạo tài nguyên trả phí, mua domain hoặc thay đổi quyền truy cập chỉ vì nằm trong kế hoạch.
