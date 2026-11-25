# Bàn giao đầu bước 6 — lịch sử ngày 25/11/2026

**Cập nhật:** Sơn đã yêu cầu bắt đầu bước 6. Trạng thái chuẩn bị hiện hành ở [readiness](v1-launch-readiness.md); bên dưới giữ bản bàn giao bước 1–5 và không tự là quyết định Production.

Theo chỉ dẫn của Sơn ngày 25/11/2026, đợt triển khai làm các bước 1–5 và dừng khi bước sang bước 6. Đây là bản bàn giao để tiếp tục sau, không phải thông báo đã ra mắt hoặc phê duyệt Production.

[Xem website Preview](https://son-personal-58e7vts6a-quangson2809s-projects.vercel.app/) · [Mở CMS](https://son-personal-58e7vts6a-quangson2809s-projects.vercel.app/admin) · [Draft PR #3](https://github.com/quangson2809/son-space/pull/3).

## Phần đã có để review

Runtime Next.js/React/Payload ở root, giữ prototype riêng. CMS có Posts, Projects và Hồ sơ và liên hệ; draft/publish và preview riêng dùng quyền chuẩn. Website có trang chủ, danh sách/tìm kiếm tiếng Việt/phân trang, trang đọc, dự án, giới thiệu và kênh liên hệ do chủ nội dung publish. Slug giữ ổn định, ngày public do server quản lý; nháp sửa không đổi bản public.

Source **b5c112e8e941aa4ded309e64167a4c6a78716d43**, Preview READY. 14 nhóm kiểm nền, 6 nhóm kiểm V1 và 16 nhóm HTTP/SSR PASS, gồm cả hồ sơ/liên hệ không bị bỏ qua. URL thật được kiểm lại lúc 08:51:07 25/11/26 (Asia/Saigon); dữ liệu mẫu đã dọn, bài thật giữ nguyên. Kết quả chi tiết ở E-V1-IMPLEMENT-05 trong [delivery register](delivery-register.md) và [receipt kiểm chứng](../04-architecture/evidence/v1-verification.json).

[Backlog](product-backlog.md) giữ Review cho đầu ra đã triển khai, không ghi Done thay kiểm thao tác/nghiệm thu. Không kích hoạt Sprint hoặc tự gán capacity/lịch.

## Đầu vào còn cần khi thực hiện bước 6

| Việc | Hiện trạng / điều cần đạt |
|---|---|
| Nội dung thật | Bài của Sơn được giữ. Hồ sơ/dự án/kênh liên hệ chưa được publish thì hiện rỗng; cần Sơn chọn dữ kiện, vai trò/credit và liên kết được phép công khai. Không dùng fixture hoặc email đăng nhập để điền. |
| Browser/editor/clipboard | NOT_RUN theo chỉ dẫn tạm hoãn; cần thử viết/lưu/mở lại/preview/publish, lỗi lưu/hết phiên và bộ định dạng thực tế theo [checklist editor](../04-architecture/pw-15-editor-check.md). HTTP/SSR không thay phép thử này. |
| Thiết bị và khả năng dùng | Cần kiểm desktop/mobile/bàn phím/focus, theme/reduced motion, loading/error/empty/404 và hành trình người đọc, có phản hồi thật. |
| Kênh kết nối | Template chỉ hiển thị kênh được publish; cần kiểm hành vi mở/copy/gửi/nhận đúng kênh được chọn. Chưa có form gửi mail hoặc provider khôi phục tài khoản. |
| Hiệu năng/URL/chia sẻ | Cần đo bản candidate, kiểm metadata/share URL và URL canonical. Preview hiện giữ noindex/nofollow và robots Disallow. |
| Phụ thuộc/vận hành | Audit còn 5 moderate, 0 high/critical. Cần review theo phạm vi phát hành, người duy trì/chi phí/log và recovery; audit gate không thay toàn bộ security review. |
| Backup/restore/rollback | Đã thử phục hồi public + draft một bài fixture trong cùng DB; chưa diễn tập full DB/versions/media sang môi trường biệt lập hoặc rollback code. Checkpoint bài thật trước migration không thay full backup. |
| Phạm vi media/import | Chưa có provider media/video hoặc nhập Word/Notion trong đợt 1–5. Nếu đưa vào V1, xử lý quyết định và cổng tương ứng; chưa nhận các story này hoàn tất. |
| Ra mắt | Đối chiếu [release gate](quality-and-release.md), quyết định D-07 của Sơn và phương án môi trường/dữ liệu trước khi đổi Production/alias/index. |

Đợt này dừng tại đây: chưa merge PR, promote Production, thay env/alias Production, mở index, tạo database/provider mới hoặc thực hiện hoạt động ra mắt. Điểm bắt đầu phiên sau là bảng trên và bản Preview trong delivery register.
