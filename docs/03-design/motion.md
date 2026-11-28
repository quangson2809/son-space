# Motion và tương tác có mục đích

Thiết kế đề xuất, chưa phải đặc tả đã đo trên website tham khảo. Chất liệu R12–R17 được chọn theo lợi ích và khả năng dùng, không sao chép toàn bộ hiệu ứng.

| Tương tác | Trigger/phản hồi | Fallback và điều kiện |
|---|---|---|
| Link/nút | Hover/focus nhấn trạng thái; thử khoảng 120–220 ms | CSS trước; focus không phụ thuộc animation |
| Dự án | Chọn tên/hình mở case; preview phụ nếu cần | Mọi thông tin thiết yếu hiện sẵn, chạm/bàn phím mở được |
| Trang đọc | Chuyển mục có chủ đích; không delay để chờ hiệu ứng | Reduced motion chuyển tức thời; Back/URL/scroll hoạt động |
| Lưu bài | Chờ đáp ứng thật, báo đang lưu/đã lưu/lỗi | Không hiệu ứng “thành công” trước khi dữ liệu được ghi |
| Tìm nội dung | Cập nhật kết quả/trạng thái | Giữ từ khóa, không nhảy focus, có lỗi/thử lại |
| Góc cá nhân | Một đồ vật dẫn đến câu chuyện/nội dung | PW-17 Later; có link/menu thay thế |
| Video | Người xem chủ động mở/phát | Không autoplay âm thanh; có link nguồn khi tải lỗi |

Luồng R1 dùng CSS transitions/transform/opacity khi đủ. Chưa chọn GSAP, Three.js, WebGL, scroll hijacking hoặc bộ chuyển cảnh toàn site. Chỉ bổ sung qua thử riêng có tác dụng rõ và phép đo trước/sau.

Tôn trọng prefers-reduced-motion, không tạo animation lặp phân tán việc đọc. Không animate layout khiến đổi chỗ nút lưu/publish. Nội dung và thao tác vẫn dùng được khi hiệu ứng tắt hoặc JavaScript cho phần trang trí lỗi.

## Cập nhật theo yêu cầu 25/11: intro và chuyển mục

Đã chọn native cross-document transition cho các anchor frontend, không thêm motion library hoặc router. Intro khi mở trực tiếp hoặc tải lại trang chủ, choreography tên/ảnh và decor quỹ đạo theo [bản phân tích](../02-research/intro-navigation-hover-20261125.md). Các cổng kiểm browser/performance/UAT vẫn giữ theo evidence; không nhận tuyên bố hỗ trợ API là nghiệm thu toàn site.

Đánh giá tiếp từ [video Contact](../02-research/contact-video-motion-20261125.md): curtain độc lập 900ms có tên mục đích, trang cũ/mới đứng yên bên dưới; menu native dialog mở 420ms/đóng 280ms/stagger 45ms; magnetic nền 12×10px, chữ 6×4px và fill 360ms. Giá trị chọn cho Studio, không phải thời lượng suy từ video. Script head đăng ký pagereveal trước capture; visibility chỉ được dọn tại finished. Mobile chưa có client vẫn hiện liên kết thường. Decor giữ quỹ đạo chậm, không thêm chuyển động lặp trên body bài.

Theo [video Home mới](../02-research/home-intro-buttons-marquee-20261125.md), intro dùng ba lời chào trong1900ms, sau đó rút nền; getIntroTimeline tính cả nhịp mở nội dung theo số lời chào. Hero có marquee tên linear26s không có nút pause; dừng khi khuất viewport/tab, reduced-motion dùng chữ tĩnh. Header có hover tên trong mask; MagneticLink dùng tab/pill/circle nhưng giữ vùng bấm cố định, focus rõ và semantics anchor. Không áp chuyển động lặp vào body bài hoặc editor.

## Cập nhật 26/11: intro khi reload và motion Studio

Intro trên trang chủ không còn khóa sessionStorage, chạy khi reload/mở trực tiếp; chuyển mục nội bộ dùng native route curtain riêng. Nhịp reveal tính theo thời gian đã trôi qua từ lúc head kích hoạt, có cleanup dự phòng. Marquee/decor bỏ nút điều khiển, giữ dừng ngoài viewport/tab và reduced motion; cần kiểm lại khả năng tiếp cận nội dung chuyển động liên tục (WCAG 2.2.2). Ảnh dùng clip-path reveal và parallax độc lập với hover transform. Không thay CMS/schema/dependency. Thời lượng và biên độ là lựa chọn thiết kế, chưa đo browser.

Intro tiếp tục được sửa theo [readiness gate](../02-research/intro-visibility-fix-20261125.md): trạng thái pending chờ DOMContentLoaded + hai frame rồi mới playing. Nội dung nhận thời điểm bắt đầu thật, không tiêu hết timeline trong lúc parse. check:motion kiểm lifecycle, không thay browser.

## Hero tràn màn hình — 26/11

Theo [nghiên cứu video desktop/mobile](../02-research/fullscreen-hero-20261126.md), hero ảnh phủ100svh với tên chạy ngang và headline CMS đặt trên ảnh. Header overlay; giới thiệu dài/CTA ở section kế tiếp. Reveal ảnh dùng clip-path trên wrapper, parallax trên lớp riêng; không chồng hai controller transform. Reduced-motion giữ một bản tên tĩnh.

