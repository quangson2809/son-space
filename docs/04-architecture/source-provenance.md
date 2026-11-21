# Nguồn gốc phục hồi

Ngày phục hồi: 21/11/2026.

| Thuộc tính | Giá trị đã đối chiếu |
|---|---|
| Website | https://son-personal-web.vercel.app/ |
| Bản xuất nguồn | https://son-personal-web.vercel.app/SOURCE.json |
| Tên và phiên bản trong bản xuất | son-personal-web / 0.1.0 |
| Deployment Vercel | dpl_2dTgD4NE9YR3c5m8FCDrqFwGDHSo |
| Trạng thái Vercel tại lúc đọc | READY |
| Số tệp trong bundle | 22 |
| Trang HTML trong bundle | 13 |

## Cách phục hồi

Lưu từng phần tử path/data của bundle vào src, kiểm tra đường dẫn nằm trong src. Tạo src/SOURCE.json từ bundle để giữ link xuất nguồn đã có ở trang kế hoạch. Root vercel.json dựa trên cấu hình gốc, thêm outputDirectory là src.

src/vercel.json giữ cấu hình trong bản xuất cũ để truy nguồn; Vercel dùng file ở root khi cấu hình dự án từ root.

## Tài liệu xuất kèm bản cũ

src/KE_HOACH.md và src/VERIFICATION.md thuộc phác thảo lịch sử. Không dùng chúng làm backlog hoặc kết quả kiểm chứng hiện hành. Tài liệu mới nằm trong docs. SOURCE.json là snapshot, không tự cập nhật khi sửa code.

## Giới hạn

Khôi phục được tệp triển khai không đồng nghĩa khôi phục lịch sử Git hoặc toàn bộ môi trường từng dùng để tạo chúng. Chưa có bằng chứng UI/mobile, dữ liệu Web Vitals hoặc việc nhận liên hệ.

Không có thay đổi production trong thao tác nhập repository. Khi thay cơ chế xuất nguồn, kiểm tra link ở src/ke-hoach.html và quyết định rõ phần nào còn nên công khai.

## Mốc nhập vào Git

Bộ nguồn từng được chuẩn bị trên Windows với commit local 3db5b66644acb1bffc2d1355d28046e243b3e9a6. Sau khi môi trường đó mất kết nối, đã lưu manifest đầy đủ tại https://chatgpt.com/space/page_edbf289b1fb481918f90ff81d1a03805.

Ngày 21/11/2026, phục hồi 59 tệp từ manifest sang môi trường Linux, cập nhật tên repository thành quangson2809/son-space và nhập qua kết nối GitHub. Lịch sử Git của môi trường Windows không được tái tạo; commit trên GitHub là mốc nhập mới.
