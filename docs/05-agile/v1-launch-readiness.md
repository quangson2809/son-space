# Bước 6 — readiness V1, 25/11/2026

**Đang chuẩn bị; chưa đủ điều kiện ra mắt Production.** Sơn đã yêu cầu chuyển sang bước 6 sau bàn giao 802a9cc. Đây không phải quyết định D-07 hoặc xác nhận UAT.

[Xem candidate Preview](https://son-personal-2843j0vtl-quangson2809s-projects.vercel.app/) · [CMS](https://son-personal-2843j0vtl-quangson2809s-projects.vercel.app/admin). Source **8d59a78e503c7a5896bdb1a43c224b5a282ce7da**, deployment **dpl_FYGp2fJi3CuBGzfVFdMRdMtS9QYP**, READY, target null.

## Candidate và bằng chứng

Ưu tiên hiện hành là [nội dung thật](../01-product/confirmed-profile.md) Sơn đã cung cấp. Profile/Facebook/FIDO đã vào CMS, LinkedIn ẩn, hai bài mẫu/ba dự án mẫu và các trang so sánh đã gỡ. Hai ảnh thật đã tích hợp qua registry và kiểm HTTP trên build mới.

E-FULL-HERO-15 trong [delivery register](delivery-register.md) và [receipt](../04-architecture/evidence/full-screen-hero-verification.json) giữ source/CI/build/HTTP và giới hạn browser hiện hành; E-REAL-CONTENT-10 giữ lịch sử chuyển nội dung CMS. Các mốc seed/prototype/motion trước đó là lịch sử; giữ Studio theo lựa chọn, VIS-01 Forecast và trạng thái story tại [backlog](product-backlog.md).

## Cổng còn lại

| Nhóm | Kết quả thực tế / công việc còn cần |
|---|---|
| Nền nội dung và quyền | Đợt này: native update/manifest cleanup và invariant bài 9/hai versions/tài khoản PASS; 15 route checks cùng guest API, quyền profile versions và ảnh FIDO PASS. Các bộ fixture nền/V1/HTTP trước đây là lịch sử E-STUDIO-MOTION-09, không chạy lại trong đợt này. Default web build chỉ đọc DB, fixture giữ để gọi riêng. |
| URL/metadata | Sửa title/description/OpenGraph/Twitter theo published; canonical chỉ từ SITE_URL được cấu hình hoặc hostname Preview Vercel. SITE_URL chưa được đặt và không tự chốt tên miền public. Giữ robots/noindex. |
| Nội dung thật | Hồ sơ Quang Sơn/ba lĩnh vực/lời lắng nghe, Facebook thật, FIDO cá nhân và bài thật được bảo toàn; không còn seed trên website. LinkedIn ẩn; URL FIDO tìm thấy trả 404 nên chưa có nút bản chạy. D-04/D-05 đã có phạm vi xác nhận; hai ảnh thật đã tích hợp. |
| Visual | Hero ảnh tràn100svh, header overlay, tên/summary trên ảnh; introduction/CTA bên dưới theo video Dennis26/11. Intro mở trực tiếp/reload chờ DOM, không còn nút pause. Ảnh/crop/timing có config riêng; source/logic/SSR đã kiểm, browser của bố cục mới BLOCKED nên chưa nhận crop/contrast/timing hoặc cảm xúc đạt. |
| Browser/editor/mobile/clipboard | Browser QA desktop/narrow/pointer/focus/theme của các bản trước là lịch sử. Bố cục hero mới chưa kiểm trực tiếp vì URL security policy của công cụ; không dùng browser/server khác đi vòng. Editor/clipboard, thiết bị touch thật, OS reduced-motion, protected deployment và UAT vẫn chưa nghiệm thu. |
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
| Test và migration | Build thường lệ đã tách thành guard/snapshot/build/HTTP chỉ đọc; fixture/migration là thao tác riêng có chủ đích | Guard vẫn chỉ Preview; cần pipeline Production đã review và môi trường phù hợp trước phát hành |
| Dữ liệu | son-space-dev có hồ sơ/FIDO/bài thật; fixture không còn tự chạy trong deploy thường lệ | Quyết định DB Production và ranh giới Preview; backup/restore/đối chiếu trước chuyển, không reset hoặc ghi đè |
| Domain/index | Domain đã có son-personal-web.vercel.app; Preview luôn noindex | Sơn chọn URL public và quyết định D-07; đặt SITE_URL, kiểm canonical/share/robots, rồi mới chọn cách bật index |
| Recovery | Owner hiện có, email delivery disabled | Chọn phương án phục hồi và người phụ trách; không bootstrap ghi đè hoặc tạo mật khẩu mặc định |

## Đầu vào cần Sơn quyết định

- D-04/D-05 đã có phạm vi tại hồ sơ thật; không hỏi lại Facebook/LinkedIn/FIDO. Hoàn tất hai ảnh đã được cho phép khi môi trường xử lý tệp trở lại.
- D-08/D-23: môi trường dữ liệu Production, nơi/phương án restore và vận hành; ngân sách nếu phát sinh provider/branch có phí.
- Quyền thử browser trên deployment được bảo vệ; thao tác tạo share link đã bị auto-review từ chối, chưa thực hiện.
- D-07: chỉ bàn khi có candidate và cổng còn lại đủ bằng chứng. Đợt chuẩn bị này chưa tự phát hành.

[Esbuild advisory](https://github.com/evanw/esbuild/security/advisories/GHSA-67mh-4wv8-2f99) · [RLS no-policy INFO](https://supabase.com/docs/guides/database/database-linter?lint=0008_rls_enabled_no_policy) · [Unused-index INFO](https://supabase.com/docs/guides/database/database-linter?lint=0005_unused_index).

Cập nhật intro/chuyển mục 25/11: native transition giữ anchor/history, decor có pause và reduced-motion fallback. QA snapshot đã quan sát intro, chuyển mục/Back và pause qua lượt điều hướng; không đóng các cổng thiết bị thật, OS reduced-motion, editor/UAT hoặc hiệu năng.

Cập nhật26/11: xem E-FULL-HERO-15; chính sách một lần/tab và pause ở các ghi chép25/11 phía trên là lịch sử. Bản hiện hành phát intro khi mở trực tiếp/reload Home, bỏ các nút dừng và đưa giới thiệu xuống sau hero. Không dùng kết quả browser cũ để đóng cổng visual của bản mới.
