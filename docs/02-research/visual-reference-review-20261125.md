# Nghiên cứu visual tham chiếu cho VIS-01 — 25/11/2026

Đối chiếu lại các nguồn đã chọn trong [nghiên cứu ban đầu](reference-study.md): Dennis Snellenberg, Lynn Fisher, Tôi Đi Code Dạo; Wecommit là nguồn bổ sung về trình bày hợp tác/bằng chứng. Đây là nghiên cứu website tham chiếu, không phải đánh giá thị phần hoặc khẳng định các tác giả cạnh tranh trực tiếp với Sơn.

## Phạm vi bằng chứng

Đã đọc trang công khai, case study do tác giả đăng và CSS được website phân phối. Dennis/Lynn/Code Dạo/Wecommit mở được qua web; CSS Dennis và Lynn được fetch trực tiếp, HTTP 200. Chưa hoàn tất thao tác hover/resize/mobile trên browser. Selector hoặc mô tả của tác giả không tự là một phép thử tương tác đã chạy.

Ảnh overview Dennis do tác giả đăng là **bản 2022**, không gắn nhãn screenshot live 2026. Lynn hiện có nhãn v. XIX; Archive dẫn case study 2025, bài đăng ngày 13/01/2026. Giữ các mốc này khi làm moodboard.

## Quan sát đã đối chiếu và cách chuyển hóa

