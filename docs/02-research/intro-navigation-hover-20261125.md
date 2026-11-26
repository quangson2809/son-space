# Intro, chuyển mục, hover và decor — Dennis → Studio

Yêu cầu mới của Sơn ngày 25/11/2026: phân tích lại lần đầu vào trang, chuyển sang mục khác, hover; thêm decor động nhưng trưởng thành. Thực hiện trên branch feature/pw15-payload-spike, nền bf4537d. Đây là phần nối tiếp Studio đã chọn, không tạo website khác.

**Cập nhật tiếp:** [phân tích video Contact](contact-video-motion-20261125.md) thay chuyển mục 620ms ở bảng lịch sử bên dưới bằng curtain độc lập có tên đích 900ms, menu nổi và magnetic nền/chữ riêng. Intro/decor và nguyên tắc dữ liệu tiếp tục giữ.

## Nguồn kiểm lại

Đã mở [Home](https://www.dennissnellenberg.com/) bằng browser, chọn Work và quan sát màn chào/tên trang cùng nội dung đích. Đọc trực tiếp [JavaScript đang được website phân phối](https://www.dennissnellenberg.com/assets/js/index-new.js) và danh sách script trong HTML Home. GSAP, Barba, ScrollTrigger và Locomotive là dependency của nguồn tham khảo; không tự đưa chúng vào dự án Sơn.

Browser xác nhận màn nền tối/chữ giữa màn hình và trạng thái trang Work sau điều hướng. Thông số chính xác bên dưới lấy từ source, không đo từ screenshot hoặc suy ra tổng thời gian bằng cách cộng các tween chạy chồng nhau.

| Hành vi nguồn | Bằng chứng trong source | Nguyên lý thiết kế |
|---|---|---|
| Intro lần đầu ở Home | initLoaderHome: home-active chuyển lời chào bằng stagger .15s; loading-screen đi lên .8s; main .once-in vào 1.5s, stagger .07s | Có phần mở màn riêng, rồi mới mở bố cục theo thứ bậc |
| Intro khi vào trực tiếp trang khác | initLoader có timeline riêng, không dùng chuỗi lời chào dài của Home | Phân biệt lần đến đầu và điều hướng tiếp theo |
| Chuyển mục | pageTransitionIn: nền đi từ dưới lên .5s, lớp chữ .8s, nền rút lên .8s; pageTransitionOut đưa nội dung vào 1s, stagger .05s, delay .8s | Nền che và nhịp mở nội dung tạo cảm giác hai trang thuộc cùng một hệ |
| Mép cong | rounded-div-wrap có top/bottom, chiều cao thay đổi theo timeline | Tấm chuyển cảnh có khối lượng, thay vì chỉ đổi opacity |
| Hover nút | btn-fill đi vào/ra .6s; magnetic dịch nút và chữ theo vị trí chuột; reset bằng Elastic.easeOut | Phản hồi có hướng, có lớp nền/chữ và có độ trễ vật lý |
| Hover công việc | initStickyCursorWithDelay cùng mouse-pos-list-image/btn | Preview phụ trợ bám ngữ cảnh, tên dự án vẫn là điểm điều hướng |

Source Dennis có dừng/khởi động lại scroll trong timeline. Studio không cần kế thừa quyết định này: đọc bài, thanh cuộn, link, Back và mở tab mới vẫn theo hành vi trình duyệt.

## Khoảng trống của Studio trước đợt sửa

Studio có reveal/pointer/parallax nhưng chưa có mở màn và chuyển tiếp giữa các document. Tên/ảnh gần như vào cùng một nhịp; menu không chỉ rõ mục hiện hành; decor chủ yếu là chi tiết tĩnh và emoji chào. Thiếu một hệ phân vai, không đơn thuần thiếu số lượng animation.

## Bản áp dụng

| Lớp | Quyết định của Studio | Nguồn chỉnh |
|---|---|---|
| Intro | Một câu “Xin chào.” trên nền mực xanh; 1100ms, chỉ lần đầu trong tab. Lớp nền rút lên cùng mép cong. Không giả phần trăm tải | MotionChrome, motion-chrome.css, motion.intro, sitePresentation.motion |
| Tên/ảnh | Tên được mở qua mask, ảnh/lời chào/headline/intro có stagger 60ms; entry 900ms. Nội dung theo sau phần mở màn ở mốc 440ms | StudioHome, StudioMotion, motion.enter |
| Chuyển mục | Native cross-document view transition, 620ms: nền mực, trang cũ lùi lên 5vh và dịu đi, trang mới mở qua mask cong từ dưới | motion.route, motion-chrome.css |
| Fallback | Trình duyệt chưa hỗ trợ vẫn theo anchor gốc và có entry nhẹ. Không chặn click, tự fetch HTML hoặc dựng router thứ hai | HTML anchor và progressive enhancement |
| Menu | Underline đi có hướng, chấm phản hồi hover, aria-current cho mục hiện tại và mục chứa trang chi tiết | SiteNavigation, reading.css |
| Hover nội dung | Ảnh nhích/zoom tối đa 2.5%; đường gạch dưới case mở dần; hàng bài dịch 6px; nhãn dự án/magnetic hiện có được giữ | studio.css, project-card.css, motion-effects |
| Decor | Đồ họa quỹ đạo nguyên gốc: hai ellipse mảnh, vòng chấm, một điểm chạy chu kỳ 24 giây. Nét cong chú thích được vẽ một lần 1400ms | StudioDecor, studio-decor.css, motion.decor |
| Quyền kiểm soát | Decor có nút pause/resume, ghi lựa chọn trong sessionStorage, dừng khi ra viewport/tab ẩn; reduced-motion hiển thị hình tĩnh | StudioDecor và media query |

Các giá trị của Studio là quyết định triển khai cho trang Sơn; không phải thông số được sao chép từ Dennis. Không dùng rainbow, confetti, elastic bounce hoặc nền hạt phủ lên phần đọc. Decor nằm quanh ảnh, không chèn vào body bài hoặc làm thay đổi vị trí nội dung.

## Biên kỹ thuật và lỗi cần tránh

Native transition dựa trên các anchor cùng origin; không cản modifier-click, download, mailto/tel, fragment hoặc cảnh báo rời editor. Chỉ frontend layout opt-in, không đổi Payload Admin. Không cần package mới hoặc framework experimental flag.

MotionChrome có script nhỏ trước phần nội dung để quyết định intro một lần. Khi JS không chạy, curtain mặc định không hiển thị; khi inline script chạy nhưng bundle client lỗi, CSS vẫn tự kết thúc curtain. Curtain không bắt focus, không lock scroll và không nhận pointer. sessionStorage bị chặn thì bỏ intro. Đây là chuyển động giới thiệu, không phải trạng thái tải dữ liệu hoặc báo thành công.

Nếu browser đã chạy native transition, StudioMotion không chạy lại title entry để tránh hai nhịp đè nhau. Observer/listener/RAF giữ cleanup khi chuyển route/media query. Reduced-motion bỏ curtain, native motion và decor động. Pause chỉ điều khiển phần decor, không trì hoãn hành động của người xem.

Tham khảo API gốc: [Chrome — cross-document transitions](https://developer.chrome.com/docs/web-platform/view-transitions/cross-document), [MDN — @view-transition](https://developer.mozilla.org/en-US/docs/Web/CSS/@view-transition). Việc một browser hỗ trợ API không thay phép thử trên thiết bị thật.

## Kiểm chứng

Browser QA chạy actual component với snapshot public tách khỏi DB. Đã thấy màn Xin chào, trạng thái sau intro, Home → Dự án và Back, aria-current Dự án, không intro lại trên trang đích, pause đổi trạng thái và chiều ngang 1348/1348. Những kiểm thêm và kết quả CI/Preview theo delivery register. Không xem source khai báo CSS là bằng chứng hover/touch/reduced-motion đã thử toàn bộ.

[Hướng dẫn bảo trì](../03-design/presentation-maintenance.md), [nghiên cứu trước](reference-motion-applied-20261125.md).
