# UI và design system

> Bản phác thảo hiện tại dùng styles.css; chưa có design system được nghiệm thu.


Đây là brief thiết kế mới để thử, không phải phép đo pixel hoặc kết luận audit giao diện hiện tại của bốn nguồn.

- Dùng một hệ thống typography hỗ trợ tiếng Việt, khoảng cách và điều khiển thống nhất trên mọi khu vực.

- Portfolio ưu tiên ảnh/demonstration, phân cấp rõ và khoảng thở; phần giải thích kỹ thuật có thể mở sâu hơn.

- Bài viết ưu tiên độ đọc, chiều rộng cột vừa, chú thích ảnh và trạng thái mã nguồn dễ thao tác.

- Góc cá nhân có thể thay nhịp bằng minh họa/đồ vật, nhưng vẫn dùng cùng nút, nhãn, focus và điều hướng.

- Màu sắc hiện có của phác thảo là một giả thuyết thiết kế; không có bằng chứng cần đổi palette chỉ vì thêm Wecommit vào nhóm tham chiếu.

- Ảnh chân dung, hình dự án và lời giới thiệu thật cần được chọn cùng nhau trước khi chốt moodboard.

- Bố cục bất đối xứng cần giữ thứ tự đọc hợp lý khi thành một cột.

Bộ UI cần đặc tả tiếp: hero, project card/row, khối bằng chứng, project metadata, case-study body, article card/row, series navigation, resource card, FAQ, contact form và trạng thái, personal object link, footer CTA.

Một màn hình có thể có một điểm nhấn chuyển động. Không cần mọi phần đều dùng marquee, glow, con trỏ riêng hoặc parallax.


## Khi chi tiết hóa

Đối chiếu màu, chữ, spacing và component đang có trong src/styles.css trước khi đặt token mới. Ghi trạng thái mặc định, hover, focus, disabled và lỗi cho các điều khiển cần dùng. Thông số phải được kiểm tra bằng nội dung tiếng Việt và trên kích thước thực tế.
