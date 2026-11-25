# Đánh giá lại motion từ video Contact của Dennis

Yêu cầu Sơn: phân tích video mới, đánh giá lại phần hiệu ứng và thực hiện cải thiện trên Studio. Nền source là branch feature/pw15-payload-spike tại 3ac1cbb. Video “Contact - Dennis Snellenberg - Google Chrome 2026-11-25 21-56-02.mp4”, 50.45 giây, 1920×1020, do Sơn cung cấp. Video không được đưa vào source của website.

## Những gì thực sự quan sát được

Mốc dưới đây là vị trí gần đúng trong video, không phải thời lượng tween được đo. Đã xem contact sheet toàn video và các khung dày hơn quanh menu/chuyển trang.

| Đoạn | Quan sát | Ý nghĩa thiết kế |
|---|---|---|
| 00–06 | Contact có tiêu đề lớn, ảnh nhỏ, form theo hàng và đường phân cách; nội dung được cuộn tự nhiên | Typography và khoảng trống tạo trọng lượng; không cần phủ nhiều trang trí |
| 08–14 | Contact → Work; danh sách dự án và nút menu tròn nổi khi cuộn | Điều hướng luôn có lối gọi, không cần giữ nguyên cả thanh header |
| 15–20 | Menu từ bên phải đi vào, có mép cong, nền phía sau tối lại; chữ lớn, chấm chỉ mục | Có lớp nền, mặt menu và nhịp chữ; trạng thái hiện hành rõ |
| 21–24 | Work/menu → About: tấm nền tối đi từ dưới lên, giữ tên About ở giữa, rồi rút lên với mép cong | Chuyển cảnh là một lớp che độc lập. Trang cũ/mới không cần bị co hoặc trượt toàn bộ |
| 24–28 | About → Contact → Work tiếp tục cùng ngôn ngữ chuyển cảnh | Tính nhất quán giúp người xem hiểu đang sang một trang khác |
| 30–32 | Các pill chọn nhóm phản hồi màu/nền và vị trí theo con trỏ | Hit target cần ổn định trong khi lớp hình ảnh phản hồi |
| 33–36 | Work → Contact có tên Contact giữa màn che | Nhãn đích thuộc chuyển cảnh, khác câu chào ban đầu |
| 36–50 | Cuộn form, tương tác với trường và vùng liên hệ | Focus phải rõ và thao tác phải là thật; video không chứng minh việc gửi form thành công |

Video mở khi đã ở Contact, nên không đủ bằng chứng kết luận intro của lần đầu vào website. Intro một lần/tab của Studio tiếp tục dựa trên [nghiên cứu trước](intro-navigation-hover-20261125.md). Không xác định tên font hay con số easing chỉ từ video.

## Đánh giá thẳng bản Studio trước lần sửa này

| Phần | Khoảng cách so với video | Điều đã sửa |
|---|---|---|
| Chuyển trang | Hiệu ứng 620ms di chuyển snapshot toàn trang và mở mask; chưa có tấm che mang tên trang đích | Thay bằng curtain riêng, giữ trang đứng yên bên dưới và đổi snapshot khi đã che kín |
| Menu | Chỉ có các liên kết trên header; cuộn xuống không còn điểm gọi nhanh | Thêm nút tròn nổi và menu bên phải bằng native dialog; mobile dùng cùng menu |
| Magnetic | Mới dịch phần chữ nên cảm giác nút ít khối lượng | Tách nền/chữ: biên nền 12×10px, chữ 6×4px; vùng bấm giữ nguyên |
| Fill hover | Phản hồi nền chưa thể hiện rõ hướng vào/ra | Fill từ dưới vào và thoát lên trên trong 360ms; focus có trạng thái riêng |
| Decor | Quỹ đạo chậm đã đủ tạo sinh khí quanh ảnh | Giữ nét mảnh, nhịp 24s và nút dừng. Không thêm hạt, màu nhảy hoặc lặp chuyển động trên thân bài |
| Typography | Đã có tương phản Manrope/Newsreader và tiếng Việt | Giữ font local hiện có; video không phải lý do thay font hoặc nhập font không rõ quyền |

