# PW-15 — Dependency audit, 24/11/2026

Bản ban đầu kiểm package-lock de2bd34. Đợt tiếp theo trong spike đã ghim happy-dom 21.0.4 qua override giới hạn ở @lexical/headless; Next/Payload/provider không đổi. Hiện audit còn **5 moderate, 0 high, 0 critical**. Không nhận toàn bộ dependency đã sạch hoặc sản phẩm đã sẵn sàng Production.

## Lịch sử audit trước bản vá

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

## Các phương án đã xem xét trước phép thử

| Phương án | Lợi ích | Đánh đổi / kiểm chứng cần có |
|---|---|---|
| Thử override happy-dom 21.0.4 hoặc bản vá tương thích đã xác minh | Giữ Next/Payload/provider hiện tại, xử lý gốc hai advisory high; không thêm phí/provider | Override vượt major của dependency gián tiếp; phải kiểm API/engine, clean install, type/build, Lexical editor/dán/HTML conversion, draft/publish/access và audit lại; chưa áp dụng |
| Chọn bản Payload/Lexical upstream đã hỗ trợ dependency vá | Theo bộ dependency do upstream hỗ trợ | Chưa xác minh bản phù hợp; có thể phải chờ hoặc đổi bộ version; không hạ/nâng tùy ý bằng --force |
| Chuỗi esbuild ở tooling | Rà cách loại/nâng loader/drizzle-kit theo adapter hỗ trợ | Không override API mới của esbuild vào loader cũ mà chưa thử migration/CLI; không dùng workaround mở dev server |

Không thay CMS/provider/ORM hoặc thêm package mới chỉ để xóa số cảnh báo. Nếu lựa chọn làm đổi bộ công nghệ/khả năng biên tập thì trình Sơn đầy đủ tác động trước tích hợp. Khuyến nghị nghiên cứu/phép thử override trước; chưa ghi thành quyết định đã duyệt hoặc đã vá.

Trước dữ liệu thật/owner và phát hành: giải high ở đường liên quan, đánh giá moderate, kiểm lại audit và hành vi. [PW-15](pw-15-experiment.md), [bằng chứng](../05-agile/delivery-register.md).

## Bản vá đã kiểm trong PW-15

package.json dùng overrides riêng cho @lexical/headless → happy-dom=21.0.4. So sánh lock cho thấy chỉ một package đổi version: happy-dom 20.14.6 → 21.0.4; không dùng --force, không hạ Payload/Lexical hoặc đổi provider. Node engine >=20 phù hợp Node 24.22.3 hiện hành.

Clean npm ci, strict typecheck, Payload HTML→Lexical→React (heading, bold, italic, inline code, link, hai kiểu list, quote), code escaping, schema snapshot no-diff, DB persistence/quyền/publish và Next production HTTP/SSR đã được kiểm. Fixture được chuẩn hóa thành JSON trước khi lưu vì undefined không phải dữ liệu JSON; phép so sánh sâu sau lưu/mở lại vẫn giữ nguyên.

[npm audit JSON sau vá](evidence/pw15-npm-audit.json) giữ kết quả đầy đủ: 5 moderate/0 high/0 critical; npm audit --audit-level=high trả exit 0. CI bổ sung bước chặn high/critical, không ẩn moderate hoặc tự đổi tiêu chí thành sạch mọi mức.

Năm moderate còn ở chuỗi drizzle-kit/@esbuild-kit/esbuild cũ. Code/config hiện không chạy esbuild serve; advisory này thuộc development server. Đây là đánh giá phạm vi PW-15, chưa phải vá các package moderate. Cần rà lại trước Production hoặc khi thay toolchain; không ép API esbuild khác vào loader cũ chỉ để xóa số cảnh báo.

Override vượt dải ^20.9.0 của dependency gián tiếp nên vẫn cần browser/editor/clipboard UAT và theo dõi bản upstream hỗ trợ bản vá. Không nhận test DOM chạy server là browser. Các đoạn ghi chưa áp dụng ở phần phương án phía trên mô tả thời điểm trước phép thử này.
