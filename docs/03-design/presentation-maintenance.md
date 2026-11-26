# Thay giao diện và tài nguyên

Giao diện Studio dùng các cấu hình tĩnh typed; nội dung thật tiếp tục biên tập qua CMS. Không phải sửa JSX cho mỗi ảnh hoặc thêm bài bằng file HTML.

| Muốn thay | Nguồn chuẩn | Thao tác |
|---|---|---|
| Lời chào, tiêu đề section, nhãn link/menu/footer | [site-presentation.ts](../../src/config/site-presentation.ts) | Sửa chuỗi trong object; tên/intro/headline từ CMS có ưu tiên |
| Chân dung/ảnh ngang | [site-media.ts](../../src/config/site-media.ts) | Đặt ảnh đã được phép dùng trong public/images; sửa src/alt/width/height/position |
| Ảnh dự án | projectMedia trong cùng file | Dùng slug đã publish làm khóa; trang chủ và chi tiết dùng chung ProjectImage; không có ảnh thì không dựng minh họa giả |
| Màu, font stack, khoảng lề | [tokens.css](../../src/styles/tokens.css) | Sửa token light/dark; kiểm tương phản và chiều rộng nhỏ |
| File font/weight/display | [typography.css](../../src/styles/typography.css) và [nguồn font](../../public/fonts/README.md) | Thay file có quyền dùng; kiểm tiếng Việt; cập nhật @font-face và license |
| Nhịp vào trang, chữ chạy, reveal, biên pointer/parallax/curve, cỡ nhãn | [motion.ts](../../src/config/motion.ts) | Nhịp intro được getIntroTimeline tính theo số lời chào; hero.marqueeDuration là vòng chữ. CSS nhận token từ MotionHead/StudioMotion/component |
| Bố cục home | StudioHome/studio.css | Chỉ bố cục; không nhét URL/ảnh hoặc nội dung CMS vào template |

## Thay một ảnh

1. Chuẩn bị ảnh được phép dùng; tối ưu kích thước phù hợp và bỏ metadata vị trí. Không gán ảnh stock thành ảnh cá nhân hoặc bằng chứng dự án.
2. Thêm file vào public/images, dùng tên ổn định; sửa một entry ở registry. width/height là kích thước file thật, position là object-position để giữ đúng khuôn mặt/chủ thể.
3. ProjectImage tự tìm theo slug. Không hardcode nhánh FIDO hoặc URL khác trong component. Slug đã publish giữ nguyên theo contract CMS.
4. Chạy typecheck/check và build+HTTP trên Preview; xem thật ở360/768/1280px, theme và bàn phím. HTTP không thay kiểm crop/bố cục.

Không nhúng URL ảnh ngẫu nhiên vào nhiều component. Nếu muốn dùng URL ngoài thay file local thì cần cấu hình remotePatterns phù hợp trong Next; không tự mở wildcard cho mọi host.

## Biên mã nguồn

- StudioHome/SiteShell/SiteImage/ProjectImage là presentation, không tự fetch CMS hoặc tính quyền.
- StudioMotion là client boundary cho hiệu ứng; nhận server-rendered children, không chuyển toàn bộ CMS object sang client. Cleanup observer/listener/RAF/animation khi đổi route hoặc media query.
- read-site/read-post, collections/global và quyền draft/publish giữ nguồn nội dung; đợt visual không đổi schema hoặc ghi DB.
- JSON fixture kiểm component chỉ ở scratch, không thêm route mẫu vào app. Bộ seed cũ không được phục hồi.
- Thay nhiều entry ảnh không cần thêm component tương ứng; tránh abstraction/provider mới khi registry hiện có đủ.

## Dùng chung thẻ dự án và hiệu ứng

ProjectCard/project-card.css được Home và ProjectList dùng chung; headingLevel chọn h3/h2 theo màn hình. Thêm dự án và registry ảnh không cần thêm nhánh JSX theo tên dự án. ProjectImage nhận sizes theo vị trí hiển thị.

StudioMotion chỉ điều phối effect; motion-effects.ts giữ pointer/scroll và trả cleanup. Tọa độ dùng transform trực tiếp, không cập nhật left/top hoặc React state theo frame. Khi thêm component trong Suspense, giữ data-studio-card/reveal/visual/pointer đúng vai trò để controller nhận nội dung đến sau.

Khối kết nối có palette contact riêng trong tokens.css; phần nền rộng dùng container query width để không tính thêm độ rộng scrollbar. Curve là trang trí, không chứa thông tin hoặc thao tác. Không đổi chữ/ảnh/CMS để thử giảm motion.

