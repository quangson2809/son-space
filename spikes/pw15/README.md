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

Luồng đăng ký đầu tiên của Payload dùng overrideAccess=true; beforeChange chặn tạo users nếu thiếu context bootstrap riêng, kể cả luồng đó. Tài khoản fixture đã được dọn; chưa tạo owner của Sơn. Email delivery/chức năng phục hồi tài khoản chưa cấu hình và không được coi dùng được.

## Migration và phục hồi

20261124_063301_initial_cms do Payload sinh; thêm ENABLE ROW LEVEL SECURITY và REVOKE SELECT/ALL khỏi PUBLIC/anon/authenticated cho 10 bảng. Payload role sở hữu bảng; quyền nghiệp vụ ở Payload. Snapshot Drizzle mô tả schema Payload, không thay security guard SQL; mọi bảng thêm sau phải được review RLS/quyền riêng.

Không chạy down/reset/fresh trên dữ liệu thật: migration down ban đầu xóa các bảng của bộ thử. Không có database mới được tạo. Thử xuất JSON body rồi nhập lại vào cùng DB chỉ chứng minh vòng dữ liệu bài; chưa là backup/restore DB, phiên bản hoặc media.

## Bằng chứng và phần còn mở

[PW-15](../../docs/04-architecture/pw-15-experiment.md) và [delivery register](../../docs/05-agile/delivery-register.md) giữ kết quả gắn commit/deployment. CI, typecheck, test server và HTTP smoke không thay browser/editor/UAT. Preview giữ Vercel Protection/noindex.

Tại lần kiểm ngày 24/11/2026: ứng dụng→pooler xác thực TLS thành công; pooler→PostgreSQL trả SSL=false. Cần bật Enforce SSL on incoming connections ở DB thử và kiểm lại trước tài khoản/nội dung thật. Không promote Production.
