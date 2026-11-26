# Supabase PostgreSQL cho PW-15

Cập nhật 24/11/2026. Provider do Sơn chọn; dùng đúng DB dev hiện có, không tạo database mới, nâng gói hoặc thay Production.

| Thành phần | Kết quả thực tế |
|---|---|
| Project | son-space-dev, ref uozuwvafdlpdupuzgtnb, Singapore, ACTIVE_HEALTHY, PostgreSQL 17.12 |
| Organization | quangson2809's projects, free/tier_free |
| Vercel | son-personal-web, prj_lnfSfadHlkDS365PLcxLhFs0Hoks, Hobby |
| Session pooler | aws-1-ap-southeast-1.pooler.supabase.com:5432, database postgres; Sơn cung cấp host |
| Tài khoản ứng dụng | son_space_payload; pooler username thêm .uozuwvafdlpdupuzgtnb |
| Quyền | LOGIN, CONNECT postgres, USAGE/CREATE public; không superuser/createdb/createrole/replication/bypassrls; connection limit 6, pool mỗi instance 2 |
| Secret Preview | DATABASE_URL và PAYLOAD_SECRET dạng sensitive; DATABASE_CA_CERT là chứng chỉ công khai dạng plain; các biến chỉ target preview. Owner bootstrap dùng email riêng và PW15_OWNER_PASSWORD sensitive chỉ Preview |
| Kết nối thực tế | Payload từ Vercel đã chạy migration và CRUD/draft/access trên PostgreSQL thật; không suy từ query MCP |
| Schema | 10 bảng do Payload sinh; owner son_space_payload, RLS=true; anon/authenticated không có SELECT |
| Production | Không thay env/config, không promote deployment |

Credential ứng dụng được sinh riêng; không lấy/reset mật khẩu postgres của Sơn, không lưu secret vào Git/client/log. Vai trò được provision qua Supabase migration pw15_payload_application_role bằng verifier SCRAM, không đưa plaintext password vào SQL. Payload migration 20261124_063301_initial_cms được chạy bằng chính app login, ghi journal payload_migrations batch 1.

## Hai chặng TLS

Ứng dụng→pooler xác minh CA và hostname, rejectUnauthorized=true. Thử thiếu CA bị SELF_SIGNED_CERT_IN_CHAIN; thử identity sai bị ERR_TLS_CERT_ALTNAME_INVALID. CA lấy từ URL mà [mã nguồn Supabase Studio](https://github.com/supabase/supabase/blob/master/apps/studio/hooks/custom-content/custom-content.json) sử dụng, không lấy certificate do peer chưa được tin cậy tự cung cấp.

Ở lượt trước, pg_stat_ssl từng trả false. Sơn đã bật Enforce SSL ngày 24/11/2026; kiểm lại từ Vercel Preview trả /health 200, tls=verify-full và upstreamTLS=true. Phép thử DB thật cũng bắt buộc upstream SSL=true. Health/bootstrap từ chối readiness khi chặng upstream không có SSL; không chỉ dựa vào trạng thái toggle trên Dashboard.

## Quyền và tích hợp

Payload giữ Admin/auth/draft/API; không thêm Supabase Auth hoặc CRUD backend thứ hai. Role sở hữu bảng phục vụ Payload; RLS/revoke chặn đọc trực tiếp từ Data API. Security advisor có 10 INFO RLS Enabled No Policy, có chủ đích deny-all cho Data API; không thêm policy mở để xóa thông báo. [Giải thích lint](https://supabase.com/docs/guides/database/database-linter?lint=0008_rls_enabled_no_policy).

Kết nối Vercel được cấu hình bằng server env; Supabase Marketplace integration projects=[] chưa được link qua dashboard. Không nhận cấu hình env là đã hoàn tất liên kết Marketplace. Project cũ INACTIVE không sửa/resume. Không dùng migration reset/down/fresh để dọn dữ liệu.

## Giới hạn và phục hồi

Free có giới hạn DB 500 MB, có thể pause sau một tuần không hoạt động; không có automatic backups/PITR trong bảng giá đã kiểm. Giới hạn provider/pool chưa được tải thử; không coi spike là thiết kế scale production. Git lưu mã/migration, không thay backup bài/media. Xuất/nhập JSON body cùng DB đã thử; phục hồi DB/versions/media vào kho biệt lập chưa chạy.

[PW-15](pw-15-experiment.md), [hướng dẫn lệnh bộ thử](../../spikes/pw15/README.md), [delivery register](../05-agile/delivery-register.md).

Nguồn: [PostgreSQL connection](https://supabase.com/docs/guides/database/connecting-to-postgres), [SSL enforcement](https://supabase.com/docs/guides/platform/ssl-enforcement), [pricing](https://supabase.com/pricing), [Payload PostgreSQL](https://payloadcms.com/docs/database/postgres). Không thay cấu hình production hoặc gói dịch vụ.

## Owner Preview đã thiết lập

Sau khi kiểm thử và dọn fixture, bootstrap riêng đã tạo đúng một owner bằng email/mật khẩu Sơn cấp qua kênh riêng/Vercel Secret. DB xác nhận owner_count=1 và hash/salt đã khởi tạo; không đọc hoặc lưu giá trị vào tài liệu. Email delivery được tắt rõ bằng adapter fail-fast, tránh fallback in thư/reset link ra console. Chưa có email recovery/provider.

Bootstrap job dùng vercel.bootstrap.json, output chỉ một receipt tĩnh riêng, không có endpoint tạo admin và không chạy trong build ứng dụng. Khi owner đã tồn tại, bootstrap từ chối ghi đè. PW15_OWNER_PASSWORD chỉ dùng lúc bootstrap; operator có thể xóa biến sau setup mà không đổi mật khẩu CMS đã lưu. Không nhận là biến đã được xóa.

pg_stat_ssl xác nhận chặng upstream được mã hóa; kết quả này không tự chứng minh chế độ xác minh certificate nội bộ mà pooler sử dụng.