[Nghiên cứu và quyết định áp dụng](../02-research/reference-motion-applied-20261125.md) nối nguồn tham khảo với vị trí triển khai và giới hạn kiểm chứng.

## Intro, chuyển mục và decor

- MotionHead đặt script classic/token trong head; intro-script.ts quyết định mở trực tiếp/reload Home, không phát lại khi điều hướng nội bộ/history/native transition. Không dùng cờ đã xem trong storage. Pending giữ câu chào đầu; DOMContentLoaded + hai frame bắt đầu playing. StudioMotion nhận studio:intro-ready và trừ thời gian đã trôi qua khỏi delay. Đổi lời chào tại sitePresentation.motion.introWords, nhịp tại motion.intro; getIntroTimeline dùng chung. animationend/pagehide/reduced-motion dọn intro. Route curtain riêng giữ tới transition.finished; không ẩn tại ready vì snapshot mới còn sống. Không đưa dữ liệu CMS hoặc tiến độ tải giả vào màn chào.
- StudioDecor là đồ họa nguyên gốc, chu kỳ tại motion.decor.orbitDuration; SVG/style nằm riêng. Không có nút dừng; tự dừng khi không nhìn thấy/tab ẩn, reduced-motion dùng hình tĩnh.
- SiteNavigation đọc pathname để đánh dấu mục hiện tại; inline ở header desktop, native dialog ở mobile/khi cuộn mất header. Nhãn tại sitePresentation.menu, nhịp tại motion.menu. Giữ fallback anchor khi client chưa sẵn sàng, Escape/backdrop/focus của dialog và hành vi mặc định của liên kết. Không thêm preventDefault/fetch/router để sửa hiệu ứng.
- MagneticLink có vùng bấm cố định; data-studio-surface và data-studio-fill giữ nền/fill, data-studio-content giữ chữ. Props shape chọn pill/tab/circle, tone chọn outline/solid/contact; nội dung truyền từ config. studio-button.css chỉ giữ hình dáng và palette. Ellipse fill phải lớn hơn vùng ngoài để phủ đủ capsule. motion.pointer.surfaceX/Y và magneticX/Y là hai biên riêng; fillDuration điều khiển nhịp nền vào từ dưới/thoát lên. Không transform anchor chứa toàn bộ vùng bấm.
- StudioMarquee nhận name từ CMS, h1/lời chào giữ bản tên đọc được; các nhóm lặp là aria-hidden. Hai nhóm bằng nhau, không tự thêm padding khác nhau vì sẽ tạo bước nhảy ở vòng nối. Giữ overflow trong khung để không làm tràn ngang. Dùng CSS linear và chỉnh một vòng ở motion.hero.marqueeDuration.
- useAmbientMotion dùng chung cho StudioDecor/StudioMarquee, chỉ trả ref và theo dõi viewport/tab. Nút, state và khóa storage pause đã gỡ theo yêu cầu Sơn; không tái dùng cờ cũ để khóa animation. SSR/JS lỗi để decor/chữ đứng yên; reduced-motion không chạy loop.
- Hover thương hiệu nằm tại SiteShell/site-brand.css: giữ aria-label/link Home, lớp nhìn thấy aria-hidden; chữ di chuyển bên trong mask. Đổi nhãn ở sitePresentation.identity, không thêm dữ kiện tên mới chỉ để hiệu ứng dài hơn.
- Native transition là progressive enhancement, cần giữ fallback. Đường draft/editor/quyền không được thay vì muốn animation chạy.

[Phân tích intro/chuyển trang/hover](../02-research/intro-navigation-hover-20261125.md) giữ nguồn, thông số và ranh giới triển khai.

[Đánh giá lại từ video Contact](../02-research/contact-video-motion-20261125.md) thay phần chuyển trang 620ms trước đó bằng curtain nhãn đích 900ms; bổ sung menu nổi và magnetic hai lớp.

[Video Home và bản intro/hero mới](../02-research/home-intro-buttons-marquee-20261125.md) thay intro một câu bằng chuỗi 1900ms; bổ sung marquee (bản lịch sử có pause), hover tên và bộ CTA có ba hình dạng.

[Sửa intro không thấy và bỏ nút dừng](../02-research/intro-visibility-fix-20261125.md) thay chính sách một lần/tab ở bản video Home. Chạy npm run check:motion khi sửa lifecycle; browser vẫn cần được kiểm riêng.

## Hero full-screen — 26/11

