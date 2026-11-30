# Son’s Space

30/11 — [kiểm lại kho ảnh CMS](docs/04-architecture/cms-images-20261130.md): đã nhận hai khóa Preview và redeploy, nhưng Supabase trả SignatureDoesNotMatch403. Upload/chèn ảnh thật vẫn bị chặn; cần đối chiếu cặp S3 gốc. Toolbar có sẵn, không nhận source/HTTP là kiểm thao tác ảnh thật.

Đợt 28/11: [đo và tối ưu trang chủ](docs/04-architecture/home-performance-20261128.md), kèm [audit hiện hành](docs/04-architecture/evidence/dependency-audit-20261128.json). Đã có số SSR trước/sau; Web Vitals/browser performance còn chưa đo được.

Đợt26/11 hiện hành: [upload ảnh và trang đọc](docs/02-research/media-reading-20261126.md). Collection Thư viện ảnh, ảnh bìa Posts, renderer có alt/chú thích/mục lục; dùng Supabase Storage và adapter chính thức đã được Sơn chọn. Trạng thái kết nối và bước thay cặp S3 ở báo cáo30/11; upload thật chưa qua. Phần YouTube API/collection video đã hoãn theo yêu cầu mới.

Website cá nhân của Sơn, dùng Next.js/React, Payload CMS và Supabase PostgreSQL. Source chuẩn là quangson2809/son-space. Runtime hiện ở root; prototype tĩnh được giữ tại prototype để tham khảo. Không coi source tích hợp hoặc Preview là bản đã ra mắt.

## Phạm vi hiện hành

Candidate hiện dùng [hồ sơ Quang Sơn đã xác nhận](docs/01-product/confirmed-profile.md), Facebook thật và FIDO cá nhân; trọng tâm hiện tại là review và chốt nội dung V1. LinkedIn để trống; gỡ banner mẫu và hai trang thử giao diện. Studio/motion giữ hướng Sơn đã chọn; ảnh giao diện FIDO là ảnh thật từ dự án. Ảnh thật đã tích hợp qua registry; thẻ dự án dùng chung Home/danh sách, motion và font có cấu hình riêng. [VIS-01](docs/05-agile/sprints/VIS-01.md) giữ Forecast, chưa Active; Browser QA với snapshot public của các bản Studio cũ là bằng chứng lịch sử; Contact/scroll mới chưa được kiểm trực tiếp do policy công cụ. Thiết bị mobile thật, reduced-motion hệ điều hành, editor và UAT còn cần kiểm.

Đang chuẩn bị ra mắt V1 theo [trình tự sáu bước Sơn đưa ngày26/11](docs/05-agile/v1-launch-readiness.md): chốt nội dung → kiểm website/CMS → hiệu năng/phụ thuộc → dữ liệu/phục hồi → cấu hình Production → duyệt và phát hành. Trọng tâm hiện tại là Sơn review candidate ở bước1; chưa có quyết định D-07, chưa nhận UI/UAT/restore đã đạt hoặc tự kích hoạt Sprint. Các mốc “Bước6” trong bàn giao SDLC cũ là lịch sử chuẩn bị, không phải phê duyệt ra mắt.

Trước thay đổi, đọc [AGENTS](AGENTS.md), [project rules](docs/06-decisions/project-rules.md), [requirements](docs/01-product/requirements.md), [use cases](docs/01-product/use-cases.md), [screen specifications](docs/03-design/screen-specifications.md) và source liên quan.

## Chức năng trong source

| Đường dẫn | Hành vi |
|---|---|
| / | Giới thiệu ngắn từ hồ sơ đã publish, bài mới và dự án công khai |
| /khong-gian, /khong-gian/:slug | Ba không gian, giới thiệu từ CMS và bài/dự án đã được phân loại |\n| /bai-viet | Danh sách từ CMS, tìm tiếng Việt có/không dấu và phân trang |
| /bai-viet/:slug | Trang đọc bản published; slug được giải mã đúng một lần |
| /du-an, /du-an/:slug | Danh sách/case study có mô tả, phần đóng góp và liên kết đã được xác minh |
| /ve-son | Hồ sơ và các kênh được chủ nội dung publish |
| /lien-he | Form gửi yêu cầu vào hộp thư CMS riêng và các kênh liên hệ được công khai |
| /admin | Native Payload Admin, Posts, Projects, Không gian, Hộp thư liên hệ và global Hồ sơ và liên hệ |
| /xem-truoc/:id, /xem-truoc/du-an/:id | Bản lưu gần nhất, kiểm phiên/quyền ở server |

