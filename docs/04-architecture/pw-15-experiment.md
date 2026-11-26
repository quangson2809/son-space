# PW-15 — Kiểm chứng nền biên tập

Cập nhật 24/11/2026. Sơn đã chọn A: Next.js + Payload + PostgreSQL; Supabase là DB provider, GitHub Actions là CI. Lát thử cô lập ở spikes/pw15; chưa thay prototype hoặc phát hành R1. Trạng thái story chỉ ở [backlog](../05-agile/product-backlog.md).

## Bộ phiên bản đã khóa và kiểm

| Phần | Phiên bản / kết quả |
|---|---|
| Node | 24.22.3; portable Windows đã kiểm SHA256; CI và Vercel dùng Node 24 |
| Next | 16.4.6 |
| Payload, @payloadcms/next, db-postgres, richtext-lexical | 3.94.1 cùng phiên bản |
| React / React DOM | 19.3.1 |
| TypeScript | 5.9.3; strict và typecheck cả source/scripts |
| Dependency | package-lock; clean npm ci đã qua trên CI/Vercel; bản local sạch thứ hai cài thành công |
| DB | son-space-dev, uozuwvafdlpdupuzgtnb; PostgreSQL 17.12, đã kết nối bằng app role từ Vercel |

Node local ban đầu 24.14.1 không đạt engine; không đổi cài đặt toàn máy. Các lần install local cũ bị gián đoạn/EPERM không được nhận PASS. Lần sạch thứ hai cài thành công; local bị EACCES khi mở socket DB, sau đó host local unavailable. Tiếp tục qua GitHub/Vercel, không chạy tiếp ngầm trong local đã mất kết nối.

## Thiết kế và phạm vi mã thử

Payload Admin/REST dùng route chuẩn của template v3.94.1; collections Users/Posts, Lexical, drafts/version và adapter PostgreSQL. Local API nhận user và overrideAccess=false cho nghiệp vụ; bootstrap/cleanup riêng có override rõ. Native đăng ký first user bỏ qua create access nên bổ sung beforeChange chặn tạo users nếu không có context riêng. Import map sinh đúng tệp TypeScript; không dùng map rỗng để nhận editor đã hoạt động.

push=false và disableCreateDatabase=true. Migration do Payload sinh/review, 10 bảng bật RLS/revoke quyền Data API. Chạy migration bằng app role chỉ trên DB dev đã duyệt; không tạo DB mới. [Hướng dẫn lệnh](../../spikes/pw15/README.md).

## Kết quả có bằng chứng

| Phép thử | Kết quả / giới hạn |
|---|---|
| App role → DB thật | PASS qua Payload từ Vercel; health 200, current_user/current_database đúng |
| CA/hostname TLS | PASS ứng dụng→pooler; thiếu CA và sai hostname bị từ chối |
| Pooler→PostgreSQL | PASS sau khi Sơn bật Enforce SSL; health và kiểm DB thật trả upstream SSL=true |
| Bootstrap/quyền | PASS server/HTTP: first-register bị chặn, login cookie thật; đã bootstrap owner riêng sau khi dọn fixture |
| Lưu/rời thao tác/mở lại | PASS Local API: rich text JSON fixture lưu và đọc lại; chưa là thao tác editor/browser |
| Khách đọc nháp/versions/ghi | PASS Local API; HTTP /api/users trả 403, /api/posts trả danh sách rỗng sau dọn fixture |
| Publish/nháp sửa/publish cập nhật | PASS Local API: public giữ bản cũ đến publish lại; draft=true không làm lộ bản sửa |
| Xuất/phục hồi một bài | PASS với fixture: ghi JSON ra đĩa/checksum, xóa rồi phục hồi bản public + nháp qua Payload trong cùng DB; chưa giữ ID/timestamp/lịch sử gốc hoặc restore toàn DB/media vào kho biệt lập |
| RLS/Data API | 10 bảng owner app role, RLS=true, anon/authenticated SELECT=false; 10 INFO no-policy có chủ đích deny-all |
| Dọn fixture | PASS: users/posts/_posts_v về 0 sau test; sau đó bootstrap một owner thật, posts/versions vẫn 0 |
| Type/build/CI/HTTP | Source 28975c8 có CI và build/HTTP Preview; thêm hồi quy URL tiếng Việt/khoảng trắng/dấu %, validation và phiên không hợp lệ. URL/commit cụ thể ở delivery register |
| Browser/editor/mobile/UAT | Sơn báo đã tạo post; DB xác nhận bài đã publish. Chưa có bằng chứng browser đầy đủ/mobile/clipboard/lỗi UI; workspace hiện unavailable |
| Định dạng mở rộng, lỗi lưu UI, Word/Notion/media, full restore | NOT_RUN/chưa triển khai trong lát thử này; renderer/private preview đã có HTTP checks |

