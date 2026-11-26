# Chất lượng, review và phát hành

## Trước khi bắt đầu code

Lát sắp làm có nhu cầu/AC, use case và lỗi/quyền, thiết kế màn hình/data/API tương ứng, lựa chọn kỹ thuật đủ rõ và test intent. Quyết định material còn mở chỉ chặn phần phụ thuộc. Không tự tạo domain rule trong code để lấp một câu hỏi chưa chốt.

## Trước khi bàn giao thay đổi

Review diff và test phù hợp [test strategy](test-strategy.md). Các lệnh hiện có: npm run check cho ứng dụng/source/link, npm run check:plan cho hồ sơ; prototype giữ npm run check:prototype và npm run build:prototype. Typecheck/audit ở CI, kiểm DB/HTTP ở Vercel Preview theo README. Khi đổi nền, thay checker/config đúng kiến trúc trong cùng PR; không giữ assert 13 trang như ràng buộc sản phẩm lâu dài.

Trạng thái check local, CI, browser và UAT phải tách rõ. Source pass không phải UI pass. Preview noindex không thay bảo vệ dữ liệu.

## Release gate R1

| Nhóm | Bằng chứng cần có |
|---|---|
| Sản phẩm | Luồng viết/lưu/preview/publish/đọc hoạt động; hồ sơ/dự án/video và kết nối theo scope được duyệt |
| Nội dung | D-04, dữ kiện/credit/quyền đúng; không public bài mẫu như nội dung thật |
| Quyền | T-03/05/08; khách không đọc/ghi nháp, phiên bản hoặc file riêng tư thuộc scope |
| Dùng được | T-06/09; luồng chính trên thiết bị/bàn phím, lỗi/fallback và kênh liên hệ đúng thực tế |
| Hiệu năng | T-12 có kết quả và vấn đề chặn được xử lý; không cần một điểm số đẹp giả |
| Tái tạo/phát hành | T-11, code/lockfile/migration/env đồng bộ, deployment gắn commit |
| Phục hồi | T-10, backup DB/media và rollback code được thử riêng, D-23 có phương án |
| Vận hành | Provider/chi phí/quyền, người duy trì và kênh báo lỗi rõ; không dùng DB production cho preview tùy ý |
| Ra mắt | Sơn quyết định D-07; kiểm URL/metadata/robots trước mở index/chuyển production |

Chưa đạt thì giữ candidate/preview. Không xin phê duyệt một ý tưởng chưa có bản chạy/bằng chứng, cũng không tự mở production khi việc được giao mới là lập hồ sơ hoặc spike.

## Sau release

Smoke ngay luồng đọc/ghi thuộc release; theo dõi lỗi thực tế và chi phí; xử lý sự cố theo [runbook](../04-architecture/deployment-and-operations.md). Lỗi mất dữ liệu/lộ nháp ưu tiên hơn tính năng mới. Ghi release/rollback/restore vào delivery register khi thật sự thực hiện.
