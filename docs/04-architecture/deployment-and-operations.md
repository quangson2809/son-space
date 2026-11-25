# Triển khai, vận hành và bảo trì

Runbook cho sản phẩm đích; rollback code/full DB restore/media **chưa được diễn tập**. Prototype được giữ tại prototype; runtime Next/Payload ở root đã có migration/DB thật và Preview. Lệnh hiện có ở [README](../../README.md), kết quả ở [delivery register](../05-agile/delivery-register.md); không nhận toàn bộ runbook đích đã vận hành.

## Môi trường và quyền

| Môi trường | Code/nội dung | Ranh giới |
|---|---|---|
| Local/test | Bộ phiên bản khóa; DB thử và fixture có nhãn | Không dùng credential/dữ liệu production |
| Preview | Commit xác định; DB/media thử tách khỏi production | Noindex + quyền preview, không cho bản nháp public; noindex không là auth |
| Production | Release được chọn; dữ liệu/nội dung đã duyệt | Chỉ mở khi qua release gate và có người vận hành |

Không cho mọi PR preview ghi chung DB production. Mỗi preview phải có namespace/DB tách hoặc chỉ đọc dữ liệu public theo thiết kế đã chọn. Địa chỉ local/URL preview/alias phải gắn với commit trong bằng chứng.

## Cấu hình cần bàn giao sau PW-15

| Nhóm biến dự kiến | Công dụng | Nơi được dùng |
|---|---|---|
| Database connection | Kết nối kho nội dung và migration | Server/build khi thật sự cần |
| CMS secret | Bảo vệ phiên/token theo framework | Server, không đưa NEXT_PUBLIC hoặc Git |
| Application origin | URL chuẩn và allowlist | Cấu hình server; chỉ phần public cần thiết ra client |
| Storage credential/bucket | File theo D-21 | Server/adapter, scope tối thiểu |
| Recovery/email nếu chọn | Khôi phục quản trị hoặc liên hệ | Server, không tạo provider mặc định |

Tên biến chính xác nằm trong env example khi triển khai; bảng này không phải env file đã có. Không log giá trị secret; không đưa mật khẩu admin mặc định vào README hoặc fixture public.

## Pipeline đích cần xây ở PW-02B

1. Checkout một commit → cài bằng lockfile → kiểm type/lint/kiểm tra phù hợp.
2. Với đổi schema/access/publish: chạy test DB thử và quyền; build production candidate.
3. Deploy preview gắn cùng commit, chạy smoke URL/asset và luồng bị ảnh hưởng.
4. Review diff/kết quả, kiểm nội dung và cấu hình môi trường.
5. Thực hiện release đã chọn; kiểm public như khách; ghi commit/deployment/migration và cách quay lại.

Lần audit ban đầu chưa có workflow. Hiện GitHub Actions đã kiểm root source/plan, build prototype và clean install/typecheck/audit ứng dụng với quyền contents: read, không DB secret. Phép kiểm DB chạy riêng trên Vercel Preview của bộ thử bằng credential dev; không cho fork/PR không tin cậy dùng secret và không nối DB production. Không suy có workflow là required branch protection đã được bật.

## Migration dữ liệu

Trước đổi schema: review migration, thử trên bản sao, biết tác động dữ liệu, tạo backup và thử cách khôi phục phù hợp. Production dùng migration có phiên bản, không dùng schema auto-push.

Nếu có thay đổi không tương thích, chọn chiến lược expand–migrate–contract hoặc maintenance phù hợp trước deploy. Không tự rollback migration bằng cách xóa cột/bảng. Giữ code cũ tương thích trong khoảng chuyển khi cần.

## Rollback code và restore nội dung

| Sự cố | Hành động | Điều cần xác minh |
|---|---|---|
| Release code lỗi, schema còn tương thích | Chuyển về deployment/commit đã biết tốt | URL, quyền, đọc bài và cấu hình môi trường |
| Migration không tương thích | Dừng phát hành; dùng kế hoạch đã thử | Không đưa code cũ lên schema mới một cách mù quáng |
| Bài/file bị mất hoặc hỏng | Restore DB/media từ backup vào môi trường biệt lập trước | Quan hệ, phiên bản, file, quyền và bản public |
| Lộ credential | Thu hồi/đổi secret bị ảnh hưởng; xử lý phiên phù hợp | Không chỉ rollback source chứa secret |

Code trong Git không chứa bài đang nằm trong DB hoặc file storage. Backup DB cũng không tự chứa file nếu storage tách riêng.

## Diễn tập phục hồi bắt buộc của PW-21

Dùng tập thử có bài public, nháp, phiên bản và media theo scope → backup/export → restore vào kho khác → mở bài và so sánh cấu trúc/tham chiếu → thử khách không đọc nháp → ghi thời gian và phần mất nếu có.

D-08/D-21/D-23 chốt nơi giữ backup, thời hạn giữ, tần suất, người phục hồi, RPO/RTO và cách khôi phục tài khoản. Chưa có nhu cầu/đo thực tế nên không tự cam kết con số. Public launch bị chặn nếu chưa có phương án phục hồi phù hợp.

## Theo dõi và bảo trì

Theo dõi lỗi đọc bài, lưu/publish, auth và kết nối DB; log có operation/phiên bản/thời điểm, tránh secret và nội dung nhạy cảm. Kiểm link/media khi nội dung thay đổi; kiểm backup theo lịch đã chọn; theo dõi dependency và bản vá liên quan.

Sự cố gây mất dữ liệu/lộ nháp hoặc ngừng luồng chính được ưu tiên trước tính năng mới. Ghi triệu chứng, phạm vi, hành động tạm, bản sửa và cách xác minh; đưa việc phòng lặp vào backlog. Không tạo báo cáo sự cố giả.

## Cổng ra mắt

Theo [quality/release](../05-agile/quality-and-release.md). Cần một người chịu trách nhiệm vận hành, kênh báo lỗi, nội dung thật được duyệt, kết nối dùng được, bản sao dữ liệu đã thử và khả năng quay lại. Chỉ mở index khi có quyết định public launch.