## Triển khai và thông số riêng của Studio

- Chuyển mục 900ms: lên từ dưới, che kín ở 36%, giữ đến 58%, thoát lên trên. Root cũ/mới đổi ở 50%; không scale toàn trang. Tấm che có mép cong 72px và nhãn theo navigation config, trang chi tiết dùng nhãn mục chứa nó.
- MotionHead đặt script classic trong head để đăng ký pagereveal trước snapshot đầu. Giữ nền/nhãn đến transition.finished vì snapshot mới còn sống; ẩn tại ready làm nội dung snapshot biến mất. Chỉ vùng nhãn đổi trước hydration được suppressHydrationWarning.
- Anchor vẫn là điều hướng document thật. Không intercept click, không dựng router, fetch HTML hoặc thêm Barba/GSAP. Cùng pathname bỏ chuyển cảnh; đường xem trước và reduced-motion không dùng curtain.
- Menu native dialog: mở 420ms, đóng 280ms, các liên kết lệch nhịp 45ms; Escape/backdrop/close button đóng, focus trở về nút gọi. Cong mép menu là bo góc CSS, không nhận đã tái tạo chính xác biến dạng hình học trong video.
- Menu chỉ thay navigation inline sau khi client sẵn sàng. Khi script ứng dụng không chạy, các anchor mobile vẫn hiện thay vì để lại một nút menu vô tác dụng.
- Pointer tính trong vùng bấm cố định, RAF gom frame, transform ghi vào nền/chữ riêng; không React setState theo tọa độ. Reset/cancel animation khi rời mục hoặc tháo effect. Cấu hình có chuột và reduced-motion của StudioMotion tiếp tục áp dụng.

Nhịp trên là lựa chọn cho Studio, không phải thông số đo chính xác từ video. Native chuyển cảnh bắt đầu khi trình duyệt có document mới; không dùng curtain để giả trạng thái tải mạng. Form Contact của đối thủ không được thêm vào Studio khi chưa có luồng gửi đã chọn; giữ các kênh liên hệ thật hiện hành.

## Nguồn và bảo trì

[Website Dennis](https://www.dennissnellenberg.com/), [JavaScript được website phân phối](https://www.dennissnellenberg.com/assets/js/index-new.js) và [Chrome: cross-document view transitions](https://developer.chrome.com/docs/web-platform/view-transitions/cross-document) bổ trợ video. Cơ chế phía Studio dựa trên API trình duyệt, không kế thừa dependency của đối thủ.

Nhãn/đường dẫn ở [site-presentation.ts](../../src/config/site-presentation.ts); thời gian/biên độ ở [motion.ts](../../src/config/motion.ts); font/màu/ảnh theo [hướng dẫn bảo trì](../03-design/presentation-maintenance.md). MotionChrome giữ curtain, SiteNavigation giữ menu, motion-effects giữ pointer/scroll. Không thay schema, nội dung CMS, quyền hoặc thêm dependency trong lần sửa này.

## Giới hạn kiểm chứng

Browser QA dùng static export của component thực và snapshot public đã có, không nối DB. Đã kiểm menu desktop/mobile 360/768, Escape/focus trở về nút gọi, menu → Home, nhãn đích Home/Dự án, hover nền/chữ và fallback khi bỏ script ứng dụng. Đã gặp và sửa hydration do nhãn đích đổi trước React, cùng lỗi dọn visibility quá sớm. Kiểm khung chuyển cảnh có bản QA kéo dài thời gian để quan sát; thông số source vẫn 900ms.

[Receipt kiểm chứng](../04-architecture/evidence/contact-video-motion-verification.json) và E-VIDEO-MOTION-13 trong [delivery register](../05-agile/delivery-register.md) giữ CI/build/HTTP và phiên bản bàn giao thực tế. Thiết bị touch thật, reduced-motion từ hệ điều hành, browser không hỗ trợ API, protected deployment browser, editor/UAT và Web Vitals vẫn chưa được nhận PASS.
