# Đợt chuẩn bị và kiểm chứng PW-15 — 24/11/2026

Đây là task được Sơn giao trực tiếp; chưa là S01 Active hoặc cam kết lịch/capacity. Người thực hiện: Codex trong phiên đang hoạt động; không chạy tiếp ngầm khi phiên kết thúc. Trạng thái story chỉ ở [backlog](product-backlog.md).

## Mục tiêu và ranh giới

Tích hợp stack A đã chọn với Supabase son-space-dev và Vercel son-personal-web, chỉ Preview; kiểm chứng nền biên tập bằng DB thật và giữ source/tài liệu dễ review. Không tạo database mới, đổi Production, nâng gói hoặc tự thêm provider/library.

| Task | Đầu vào | Đầu ra / cách kiểm |
|---|---|---|
| PREP-01 | Main b194910, nguồn cũ và rules | Khôi phục source chuẩn, giữ bản cũ; PR #2 delivery foundation và PR #3 spike có phạm vi rõ |
| PREP-02 | Sơn đã chọn A, Supabase và Actions | Version/lockfile tương thích; không mở lại lựa chọn đã có đáp án |
| PW15-CONNECT | Host session pooler Sơn cung cấp, DB dev existing | App role riêng, Preview env, CA/hostname verification; DB query từ Vercel |
| PW15-SCHEMA | Collections Users/Posts, schema migration sinh bởi Payload | 10 bảng, app ownership, RLS/revoke; native migration journal |
| PW15-SERVER | Fixture có nhãn, quyền/publish của CMS | Server test thật, dọn fixture; ghi riêng giới hạn của body export/import |
| PW15-EDITOR | Upstream SSL, email/credential owner riêng và browser | Định dạng/lưu/mở lại/private preview, lỗi UI và đánh giá thao tác còn phải làm |
| PREP-04 | Git SHA, CI và deployment | Cập nhật bằng chứng và PR; không nhận UAT/restore/Production đã đạt |

## Điểm tiếp tục

[PR #2](https://github.com/quangson2809/son-space/pull/2) giữ nền giao hàng. [Draft PR #3](https://github.com/quangson2809/son-space/pull/3), base chore/delivery-foundation, giữ mã thử trong spikes/pw15 và bằng chứng tương ứng. Chưa merge hoặc rewrite lịch sử.

Đã có DB persistence/quyền/publish qua server và Preview thật; chi tiết ở E-PW15-DB-01 trong [delivery register](delivery-register.md). SSL cả hai chặng đã xác minh, high dependency đã xử lý trong spike, owner thật đã tạo qua job riêng. [Dependency audit](../04-architecture/pw-15-dependency-audit.md) còn 5 moderate ở tooling. Tiếp theo là browser/editor/clipboard, lỗi UI và phục hồi theo phạm vi. Không chờ công nghệ, hostname, database mới hoặc quyền đọc GitHub đã có.

Local ban đầu dùng Node portable tương thích; sau lỗi EACCES socket và host unavailable, tiếp tục qua GitHub/Vercel. Không suy giao diện đã chạy từ typecheck hoặc HTTP smoke.

## Thứ tự sau lát hiện tại

1. Giữ cấu hình SSL/guard và CI dependency gate; owner đã có, dùng luồng biên tập Preview để kiểm thao tác.
2. Thử editor với bài “Tổng quan thị trường IT”: bộ định dạng, lưu/mở lại, preview, publish/nháp sửa, lỗi và export/restore đúng phạm vi.
3. Ghi phản hồi thao tác và kết quả PW-15; ADR chỉ Accepted ở phạm vi có căn cứ và quyết định.
4. Planning S01 sau khi rõ người/capacity/lịch; chọn lát vừa sức, không tự đặt velocity hoặc lịch của Sơn.
5. Hoàn thiện public renderer/list/search/hồ sơ/dự án/kết nối; các đầu vào Word/Notion theo ADR 0004 và quyết định media.
6. Candidate R1 qua cổng nội dung/quyền/thiết bị/hiệu năng/phục hồi, không promote Preview tự động.

[PW-15](../04-architecture/pw-15-experiment.md), [Supabase](../04-architecture/supabase-postgres.md), [cổng phát hành](quality-and-release.md).

## Lát đã bàn giao để Sơn thử

CMS Preview có tài khoản owner, rich text editor chuẩn Payload, trang đọc và preview riêng dùng cùng renderer. Đăng nhập bằng email đã cung cấp và mật khẩu đã đặt qua PW15_OWNER_PASSWORD; tạo bài trong Posts, lưu nháp, Preview, Publish, rồi sửa nháp/publish lại. Chi tiết source/URL/checks ở delivery register. PW-15 vẫn In Progress; không suy từ bootstrap/HTTP PASS thành Sơn đã nghiệm thu hoặc S01 Active.

## Tiếp tục sau bài tạo thật

Sơn đã báo tạo post; đối chiếu DB cho thấy bài đã publish. Lượt tiếp tục xử lý lỗi route đọc slug và bổ sung kiểm xuất/phục hồi public + draft của một bài thử, validation và phiên không hợp lệ. Bằng chứng/source/Preview ở delivery register; bài/versions của Sơn được đối chiếu trước/sau. Chưa coi báo tạo post là đã duyệt toàn bộ editor; browser/mobile/clipboard/lỗi UI và đánh giá thao tác còn phải kiểm. Giữ ranh giới PW-15 và điều kiện Planning S01 ở trên.
