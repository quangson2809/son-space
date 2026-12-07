# Chiến lược kiểm thử theo rủi ro

Baseline 3.0. Các kịch bản bên dưới là **test intent**, không tự là kết quả đã chạy. Runtime Next/Payload đã tích hợp ở root; CI có clean install/source/plan/typecheck/audit và kiểm/build prototype được giữ riêng. Kiểm server/DB và Next production HTTP/SSR chạy trên Vercel Preview. Kết quả theo source/deployment và giới hạn browser/UAT/restore nằm tại [delivery register](delivery-register.md).

## Mức và môi trường

Kiểm tĩnh/type/build cho thay đổi source/config; test logic cho renderer/validation/search; tích hợp DB thật cùng loại với production để kiểm persistence/quyền/draft; E2E/browser cho hành trình biên tập/đọc; UAT để Sơn đánh giá thao tác và nội dung.

Không chạy full suite một cách máy móc. Mở rộng khi đổi schema/auth/access/renderer hoặc test thất bại có nguy cơ ảnh hưởng nhiều luồng. Test UI phải dùng trình duyệt; HTTP 200 không thay được thao tác, focus hoặc trải nghiệm mobile.

## Kịch bản kiểm thử có mã

| ID | Kịch bản và oracle | Mức / dữ liệu / story |
|---|---|---|
| T-01 | Tạo bài có bộ định dạng đã chọn, lưu, rời phiên/restart phù hợp, mở lại đúng cấu trúc | Integration + E2E; fixture có nhãn; PW-16A/B |
| T-02 | Lỗi DB/mạng/hết phiên: không báo lưu thành công, không đổi public, giữ bản nhập khi còn trang và thử lại | Integration + browser; PW-16B |
| T-03 | Khách gọi tạo/sửa/publish/read draft/version/preview; không nhận dữ liệu hoặc quyền; bootstrap public bị đóng | API/server integration; cả REST/Local API và file nếu có; PW-32 |
| T-04 | Public URL bài hoạt động, 404 rõ, preview có quyền, body/metadata dùng bản đúng | HTTP + browser; PW-07/22 |
| T-05 | Paste/link/node nguy hiểm không chạy script; code/ảnh/link render an toàn; unsupported block có xử lý | Logic + integration + browser; PW-07/32 |
| T-06 | Luồng chính tại 360/768/desktop, keyboard/focus và reduced motion; toolbar không chặn nhập | Browser/manual; PW-18/19 và mọi UI story |
| T-07 | Publish rồi lưu nháp mới: khách vẫn thấy public cũ; publish cập nhật đổi đúng; slug trùng/field thiếu/lỗi đồng bộ xử lý đúng | Integration + E2E; PW-16C/22 |
| T-08 | List/search/metadata/index chỉ public; truy vấn tiếng Việt có/không dấu, rỗng/không kết quả/lỗi nguồn | Logic + API/browser; PW-11/32 |
| T-09 | Nhà tuyển dụng thử tìm vai trò/đóng góp; người xem mở video/fallback và kênh kết nối; ghi phản hồi thật | UAT/manual; PW-13/04/31/05/23 |
| T-10 | Backup/export và restore sang môi trường khác; nội dung/quan hệ/file/quyền đúng; rollback code kiểm riêng | Operations integration; PW-21 |
| T-11 | Build/preview từ commit sạch, URL/asset/noindex và migration tương ứng; kết quả CI gắn commit | CI + HTTP/operations; PW-02B |
| T-12 | Đo trang đọc/dự án trên preview, media/bundle/layout; ghi môi trường, kết quả và vấn đề cần sửa | Performance/browser; PW-20 |
| T-13 | Kiểm thông tin public/credit/link, cấu hình môi trường, recovery, owner vận hành và quyết định index | Release review; PW-06 |
| T-14 | Dán mẫu từ các nguồn đã chọn, đối chiếu cấu trúc/định dạng thuộc scope; sửa/lưu/mở lại/preview; xử lý markup nguy hiểm và phần không hỗ trợ | Logic + editor/browser + persistence khi tích hợp; PW-37 |
| T-15 | .docx hợp lệ/sai/hỏng; đối chiếu baseline ADR 0004, làm sạch HTML, cảnh báo bảng/ảnh phức tạp; lưu nháp mới/mở lại/preview; dọn file tạm, không ghi đè/public | Converter + integration + browser; PW-38 |
| T-17 | Nhiều không gian lưu/mở lại, giao search/filter/count/pagination, public revision, URL/context/canonical, quyền và bảo toàn dữ liệu | Native CMS integration + HTTP + browser; PW-40 |
| T-18 | Refactor trước/sau: giữ nguyên API request/response, status/error, auth/draft/public, route/metadata và UI screenshot/DOM/keyboard trên viewport/theme/state cố định | CI + Preview integration + browser comparison; PW-41 |
| T-16 | Notion page ID có/không quyền; pagination/block con, 429/Retry-After, credential lỗi, block không hỗ trợ, ảnh URL tạm; rà soát/lưu nháp mới/mở lại/preview, nhập lại giữ bản public | Notion connector + integration + browser; PW-39; live API cần quyền thật |

