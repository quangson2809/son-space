# Chuẩn bị ra mắt V1 — trình tự sáu bước, 26/11/2026

**Đang chuẩn bị; chưa đủ điều kiện ra mắt Production.** Sơn đưa trình tự dưới đây ngày26/11. Đây là trình tự ra mắt hiện hành; mốc “Bước6 — chuẩn bị ra mắt” trong các bàn giao SDLC trước là lịch sử, không phải quyết định duyệt phát hành ở bước6 của bảng mới.

[Xem candidate Preview](https://son-personal-dkpusfnqk-quangson2809s-projects.vercel.app/) · [CMS](https://son-personal-dkpusfnqk-quangson2809s-projects.vercel.app/admin). Runtime source **400e2cb6d733b0698a5e0f239a3b95e4f105fa3f**, region sin1 gần DB Singapore. E-CMS-IMAGES-30 trong delivery register và [kiểm ảnh30/11](../04-architecture/cms-images-20261130.md) giữ kết quả đã nhận khóa/redeploy nhưng S3 từ chối chữ ký403, toolbar và giới hạn. [Đo hiệu năng Home](../04-architecture/home-performance-20261128.md) là phép đo máy build trước đợt chuyển vùng; không nhận là số browser của candidate này.

## Trình tự thực hiện

| Bước | Việc cần làm | Kết quả cần có để chuyển bước | Đối chiếu hiện tại |
|---|---|---|---|
|1|Sơn xem Preview, chọn nội dung giới thiệu, dự án và kênh liên hệ được phép công khai|Nội dung V1 được chốt|Hồ sơ/FIDO/Facebook đã có phạm vi xác nhận; ảnh đã tích hợp, LinkedIn ẩn. Cần Sơn review bản trình bày hiện tại; chưa nhận là đã duyệt nội dung V1 cuối cùng.|
|2|Thử website và CMS trên desktop/mobile: viết, lưu, mở lại, preview, publish, lỗi và bàn phím|Ghi lỗi thực tế và sửa đến khi đạt|30/11 web redeploy nhận khóa Preview và qua HTTP; job S3 dừng tại HeadBucket403, log SignatureDoesNotMatch. Đã có toolbar và sin1; cần đối chiếu xác thực S3 để kiểm upload/chèn/lưu ảnh thật. Browser/editor/mobile vẫn BLOCKED/NOT_RUN; không coi source/HTTP là nghiệm thu UI.|
|3|Đo hiệu năng, kiểm tra phụ thuộc và xử lý vấn đề có căn cứ; đặc biệt kiểm tốc độ trang chủ|Có kết quả đo và kết quả xử lý theo đúng candidate|28/11 đã đo Next production SSR trước/sau với 5 warm mẫu mỗi lượt: Home trung vị 1148.4ms → 904.7/877.9ms; tối ưu depth và thứ tự truy vấn. Audit 0 high/critical, 5 moderate còn ở chuỗi esbuild. Web Vitals/Lighthouse/mobile/FPS chưa đo được, không coi SSR là nghiệm thu browser performance.|
|4|Chọn DB Production, chuẩn bị backup/restore và phục hồi tài khoản|Dữ liệu được bảo toàn, có cách khôi phục đã thử|D-08/D-23 còn mở. DB hiện dùng cho Preview; full restore và recovery chưa được nhận đã thử. Chưa tự tạo DB, provider hoặc dịch vụ trả phí.|
|5|Hoàn thiện cấu hình Production, domain, canonical và pipeline phát hành|Candidate có thể triển khai an toàn|Cấu hình hiện chỉ cho Preview. Phụ thuộc lựa chọn dữ liệu/vận hành ở bước4 và URL public; chưa đổi env/alias/protection/index hoặc promote.|
|6|Sơn duyệt ra mắt, sau đó triển khai và kiểm tra lại|V1 hoạt động trên URL chính thức|D-07 chưa được chốt. Chỉ phát hành sau phê duyệt candidate và các cổng trước có bằng chứng; bảng kế hoạch không thay quyết định này.|

Sơn giao thực hiện phần độc lập ở bước3 ngày28/11, ưu tiên trang chủ. Không suy task này thành đã duyệt nội dung bước1 hoặc browser/editor bước2; các bước4–6 giữ cổng quyết định hiện có. Trạng thái story vẫn chỉ ở backlog, không tự Active Sprint hoặc đóng release gate.

## Candidate và bằng chứng

Ưu tiên hiện hành là [nội dung thật](../01-product/confirmed-profile.md) Sơn đã cung cấp. Profile/Facebook/FIDO đã vào CMS, LinkedIn ẩn, hai bài mẫu/ba dự án mẫu và các trang so sánh đã gỡ. Ảnh thật đã tích hợp qua registry và kiểm HTTP trên build mới.

E-TETRADIC-HOVER-23 và [receipt hover/Tetradic](../04-architecture/evidence/tetradic-hover-verification.json) giữ candidate mới: nền/chữ CTA có lò xo dịch/nghiêng nhẹ, menu/icon/link điều hướng opt-in, vàng chủ đạo với tím bổ sung và hai không gian teal/cam đất. Có kiểm controller/44 cặp màu/CI/build/HTTP; browser feel/mobile/phím vẫn NOT_RUN/BLOCKED, chưa chuyển bước1.

E-GOLD-22 và [receipt vàng](../04-architecture/evidence/gold-verification.json) giữ lịch sử candidate theo yêu cầu bỏ xanh nước biển, vàng mù tạt/chữ than,40 cặp màu và CI/build/HTTP. Chưa thay visual/mobile/UAT và vẫn bước1 review.

E-PALETTE-21 và [receipt màu](../04-architecture/evidence/palette-verification.json) giữ lịch sử candidate palette trung tính, kiểm số40 cặp màu và CI/build/HTTP. Không ghi visual/mobile/accessibility toàn website đã được nghiệm thu từ các kiểm này; vẫn bước1 để Sơn review.

E-CONTENT-SPACES-20 và [receipt](../04-architecture/evidence/content-spaces-verification.json) giữ candidate ba không gian, native migration/quan hệ nhiều không gian, filter/context/canonical/permission và bảo toàn nội dung. CMS/backend/HTTP đã kiểm, browser/UAT còn mở; vẫn ở bước1 chờ Sơn review nội dung V1.

E-COPY-19 trong [delivery register](delivery-register.md) giữ góp ý Home/Về mình trước đợt không gian: Home bỏ khối Vẫy tay chào, Về mình đổi tiêu đề thành “Mình có thể giúp những gì”. Nội dung danh sách vẫn đọc từ CMS; các kiểm source/CI/HTTP của candidate mới không thay kiểm trực tiếp hoặc chốt V1.

E-CONTACT-INBOX-17 trong [delivery register](delivery-register.md) và [receipt](../04-architecture/evidence/contact-inbox-verification.json) giữ source/CI/build/HTTP và giới hạn browser hiện hành; E-REAL-CONTENT-10 giữ lịch sử chuyển nội dung CMS. Các mốc seed/prototype/motion trước đó là lịch sử; giữ Studio theo lựa chọn, VIS-01 Forecast và trạng thái story tại [backlog](product-backlog.md).

## Cổng còn lại

| Nhóm | Kết quả thực tế / công việc còn cần |
|---|---|
| Nền nội dung và quyền | ContactMessages là collection private riêng theo lựa chọn26/11. Native migration/Local API kiểm lưu/read-back/replay, owner đánh dấu xử lý, guest bị chặn và dọn fixture riêng đã qua; dữ liệu hồ sơ/bài/dự án/tài khoản giữ fingerprint. Job fixture có chủ đích tách khỏi web build đọc DB. Receipt hiện hành giữ kết quả HTTP/CI theo phiên bản. |
| URL/metadata | Sửa title/description/OpenGraph/Twitter theo published; canonical chỉ từ SITE_URL được cấu hình hoặc hostname Preview Vercel. SITE_URL chưa được đặt và không tự chốt tên miền public. Giữ robots/noindex. |
| Nội dung thật | Hồ sơ Quang Sơn/ba lĩnh vực/lời lắng nghe, Facebook thật, FIDO cá nhân và bài thật được bảo toàn; không còn seed trên website. LinkedIn ẩn; URL FIDO tìm thấy trả 404 nên chưa có nút bản chạy. D-04/D-05 đã có phạm vi xác nhận; ảnh thật đã tích hợp. |
| Visual | Hover nhẹ có spring/cleanup và Tetradic vàng chủ đạo theo E-TETRADIC-HOVER-23. Contact nền tối, form theo hàng và cột thông tin thật; route1400ms, sidebar720/560ms có interruption từ vị trí hiện tại. Hero/icon/scroll trước giữ nguyên. Source/static export đã kiểm; browser/feel/focus/geometry của bản mới vẫn BLOCKED. |
| Browser/editor/mobile/clipboard | Browser QA desktop/narrow/pointer/focus/theme của các bản trước là lịch sử. Bố cục hero mới chưa kiểm trực tiếp vì URL security policy của công cụ; không dùng browser/server khác đi vòng. Editor/clipboard, thiết bị touch thật, OS reduced-motion, protected deployment và UAT vẫn chưa nghiệm thu. |
| Quyền xem deployment | Tạo liên kết xem Vercel bị automatic approval review từ chối vì có thể chia sẻ deployment được bảo vệ. Không tạo link, thay protection hoặc dùng đường vòng. Cần quyền rõ cho hành động này nếu tiếp tục bằng share link. |
| Hiệu năng | [Số đo 28/11](../04-architecture/home-performance-20261128.md): Home warm SSR trung vị 1148.4ms trước → 904.7/877.9ms sau, khoảng21–24% trong bài đo. Đây là loopback trên máy build dùng DB Preview, không phải tải trang mạng thật/LCP/INP/CLS. Intro1900ms vẫn giữ; cổng browser performance còn mở. |
| Phụ thuộc | [Audit 28/11](../04-architecture/evidence/dependency-audit-20261128.json): 0 high/critical,5 moderate cùng chuỗi esbuild/core-utils/esm-loader/drizzle-kit/db-postgres. Không có safe fix trong npm audit; không ép override vượt API hoặc tự nâng major. Kiểm source hẹp không thấy esbuild serve, chưa tuyên bố toàn chuỗi an toàn hoặc đã vá. |
| DB security | Bảng contact_messages mới bật RLS và revoke direct anon/authenticated/table/sequence, native create chỉ qua context server; owner-only đọc/sửa/xóa. Mô hình app role được giữ. Không thêm allow policy để dập advisor; receipt giữ kiểm quyền thực tế. |
| DB performance | Lượt advisor trước ghi31 unused-index INFO trên DB mới/ít dữ liệu, không chứng minh index thừa; không drop migration/index chỉ dựa trên thống kê này. |
| Full backup/restore | Chưa diễn tập full DB/auth/versions/media sang kho biệt lập. Lượt kiểm trước ghi local pg connection EACCES, Docker chưa chạy và chưa tìm thấy pg_dump/psql; phải kiểm lại khả năng hiện có khi thực hiện bước4; không tự tạo Supabase branch có tính phí. Checkpoint một bài không thay full backup. |
| Vận hành/recovery | Email recovery chưa có provider; người vận hành, cách phục hồi tài khoản và RPO/RTO/retention chưa chốt. Không tự cam kết con số. |
| Production | Chưa chọn môi trường DB/chi phí; chưa kiểm pipeline Production. Metadata project ghi ở lượt trước là Node26.x/framework null, cần đối chiếu lại với bộ candidate Next/Node24.x khi thực hiện bước5; file config Preview có guard từ chối Production. Chưa promote/đổi env/alias/index. |

## Phương án chuyển cấu hình để review

| Mục | Hiện tại | Phần cần chốt/kiểm trước chuyển |
|---|---|---|
| Runtime/build | Preview qua root vercel.json; Node 24.x theo deployment override, khóa engines <25 | Căn chỉnh project/runtime theo bộ đã kiểm; build candidate Production với env đã chọn, không nhận mặc định Node26 đã tương thích |
| Test và migration | Build thường lệ đã tách thành guard/snapshot/build/HTTP chỉ đọc; fixture/migration là thao tác riêng có chủ đích | Guard vẫn chỉ Preview; cần pipeline Production đã review và môi trường phù hợp trước phát hành |
| Dữ liệu | son-space-dev có hồ sơ/FIDO/bài thật; fixture không còn tự chạy trong deploy thường lệ | Quyết định DB Production và ranh giới Preview; backup/restore/đối chiếu trước chuyển, không reset hoặc ghi đè |
| Domain/index | Domain đã có son-personal-web.vercel.app; Preview luôn noindex | Sơn chọn URL public và quyết định D-07; đặt SITE_URL, kiểm canonical/share/robots, rồi mới chọn cách bật index |
| Recovery | Owner hiện có, email delivery disabled | Chọn phương án phục hồi và người phụ trách; không bootstrap ghi đè hoặc tạo mật khẩu mặc định |

## Đầu vào cần Sơn quyết định

- Bước1: D-04/D-05 đã có dữ kiện/kênh và ảnh đã được tích hợp. Sơn review candidate hiện tại để chốt nội dung V1; không hỏi lại Facebook/LinkedIn/FIDO hoặc yêu cầu gửi lại ảnh.
- D-08/D-23: môi trường dữ liệu Production, nơi/phương án restore và vận hành; ngân sách nếu phát sinh provider/branch có phí.
- Quyền thử browser trên deployment được bảo vệ; thao tác tạo share link đã bị auto-review từ chối, chưa thực hiện.
- D-07: chỉ bàn khi có candidate và cổng còn lại đủ bằng chứng. Đợt chuẩn bị này chưa tự phát hành.

[Esbuild advisory](https://github.com/evanw/esbuild/security/advisories/GHSA-67mh-4wv8-2f99) · [RLS no-policy INFO](https://supabase.com/docs/guides/database/database-linter?lint=0008_rls_enabled_no_policy) · [Unused-index INFO](https://supabase.com/docs/guides/database/database-linter?lint=0005_unused_index).

Cập nhật intro/chuyển mục 25/11: native transition giữ anchor/history, decor có pause và reduced-motion fallback. QA snapshot đã quan sát intro, chuyển mục/Back và pause qua lượt điều hướng; không đóng các cổng thiết bị thật, OS reduced-motion, editor/UAT hoặc hiệu năng.

Cập nhật26/11: xem E-HERO-SCROLL-16; chính sách một lần/tab và pause ở các ghi chép25/11 phía trên là lịch sử. Bản hiện hành phát intro khi mở trực tiếp/reload Home, bỏ các nút dừng và đưa giới thiệu xuống sau hero. Không dùng kết quả browser cũ để đóng cổng visual của bản mới.