| Nguồn | Quan sát có căn cứ | Hướng áp dụng cho Sơn — đề xuất | Công việc |
|---|---|---|---|
| [Dennis — Home](https://www.dennissnellenberg.com/), [About](https://www.dennissnellenberg.com/about), [TWICE](https://www.dennissnellenberg.com/work/twice) | Điều hướng Work/About/Contact, công việc được tuyển chọn; case có role, credit và đường sang case tiếp. About mô tả trọng tâm micro-animation/transition. CSS có thành phần preview ảnh danh sách. | Hero có thứ bậc mạnh; dự án được trưng bày bằng khối có hình/cover nguyên gốc, vai trò và một đường mở case rõ. Kiểm hover/touch/focus thật trước chốt tương tác; không suy selector là đã thử. | VIS01-T02/04/05 |
| [Lynn — Home](https://lynnandtonic.com/), [Archive](https://lynnandtonic.com/archive/), [case 2025](https://lynnandtonic.com/thoughts/entries/case-study-2025-refresh/) | Tác giả mô tả cảm hứng sách giấy, sáng/tối, tiêu đề kiểu chương và co giãn khi resize. CSS hiện có họ font Hubano/Sydonia. | Dùng chất liệu editorial, dấu chương và một chi tiết cá tính nguyên gốc; giữ trang đọc ổn định. Không sao chép font có giấy phép hoặc làm méo chữ bắt buộc trong luồng chính. | VIS01-T03/06/07/08 |
| [Code Dạo — Home](https://toidicodedao.com/), [hub bài hay](https://toidicodedao.com/2016/05/26/tong-hop-nhung-seriesbai-viet-hay-nhat-tren-blog/), [About](https://toidicodedao.com/about/) | Có menu chủ đề/series, hub tuyển chọn và lối vào giới thiệu. Hub còn ghi mốc cập nhật 2017; không lấy đó suy nhịp đăng hiện tại. | Nhấn nhịp đọc, tiêu đề/tóm tắt/ngày và đường quay về danh sách. Với ít bài hiện có, chưa mở thêm taxonomy/series trống hoặc newsletter. | VIS01-T06 |
| [Wecommit](https://www.wecommit.com.vn/) | Nội dung hiện có Agentic AI/database, câu chuyện người sáng lập, khối bằng chứng và lời mời liên hệ. Các tuyên bố là do website công bố. | Hồ sơ giải thích cách làm và phần đóng góp, đặt lời mời kết nối đúng ngữ cảnh. Chỉ dùng bằng chứng thật khi thay seed; không mượn logo, khách hàng hoặc thành tích. | VIS01-T05/07 |

Các hướng ở cột đề xuất là thiết kế cho Sơn, không phải thông số hoặc kết quả kinh doanh đã đo của nguồn.

## Chất liệu visual và giới hạn sử dụng

- [Overview Portfolio 2022 — tác giả Dennis đăng](https://dribbble.com/shots/17693932-Overview-Portfolio-2022): tư liệu moodboard có mốc phiên bản, không mang ảnh/case/nhận diện sang website Sơn.
- Dennis styleguide phân phối font tên Dennis Sans; Lynn dùng họ font có tên Hubano/Sydonia. Đây là dấu hiệu phải kiểm giấy phép và khả năng hiển thị tiếng Việt, không phải đề xuất sao chép file font.
- Không lấy màu, nhịp chữ, texture và hiệu ứng từ bốn nguồn rồi ghép nguyên trạng. Đề xuất giữ một hệ nền giấy/mực tối/nhấn đất của Sơn, thống nhất token trước phân nhịp portfolio–trang đọc–giới thiệu.
- CSS có hover hoặc thiếu chuỗi prefers-reduced-motion trong tệp được đọc không chứng minh toàn website có/không hỗ trợ reduced motion. VIS01-T02/T09 phải kiểm hành vi thật và các nguồn liên quan.

## Gap từ source hiện hành, chưa phải phán xét screenshot

| Source hiện tại | Khoảng trống cần giải quyết trong sprint |
|---|---|
| Home chủ yếu hero chữ và hai danh sách | Cần bố cục tuyển chọn có điểm neo thị giác; không chỉ tăng chữ hoặc thêm chuyển động |
| ProjectList là hàng văn bản; Projects chưa có model media/cover | Prototype cover nguyên gốc và chốt cách gắn asset trước khi đổi contract; chưa thêm storage/provider |
| Reading dùng Georgia/system và token CSS có sẵn | Thử phân cấp, độ dài dòng và dấu tiếng Việt với nội dung dài/ngắn; chỉ chốt font sau thử |
| About/contact đã có khung và seed có nhãn | Cải thiện phân nhóm, nhịp section, hierarchy; không dựng form gửi giả hoặc xóa nhãn mẫu |
| Chưa có browser/performance pass | Lấy baseline sau seed trên cùng dữ liệu và viewport trước khi nhận visual cải thiện |

## Điều phải quan sát thêm trong VIS-01

Ghi screenshot/clip tại 360/768/1280px, hover lẫn touch/focus, chuyển trang, menu, theme và reduced motion. Mỗi finding gắn URL, phiên bản, viewport, trạng thái và nguồn; phân biệt observed / tác giả mô tả / suy luận / đề xuất. Không gửi form hoặc đăng ký kênh của tác giả để nghiên cứu.

[Thư viện mẫu cũ](pattern-catalog.md), [UI hiện hành](../03-design/ui-and-design-system.md), [kế hoạch VIS-01](../05-agile/sprints/VIS-01.md).

## Dấu vết CSS đã đọc

| URL | HTTP | SHA-256 |
|---|---:|---|
| https://www.dennissnellenberg.com/assets/css/styleguide.css | 200 | c120b3a18dbca11895d245f14851867aecc8d898c32e7d3cce0215504eca9fb5 |
| https://www.dennissnellenberg.com/assets/css/style-new.css | 200 | f671acedd82a707209dc9f8d82c16d2d08816bb0215c72bc6e0b094d981a81aa |
| https://lynnandtonic.com/assets/css/main.css | 200 | f58f5136398933e60442a499714e9695147c5c7a2cf550eac5326d62a556989f |

Hash dùng đối chiếu phiên bản source; không lưu/copy toàn bộ CSS/font/ảnh của nguồn vào sản phẩm.

## Bổ sung khi dựng composition — 25/11/2026

Đọc lại Home Dennis, case Lynn và Home Code Dạo từ nguồn công khai. Dennis còn ghi “2022 © Edition” ở footer dù danh sách công việc có mốc 2024; không đổi nhãn phiên bản chỉ vì ngày truy cập là 2026. Case Lynn mô tả cột 436px cho hiệu ứng resize và trở lại responsive thông thường dưới 500px; đó là quyết định theo ý tưởng riêng của tác giả, không là breakpoint/khổ đọc chuẩn cho Sơn.

T03 chuyển nguyên tắc tuyển chọn và phân cấp thành A, chất liệu giấy/chương thành B; không mang cột cố định, squash/stretch, font thương mại hay cơ chế chuyển trang từ nguồn sang. Code Dạo có nhiều chủ đề và bài dài ngay Home; với kho ba bài hiện tại, dùng title/excerpt/date rồi dẫn trang đọc thay vì sao chép lượng menu hoặc toàn bài lên Home.

[Hai phương án trên bản chạy](../03-design/visual-proposals-20261125.md) ghi khác biệt và token đang dùng. Đây vẫn là desk research/author-described; hover, touch, menu và resize live của nguồn chưa có browser pass. T01 baseline và T02 tương tác giữ mở; bản thử T03 được dựng độc lập để có thứ cụ thể review, không hợp thức hóa việc các cổng trước đã đạt.
