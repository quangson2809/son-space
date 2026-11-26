# Intro lần đầu, hình dạng nút, hover tên và chữ chạy hero

Yêu cầu tiếp của Sơn ngày 25/11/2026; thực hiện trên Studio hiện hành, branch feature/pw15-payload-spike, nền ae0bab7. Video “Dennis Snellenberg • Freelance Designer & Developer - Google Chrome 2026-11-25 22-26-59.mp4” dài 25.19 giây, 1920×1020, 60fps. Đã xem toàn cảnh và khung dày quanh intro/hover tên; không đưa video vào source website.

## Đọc lại video

| Mốc gần đúng | Quan sát | Kết luận |
|---|---|---|
| 00–05 | Tên rất lớn chạy ngang trên hero, lặp qua mép màn hình | Đây là chuyển động nền liên tục, khác animation xuất hiện một lần |
| 05–08 | Có thao tác tải lại; nền tối, các lời chào thay nhanh, lời cuối được giữ; màn che cong rút lên, hero đi vào | Cần phối hợp lời chào → giữ nhịp → mở nền → nội dung, thay vì kéo dài một câu tĩnh |
| 11–13 | Hover tên góc trái làm phần chữ dịch trong vùng cắt; hậu tố tên được lộ ra, rồi trở về khi rời chuột | Tên vẫn là link Home có kích thước ổn định; chuyển động nằm bên trong |
| 13–19 | Link navigation có chấm/nhịp hover; tên hero tiếp tục chạy | Tách phản hồi ngắn với chuyển động liên tục, không cho chúng tranh vai |
| 20–24 | Cuộn tới lời giới thiệu và nút About me dạng tròn | CTA lớn có hình khối riêng; không biến mọi link thành cùng một kiểu nút |

Badge nằm sát mép trái hero chứa thông tin vị trí; không thể coi mọi hình tròn/capsule trong video là nút bấm. Video minh họa loader khi tải lại, không chứng minh chính sách chỉ phát một lần cho người mới. Studio giữ chính sách một lần trong tab đã dùng trước đó.

[Nguồn Dennis](https://www.dennissnellenberg.com/) và [index-new.js](https://www.dennissnellenberg.com/assets/js/index-new.js) bổ trợ quan sát: initLoaderHome có thay lời chào theo stagger, rút loading-screen và phối hợp nội dung; initScrollLetters clone nhóm chữ và chạy loop, có đổi hướng theo chiều cuộn. CSS thương hiệu nguồn dịch theo trục ngang trong khung cắt. Không suy tên font, tổng thời gian hoặc easing chính xác chỉ từ video.

## Khoảng trống và cách sửa Studio

| Trước đợt này | Bản cải thiện |
|---|---|
| Intro 1100ms có một câu tĩnh, chưa có nhịp đổi lời chào | Ba lời chào, giữ câu đầu lâu hơn câu giữa, rồi mở màn cong; tổng 1900ms |
| Tên hero tĩnh bên trái | Tên lớn chạy ngang thành vòng liên tục; headline/giới thiệu đứng yên để đọc |
| Header chỉ đổi màu tên | Chữ cũ trượt lên, chữ tên/mũi tên mới đi vào cùng khung; giữ link Home và vùng bấm cố định |
| CTA rời rạc, magnetic chỉ có ở vùng liên hệ | MagneticLink dùng chung cho CTA: tab bất đối xứng ở hero, capsule viền ở dự án, nút tròn ở kết nối |
| Nền fill bằng ellipse nhỏ có thể còn hở mép capsule | Ellipse lớn hơn vùng nút, bị cắt theo hình ngoài; phủ đủ khi hover, thoát có hướng |

Hover tên Studio dùng trượt dọc thay trượt ngang của nguồn để phù hợp tên ngắn và header hiện có. Không thêm họ/tên hoặc dữ kiện chưa được Sơn duyệt. Không kéo giãn vùng bấm theo con trỏ; chỉ dịch nền và chữ bên trong. Mũi tên dùng SVG để tránh lỗi glyph fallback.

## Thông số và tổ chức source

- Intro: firstHold500ms, wordStep250ms, lastHold350ms, exit800ms, overlap520ms. getIntroTimeline tính theo số từ trong config; với ba từ, bắt đầu tại 0/500/750ms, mở nền tại1100ms, kết thúc1900ms, nội dung bắt đầu1380ms. Danh sách lời chào và các khoảng giữ không nằm trong JSX.
- Script head chỉ bật intro một lần/tab; CSS tự chạy dù bundle client chưa sẵn sàng. animationend/pagehide dọn trạng thái, không giữ delay cho nội dung xuất hiện về sau. Reduced-motion bỏ màn che. Không giả tiến độ tải, không khóa cuộn hoặc dừng navigation.
- Marquee: CSS linear26s cho một nhóm gồm hai lần tên; hai nhóm bằng nhau nối tiếp và track dịch -50%, nên không cần clone DOM/đo width mỗi frame. Tên từ profile CMS, bản lặp aria-hidden; một h1 và lời chào giữ tên đọc được.
- useAmbientMotion dùng chung cho chữ chạy và decor: mỗi loại có nút dừng/tiếp tục và khóa lưu lựa chọn riêng trong tab; tự dừng khi khuất viewport hoặc tab ẩn. SSR mặc định dừng, nút điều khiển chỉ hiện khi client sẵn sàng. Reduced-motion dùng chữ đứng yên.
- MagneticLink: shape pill/tab/circle và tone outline/solid/contact; chữ, nền, fill tách bằng data attribute. Nền12×10px, chữ6×4px, fill360ms; bấm phản hồi nhỏ, focus có outline và fill tức thời. CSS hover có điều kiện chuột, chuyển động pointer được StudioMotion quản lý và cleanup.
- Các nhãn ở [site-presentation.ts](../../src/config/site-presentation.ts), nhịp/biên ở [motion.ts](../../src/config/motion.ts). [Hướng dẫn bảo trì](../03-design/presentation-maintenance.md) chỉ rõ component, stylesheet và cách thay tài nguyên. Không đổi font/package/provider/schema/CMS hoặc gắn dữ kiện mới.

Đây là các giá trị chọn cho Studio, không phải bản chép thời lượng của Dennis. Không thêm đổi hướng marquee theo scroll hoặc elastic bounce; vòng chữ chậm và phản hồi nút đã đủ cho phạm vi Sơn yêu cầu.

## Kiểm chứng

UI QA dùng static export của component thật và snapshot public, không nối DB. Đã quan sát intro ở tab mới, trạng thái sau khi tự kết thúc và không phát lại khi reload; bản chậm6× chỉ phục vụ nhìn khung lời chào. Đã kiểm loop/pause, transform đứng yên khi dừng, trạng thái dừng được giữ qua Dự án/Back; ra khỏi hero thì animation-play-state paused; hover tên; magnetic/fill trên capsule và tròn; light/dark; layout iframe360/768 không tràn ngang (inner345/753); bản bỏ script ứng dụng vẫn hiện nội dung/link và chữ tĩnh, không hiện nút dừng chưa hoạt động.

[Receipt](../04-architecture/evidence/home-intro-hero-verification.json) và E-HOME-MOTION-14 trong [delivery register](../05-agile/delivery-register.md) giữ CI/build/HTTP và phiên bản đã kiểm thực tế. OS reduced-motion, thiết bị touch thật, browser deployment có bảo vệ, UAT/editor và Web Vitals vẫn chưa được nhận PASS.
