# PW-15 — Payload trên Supabase PostgreSQL

Bộ thử cô lập trong Son's Space; prototype ở src của repository vẫn được giữ. Đây chưa phải R1 hoặc kết luận PW-15 Done.

## Nền và cấu trúc

Node 24.22.3; Next 16.4.6, Payload/@payloadcms/next/db-postgres/richtext-lexical 3.94.1, React 19.3.1, TypeScript 5.9.3. Dependency khóa bằng package-lock.

- src/collections: Users/Posts, quyền ghi, quyền nháp và lịch sử.
- src/payload.config.ts: adapter PostgreSQL, TLS xác thực CA/hostname, push=false và disableCreateDatabase=true.
- src/migrations: migration Payload sinh, security guard đã review và snapshot Drizzle.
- src/app/(payload): Admin/REST chuẩn Payload; import map được sinh đúng tệp TypeScript khi build.
- src/app/(frontend)/health: kiểm kết nối bằng tài khoản ứng dụng; trả riêng TLS ứng dụng→pooler và SSL pooler→PostgreSQL.
- scripts: bootstrap riêng và phép kiểm server với fixture có nhãn; không có endpoint bootstrap/test công khai.

## Cấu hình và lệnh

Trong thư mục này chạy npm ci, npm run typecheck. Điền server env theo .env.example bằng kênh riêng. Không đặt NEXT_PUBLIC cho credential. DATABASE_URL cần sslmode=verify-full; cấu hình bỏ tham số URI sau kiểm tra để pg sử dụng CA/rejectUnauthorized=true trong pool.ssl.

DATABASE_CA_CERT là chứng chỉ công khai, lấy từ [URL chính Supabase Studio sử dụng](https://supabase-downloads.s3-ap-southeast-1.amazonaws.com/prod/ssl/prod-ca-2021.crt). SHA256 DER: 80:70:25:AD:50:D4:ED:21:9D:2C:9C:7D:29:9C:00:4F:82:4E:B0:0C:F7:F6:5A:FE:F6:07:D0:7B:72:E6:CA:FA; hết hạn 26/04/2031. Không tắt kiểm chứng TLS để vượt lỗi CA.

npm run build sinh import map rồi build Next, không tự thay schema. Riêng vercel.json của bộ thử chạy npm run verify:preview trước build: typecheck → kiểm đúng VERCEL_ENV/host/role/DB đã duyệt → payload migrate → phép kiểm server. Mỗi deployment thử chỉ chạy migration đã commit/review, dùng DB dev hiện có. Không dùng cấu hình này cho Production.

npm run verify:preview tạo tài khoản và bài fixture có ID riêng, dùng quyền Payload thật để kiểm nháp/publish, rồi xóa đúng fixture trong finally. Không dùng dữ liệu hoặc credential production. Không chạy hai lượt kiểm chứng có thay schema đồng thời.

## Bootstrap owner

npm run bootstrap là lệnh riêng, không nằm trong build hoặc REST. Chạy trong môi trường server riêng có VERCEL_ENV=preview, đúng DB dev và PW15_OWNER_EMAIL/PW15_OWNER_PASSWORD được cấp riêng. Lệnh kiểm upstream SSL, từ chối khi đã có tài khoản và dùng context nội bộ để tạo owner. Không gửi mật khẩu trong chat hoặc commit env; không in credential ra log.

Luồng đăng ký đầu tiên của Payload dùng overrideAccess=true; beforeChange chặn tạo users nếu thiếu context bootstrap riêng, kể cả luồng đó. Tài khoản fixture đã được dọn; owner của Sơn đã tạo qua bootstrap riêng sau kiểm thử. Email delivery được tắt bằng adapter fail-fast, không fallback ghi reset email/token ra console; email recovery chưa hỗ trợ.

## Migration và phục hồi

20261124_063301_initial_cms do Payload sinh; thêm ENABLE ROW LEVEL SECURITY và REVOKE SELECT/ALL khỏi PUBLIC/anon/authenticated cho 10 bảng. Payload role sở hữu bảng; quyền nghiệp vụ ở Payload. Snapshot Drizzle mô tả schema Payload, không thay security guard SQL; mọi bảng thêm sau phải được review RLS/quyền riêng.

Không chạy down/reset/fresh trên dữ liệu thật: migration down ban đầu xóa các bảng của bộ thử. Không có database mới được tạo. Verifier hiện xuất public + draft của một fixture ra tệp JSON, đọc lại/kiểm SHA-256, xóa fixture rồi phục hồi bằng native Payload với cùng slug và bản ghi mới trong cùng DB. Kiểm trường nội dung/status, quyền nháp và fingerprint bài/versions có sẵn trước/sau; dọn đúng fixture. Không giữ ID/timestamp/lịch sử gốc và chưa là full DB/media restore hoặc diễn tập sang kho biệt lập.

## Bằng chứng và phần còn mở

[PW-15](../../docs/04-architecture/pw-15-experiment.md) và [delivery register](../../docs/05-agile/delivery-register.md) giữ kết quả gắn commit/deployment. CI, typecheck, test server và HTTP smoke không thay browser/editor/UAT. Preview giữ Vercel Protection/noindex.

Lượt kiểm tiếp theo sau khi Sơn bật Enforce SSL: health trả 200, verify-full và upstreamTLS=true; DB test bắt buộc upstream SSL. Owner đã bootstrap riêng; không promote Production.

## Bản vá và luồng đọc/preview

Override chỉ @lexical/headless → happy-dom 21.0.4; phần còn lại của bộ Next/Payload giữ nguyên. Audit còn 5 moderate, 0 high/critical; CI chặn high/critical. Bộ định dạng heading/bold/italic/inline-code/link/list/quote đã qua chuyển đổi, render và persistence. Browser/clipboard/UAT còn mở.

/bai-viet/[slug] là trang published; /xem-truoc/[id] là bản lưu nháp chỉ owner có cookie. Dùng chung Article/RichText. Native Admin Preview dùng ID đã lưu. Next production HTTP verifier chạy sau build, chỉ listen loopback, tạo/dọn fixture riêng; không có endpoint test public.

## Bootstrap job riêng đã dùng

npm run bootstrap:job gọi bootstrap-owner rồi ghi receipt tĩnh trong .next/owner-bootstrap-receipt. Cấu hình vercel.bootstrap.json được chọn riêng cho lượt vận hành, thay vercel.json trong gói upload với metadata dirty=true/configurationFile rõ; không dùng làm cấu hình web chính. Job chỉ Preview, kiểm đúng DB/upstream SSL/countUsers=0 và không in credential. Receipt tĩnh không chứa email/password hoặc API bootstrap. Khi owner đã tồn tại không chạy lại để thay mật khẩu. Biến PW15_OWNER_PASSWORD có thể được operator xóa sau bootstrap; không nhận đã xóa khi chưa thực hiện.

## URL bài viết và hồi quy HTTP

Route /bai-viet/[slug] giải mã tham số URL đúng một lần trước lookup published; Proxy Next.js giới hạn /bai-viet/:path* từ chối URI mã hóa lỗi với 400 trước bước phân giải route. Không đổi slug/nội dung đã lưu. verify:http kiểm slug tiếng Việt, khoảng trắng cuối, literal %2F và %, URL ASCII/không tồn tại/mã hóa lỗi, slug trùng/thiếu title khi publish và từ chối lưu với phiên không hợp lệ. Đây vẫn là HTTP/SSR, không phải browser/editor UAT.
