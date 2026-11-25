# Đợt triển khai V1 đến trước bước 6 — 25/11/2026

Sơn giao làm liên tục các bước 1–5, giải quyết vấn đề phát sinh và dừng khi bước sang **6 — chuẩn bị ra mắt V1**. Đây là task trực tiếp; chưa kích hoạt S01 hoặc đặt capacity/lịch cho Sơn. Người thực hiện: Codex trong phiên đang hoạt động. Trạng thái story chỉ ở [backlog](product-backlog.md).

## Phạm vi và đầu ra

| Bước | Đầu ra có thể review |
|---|---|
| 1. Đối chiếu nền và phạm vi | Đọc source d7720fd, requirements/use cases/screens; giữ các quyết định công nghệ đã có, không dựng lại auth/API riêng |
| 2. Biên tập, lưu và quyền | Đưa Next/React/Payload về root; native Posts/Projects/SiteProfile, draft/version/access; giữ prototype riêng |
| 3. Xuất bản và trang đọc | Preview riêng kiểm phiên, shared renderer, giữ public khi sửa nháp; slug ổn định và mốc public do server quản lý |
| 4. Tìm nội dung | Danh sách published, tìm tiếng Việt có/không dấu, phân trang, empty/error/loading/404; không lộ nháp hoặc index nội bộ |
| 5. Website cá nhân | Trang chủ, dự án/case study, giới thiệu, liên hệ, điều hướng và theme; lấy dữ liệu đã publish, không tự điền tiểu sử/thành tích/kênh liên hệ |
| 6. Chuẩn bị ra mắt | Điểm dừng theo yêu cầu; [bàn giao](v1-launch-handoff.md) giữ đầu vào còn lại, chưa tiến hành ra mắt |

Chi tiết ở [v1-execution](v1-execution.md). Kết quả kiểm/commit/Preview tại E-V1-IMPLEMENT-05 trong [delivery register](delivery-register.md). Browser/editor/mobile/clipboard NOT_RUN theo chỉ dẫn tạm hoãn; không đổi thành PASS từ HTTP/SSR. Các đầu ra story ở Review, không nhận đã Done/nghiệm thu.

## Bảo toàn và môi trường

Dùng Supabase son-space-dev và Vercel son-personal-web Preview hiện có. Migration native được review và giữ RLS/revoke, không reset dữ liệu; checkpoint bài thật trước migration và fixture riêng khi kiểm. Kiểm cuối xác nhận bài thật và hai phiên bản không đổi; không còn profile/project fixture. Không bootstrap lại owner, tạo DB/provider/package mới, merge PR hoặc thay Production/env/alias/index.

## Điểm tiếp tục

Bắt đầu từ [bước 6](v1-launch-handoff.md) khi có chỉ dẫn tiếp theo: nội dung thật, browser/UAT, thiết bị/kênh liên hệ, hiệu năng/metadata và vận hành/phục hồi theo release gate. Không tự chạy tiếp ngầm khi kết thúc phiên.

Bằng chứng chuẩn bị/PW-15 cũ giữ nguyên ngày/phạm vi trong delivery register; các Preview trước chuyển nền là lịch sử. Dùng URL CMS hiện hành được ghi ở README và bản bàn giao mới.