Fixture “Tổng quan thị trường IT” hiện được chuyển từ HTML sang Lexical, gồm heading, bold/italic, inline code, link, hai kiểu list và quote. Đã thử chuyển đổi/render/lưu/mở lại/publish qua server và HTTP; bảng/code block/media, clipboard và thao tác editor/browser vẫn phải kiểm riêng. Đây là fixture, không phải nghiên cứu nội dung thật đã duyệt.

## Cách vận hành lượt kiểm chứng

vercel.json của bộ thử chạy typecheck → guard Preview/host/role/DB → migration đã commit → server integration test → import map/build Next. Chỉ giữ fixture trong phạm vi lượt chạy, dọn đúng ID trong finally; không xóa/reset database. Workflow GitHub chỉ dùng quyền contents: read và kiểm source/plan/build prototype + clean install/typecheck CMS, không có DB secrets. Build verifier là thao tác có chủ đích trên dev, không dùng cho Production.

Preview dùng source API files từ đúng thư mục spike với SHA Git gắn metadata; không đổi root/framework project-wide. Lần deploy từ Git ban đầu bị root vercel.json của prototype chi phối, đã chuyển sang đóng gói spike riêng. Không suy deployment READY thành browser/UAT PASS.

## Điều kiện tiếp tục

SSL và owner đã thiết lập; renderer dùng chung/public/private preview đã có kiểm HTTP. Tiếp theo: Sơn/browser thử định dạng/lưu/mở lại/preview, lỗi UI và clipboard → export/restore đúng phạm vi → đánh giá thao tác. PW-15 chưa Done, ADR 0003 vẫn Selected for PW-15; S01 chưa Active. Không cần hỏi lại stack/provider/CI đã chọn.

Ngân sách production chưa chốt không chặn thử dev, nhưng vẫn phải giải trước thuê hoặc phát hành. Provider media và importer mới theo quyết định riêng; không thêm thư viện nhập/test runner ngoài stack đã duyệt.

Nguồn: [Payload installation](https://payloadcms.com/docs/getting-started/installation), [Payload PostgreSQL](https://payloadcms.com/docs/database/postgres), [Node distribution](https://nodejs.org/dist/v24.22.3/SHASUMS256.txt), [Supabase kết nối/TLS](supabase-postgres.md), [ADR 0003](adr/0003-content-authoring.md), [test strategy](../05-agile/test-strategy.md).

## Dependency audit còn mở

Audit trước vá có 5 moderate/3 high. Bản override happy-dom 21.0.4 trong spike đã kiểm, hiện còn 5 moderate/0 high/0 critical. [Hồ sơ audit](pw-15-dependency-audit.md) và JSON đầy đủ giữ phạm vi/giới hạn; CI chặn high/critical. Moderate ở tooling còn cần rà trước Production.

## Renderer và kiểm HTTP bổ sung

Article.tsx dùng chung cho /bai-viet/[slug] và /xem-truoc/[id]. Public đọc projection published qua Local API overrideAccess=false; private xác thực cookie ở server, truyền user và draft=true, không cache public. Admin preview dẫn tới ID bài đã lưu. Types được Payload sinh từ collections; không dùng declaration giả để vượt strict typecheck.

vercel.json chạy verify:preview → Next build → verify:http. Verifier HTTP mở Next production server chỉ trên loopback, dùng fixture/password ngẫu nhiên riêng, đi qua REST auth cookie/create/save/publish, kiểm trang public/private, escaping, no-store, phiên bản công khai cũ và chặn khách. Dọn đúng fixture và dừng process đã tạo trong finally. Đây là HTTP/SSR, chưa là trình duyệt hoặc UAT.

## Tiếp tục sau khi Sơn tạo post

Source 055a8e3 sửa giải mã tham số URL ở route bài viết; truy vấn quyền/published và dữ liệu đã lưu giữ nguyên. Tham số route thực tế còn percent-encoding, đã tái hiện 404 bằng fixture trên Next production server trước sửa. Regression kiểm decode đúng một lần với tiếng Việt/khoảng trắng/literal percent, ASCII, URL lỗi/không tồn tại; không tự slugify hoặc đổi URL trong DB.

Source a7bcc72 mở rộng phép thử một bài: xuất cả trạng thái public/nháp vào tệp JSON, đọc lại/kiểm SHA-256, xóa đúng fixture và phục hồi bằng native Payload vào bản ghi mới với cùng slug. Đối chiếu các trường nội dung/status và quyền nháp sau phục hồi. ID/timestamp/lịch sử phiên bản gốc không thuộc kết quả này; chưa thay thế diễn tập PW-21. Verifier đối chiếu fingerprint các bài/versions có sẵn trước/sau và dọn fixture. Chi tiết lượt chạy ở delivery register.

Proxy Next.js gốc, giới hạn /bai-viet/:path*, kiểm mã hóa URL trước khi Next phân giải dynamic route; URL malformed bị từ chối 400. Không chuyển toàn bộ auth/quyền sang Proxy hoặc thay rule Payload. Kiểm URI chỉ trong component không đủ vì lỗi có thể phát sinh trước trang; regression malformed vẫn được giữ trong verify:http.
