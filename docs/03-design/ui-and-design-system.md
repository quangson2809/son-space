# UI và design system ban đầu

Baseline prototype dùng styles.css, Be Vietnam Pro cho sans và Lora cho serif. Đề xuất kế thừa tinh thần nền giấy, mực tối, nhấn đỏ đất; chưa phải bộ component đã được nghiệm thu.

## Token đề xuất

| Nhóm | Giá trị ban đầu | Mục đích |
|---|---|---|
| Nền/mực | #f7f5ef / #292922 | Giữ nền và màu chữ từ prototype |
| Chữ phụ/đường phân cách | #6b6c61 / #dcdcd0 | Mô tả phụ; đường phân cách không thay nhãn/focus |
| Nhấn trang trí | #dd4a32 | Kế thừa prototype; không mặc định đạt tương phản cho chữ nhỏ |
| Link/nhấn chữ ứng viên | #b43b25 | Kiểm tra tương phản trên nền và các trạng thái khi triển khai |
| Spacing | 4, 8, 12, 16, 24, 32, 48, 64 px | Nhịp chung cho màn hình/component |
| Cột đọc | Khoảng 65–75ch | Nội dung dài dễ theo dõi |
| Chữ nội dung | 16–18 px, line-height khoảng 1.7 | Thử với tiếng Việt và thiết bị thực tế |
| Chữ display | Serif, dùng clamp; giảm kích thước ở mobile | Phân cấp và cá tính, không lấn át nội dung |
| Breakpoint thử | 360, 768, 1280 px | Điểm kiểm tra, không là danh sách thiết bị duy nhất |

Màu dark kế thừa chất liệu prototype nhưng phải kiểm tương phản theo cặp nền/chữ và focus; không chỉ đảo màu. Font cần đủ dấu tiếng Việt, kiểm giấy phép/cách tải trước self-host.

## Component cần có ở lát đầu

Link/nút; field/label/error; vùng trạng thái lưu; banner preview; article body; danh sách nội dung; empty/error/loading; header/menu; project row và khối bằng chứng. Dùng Admin UI của CMS nếu phù hợp, không xây một bộ nút editor thứ hai để mô phỏng.

Mỗi điều khiển mô tả default/hover/focus/disabled/loading/error khi áp dụng. Focus nhìn rõ, thứ tự DOM theo thứ tự đọc, trạng thái không chỉ biểu đạt bằng màu. Không dùng custom cursor thay con trỏ hệ thống để truy cập chức năng chính.

## Thể hiện ba phong cách

Portfolio có khoảng thở và hình dự án như Dennis, nội dung có nhịp đọc rõ như chất liệu Code Dạo, phần cá nhân có một minh họa/tương tác gợi Lynn. Bằng chứng và lời mời kết nối rõ theo Wecommit. Dùng chung chữ, link, khoảng cách và trạng thái để tránh ghép bốn giao diện khác nhau.

## Cách chốt

PW-34 kiểm prototype/nội dung thử; PW-18/19/20 kiểm theme, khả năng dùng và hiệu năng trong từng lát. Chỉ thêm thư viện UI/motion nếu component hiện có không giải quyết đủ nhu cầu. Giá trị token trên là điểm bắt đầu, không phải kết quả đo website tham khảo.
