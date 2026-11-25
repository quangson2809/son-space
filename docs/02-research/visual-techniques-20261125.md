# Kỹ thuật visual từ tham chiếu và cách áp dụng — 25/11/2026

Nguồn đầu vào: video Sơn gửi (121,12 giây, 1920×1020/60fps), ba website đã chọn trước đây, CSS/JavaScript công khai đọc ngày 25/11 và source son-space tại f5fd91a0c88e1e3353016a941228a72c20b8939c. Đây là phân tích kỹ thuật và quyết định triển khai theo yêu cầu mới của Sơn; không nhận bản mới đã được Sơn nghiệm thu.

## 1. Quan sát và căn cứ

| Tham chiếu | Điều quan sát/đọc được | Nguyên tắc dùng cho Quang Sơn |
|---|---|---|
| [Dennis — trang chủ](https://www.dennissnellenberg.com/) và video | Tên lớn, ảnh người thật, khoảng trống rộng; hover dự án hiện nhãn tròn; CTA/contact tròn; hình có chiều sâu khi cuộn. Video thể hiện work/hero/contact/case study, không đủ để kết luận FPS hoặc tham số easing. | Ưu tiên khuôn mặt và tên; giảm cạnh tranh giữa các khối; hover là phản hồi gắn đúng nội dung. |
| [CSS styleguide Dennis](https://www.dennissnellenberg.com/assets/css/styleguide.css) | Alias Dennis Sans trỏ tới các file NeueMontreal-Light/Regular/italic ở nhiều weight. | Học tương quan chữ sans, độ lớn và tracking. Không sao chép file font của tác giả; chọn font có nguồn/OFL kèm theo. |
| [JavaScript Dennis](https://www.dennissnellenberg.com/assets/js/index-new.js) | initMagneticButtons dùng tọa độ tương đối, transform x/y và reset khi rời; animation engine GSAP. Có ScrollTrigger, rolling name; HTML có Barba/Locomotive/GSAP. Đây là script được tải, không chứng minh mọi nhánh đều chạy tại mọi viewport. | Viết hiệu ứng tương ứng bằng CSS/Web Animations/RAF trên stack hiện có; không cần thêm các dependency của tham chiếu. |
| [Lynn Fisher](https://lynnandtonic.com/) — v.XIX | [CSS](https://lynnandtonic.com/assets/css/main.css) dùng Hubano-Rough và họ SydoniaAtramentiqua Regular/Italic/Light/Bold; tương phản phong cách chữ tạo cá tính. [JS](https://lynnandtonic.com/js/main.min.js) có lưu theme và ResizeObserver thay đổi scaleX khi đổi kích thước. | Giữ một phần chữ serif nghiêng có cảm giác cá nhân, phối với sans dễ đọc; dùng type scale responsive. Không áp méo chữ lên tiếng Việt/nội dung đọc. |
| [Tôi Đi Code Dạo](https://toidicodedao.com/) | Nội dung và chủ đề là đường dẫn chính; tiêu đề, ngày, taxonomy, đoạn mở đầu và Continue reading tạo nhịp đọc. HTML hiện dùng tài nguyên theme Twenty Fourteen/WordPress; các khai báo font preset chung không đủ chứng minh font thực tế của bài. | Bài thật vẫn lấy CMS, giữ ngày/tóm tắt và đường đọc rõ. Trang đọc không chạy marquee hoặc chặn tương tác chờ hiệu ứng. |

Video theo các khung mẫu khoảng 5/15/25…115 giây: đầu là work; sau đó hero/contact; giữa có grid với nhãn View và các case study; cuối có ảnh/cảnh rộng. Căn cứ này là quan sát, không phải phép đo thời gian chuyển động hoặc bằng chứng truy cập Production của các dự án.

## 2. Bản thiết kế đã áp dụng

| Thành phần | Thay đổi | Cấu hình/chỗ thay |
|---|---|---|
| Mở đầu | Tên sans lớn, ảnh chân dung thật trong khung vòm, ghi chú nghiêng và intro từ CMS. Khối tĩnh vẫn đọc/click được trước khi JS chạy. | [Copy](../../src/config/site-presentation.ts), [ảnh](../../src/config/site-media.ts), StudioHome |
| Chữ | Manrope variable cho UI/tiêu đề/nội dung; Newsreader italic cho điểm nhấn/caption/brand. Cả hai tự host, font-display swap, kiểm ký tự tiếng Việt. | [Typography](../../src/styles/typography.css), public/fonts |
| Bảng màu | Nền giấy sáng/xanh rừng theo ảnh thật, theme tối cùng hệ token; cặp chữ/nền kiểm tính toán riêng. | [Tokens](../../src/styles/tokens.css) |
| Dự án | Ảnh thật trong vùng nền có khoảng thở; hover/focus tên và mũi tên; nhãn tròn đi theo pointer trong vùng ảnh; transform nhỏ cho cảm giác chiều sâu. Link gốc vẫn dùng với phím/chạm. | ProjectImage/registry theo slug, StudioMotion |
| Giới thiệu cá nhân | Ảnh ngang Sơn gửi đi cùng lời dẫn về con người; ảnh chân dung còn dùng ở Về mình/Liên hệ. Không gán tên địa điểm hoặc câu chuyện chuyến đi chưa được cung cấp. | siteMedia, StudioHome, trang Về Sơn/Liên hệ |
| Liên hệ | CTA tròn, lớp màu trượt và nội dung dịch nhẹ theo pointer; vùng bấm đứng yên. | motionSettings.pointer, CSS |
| Điều hướng/ghi chép | Underline/mũi tên hover và focus; ngày/tóm tắt/bài thật giữ nguyên. | SiteShell, CMS readers |

## 3. Timeline chuyển động

Các con số dưới đây là lựa chọn của bản triển khai, không phải số đo sao chép từ tham chiếu.

| Thành phần | Vai trò | Bắt đầu | Thời lượng | Quan hệ/chuyển động |
|---|---|---|---|---|
| Tên | Lead | 0ms | 760ms | Opacity và đi lên24px; hiện được sử dụng ngay |
| Lời chào | Support | 70ms | 760ms | Chồng nhịp với tên; đi lên28px |
| Ảnh chân dung/headline | Support | 110ms | 760ms | Nhẹ hơn tên, đi lên12px |
| Intro/link | Support | 150ms | 760ms | Fade tại chỗ; không đẩy nút trong layout |
| Khối vào viewport | Support | Khi threshold0,12 | 650ms | Một lần/DOM, opacity và lên24px |
| Ảnh chân dung khi cuộn | Support | Scroll, desktop/fine pointer | Theo RAF | Biên20px; không thay hành vi cuộn |
| Nhãn ảnh/ảnh/nút | Feedback | Pointer hoặc focus | CSS220/520ms | Pointer coalesced bằng RAF, có reset/cancel |
| Vẫy tay | Feedback | Click | 620ms | Hủy lần trước khi lặp; phản hồi local, không báo đã gửi tin |

Easing chung cubic-bezier(.22,1,.36,1) và thông số nằm tại [motion.ts](../../src/config/motion.ts). Không thêm lớp animate vào cả parent và children của cùng một entrance.

Không chuyển động: body bài đọc (giữ tập trung); nội dung/nút menu (sẵn dùng ngay); ảnh chụp không tự phát video; nhãn vai trò và dữ kiện không chạy vòng lặp. Không có loading giả, scroll hijack, cursor thay thế hệ thống hoặc trang thử mới.

Reduced motion: hủy WAAPI đang chạy, gỡ listener/RAF, reset biến transform; bỏ choreography và chuyển động hover/parallax. Pointer thô không cài follower/magnetic; focus hiển thị nhãn và outline. Listener/observer được dọn khi unmount/đổi route hoặc media preference.

## 4. Tài nguyên và ranh giới dữ liệu

Ảnh cá nhân từ IMG_1854.JPG/IMG_2709.jpg đã được Sơn cho phép. Tối ưu WebP bằng công cụ ảnh có sẵn, không thay khuôn mặt; đã kiểm không còn EXIF/XMP/IPTC. File portrait1000×1500/196990bytes, landscape1600×1200/149552bytes. FIDO giữ screenshot thực1440×3426/668019bytes. Thông số crop là CSS/config, thay dễ mà không sửa file ảnh.

Font lấy từ repo [Google Fonts/Manrope](https://github.com/google/fonts/tree/main/ofl/manrope) và [Newsreader](https://github.com/google/fonts/tree/main/ofl/newsreader), kèm OFL/copyright. Manrope đã subset Latin/Vietnamese121256bytes; Newsreader display italic đã subset, instance opsz48/wght400 còn118568bytes. Không thêm package/provider font hoặc request tới Google lúc khách mở trang.

Dữ liệu nghiệp vụ/hồ sơ/dự án/bài/kênh vẫn theo CMS published readers. Copy UI/đường dẫn/ảnh/thông số là biến tĩnh typed. Không đưa seed, số liệu thành tích, hình dự án giả, LinkedIn trống hoặc link FIDO404 trở lại.

## 5. Kiểm chứng và feel check

Source/typecheck, link/plan, kích thước/metadata ảnh, font cmap tiếng Việt và tính tương phản được kiểm riêng. Tương phản solid light: ink11,35; muted4,89; accent7,21; white trên accent8,06. Dark: ink13,08; muted7,99; accent9,98; onAccent8,85. Đây không phải kết quả accessibility toàn trang.

Cần xem thật: nhịp tên/ảnh ở0–0,9s có liền mạch; cursor follower lúc vừa vào/rời vùng ảnh; quay lại nút sau khi hover nhanh; đổi reduced-motion khi animation đang chạy; viewport360/768/1280px và zoom200%. Không kết luận “có cảm xúc hơn”, browser/mobile/hover/performance đạt chỉ từ code hoặc HTTP.

Browser cloud không tới localhost; trang Preview hiện về Vercel login. Không thay protection, tạo share link hoặc thử đường vòng. Bản ghi triển khai/check thực tế sẽ ở E-VISUAL-TECHNIQUES-11 trong [delivery register](../05-agile/delivery-register.md); browser/UAT chưa được nhận PASS.

Nguồn kỹ thuật: [Web Animations](https://developer.mozilla.org/en-US/docs/Web/API/Element/animate), [reduced motion](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@media/prefers-reduced-motion), [font local trong Next](https://nextjs.org/docs/app/getting-started/fonts). Code mới viết cho dự án; không chép CSS/JS/font/artwork riêng của tham chiếu.