- StudioHome giữ hero trước studio-content. Hero chỉ có h1 đọc được, ảnh, headline và tên chạy; studio-about giữ introduction/CTA/ảnh phụ. Không đưa nội dung CMS vào JSX tĩnh.
- Ảnh nền mới ở siteMedia.hero: src/alt/kích thước/position/mobilePosition. SiteImage nhận crop bằng CSS custom properties; breakpoint hero chọn mobilePosition. Ảnh có priority và sizes100vw, ảnh bên dưới lazy theo Next mặc định.
- studio.css giữ100svh, lớp ảnh phủ/gradient, vị trí summary/marquee và header overlay chỉ khi có hero. Header không transform để menu fixed/dialog giữ hệ tọa độ. CSS mobile đặt summary dưới tên; không ép bố cục desktop vào khung hẹp.
- data-studio-image-reveal animate clip-path; lớp drift riêng giữ parallax, ảnh con giữ hover. Không dùng hai controller ghi transform lên một lớp.

## Icon và scroll hero — 26/11

- ThemeControl dùng icon button44px, giữ ba chế độ và localStorage hiện có. Nhãn/thứ tự tại sitePresentation.theme; theme-control.css giữ màu/focus/hover. Không đưa select cũ trở lại header.
- Headline hero vẫn từ CMS; chuỗi đã đúng yêu cầu26/11, không nhân bản tại config hoặc ghi DB.
- motion.hero giữ drift/scale/fade/nameShift; motion.scroll giữ hệ số wheel và settleDuration. Scroll hero là scrub theo geometry, không dùng entered WeakSet để khóa lượt quay lên.
- motion-effects.ts đọc rect trước rồi ghi transform/opacity vào các lớp data-studio-hero-image/copy/name. Giữ wrapper clip-path/track marquee riêng.
- scroll-smoothing.ts chỉ điều phối wheel desktop và scrollY thật; StudioMotion quản vòng đời/media query. Không gắn controller trong setup reveal vì Suspense có thể gọi setup nhiều lần. data-native-scroll cho vùng cần cuộn native; nested scroll/form/media/dialog tự được loại.
- Chạy check:motion khi sửa controller; bộ này có kiểm ngắt, đảo hướng,60/120Hz, cleanup và hero reverse. [Phân tích và giới hạn](../02-research/hero-scroll-theme-20261126.md) giữ lựa chọn/nguồn; vẫn cần kiểm trực tiếp browser để chốt cảm giác.

## Kết nối và hộp thư —26/11

StudioContact giữ bố cục/CMS public facts; ContactForm nhận server action trực tiếp qua prop/useActionState và permalink; chỉ giữ input/pending/error/success, nhận lại values trên phản hồi lỗi. Copy/chủ đề/giới hạn ở config/contact.ts, phần giới thiệu ở sitePresentation.contactPage. Server submit-contact kiểm/lưu native Payload; ContactMessages giữ access/field schema. Sửa field phải đồng bộ parser/form/types/native migration/check:contact/integration job. Giao diện Admin dùng native collection, không thêm dashboard riêng.

Scene duration/ease và sidebar nhịp ở motion.ts; SiteNavigation giữ interrupt/cleanup, motion-chrome.css giữ phần trăm curtain. [Job riêng và ranh giới](../02-research/contact-inbox-layout-20261126.md) giải thích cách kiểm migration; không đổi vercel.json web thành pipeline tự ghi fixture.

## Góp ý nội dung Home/Về mình —26/11

Theo góp ý Sơn khi review V1, Home bỏ khối Vẫy tay chào; StudioHello, state/handler, CSS studio-hello, home.hello và motion.greeting đã được gỡ cùng nhau. Lời chào tĩnh và intro hiện hành vẫn dùng cấu hình chung. Tiêu đề phần danh sách trong trang Về mình là “Mình có thể giúp những gì”, đổi tại sitePresentation.aboutPage.helpTitle; các mục vẫn lấy từ profile.interests đã publish trong CMS, không đổi schema hoặc tự điền nội dung dịch vụ.

## Ba không gian nội dung —26/11

config/spaces.ts giữ slug/domain label/tone, UI copy và URL helpers. Tên/giới thiệu/body xuất bản nằm trong collection Không gian; migration chỉ chứa snapshot khởi tạo, không sửa migration cũ để cập nhật nội dung. Native Admin → Không gian để sửa/lưu nháp/preview/publish; bài/dự án chọn nhiều Không gian tại sidebar, để trống để chỉ vào danh sách chung. read-spaces/read-post/read-site sở hữu truy vấn và quyền; SpaceContent/SpaceNavigation dùng chung cho ba trang, CSS spaces.css có điểm nhấn theo tone. Không nhân ba renderer hoặc đổi slug bài cũ.