Bài/dự án giữ slug sau lần publish đầu. Ngày publish/cập nhật public và trường tìm kiếm do server quản lý; lưu nháp mới không đổi bản công khai. Nội dung mẫu đã gỡ khỏi bề mặt website. Không tự đưa fixture hoặc dữ kiện chưa được duyệt lên trang. Hồ sơ/dự án/liên hệ chưa có dữ liệu public thì hiển thị trạng thái rỗng; không tự lấy email quản trị làm kênh liên hệ.

## Chạy và kiểm tra

Node 24.22.3, phiên bản/lockfile kế thừa PW-15. Sao chép .env.example thành .env.local, điền secret bằng kênh riêng; không commit env. DATABASE_CA_CERT là CA công khai để xác minh TLS, không tắt rejectUnauthorized.

```sh
npm ci
npm run dev
npm run check
npm run check:plan
npm run typecheck
npm run check:prototype
```

Pipeline web mặc định hiện chỉ đọc DB: typecheck → guard Preview → đối chiếu schema snapshot → Next build → npm run verify:http. Bộ HTTP này kiểm trang thật, dữ liệu đã publish, các route mẫu đã bị gỡ, quyền guest và asset FIDO; không tạo fixture.

npm run verify:preview và npm run verify:http:fixtures giữ phép kiểm tích hợp có ghi fixture để chạy riêng khi cần, chỉ với DB dev son-space-dev và VERCEL_ENV=preview; không tự chạy trên kho nội dung khi deploy thường lệ. Các lệnh fixture dọn đúng ID trong finally, không reset DB. Native migration được thực hiện riêng có review khi schema thay đổi, không tự áp migration trong đợt nội dung này.

Root vercel.json hiện dành cho Preview có các cổng trên; chưa là cấu hình phát hành Production. Không chạy down/reset/fresh trên dữ liệu thật hoặc bootstrap lại owner đã tồn tại. Không thêm DB/provider/package ngoài phạm vi đã giao.

## Candidate chuẩn bị ra mắt V1

