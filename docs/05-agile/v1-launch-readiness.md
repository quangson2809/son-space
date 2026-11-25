# Bước 6 — readiness V1, 25/11/2026

**Đang chuẩn bị; chưa đủ điều kiện ra mắt Production.** Sơn đã yêu cầu chuyển sang bước 6 sau bàn giao 802a9cc. Đây không phải quyết định D-07 hoặc xác nhận UAT.

[Xem candidate Preview](https://son-personal-l1q3r4pb2-quangson2809s-projects.vercel.app/) · [CMS](https://son-personal-l1q3r4pb2-quangson2809s-projects.vercel.app/admin). Source **6f4791fc8621f632756018369a12841227eae465**, deployment **dpl_Be79RoEvBooGFRTfirew8KtsUCML**, READY, target null.

## Candidate và bằng chứng

Source/bản chạy được ghi tại E-V1-LAUNCH-06 trong [delivery register](delivery-register.md). Các kết quả cũ tại [handoff](v1-launch-handoff.md) giữ đúng phạm vi bước 1–5. Trạng thái story chỉ ở [backlog](product-backlog.md).

## Cổng còn lại

| Nhóm | Kết quả thực tế / công việc còn cần |
|---|---|
| Nền nội dung và quyền | Candidate qua 14 nhóm nền + 6 V1 + 16 HTTP/SSR, có assertion metadata/canonical và public revision khi sửa nháp; fixture đã dọn. Không dùng bài thật để thử lỗi. |
| URL/metadata | Sửa title/description/OpenGraph/Twitter theo published; canonical chỉ từ SITE_URL được cấu hình hoặc hostname Preview Vercel. SITE_URL chưa được đặt và không tự chốt tên miền public. Giữ robots/noindex. |
| Nội dung thật | Có một bài đã publish của Sơn; hồ sơ/dự án/liên hệ chưa có nội dung public. Cần chọn dữ kiện/đóng góp/kênh được phép công khai hoặc chốt phạm vi V1 tương ứng. Không lấy email đăng nhập làm liên hệ. |
| Browser/editor/mobile/clipboard | Chưa đạt. Native Edge CDP nhận được version, nhưng không hoàn tất renderer/navigation; Chrome crashpad không khởi động, Playwright loader không dùng được. Không có ảnh hoặc thao tác browser PASS. |
| Quyền xem deployment | Tạo liên kết xem Vercel bị automatic approval review từ chối vì có thể chia sẻ deployment được bảo vệ. Không tạo link, thay protection hoặc dùng đường vòng. Cần quyền rõ cho hành động này nếu tiếp tục bằng share link. |
| Hiệu năng | Có một lượt warm SSR loopback: / 2287ms, /bai-viet 461ms, /du-an 462ms, /ve-son 239ms, /lien-he 238ms. Trang chủ là điểm cần đo tiếp trên deployment/thiết bị trước chọn tối ưu; chưa có Core Web Vitals/Lighthouse, không tự coi các mẫu này là pass browser performance. |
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