vercel.content-spaces.json + scripts/content-spaces-job.ts là job schema/fixture Preview chủ động; root vercel.json vẫn web chỉ đọc. Rollback code có thể dùng bản Preview trước và giữ schema additive; không chạy down trên kho đã biên tập vì mất phân loại/giới thiệu mới. Fingerprint không thay backup/restore toàn DB ở cổng ra mắt. T-17/native HTTP không thay browser/UAT.

## Màu trung tính và điểm nhấn —26/11

Mọi giá trị màu public tập trung trong tokens.css: light-*/dark-* cho nền, mực, chữ phụ, đường, control và ba accent. Contact có nhóm riêng; hero/backdrop/bóng dùng overlay-rgb. Component dùng semantic alias, không nhân mã hex ở CSS con. Đổi giá trị một lần để chế độ theo hệ thống và chọn Tối dùng cùng bảng dark.

spaces.css ánh xạ data-space-tone sang accent tương ứng và kế thừa vào hover/focus/nút. Landing có tone sẵn; danh sách và chi tiết nhận tone từ không gian đã được reader xác thực, URL không có context dùng accent chung. Không thay phân loại CMS hoặc metadata canonical để đổi màu. Nền ProjectImage theo surface cho cả hai theme; lựa chọn văn bản dùng accent/on-accent, input có control-line riêng, Contact giữ trạng thái lỗi/pending native.

Khi sửa màu, kiểm cặp thường/hover/focus, chữ trên surface, control boundary và placeholder có opacity. E-PALETTE-21 trong delivery register sẽ giữ kiểm số/CI/build/HTTP cùng giới hạn browser; không thêm fixture DB hoặc nhận palette đã được Sơn nghiệm thu trước review Preview.

## Vàng thay cobalt —26/11

Phần mềm và nhấn chung: light-software giữ màu chữ/link, light-software-fill giữ nền vàng và dark-software giữ điểm nhấn tối; contact-accent là vàng trên charcoal. accent-fill dành cho nền có chữ; accent dành cho chữ/đường/focus. on-accent là chữ xám than trên vàng; Finance/People ánh xạ on-space-accent để giữ chữ trắng ở light và chữ tối ở dark. Đổi nền hover, stamp, pointer label, selection phải dùng accent-fill, tránh ghép chữ tối với vàng sẫm dùng cho link. E-GOLD-22 giữ candidate và kiểm màu mới; E-PALETTE-21 giữ lịch sử cobalt.

## Tetradic và pointer spring —26/11

- tokens.css giữ hai màu light-violet/dark-violet và alias accent-complement; bốn họ RYB là vàng–tím, cam đỏ–xanh ngọc. Vàng là nhấn chung; tím chỉ ở decor/Ghi chép, teal/cam theo không gian. Không thay semantic on-accent hoặc đưa hex vào component.
- motion.pointer giữ biên nền/chữ, tilt, linkX/Y/linkTilt, frequency/damping/enterImpulse và ngưỡng nghỉ. motion-effects.ts dùng nghiệm lò xo theo thời gian, chỉ RAF khi đang tiến về đích; không state React mỗi frame. data-pointer-managed tắt CSS transform transition khi JS sở hữu lớp đó.
- Opt-in link/icon: đặt data-studio-hover trên native anchor/button và data-studio-content trên lớp chữ/icon con. Không transform target và không gắn lên body bài/editor. Giữ marker điều hướng bằng class navigation-marker; selector span chung sẽ làm ẩn lớp chữ. Brand mask vẫn grid, chuyển chữ bên trong mask độc lập.
- StudioMotion quản media query, cleanup/path và link streamed. pointer-motion.css giữ fallback/reduced-motion toàn frontend; studio-button.css giữ lớp CTA. Không gắn controller thứ hai vào cùng transform; chạy npm run check:motion khi đổi controller (intro/scroll/pointer) và kiểm trực tiếp browser khi được phép. Bộ mock không đánh giá cảm giác, hình vẽ hoặc touch thật.

## Lá theo gió và bài/video —26/11

[Phân tích và giới hạn](../02-research/falling-leaves-resources-20261126.md). Thay mật độ/hình lá/màu/tốc độ tại src/config/ambient.ts; mặt lá/gân ở FallingLeaves, mask ở falling-leaves.css. Copy nội dung tại src/config/resources.ts; lưới/ảnh bìa đồ họa/breakpoint ở ResourceCards/resources.css. Nội dung thật vẫn biên tập trong CMS: thêm hyperlink YouTube vào body rồi publish; video xuất hiện trong kết quả bài tương ứng. Không nhập iframe hoặc sửa template từng bài. Có nguồn video thì Home hiện khu video, danh sách hiện trạng thái rỗng khi chưa có. Giữ check:resources khi đổi bộ nhận URL.
