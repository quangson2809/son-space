# UI và design system

Phần prototype bên dưới là lịch sử; bảng màu runtime hiện hành nằm ở mục26/11 cuối tài liệu. Baseline prototype dùng styles.css, Be Vietnam Pro cho sans và Lora cho serif. Đề xuất kế thừa tinh thần nền giấy, mực tối, nhấn đỏ đất; chưa phải bộ component đã được nghiệm thu.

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

## Bảng màu runtime —26/11/2026

Sơn đã giao cải thiện sau đánh giá bảng kem/xanh rêu hơi hoài cổ. Hướng được chọn: nền trung tính sáng, chữ xám than; ban đầu phần mềm cobalt, tài chính teal, con người cam đất; Sơn sau đó yêu cầu bỏ xanh nước biển và thay bằng vàng hơi đậm. Giữ font/ảnh/bố cục/motion và CMS hiện có. [tokens.css](../../src/styles/tokens.css) là nguồn giá trị; light/dark và contact dùng alias theo vai trò để component không giữ mã màu riêng.

| Vai trò | Sáng | Tối |
|---|---|---|
| Nền | #f7f8fa | #171b22 |
| Chữ chính | #242832 | #f0f2f6 |
| Chữ phụ | #606876 | #b0b8c6 |
| Bề mặt phụ | #e9edf3 | #252c37 |
| Phần mềm / nhấn chung | #886300 (chữ), #c59b28 (nền nút) | #d8b453 |
| Tài chính | #00737c | #72cec9 |
| Con người | #a94b2a | #edac87 |

Contact/sidebar/khối kết nối dùng charcoal với chữ sáng và vàng #d8b453; lớp phủ hero và bóng ảnh dùng RGB trung tính thay sắc xanh. Trang không gian, danh sách lọc và chi tiết có ngữ cảnh dùng cùng tone cho link, hover, focus, nút và dấu nhấn; tên không gian/aria-current/đường gạch vẫn thể hiện ngữ cảnh, không chỉ dựa màu.

Đối chiếu [W3C Contrast Minimum](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html) và [Non-text Contrast](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html): đo cặp chữ trên nền/bề mặt, chữ nút, placeholder Contact sau opacity và viền/focus cần thiết. Đây là kiểm số màu nguồn, không chứng nhận WCAG toàn website hoặc thay đo chữ trên ảnh, trạng thái chuyển động và xem trực tiếp browser/mobile.

### Vàng thay xanh nước biển — cập nhật26/11

Sơn yêu cầu bỏ xanh nước biển khỏi giao diện. Vàng mù tạt #c59b28 dùng cho nền nút/hover/selection với chữ xám than; sắc #886300 dùng cho chữ/link/focus trên nền sáng để giữ tương phản. Dark/Contact dùng #d8b453. Tách accent và accent-fill vì một màu vàng trung bình không phù hợp đồng thời cho chữ nhỏ trên nền trắng và nền nút có chữ trắng. Finance/people giữ cặp chữ/nền riêng theo theme; không tự chuyển sang chữ tối trên nền teal/cam đất. Bản cobalt trong E-PALETTE-21 là lịch sử.

### Tetradic tiết chế — cập nhật26/11

Theo yêu cầu Sơn, mở bảng nhấn thành hai cặp trên vòng màu truyền thống RYB: vàng–tím và cam đỏ–xanh ngọc. Đây là các biến thể giảm độ bão hòa của bốn họ màu; không tuyên bố bốn hex cách nhau180° theo HSL/RGB. [Adobe về vòng màu](https://www.adobe.com/uk/creativecloud/design/discover/color-wheel.html) mô tả màu bù và tetradic; [tài liệu Color Harmony của University of Washington](https://depts.washington.edu/deshelp/toolkit/ColorGuide.pdf) nêu hai cặp màu bù. Đây là căn cứ phối màu, không là bằng chứng UI đã được nghiệm thu.

Vàng vẫn chiếm vai trò nhấn chính ở CTA, focus, intro và phần mềm. Tài chính teal, con người cam đất giữ nhận diện cũ; bổ sung tím #73509a sáng/#bca0dc tối tại một nét quỹ đạo và nhãn/gạch dưới của section Ghi chép. Nền trung tính và chữ than giữ khoảng thở. Không tái đưa cobalt/xanh nước biển vào palette, không dùng bốn màu ngang nhau hoặc gradient cầu vồng. Giá trị mới chỉ đặt tại tokens.css qua accent-complement; sáng/tối/theo hệ thống dùng cùng alias.
