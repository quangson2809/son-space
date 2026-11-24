# Supabase PostgreSQL cho PW-15

Cập nhật 24/11/2026. Sơn yêu cầu thay Neon bằng Supabase; Next.js/Payload/PostgreSQL và GitHub Actions đã chọn vẫn là nền của phương án A. Supabase được chọn làm provider PostgreSQL; auth quản trị theo Payload, media còn quyết định riêng theo D-21.

## Tài nguyên đã có và đã kiểm tra

| Thuộc tính | Kết quả |
|---|---|
| Organization | quangson2809's projects; gói free/tier_free được API xác nhận |
| Project thử | son-space-dev |
| Project reference | uozuwvafdlpdupuzgtnb |
| Region | ap-southeast-1, Singapore |
| Trạng thái | ACTIVE_HEALTHY sau tạo và lần get_project tiếp theo |
| Database | PostgreSQL 17.12; truy vấn select qua Supabase connector thành công |
| Dữ liệu ứng dụng | 0 bảng trong public tại lần kiểm ban đầu; chưa có schema CMS hoặc dữ liệu người dùng |

Project cũ supabase-cinereous-garden đang INACTIVE không được sửa/restore. Không thay gói trả phí hoặc cấp quyền cho người khác. Reference/host là định danh tài nguyên, không phải credential.

## Cách tích hợp với Payload

Payload sử dụng @payloadcms/db-postgres (Drizzle/node-postgres đi cùng adapter), kết nối PostgreSQL ở server. Không cần một backend CRUD/auth thứ hai chỉ vì provider là Supabase. Kết nối quản trị qua MCP đã chạy được không chứng minh ứng dụng Next/Payload đã có DATABASE_URL hoặc đã lưu bài.

Lấy connection string của đúng project từ Dashboard → Connect. Không tự ghép pooler host từ region. PW-15 thử session pooler cho môi trường IPv4 và kết nối có session/prepared statements; runtime serverless đánh giá transaction pooler cùng khả năng adapter, prepared statements và giới hạn pool. Migration/backup ưu tiên direct connection theo tài liệu provider; chọn fallback IPv4 được hỗ trợ khi môi trường không có IPv6.

DATABASE_URL/PAYLOAD_SECRET chỉ đặt ở server environment hoặc local env bị Git ignore khi triển khai, không gửi mật khẩu/connection string đầy đủ trong chat, Git hoặc client. Supabase API URL/publishable key không thay được mật khẩu PostgreSQL mà adapter cần. Hiện chưa nhận connection string/password của project để tích hợp ứng dụng.

Khi tạo schema CMS: kiểm bảng/quyền hiện có; migration và quyền thuộc cùng bộ thay đổi; nháp/tài khoản/version không được đọc qua Supabase Data API bởi anon/authenticated. Với schema exposed cần RLS và quyền phù hợp; không tự tạo policy mở public để làm hết lỗi. Kiểm cả quyền Payload lẫn đường truy cập DB/API trước nhận PW-15 đạt. Hiện chưa thay schema hoặc quyền DB.

## Free và phục hồi

Giá công bố ngày 24/11/2026: Free $0, DB 500 MB, giới hạn 2 project active và có thể pause sau một tuần không hoạt động. Gói Free không có automatic backups/PITR trong bảng giá. Đây là môi trường thử; không coi Git hoặc free tier là phương án backup nội dung production. Không bật tính năng/gói phát sinh phí trong phạm vi hiện tại.

## Việc tiếp theo và bằng chứng

PW-15 nối app thật → DB thử → lưu/mở lại → preview/publish/nháp sửa → kiểm quyền và lỗi → export/restore. Chưa có app/credential thì ghi NOT_RUN, không dùng mock/localStorage thay persistence. Workflow CI hiện chỉ kiểm prototype/plan/build; không nhận đó là test CMS/DB.

[PW-15](pw-15-experiment.md), [ADR 0003](adr/0003-content-authoring.md), [delivery register](../05-agile/delivery-register.md).

Nguồn: [Supabase connection](https://supabase.com/docs/guides/database/connecting-to-postgres), [pricing](https://supabase.com/pricing), [changelog](https://supabase.com/changelog.md), [Payload PostgreSQL](https://payloadcms.com/docs/database/postgres). Changelog đã kiểm tại ngày cập nhật; chưa dùng Supabase CLI/branch merge/auth integrations nên các thay đổi tương ứng không được nhận là đã áp dụng.
