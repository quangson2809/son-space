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
| Pooler→PostgreSQL | OPEN: pg_stat_ssl trả false; cần SSL enforcement và kiểm lại trước owner/nội dung thật |
| Bootstrap/quyền | PASS server: bootstrap riêng + native login bằng fixture, create bypass bị chặn; chưa tạo owner của Sơn |
| Lưu/rời thao tác/mở lại | PASS Local API: rich text JSON fixture lưu và đọc lại; chưa là thao tác editor/browser |
| Khách đọc nháp/versions/ghi | PASS Local API; HTTP /api/users trả 403, /api/posts trả danh sách rỗng sau dọn fixture |
| Publish/nháp sửa/publish cập nhật | PASS Local API: public giữ bản cũ đến publish lại; draft=true không làm lộ bản sửa |
| Xuất/nhập body JSON | PASS cùng DB, cấu trúc giữ nguyên; chưa là restore DB/phiên bản/media vào kho biệt lập |
| RLS/Data API | 10 bảng owner app role, RLS=true, anon/authenticated SELECT=false; 10 INFO no-policy có chủ đích deny-all |
| Dọn fixture | PASS: users/posts/_posts_v đều 0 sau test; không để account mặc định |
| Type/build/CI/HTTP | CI + build Preview qua tại source de2bd34; URL/commit cụ thể ở delivery register |
| Browser/editor/mobile/UAT | NOT_RUN; host/browser hiện không có để thao tác, chưa có tài khoản Sơn |
| Rich text đầy đủ, private preview renderer, lỗi lưu UI, Word/Notion/media, full restore | NOT_RUN/chưa triển khai trong lát thử này |

Fixture “Tổng quan thị trường IT” trong server test dùng đoạn text Lexical có nhãn; không nhận là kiểm đủ heading/list/link/quote/code/bảng/ảnh/video hoặc nội dung nghiên cứu thật đã duyệt.

## Cách vận hành lượt kiểm chứng

vercel.json của bộ thử chạy typecheck → guard Preview/host/role/DB → migration đã commit → server integration test → import map/build Next. Chỉ giữ fixture trong phạm vi lượt chạy, dọn đúng ID trong finally; không xóa/reset database. Workflow GitHub chỉ dùng quyền contents: read và kiểm source/plan/build prototype + clean install/typecheck CMS, không có DB secrets. Build verifier là thao tác có chủ đích trên dev, không dùng cho Production.

Preview dùng source API files từ đúng thư mục spike với SHA Git gắn metadata; không đổi root/framework project-wide. Lần deploy từ Git ban đầu bị root vercel.json của prototype chi phối, đã chuyển sang đóng gói spike riêng. Không suy deployment READY thành browser/UAT PASS.

## Điều kiện tiếp tục

Bật/kiểm SSL enforcement → bootstrap owner bằng email/password riêng → browser thử định dạng/lưu/mở lại/preview → thử lỗi và renderer dùng chung → export/restore theo scope → Sơn đánh giá thao tác. PW-15 chưa Done, ADR 0003 vẫn Selected for PW-15; S01 chưa Active. Không cần hỏi lại stack/provider/CI đã chọn.

Ngân sách production chưa chốt không chặn thử dev, nhưng vẫn phải giải trước thuê hoặc phát hành. Provider media và importer mới theo quyết định riêng; không thêm thư viện nhập/test runner ngoài stack đã duyệt.

Nguồn: [Payload installation](https://payloadcms.com/docs/getting-started/installation), [Payload PostgreSQL](https://payloadcms.com/docs/database/postgres), [Node distribution](https://nodejs.org/dist/v24.22.3/SHASUMS256.txt), [Supabase kết nối/TLS](supabase-postgres.md), [ADR 0003](adr/0003-content-authoring.md), [test strategy](../05-agile/test-strategy.md).

## Dependency audit còn mở

Audit riêng báo 8 package bị đánh dấu (5 moderate, 3 high), high thuộc chuỗi Lexical/happy-dom. [Hồ sơ audit/phương án](pw-15-dependency-audit.md) phân biệt khả năng tiếp cận và phạm vi chưa kiểm; chưa áp dụng force/downgrade/override. Đây là việc cần xử lý trước dữ liệu/owner thật và ra mắt, không thay bằng CI type/build xanh.