[Website Preview](https://son-personal-dkpusfnqk-quangson2809s-projects.vercel.app/), [CMS](https://son-personal-dkpusfnqk-quangson2809s-projects.vercel.app/admin). Runtime **400e2cb6d733b0698a5e0f239a3b95e4f105fa3f**, region sin1. E-CMS-IMAGES-30 trong [delivery register](docs/05-agile/delivery-register.md) giữ build/HTTP và giới hạn; [hiệu năng Home](docs/04-architecture/home-performance-20261128.md) là số máy build ở lượt trước, không là số đo browser sau chuyển vùng. Các job receipt không phải website.

## Quản trị nội dung

Preview có hồ sơ Quang Sơn, Facebook thật, FIDO cá nhân và một bài thật được bảo toàn. Hai bài mẫu, ba dự án mẫu và ba kênh minh họa đã gỡ. LinkedIn không xuất hiện; URL FIDO tìm thấy trả 404 nên chưa có nút Production. Bằng chứng tại [receipt](docs/04-architecture/evidence/real-content-verification.json). Cập nhật tiếp bằng CMS; job chuyển nội dung một lần không tự chạy khi deploy.

- Không gian: sửa tên/giới thiệu/nội dung chi tiết của ba không gian; lưu nháp, xem trước và publish. Slug giữ cố định.\n- Posts/Projects: chọn một hoặc nhiều Không gian ở sidebar. Để trống để giữ trong danh sách chung; sửa nháp không đổi phân loại public trước khi publish.\n- Posts: tạo bài, lưu nháp, xem trước rồi publish có chủ đích. Sửa nháp giữ bản public cũ.
- Projects: nhập tên/slug/tóm tắt/trạng thái, vai trò/đóng góp, phần nội dung và liên kết bằng chứng được phép công khai; dùng Draft/Preview/Publish chuẩn.
- Hộp thư liên hệ: mở nhóm Kết nối trong native Admin, đọc yêu cầu, đánh dấu Đã xử lý hoặc xóa. Nội dung hộp thư không công khai và không tự gửi email.
- Hồ sơ và liên hệ: nhập thông tin muốn chia sẻ, chủ đề quan tâm, kênh đã được phép công khai và dự án nổi bật; publish để đưa lên website. Nháp global bị chặn trên cả API và SSR.
- Tiếp tục biên tập bằng URL CMS của Preview hiện hành tại delivery register; các Preview cũ giữ làm bằng chứng lịch sử, không dùng làm điểm biên tập sau chuyển nền.

Email recovery, provider media, nhập Word/Notion và public launch chưa được nhận hoàn tất từ đợt này. Danh sách/tìm kiếm đọc kho nội dung hiện hành, không dùng search-index.json sửa tay.

## Hồ sơ và bằng chứng

[Product Backlog](docs/05-agile/product-backlog.md) giữ trạng thái story; [current iteration](docs/05-agile/current-iteration.md) giữ task; [delivery register](docs/05-agile/delivery-register.md) giữ kết quả theo commit/Preview; [test strategy](docs/05-agile/test-strategy.md) giữ test intent. [Kiến trúc](docs/04-architecture/architecture.md) và [data/API](docs/04-architecture/api-and-data.md) mô tả ranh giới đã triển khai và phần còn đề xuất.

[Checklist editor](docs/04-architecture/pw-15-editor-check.md), [release gate](docs/05-agile/quality-and-release.md), [runbook](docs/04-architecture/deployment-and-operations.md). Dừng trước các thao tác ra mắt; dữ liệu thật, browser/UAT và phục hồi đầy đủ cần được kiểm ở bước 6.

## Thay giao diện và motion

[Nghiên cứu và cách áp dụng](docs/02-research/reference-motion-applied-20261125.md) đối chiếu video Dennis, typography, showcase, pointer/reveal/parallax và khối kết nối. [Hướng dẫn bảo trì](docs/03-design/presentation-maintenance.md) chỉ vị trí thay copy, ảnh, palette, font và cấu hình hiệu ứng; dữ liệu publish vẫn lấy từ CMS.

Intro chạy khi mở trực tiếp hoặc reload trang chủ; chờ DOM sẵn sàng rồi mới bắt đầu timeline. Curtain chuyển mục có nhãn đích900ms, menu nổi/mobile và magnetic hai lớp theo [đánh giá video Contact](docs/02-research/contact-video-motion-20261125.md). Các thông số nằm trong motion.ts và nhãn ở site-presentation.ts. Không bổ sung thư viện hoặc đổi CMS.

[Video Home mới](docs/02-research/home-intro-buttons-marquee-20261125.md) dẫn tới intro ba lời chào1900ms, tên chạy liên tục, hover tên thương hiệu và MagneticLink dùng chung cho CTA tab/capsule/tròn. Theo [sửa intro và bỏ nút dừng](docs/02-research/intro-visibility-fix-20261125.md), không còn nút hoặc cờ pause/đã xem trong sessionStorage; vẫn tự dừng khi khuất viewport/tab và tôn trọng reduced-motion. check:motion bảo vệ các nhánh khởi động/hủy intro trong CI.

[Hero tràn màn hình](docs/02-research/fullscreen-hero-20261126.md) dùng ảnh Sơn cung cấp, tên chạy và headline nằm trên ảnh; phần giới thiệu/CTA chuyển xuống bên dưới. Crop desktop/mobile nằm trong siteMedia.hero. Kiểm source/SSR không thay kiểm trực tiếp bố cục mới; browser lần này BLOCKED bởi policy của công cụ.

[Cuộn hero và icon giao diện](docs/02-research/hero-scroll-theme-20261126.md) bổ sung theme button có nhãn, wheel smoothing trên pointer fine và hero scrub đi/về. Headline CMS giữ nguyên văn ba lĩnh vực. motion.hero/scroll giữ thông số; check:motion kiểm cả intro và controller cuộn, không thay feel-check trên browser.

[Kết nối theo Dennis và hộp thư CMS](docs/02-research/contact-inbox-layout-20261126.md) triển khai lựa chọn26/11: form lưu ContactMessages riêng; owner mở Hộp thư liên hệ và đánh dấu Đã xử lý. Scene/Sidebar có nhịp chậm hơn. check:contact kiểm input; migration/fixture tích hợp chỉ chạy bằng job Preview riêng, web build vẫn đọc DB. Không tự gửi email.

[Ba không gian nội dung](docs/03-design/content-spaces-impact-20261126.md) đã tích hợp theo lựa chọn26/11, dùng một CMS/template và quan hệ nhiều không gian. FIDO thuộc phần mềm; bài AI/kỹ năng sinh viên thuộc phần mềm và con người sau đọc nội dung. Không gian tài chính chưa có bài/dự án public; giữ empty state thật. [Receipt](docs/04-architecture/evidence/content-spaces-verification.json) giữ migration/native/HTTP/CI và giới hạn; không dùng job receipt làm candidate website.

[Bảng màu hiện hành](docs/03-design/ui-and-design-system.md) dùng nền trung tính/xám than, vàng–tím và cam đỏ–xanh ngọc, vàng làm chủ đạo, ba không gian giữ nhận diện và Contact charcoal. Giá trị tập trung ở tokens.css, đủ bộ sáng/tối/theo hệ thống; hover/focus/nút kế thừa tone đã chọn. [Receipt hiện hành](docs/04-architecture/evidence/tetradic-hover-verification.json) ghi kiểm số44 cặp màu và pointer/intro/scroll, source/CI/build/HTTP và giới hạn; chưa là chứng nhận accessibility hoặc nghiệm thu visual.

Theo yêu cầu mới26/11, vàng hơi đậm thay toàn bộ nhấn cobalt và xanh nhạt ở Contact. Link/focus trên nền sáng dùng vàng sẫm; nền nút/badge/selection dùng vàng mù tạt với chữ than để giữ tương phản. Token accent-fill tách khỏi accent; các ngữ cảnh tài chính/con người giữ cặp chữ/nền phù hợp. E-PALETTE-21 và receipt palette cũ là lịch sử.

Nút CTA, menu, icon, bộ lọc không gian và kênh liên hệ có hover dịch/nghiêng nhẹ với lò xo tắt dần; vùng bấm đứng yên. [Motion](docs/03-design/motion.md) và [bảo trì](docs/03-design/presentation-maintenance.md) giữ cấu hình, lớp sở hữu transform, reduced-motion và phạm vi kiểm. Tím chỉ ở nét decor/nhãn Ghi chép; không tái dùng cobalt.


[Thẻ bài/video và nền lá theo gió](docs/02-research/falling-leaves-resources-20261126.md) áp dụng cấu trúc tài nguyên Wecommit vào Studio. /bai-viet có bài nổi bật, lưới thẻ, thanh nhảy mục và khu video; tìm kiếm/Không gian/phân trang vẫn từ CMS. Video lấy từ hyperlink YouTube trong bài published, chỉ tải trình phát sau click; chưa có nguồn thì hiện rỗng. Không thêm collection hoặc ảnh bìa vào schema, ảnh thẻ hiện là SVG trang trí. Canvas lá24/12 chiếc dùng gió chung/tumble, giảm chuyển động và dừng ở tab ẩn; body bài/editor/form không có lá. check:resources giữ bộ nhận URL an toàn trong CI. E-LEAVES-RESOURCES-21 tại delivery register giữ source/Preview/CI và giới hạn browser.
