# Từ website tham khảo đến Studio của Quang Sơn

Ngày đối chiếu: 25/11/2026. Phạm vi: tiếp tục nghiên cứu motion, typography, bố cục và áp dụng vào website hiện có theo yêu cầu Sơn. Nền source: c401d9ef49d117b9b5279eabc840adbfc0e91bb9, branch feature/pw15-payload-spike. Không đổi stack, package, schema hoặc nội dung CMS.

## Nguồn và độ chắc chắn

| Nguồn | Đã kiểm | Giới hạn |
|---|---|---|
| Video Sơn gửi: Work — Dennis Snellenberg, 121 giây, 1920×1020 | Các khung tại khoảng 0/10/20/30/40/50/60/70/80/90/100/110 giây: hero, work grid, case và vùng liên hệ | Video thể hiện phiên duyệt đã ghi; không dùng timestamp để suy ra chính xác easing/duration của tác giả |
| [Dennis Home](https://www.dennissnellenberg.com/), [styleguide](https://www.dennissnellenberg.com/assets/css/styleguide.css), [layout CSS](https://www.dennissnellenberg.com/assets/css/style-new.css) | Trang công khai và CSS tải thành công. Styleguide khai báo Dennis Sans trỏ tới NeueMontreal-Light/Regular/Bold và italic; CSS có mouse-pos-list-image/mouse-pos-list-btn | Khai báo CSS chứng minh cấu trúc/style được phân phối, không đủ xác nhận toàn bộ JavaScript runtime hoặc FPS |
| [Lynn Fisher](https://lynnandtonic.com/), [CSS](https://lynnandtonic.com/assets/css/main.css), [case 2025](https://lynnandtonic.com/thoughts/entries/case-study-2025-refresh/) | CSS có Hubano-Rough và Sydonia Atramentiqua; case giải thích ý tưởng sách/resize | Không copy font hoặc xem breakpoint riêng của tác giả là chuẩn bắt buộc |
| [Tôi đi code dạo](https://toidicodedao.com/) | Tiêu đề, ngày, tác giả, tóm tắt, chủ đề/series và bài dài | Đây là căn cứ về tổ chức nội dung; không suy ra conversion hoặc nhịp xuất bản từ vài bài |

## Kỹ thuật và cách chuyển hóa

| Kỹ thuật | Tác dụng trong nguồn tham khảo | Áp dụng trên Studio |
|---|---|---|
| Typography làm điểm neo | Dennis dùng tên/heading lớn, ít loại trọng lượng, nhiều khoảng thở | Giữ tên Quang Sơn cỡ lớn, chỉnh tracking từ −.07em thành −.055em; headline và lời giới thiệu có cấp riêng, không đưa dữ kiện mới vào hồ sơ |
| Tương phản sans/serif | Lynn tạo chất riêng bằng chữ có hình dáng mạnh và chất liệu sách | Manrope variable cho giao diện; Newsreader italic cho câu nhấn/chú thích. Cả hai đã self-host với OFL và glyph tiếng Việt; không chép font thương mại của nguồn |
| Phân nhịp editorial | Dennis ưu tiên công việc, Lynn ưu tiên dấu ấn cá nhân | Hero → dự án → ghi chép → ảnh đời thường → lời mời trò chuyện. Khoảng trống phân section, không thêm số liệu/khách hàng giả để lấp chỗ |
| Showcase có ảnh | Work/case của Dennis trình bày sản phẩm với diện tích ảnh lớn | Một ProjectCard dùng cho Home và /du-an; registry theo slug, ảnh thật FIDO, heading h3 ở Home/h2 ở danh sách. Dự án chưa có ảnh vẫn có tên/tóm tắt/link |
| Nhãn bám chuột | Vòng tròn View làm người xem nhận ra ảnh là lối mở case | Nhãn Xem dự án nằm trong ảnh, bám chuột bằng translate3d và bị chặn ở biên. Con trỏ hệ thống vẫn có; tên/link luôn hiện để dùng bằng chạm/phím |
| Magnetic feedback | Nút tròn có phản hồi theo vị trí chuột | Chỉ dịch nội dung nút kết nối tối đa 10×8px, giữ nguyên vùng bấm; reset khi rời, cuộn hoặc đổi tùy chọn motion |
| Reveal theo cuộn | Tạo thứ tự nhìn và cảm giác chuyển tiếp giữa khối | IntersectionObserver kích hoạt một lần/khối; WAAPI opacity/translate 650ms. HTML hiện sẵn khi JS hoặc API motion không có |
| Parallax nhỏ | Ảnh có chiều sâu tương đối với phần chữ | Chân dung dịch tối đa 20px, chỉ màn hình từ 900px có chuột và không reduced-motion. Không điều khiển lại việc cuộn của người xem |
| Chuyển tiếp cong ở cuối trang | Video có ranh giới cong giữa nền sáng và vùng liên hệ tối | Khối xanh tối toàn chiều ngang, đường cong scaleY theo scroll. Chiều rộng theo container để không sinh tràn ngang do scrollbar; mobile dùng hình tĩnh |
| Reading-first | Code Dạo làm rõ bài, tóm tắt, ngày và đường đọc | Giữ trang đọc và cấu trúc CMS; tăng phần chữ mô tả ở Studio lên 16px, nhãn thường dùng lên 14px. Không thêm series/newsletter khi dữ liệu chưa có |
| Chi tiết cá nhân | Lynn dùng ý tưởng có câu chuyện thay vì trang trí ngẫu nhiên | Giữ hai ảnh thật, câu chào và tương tác vẫy tay local; keyboard báo trạng thái bằng chữ và không bắt chạy hoạt cảnh |

Không áp loader đa ngôn ngữ, chữ chạy vô hạn, con trỏ thay thế, chuyển cảnh chặn điều hướng hoặc scroll hijacking. Trang hiện có ít nội dung; các hiệu ứng đó chưa có mục đích rõ trong đường đọc/xem dự án/kết nối.

## Quyết định typography và tài nguyên

Không dùng hình stock để đại diện Sơn hoặc làm bằng chứng FIDO. Hai ảnh thật và ảnh dự án đã có đủ cho các vị trí hiện tại; yêu cầu cho phép dùng ảnh Internet không bắt buộc thay chúng bằng ảnh khác. Khi bổ sung ảnh trang trí, đặt tài nguyên vào registry với src/alt/kích thước/crop, ghi nguồn/quyền và dùng một component ảnh thống nhất.

Tên font của đối thủ là thông tin nghiên cứu, không phải phụ thuộc sản phẩm. Manrope và Newsreader đang có trong public/fonts, font-display:swap, không thêm yêu cầu tải từ Google. Glyph tiếng Việt được kiểm từ font file; kiểm glyph không thay thử cảm nhận đọc hoặc độ tương phản trên browser.

## Tổ chức source sau áp dụng

| Trách nhiệm | Nơi thay |
|---|---|
| Copy/menu/nhãn/chú thích cố định | src/config/site-presentation.ts |
| Chân dung, phong cảnh, cover theo slug | src/config/site-media.ts |
| Easing, thời gian, biên dịch chuyển, cỡ nhãn, biên đường cong | src/config/motion.ts |
| Màu sáng/tối, palette vùng kết nối, font stack, gutter | src/styles/tokens.css |
| Đăng ký font và giấy phép | src/styles/typography.css, public/fonts |
| Chỉ render dữ liệu dự án | src/components/studio/ProjectCard.tsx và project-card.css |
| Khởi tạo/cleanup/route/reduced-motion/Suspense | src/components/studio/StudioMotion.tsx |
| Pointer và scroll listeners | src/components/studio/motion-effects.ts |
| Nội dung đã publish, quyền, slug | Readers/Payload hiện có, không đưa dữ liệu cố định vào template để thay CMS |

Pointer/scroll chỉ cập nhật transform trực tiếp lên phần tử cần dịch; một requestAnimationFrame cho mỗi nhóm công việc. Không set left/top theo từng pointermove, không giữ React state cho tọa độ từng frame. Observer nhận diện các thẻ đến sau qua Suspense; khi rời route hoặc đổi media query thì hủy listener, observer, RAF và animation.

## Kiểm chứng và giới hạn

Đã xem trực tiếp component thật trên bản static QA tách biệt, dùng snapshot nội dung public đã có: desktop, light/dark, nhãn dự án bám chuột, focus dự án/nút kết nối, lời chào bằng Enter và khung 360/768px. Tràn ngang 8px ở khối cong đã tái hiện rồi sửa; clientWidth bằng scrollWidth sau sửa. Khung 360/768 bao gồm scrollbar nội bộ, không phải mô phỏng điện thoại thật.

Bản QA không nối DB, không kiểm editor/publish, không thay thế build/HTTP của Vercel. Touch trên thiết bị thật, thay prefers-reduced-motion trong hệ điều hành, Web Vitals và UAT cảm xúc giữ chưa kiểm; không suy từ source thành PASS. Kết quả deployment/CI của lần bàn giao xem delivery register.

[Hướng dẫn thay tài nguyên](../03-design/presentation-maintenance.md) giải thích cách chỉnh mà không sửa template. [Nghiên cứu trước](visual-reference-review-20261125.md) giữ bối cảnh lựa chọn Studio và các nguồn bổ sung.