Oracle cụ thể chốt khi stack/schema được chọn: trường public bắt buộc, shape lỗi của CMS, cách phục hồi chưa lưu và media policy. Không bịa một endpoint đang chạy để điền test.

T-14/T-15/T-16 bổ sung ngày 22/11/2026 sau xác nhận A/B/C; chỉ là test intent, chưa có importer để chạy. Sau ủy quyền nghiên cứu, D-27/D-28 được giải ở ADR 0004. Tập fixture dùng baseline được chọn; tài nguyên/quyền live/media storage vẫn cần cấu hình và kiểm tương ứng. Chưa có live Notion thì không nhận test fixture là live integration PASS.

## Test data và ranh giới

Dùng bài tiếng Việt ngắn/dài có heading, link, danh sách và code; thêm ảnh/video khi scope được chốt. Có bài mới chưa public và bài public có nháp sửa. Có slug trùng và payload không hợp lệ. Không cần dữ liệu cá nhân thật để chứng minh kỹ thuật.

DB test tách production; dùng credential thử. Không đưa mật khẩu/token vào Git/log. Nhãn fixture giữ ở dữ liệu thử, không làm public giả hồ sơ thật.

## Chọn test theo thay đổi

| Thay đổi | Kiểm tra tối thiểu phù hợp |
|---|---|
| Chỉ hồ sơ/plan | Link/ID/phụ thuộc/truy vết, diff và tính nhất quán thuật ngữ |
| Editor/lưu/DB | T-01/02/03, build/type, migration và T-06 phần ảnh hưởng |
| Access/auth/preview | T-03/04/05, kiểm public metadata/search/media có liên quan |
| Publish/list/search | T-03/04/07/08, UI của phần đổi |
| Template/visual/motion | T-04/06 và T-12 khi ảnh hưởng media/layout/bundle |
| Deploy/schema/backup | T-10/11/13 và regression luồng đọc/ghi bị ảnh hưởng |
| Dán/import/chuyển đổi nguồn | T-14/15/16 theo phần ảnh hưởng, T-03/05 về quyền/renderer, T-01/02 cho lưu và lỗi liên quan |

Không dùng test giả mô phỏng đúng một hàm rồi coi đã chứng minh DB bền hoặc quyền CMS. Chức năng chịu rủi ro mất dữ liệu/lộ nháp cần tích hợp thực.

## Kết quả và nghiệm thu

Ghi commit, môi trường, dữ liệu, thao tác/lệnh, expected/actual và PASS/FAIL/BLOCKED/NOT_RUN. Liên kết log/ảnh/URL khi có. Lỗi có bước tái hiện và tác động; không xóa test chỉ để xanh.

Sơn xác nhận thao tác và nội dung; nếu chưa thử thì ghi chưa UAT. Không lấy một lần test định tính làm tỷ lệ chuyển đổi thị trường. Kết quả nằm trong delivery register; traceability chỉ chỉ ra **cần test gì**.

## Phạm vi kiểm tự động bổ sung trong PW-15

