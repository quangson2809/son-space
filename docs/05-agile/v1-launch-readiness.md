# Bước 6 — readiness V1, 25/11/2026

**Đang chuẩn bị; chưa đủ điều kiện ra mắt Production.** Sơn đã yêu cầu chuyển sang bước 6 sau bàn giao 802a9cc. Đây không phải quyết định D-07 hoặc xác nhận UAT.

[Xem candidate Preview](https://son-personal-i990i2mkm-quangson2809s-projects.vercel.app/) · [CMS](https://son-personal-i990i2mkm-quangson2809s-projects.vercel.app/admin). Source **d3f94a50c23281cf25d53ee5a1cb9296624b9aca**, deployment **dpl_DD7XtjGbshmd1seiCUFtjJ4WELEX**, READY, target null.

## Candidate và bằng chứng

Ưu tiên mới của Sơn là khung nội dung mẫu rồi kế hoạch visual: [khung mẫu](../01-product/sample-content-frame.md) đã seed trên Preview; [VIS-01](sprints/VIS-01.md) giữ Forecast, chưa Active; homepage đã dùng Studio theo lựa chọn của Sơn. E-SAMPLE-VIS-07 và [receipt](../04-architecture/evidence/sample-seed-verification.json) ghi kiểm mới; sample không thay duyệt hồ sơ thật.

Source/bản chạy hiện hành được ghi tại E-STUDIO-MOTION-09; mốc seed tại E-SAMPLE-VIS-07; metadata và các cổng bước 6 trước đó tại E-V1-LAUNCH-06 trong [delivery register](delivery-register.md). Các kết quả cũ tại [handoff](v1-launch-handoff.md) giữ đúng phạm vi bước 1–5. Trạng thái story chỉ ở [backlog](product-backlog.md).

Sơn đã chọn Studio và phản hồi bản cũ quá lạnh/tĩnh. [Studio/motion](../03-design/studio-motion-20261125.md) đã vào homepage, [receipt hiện hành](../04-architecture/evidence/studio-motion-verification.json) giữ kiểm source/build/HTTP; hai prototype lịch sử và receipt cũ ở E-VIS-PROTOTYPE-08. Không thay mốc seed/metadata lịch sử thành phép kiểm mới.

## Cổng còn lại

| Nhóm | Kết quả thực tế / công việc còn cần |
|---|---|
| Nền nội dung và quyền | Candidate hiện qua 14 checks nền, 5 nhóm V1 hành vi/cleanup cùng nhánh giữ profile có sẵn, 15 HTTP hồi quy và 5 checks route visual. Global draft-write/HTTP fixture được bỏ qua có chủ đích để giữ profile; lần đầy đủ trước seed ở E-SAMPLE-VIS-07. Fixture đã dọn, không dùng bài thật để thử lỗi. |
| URL/metadata | Sửa title/description/OpenGraph/Twitter theo published; canonical chỉ từ SITE_URL được cấu hình hoặc hostname Preview Vercel. SITE_URL chưa được đặt và không tự chốt tên miền public. Giữ robots/noindex. |
| Nội dung thật | Có một bài thật đã publish được bảo toàn; thêm một hồ sơ, ba dự án và hai bài mẫu có nhãn trên Preview. Ba kênh dùng domain dự phòng, không nhận liên hệ thật. D-04/D-05 cho thông tin thật vẫn cần quyết định trước ra mắt; không lấy email đăng nhập làm liên hệ. |
| Visual | Studio đã chọn và tích hợp homepage, có artwork/motion/hover/lời chào theo source. Chưa có screenshot before-after hoặc browser pass để kết luận chuyển động/cảm xúc đã đạt; Notebook chỉ còn là tham khảo. |
| Browser/editor/mobile/clipboard | Chưa đạt. Các probe Windows cũ không hoàn tất; browser mới mở được nhưng Preview về Vercel login. Local component fixture build được, server loopback không tới được từ phiên kiểm. Không có screenshot/hover/touch/phím/theme/reduced-motion hoặc editor/clipboard PASS. |
| Quyền xem deployment | Tạo liên kết xem Vercel bị automatic approval review từ chối vì có thể chia sẻ deployment được bảo vệ. Không tạo link, thay protection hoặc dùng đường vòng. Cần quyền rõ cho hành động này nếu tiếp tục bằng share link. |
| Hiệu năng | Baseline lịch sử trước seed tại E-V1-LAUNCH-06, một lượt warm SSR loopback: / 2287ms, /bai-viet 461ms, /du-an 462ms, /ve-son 239ms, /lien-he 238ms. Trang chủ là điểm cần đo tiếp trên deployment/thiết bị trước chọn tối ưu; chưa có Core Web Vitals/Lighthouse, không tự coi các mẫu này là pass browser performance. |
| Phụ thuộc | Còn 5 moderate trong chuỗi esbuild/core-utils/esm-loader/drizzle-kit/db-postgres. Nguồn chính thức nêu phạm vi esbuild serve; chưa vá hoặc nhận toàn bộ reachability đã chứng minh. CI high/critical vẫn bắt buộc. |
| DB security | 22 bảng RLS + revoke giữ mô hình chỉ server/app role. Advisor INFO RLS enabled/no policy đúng với mô hình không cho anon/authenticated truy cập trực tiếp; không thêm allow policy để dập cảnh báo. |
| DB performance | 31 unused-index INFO trên DB mới/ít dữ liệu không chứng minh index thừa; không drop migration/index chỉ dựa trên thống kê này. |
| Full backup/restore | Chưa diễn tập full DB/auth/versions/media sang kho biệt lập. Local pg connection EACCES, Docker daemon chưa chạy, không có pg_dump/psql được tìm thấy; không tự tạo Supabase branch có tính phí. Checkpoint một bài không thay full backup. |
| Vận hành/recovery | Email recovery chưa có provider; người vận hành, cách phục hồi tài khoản và RPO/RTO/retention chưa chốt. Không tự cam kết con số. |
| Production | Chưa chọn môi trường DB/chi phí; chưa kiểm pipeline Production. Project defaults Node 26.x/framework null khác bộ candidate Next/Node 24.x đã thử; file config Preview có guard từ chối Production. Chưa promote/đổi env/alias/index. |

## Phương án chuyển cấu hình để review

| Mục | Hiện tại | Phần cần chốt/kiểm trước chuyển |
|---|---|---|
| Runtime/build | Preview qua root vercel.json; Node 24.x theo deployment override, khóa engines <25 | Căn chỉnh project/runtime theo bộ đã kiểm; build candidate Production với env đã chọn, không nhận mặc định Node26 đã tương thích |
| Test và migration | verify:preview ghi fixture trên son-space-dev, native migration được kiểm trước build | Không chạy bộ ghi fixture trên DB Production; tách preflight/migration đã review, giữ kiểm Preview và smoke public có chủ đích |
| Dữ liệu | son-space-dev có bài thật, đồng thời dùng cho fixture | Quyết định DB Production và ranh giới Preview; backup/restore/đối chiếu trước chuyển, không reset hoặc ghi đè |
| Domain/index | Domain đã có son-personal-web.vercel.app; Preview luôn noindex | Sơn chọn URL public và quyết định D-07; đặt SITE_URL, kiểm canonical/share/robots, rồi mới chọn cách bật index |
| Recovery | Owner hiện có, email delivery disabled | Chọn phương án phục hồi và người phụ trách; không bootstrap ghi đè hoặc tạo mật khẩu mặc định |

## Đầu vào cần Sơn quyết định

- D-04/D-05: nội dung hồ sơ, dự án và kênh được phép công khai cho V1; hoặc phạm vi nào được phép chưa xuất hiện khi ra mắt.
- D-08/D-23: môi trường dữ liệu Production, nơi/phương án restore và vận hành; ngân sách nếu phát sinh provider/branch có phí.
- Quyền thử browser trên deployment được bảo vệ; thao tác tạo share link đã bị auto-review từ chối, chưa thực hiện.
- D-07: chỉ bàn khi có candidate và cổng còn lại đủ bằng chứng. Đợt chuẩn bị này chưa tự phát hành.

[Esbuild advisory](https://github.com/evanw/esbuild/security/advisories/GHSA-67mh-4wv8-2f99) · [RLS no-policy INFO](https://supabase.com/docs/guides/database/database-linter?lint=0008_rls_enabled_no_policy) · [Unused-index INFO](https://supabase.com/docs/guides/database/database-linter?lint=0005_unused_index).