## Cuộn hero và icon — 26/11

[Phân tích scroll/theme](../02-research/hero-scroll-theme-20261126.md): hero có ba lớp scroll transform/opacity độc lập với clip-path intro và track marquee; cuộn về đầu trả trạng thái ban đầu. Wheel desktop giảm hệ số0,8 và nội suy theo thời gian; touch/nested scroll/form/dialog/keyboard/history giữ native. Reduced-motion dọn controller và root scroll-behavior:auto. Các giá trị ở motion.hero/scroll là lựa chọn Studio; chưa nhận feel hoặc performance browser đã đạt. Theme icon giữ cả Tự động/Sáng/Tối với nhãn truy cập.

## Contact/sidebar chậm hơn —26/11

Theo yêu cầu mới, route curtain1400ms và sidebar mở720/đóng560/stagger70ms; sceneEase dùng cubic-bezier(.77,0,.175,1). Capture transform hiện tại trước hủy mở nếu người xem đóng sớm; không phát lại từ vị trí đã mở hết. Giữ anchor/native dialog/finished cleanup/reduced-motion. [Thiết kế Contact và inbox](../02-research/contact-inbox-layout-20261126.md) nối bố cục, chức năng và giới hạn kiểm browser.

## Hover nghiêng và nảy nhẹ —26/11

Theo yêu cầu Sơn, nâng cơ chế pointer hiện có thành lò xo tắt dần trên lớp nền/chữ con. Nền CTA dịch6×4px/nghiêng1,2°, chữ3×2px/nghiêng ngược0,4°; liên kết điều hướng/chủ đề/kênh liên hệ và icon dùng2,5×1,5px/nghiêng0,6°. Có xung nhỏ một lần khi vào, không lặp rung; frequency21 và damping0,72 là lựa chọn Studio, không phải số đo Dennis. Hồi về từ vị trí hiện tại khi rời, đổi hướng liên tục, dừng RAF khi nghỉ. CSS transition transform tắt trên lớp đã có controller để tránh hai nhịp nội suy.

Anchor/button bên ngoài giữ geometry; native href/form/aria-current/focus giữ nguyên. Bàn phím, nhấn, pointercancel, cuộn và blur dọn transform ngay; touch/reduced-motion không gắn pointer controller. Reveal/marquee/parallax/menu tiếp tục sở hữu lớp riêng; MutationObserver nhận các link đến sau Suspense. Body rich text/editor không gắn hiệu ứng này. CSS fallback chỉ dịch nhẹ khi chuột fine/no-preference. check:motion có thêm kiểm pointer controller, gồm interruption, cleanup, disabled, giới hạn biên và60/120Hz; kiểm này không thay browser feel/mobile.

## Nền lá không phủ nội dung —27/11/2026

Theo yêu cầu Sơn, body frontend tạo ngữ cảnh xếp lớp riêng: canvas lá ở0, wrapper nội dung ở1; curtain và native dialog giữ cơ chế hiện có. Các lớp âm của ảnh hero vẫn nằm trong ngữ cảnh riêng của hero, cao hơn canvas. Không thêm transform vào wrapper hoặc thay hình học vùng bấm.

Mặt nạ canvas loại hoàn toàn vùng giữa theo site-width/site-gutter hiện hành, thay gradient cũ chỉ làm mờ. Mép che chuyển tiếp8px nằm trọn trong phần lề. Mobile dùng lề20px khớp bố cục và8 lá thay12; desktop giữ24, màu lá/gió/tốc độ không đổi. Giữ pointer-events:none, reduced-motion và dừng khi tab ẩn.

Thay đổi chỉ ở lớp trình bày và cấu hình số lá; không thay CMS, dữ liệu, schema hoặc dependency. Kiểm build/CI và giới hạn browser được ghi tại delivery register; kiểm source không thay nghiệm thu trực tiếp cuộn/hover/menu/theme trên thiết bị.

## Nền lá xuyên suốt trang công khai — 28/11/2026

Sơn làm rõ lá cần rơi khắp nền phía sau chữ và các phần tử. Mục này thay phạm vi hai lề của bản 27/11: bỏ mask giữa, giữ canvas ở lớp 0 và nội dung ở lớp 1. Opacity toàn canvas là .28 desktop/.2 mobile để nền đi qua cả khu vực có chữ mà vẫn nhẹ. Giữ số lá 24/8, màu, gió, tốc độ và reduced-motion/visibility/cleanup.

FallingLeaves hiện thuộc layout frontend và bật trên mọi trang công khai, gồm Về Sơn, Dự án, Liên hệ, danh sách và chi tiết bài. Tắt trong /xem-truoc và các đường con; Payload Admin dùng layout riêng nên không có canvas. Section Không gian bỏ nền đặc không cần thiết để nhìn thấy lá phía sau. Ảnh, thẻ tài nguyên, form control, hero ảnh và khối kết nối tối vẫn giữ bề mặt riêng, che lớp nền theo đúng thứ tự hiển thị. Không tăng khoảng cách bố cục chỉ để lộ hiệu ứng.

verify:http kiểm canvas trang công khai thay điều kiện cũ không có lá ở bài chi tiết. Build/HTTP không chứng minh cảm nhận motion; kết quả trực tiếp và giới hạn ghi tại delivery register.