Hồi quy URL bài gồm tiếng Việt/khoảng trắng/literal percent, ASCII, không tồn tại và mã hóa lỗi; không đổi slug hoặc tiêu chí publish để vượt test. HTTP bổ sung slug trùng/thiếu title và phiên không hợp lệ không lưu được, không nhận các kiểm này là lỗi UI/hết phiên đã được thử trong browser.

T-10 hiện chỉ có phép thử một bài fixture: tệp JSON/checksum, xóa rồi phục hồi public + draft qua Payload trong cùng DB, kiểm quyền và fingerprint dữ liệu có sẵn. Chưa là diễn tập toàn DB/versions/media sang kho khác; giữ nguyên test intent PW-21. Không đổi tiêu chí browser/mobile/clipboard/UAT vì workspace unavailable.

## Phạm vi kiểm bổ sung V1, chưa thay nghiệm thu

scripts/v1-integration.ts kiểm nháp chưa đủ trường không publish, tìm không dấu chỉ bản công khai, slug và ngày do server giữ, republish/phân trang; dự án/bằng chứng; global hồ sơ/kênh công khai, nháp và versions. scripts/http-smoke.ts kiểm thêm route/list/search/404, search index/context giả, project preview/publish và global trên REST/SSR.

Global không được giả định trả ID như collection: fixture dùng nhãn UUID riêng, chỉ ghi khi bảng ban đầu rỗng; finally dọn đúng nhãn và xác nhận global/versions về rỗng. Nếu đã có hồ sơ owner thì không sửa hồ sơ thật để thử. Lần bỏ qua global không được ghi là đã kiểm global. Lỗi fixture cũ và job sửa có guard được ghi tại E-V1-IMPLEMENT-05.

Loading chỉ bao phần danh sách có thể streaming; route chi tiết/preview phải xác định quyền/tồn tại trước trả status. Giữ hồi quy nháp/URL không tồn tại phải 404. Browser/editor/mobile/clipboard NOT_RUN theo chỉ dẫn tạm hoãn; T-14/15/16 chưa được nhận PASS từ phép thử rich text fixture.

## Metadata chia sẻ và quan sát SSR — bước 6

Dùng User-Agent facebookexternalhit/1.1 để kiểm HTML-limited share bot: head phải có title/description/OpenGraph theo bản published; canonical giữ đúng slug Unicode/khoảng trắng/%2F và %. Khi lưu nháp sửa, metadata cho bot vẫn là public cũ. Giữ kiểm Node HTTP thường, URL 404 và preview riêng; không hạ tiêu chí vì metadata có thể streaming trên client thường.

scripts/http-smoke.ts còn ghi thời gian chờ hoàn tất HTML và kích thước HTML cho một warm loopback GET mỗi route public trên Vercel build machine. Đây là baseline trên fixture, không phải Core Web Vitals, người dùng thật hoặc ngưỡng nghiệm thu. Không suy kết nối CDP Browser.getVersion thành renderer/navigation/mobile/editor đã đạt.

## Form vào CMS —26/11

Trong FR-10/UC-07, bổ sung kiểm required/maxlength/email/topic/honeypot và replay, native create/read-back, guest read/create/update/delete bị chặn, owner xem/đánh dấu xử lý, rate window và cleanup fixture. Job Preview riêng kiểm migration additive/RLS/content fingerprint. Web HTTP mặc định chỉ GET để kiểm SSR và guest inbox bị chặn; không gửi fixture trong deploy thường lệ. Browser submit/error/input preservation/focus/mobile/menu reversal là T-06/T-09, không nhận unit/Local API thay UI.

## Không gian nội dung —26/11

T-17 dùng job Preview riêng để kiểm native migration/RLS, quan hệ nhiều không gian lưu/mở lại, giao của từ khóa và không gian, phân trang/count đúng, thay phân loại trong nháp giữ public cũ đến publish, dự án dùng cùng quy tắc, giới thiệu riêng và quyền guest. Fixture có UUID và finally dọn đúng ID; fingerprint original content/versions/owner/inbox trước/sau. Web build thường lệ chỉ đọc: SSR các trang không gian, lọc, URL context/canonical, invalid query và guest preview/version. Browser/mobile/phím/UAT và cảm giác motion cần bằng chứng riêng, không nhận Local API/HTTP thay UI.
