# PW-15 — Dependency audit, 24/11/2026

Kiểm tra package-lock ở source de2bd34b42751a70063dfa31e2eec17cea19d304. Audit riêng, không thay dependency hoặc cấu hình sản phẩm. Chưa nhận bộ package sạch lỗ hổng để dùng nội dung thật/ra mắt.

## Bằng chứng và cách hiểu

Vercel diagnostic deployment dpl_EcoHp9fw85NGbsdFY1esThqDZ12g chỉ có package.json/lock và cấu hình audit: npm ci --ignore-scripts --no-audit --no-fund, rồi npm audit --json. Không có app, migration hoặc test DB; không gửi credential DB vào audit. Lượt diagnostic kết thúc ERROR vì npm audit trả exit 1, đúng kết quả phát hiện cảnh báo; không nhầm với Preview ứng dụng READY.

npm báo **8 mục: 5 moderate, 3 high**. Đây là các package trong cây bị đánh dấu, không phải tám CVE độc lập. Ba high cùng chuỗi @payloadcms/richtext-lexical → @lexical/headless → happy-dom; hai advisory high nằm ở happy-dom. Năm moderate cùng chuỗi drizzle-kit/esbuild.

| Nhóm | Thành phần khóa | Advisory / tác động |
|---|---|---|
| High | Payload richtext-lexical 3.94.1 → @lexical/headless 0.50.0 → happy-dom 20.14.6 | [GHSA-834v-8h66-3h79](https://github.com/advisories/GHSA-834v-8h66-3h79): thực thi mã host khi xử lý module không tin cậy và JavaScript evaluation được bật; bản vá 21.0.4 |
| High | Cùng happy-dom | [GHSA-c8p4-j97h-3vg8](https://github.com/advisories/GHSA-c8p4-j97h-3vg8): SSRF khi parse HTML có iframe/stylesheet; bản vá 21.0.0 theo advisory |
| Moderate | Adapter PostgreSQL → drizzle-kit → @esbuild-kit/esm-loader/core-utils → esbuild 0.18.20 | [GHSA-67mh-4wv8-2f99](https://github.com/advisories/GHSA-67mh-4wv8-2f99): đọc nội dung esbuild development server qua CORS; bản vá 0.25.0 |

Bản parse cây JSON hoàn chỉnh không lưu được từ một lần log do connector rút gọn giữa mảng; đã đọc các cửa sổ timestamp riêng để xác định chuỗi, severity, advisory và fixAvailable. Không tự dựng lại nội dung audit bị thiếu hoặc nhận là đã có full report lưu bền.

## Đánh giá phạm vi hiện tại

Code spike chưa có server import Word/Notion/HTML, không bật JavaScript evaluation trong code viết thêm và không chạy esbuild serve. Preview có Vercel Protection, chưa có owner thật, fixture được dọn. Các điều này thu hẹp đường vào của phần đã viết; chưa chứng minh toàn bộ CMS/dependency không đi qua nhánh bị ảnh hưởng. Cần đối chiếu transitive code và test định dạng/chuyển đổi trước nhận an toàn.

CI type/build/persistence đã qua không thay kiểm tra bảo mật dependency. Không chạy npm audit fix --force: đề xuất tự động có thể hạ Payload richtext về 3.78.0, làm lệch bộ 3.94.1 đang khóa.

## Phương án xử lý để review trước áp dụng

| Phương án | Lợi ích | Đánh đổi / kiểm chứng cần có |
|---|---|---|
| Thử override happy-dom 21.0.4 hoặc bản vá tương thích đã xác minh | Giữ Next/Payload/provider hiện tại, xử lý gốc hai advisory high; không thêm phí/provider | Override vượt major của dependency gián tiếp; phải kiểm API/engine, clean install, type/build, Lexical editor/dán/HTML conversion, draft/publish/access và audit lại; chưa áp dụng |
| Chọn bản Payload/Lexical upstream đã hỗ trợ dependency vá | Theo bộ dependency do upstream hỗ trợ | Chưa xác minh bản phù hợp; có thể phải chờ hoặc đổi bộ version; không hạ/nâng tùy ý bằng --force |
| Chuỗi esbuild ở tooling | Rà cách loại/nâng loader/drizzle-kit theo adapter hỗ trợ | Không override API mới của esbuild vào loader cũ mà chưa thử migration/CLI; không dùng workaround mở dev server |

Không thay CMS/provider/ORM hoặc thêm package mới chỉ để xóa số cảnh báo. Nếu lựa chọn làm đổi bộ công nghệ/khả năng biên tập thì trình Sơn đầy đủ tác động trước tích hợp. Khuyến nghị nghiên cứu/phép thử override trước; chưa ghi thành quyết định đã duyệt hoặc đã vá.

Trước dữ liệu thật/owner và phát hành: giải high ở đường liên quan, đánh giá moderate, kiểm lại audit và hành vi. [PW-15](pw-15-experiment.md), [bằng chứng](../05-agile/delivery-register.md).
