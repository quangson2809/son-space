# Bằng chứng giao hàng

## Bằng chứng nền đã có

| ID | Sự việc có bằng chứng | Nguồn | Giới hạn |
|---|---|---|---|
| E-BASE-01 | Nguồn và tài liệu đã nhập vào repository private | [Commit nhập nguồn](https://github.com/quangson2809/son-space/commit/6c299e45da145b93041fe77b2440c1bf6d85215a) | Hoàn thành phần quản lý nguồn, chưa phải release phần mềm mới |
| E-BASE-02 | Có hướng dẫn chạy local và báo cáo kiểm tra tĩnh/HTTP lần nhập | [Báo cáo nhập nguồn](../04-architecture/verification.md) | Chỉ là kết quả lịch sử của baseline; chưa kiểm tra các chức năng biên tập chưa triển khai |

PW-02A chỉ bao gồm phần đã nêu ở trên. PW-02B/PW-21 và các luồng biên tập chưa được đánh dấu Done.

## Baseline hiện hành

SDLC 3.0 thay thế phần điều hành 1.x/2.0 sau audit. Các kết quả của 2.0 ở dưới là lịch sử, không phải nghiệm thu hồ sơ mới. Đợt tái lập này bàn giao phân tích/thiết kế/kế hoạch, chưa là Increment tính năng.

## Bằng chứng sản phẩm cần bổ sung khi làm

Bảng này nói về sản phẩm R1 được tích hợp/triển khai. Kết quả kỹ thuật của spike độc lập nằm ở E-PW15-01 bên dưới, không thay nghiệm thu các tính năng sản phẩm hoặc production.

| Mốc | Chưa có bằng chứng |
|---|---|
| Preview từ Git/CI | URL, run kiểm tra và thử quay phiên bản |
| Soạn/lưu/mở lại | Kịch bản và dữ liệu thật từ cơ chế nội dung |
| Xuất bản/đọc | URL và nội dung theo trạng thái đã chọn |
| Quyền/nháp | Thử đường ghi và dữ liệu không công khai |
| UI và hiệu năng | Môi trường, thao tác và số đo thực tế |
| Backup/restore | Phiên bản dữ liệu, thao tác, kết quả phục hồi |

## Mẫu bản ghi khi thực hiện

- Evidence ID / story / task:
- Commit và môi trường:
- Người thực hiện / thời điểm:
- Đầu vào và các bước:
- Kết quả mong đợi theo tiêu chí:
- Kết quả thực tế:
- Log/ảnh/video/URL:
- PASS/FAIL/BLOCKED và lý do:
- Giới hạn chưa kiểm tra:
- Quyết định tiếp theo:

Không tự ghi người dùng đã duyệt, CI xanh, dữ liệu lưu bền hoặc video hoạt động trước khi có kiểm chứng tương ứng.

## E-PLAN-01 Kiểm tra bộ kế hoạch 2.0

Ngày 21/11/2026: đã kiểm tra bộ thay đổi gồm 25 tệp tài liệu/hướng dẫn, 105 liên kết tương đối trỏ tới tài liệu có trong bộ thay đổi hoặc đã đối chiếu trên repository; 38 backlog item không trùng ID, giữ đủ 30 ID gốc và không có chu trình trong phụ thuộc được liệt kê. Không sửa mã ứng dụng. Đây là kiểm chứng bộ kế hoạch, không phải kết quả chạy lại ứng dụng hoặc CI.

## E-SDLC-01 — Kiểm chứng hồ sơ SDLC 3.0

Ngày 21/11/2026. Môi trường Linux, Node.js 24.22.3. Đầu vào là snapshot main tại 2dfa4ce0bd050ea82097e9a179d3510633a63792; so SHA blob với tree remote trước chỉnh sửa. Kết quả áp dụng cho bộ thay đổi cùng commit chứa bản ghi này, sau khi chạy kiểm tra cuối.

| Phần | Kết quả và phạm vi |
|---|---|
| npm run check | PASS: JSON/JS, 13 HTML, 220 liên kết nội bộ/fragment và các đường dẫn tài liệu |
| npm run check:plan | PASS: 7 nhu cầu, 20 FR/NFR, 8 use case, 7 màn hình, 13 test intent, 42 backlog item |
| Truy vết/phụ thuộc | Mọi FR/NFR có đường tới use case/story/test/design; giữ PW-01–PW-30; không có ID trùng/tham chiếu thiếu hoặc chu trình được liệt kê |
| Kiểm chiều lỗi của checker | Trong bản sao tạm: story PW-99 không tồn tại và chu trình phụ thuộc đều bị từ chối đúng; dữ liệu workspace không đổi |
| git diff --check | PASS trong lần kiểm cuối trước cập nhật Git |
| Wireframe | SVG XML hợp lệ; đã xem bản raster hóa rect/line/text để kiểm bố cục và nhãn, không thấy chữ tràn khung |
| Source/runtime | src, server/check prototype và vercel.json không đổi; package chỉ thêm lệnh kiểm hồ sơ |
| Ranh giới tuyên bố | Công nghệ ở Proposed, chưa có CMS/DB/API mới, browser/UAT sản phẩm, CI run hoặc deployment mới |

Thử mở Chromium headless bị môi trường chặn socket; ImageMagick thiếu delegate SVG. Bản xem wireframe được raster hóa bằng thư viện ảnh từ đúng primitive SVG, không được gọi là screenshot trình duyệt. UI sản phẩm chưa được kiểm bằng browser trong đợt hồ sơ này.

Kiểm tra trên chỉ xác nhận tính nhất quán và khả năng mở bản phác thảo, không chứng minh tính đúng với người dùng hoặc R1 vận hành. PW-33/34/35/36 giữ Review; PW-15 chưa chạy; không đánh Done các story tính năng.

## E-RULES-01 — Thiết lập quy tắc làm việc

Ngày 21/11/2026. Đầu vào là main tại 52ffe19e5294cbd93199da3a64073ced3289d013; 83 tệp local đã được so SHA blob với tree remote trước thay đổi.

- Tập hợp 24 rule PRJ-01–PRJ-24 từ chỉ dẫn và chính sách đã có; cập nhật AGENTS và điểm vào README/mục lục.
- npm run check: PASS — 13 HTML, 220 liên kết nội bộ/fragment, 191 liên kết tài liệu, JSON/JS và Vercel output.
- npm run check:plan: PASS — 7 nhu cầu, 20 FR/NFR, 8 use case, 7 màn hình, 13 test intent, 42 backlog item; không có tham chiếu thiếu/chu trình trong phạm vi checker.
- Kiểm danh mục rule: đủ PRJ-01–PRJ-24, không trùng mã; các đường dẫn tương đối được check nguồn xác nhận.
- Chỉ đổi quy tắc/hướng dẫn/changelog và bản ghi này; source ứng dụng, yêu cầu/thiết kế sản phẩm, backlog, package/scripts và cấu hình runtime không đổi.
- Chưa thiết lập CI/required checks/branch protection. Không tuyên bố test đã xác minh AI luôn tuân thủ hoặc rules đã được máy tự động cưỡng chế.
- Các lựa chọn editor/CMS/stack, chiến lược nhánh và quy ước framework chưa được chốt trong thay đổi này.

## E-PW15-01 — Rà soát R1, thử kỹ thuật một bài và chuẩn bị S01

Ngày 21/11/2026, Linux x64, Node 24.22.3. Đầu vào: main tại `6d0aa0f3e1e8d6c2857b93fed5e311d10e4baf65`; đã so SHA blob của 84 tệp source với tree remote trước sửa. Kết quả áp dụng source cùng bộ thay đổi chứa bản ghi này, có [manifest kiểm chứng và hash source spike](../../spikes/pw15/evidence.json).

**Phạm vi:** [rà soát R1](../01-product/r1-review.md), [thao tác biên tập](../01-product/content-authoring.md), đối chiếu screen/data/stack, source PW-15 độc lập và [S01 đã chia task](sprints/S01.md). Không thay source prototype hoặc root Vercel output. Git là nguồn chuẩn của bộ bàn giao.

| Phép kiểm đã thực hiện | Kết quả / oracle thực tế |
|---|---|
| Cài sạch | PASS `npm ci --no-fund`; postinstall áp patch richtext-lexical 3.94.1; package/lockfile có phiên bản cụ thể |
| Bootstrap/quyền Local API | PASS: chặn create thiếu context trước khi có owner, kể cả overrideAccess=true; bootstrap riêng tạo owner; anonymous create/update/draft/version bị chặn |
| Rich text và DB | PASS: lưu/mở lại toàn cấu trúc mẫu; draft thiếu trường được lưu; publish thiếu trường/slug trùng/link nguy hiểm bị từ chối |
| Public/working copy | PASS: public V1 và ngày public giữ nguyên khi lưu draft V2, query draft trái quyền không nhận V2; explicit republish đổi public, đổi slug sau public bị chặn |
| Restart | PASS: dừng rồi khởi động lại PostgreSQL và CMS process, đọc lại public/working copy đúng title/body |
| Export/restore một bài | PASS: export public hiện hành + working copy, restore qua CMS vào DB `pw15_restore`, đúng nội dung/cấu trúc và quyền; ID/ngày sinh lại |
| Type/build | PASS `tsc --noEmit`, `next build` trong runner local; bản production local được dùng cho browser |
| Browser/REST | PASS 2 test, 0 skip/0 unexpected/0 flaky, Chromium 141; khoảng 5,9 giây trong lần cuối; thao tác thật được mô tả dưới đây |
| Demo startup | PASS `npm run demo -- --smoke`: bootstrap DB/owner thử, mở trang login local HTTP 200 và dừng web/DB |
| Dependency audit | Production dependency audit: 0 high/critical/low, còn 5 moderate trong chuỗi công cụ migration/esbuild; chưa kết luận production đã harden |

Browser: đăng nhập Admin; gõ tiếng Việt/đậm/nghiêng/H2 và bấm lưu ngay; mở lại bằng phiên browser mới; mở nút preview thực; publish V1; lưu draft V2; khách vẫn thấy V1; chặn PATCH để gây lỗi mạng, thấy “Failed to fetch”, input còn và DB/public không đổi; bỏ chặn rồi publish V2 thành công. Renderer thử H2/H3/đậm/nghiêng/link/list/quote/code, code chứa script chỉ hiện chữ. Public thử 360/768/1280 px không tràn ngang; editor kiểm nút và focus Tab tại 360 px, chưa phải audit mobile/a11y đầy đủ.

REST khách: list và đọc thẳng `draft=true` không nhận working copy, versions/ghi/first-register không mở quyền, preview trả 404 và không có nội dung riêng tư. Preview dùng cùng renderer, private/no-store/noindex. Không lấy HTTP thay bằng chứng thao tác UI.

### Phát hiện và sửa trong spike

Bản upstream richtext-lexical 3.94.1 đã làm regression gõ→lưu ngay thất bại: body null dù trả lưu thành công. Đã đọc source Field.js: cập nhật form state bị dời sang requestIdleCallback. Patch-package nhỏ cập nhật đồng bộ prevValueRef/setValue; cài sạch áp lại được. Giữ nguyên thao tác nhanh, không thêm chờ để làm test xanh. Các test sau patch nêu trên đã qua. Tradeoff/bỏ patch khi upstream sửa được ghi ở README spike/ADR.

### Giới hạn và hệ quả kế hoạch

- Sơn chưa thao tác/UAT; D-06 và ADR vẫn Proposed, PW-15 giữ Review; không đánh Done PW-16/PW-07/PW-32 bằng spike.
- Không có CI run hoặc deploy mới; source/build local không đồng nghĩa production/preview từ Git đã đạt.
- Chưa thử DB chết giữa transaction, hết phiên lúc đang gõ, nhiều tab cùng sửa, bài rất dài hoặc thiết bị vật lý/Safari/Firefox. S01-T06/T07 giữ các kiểm này.
- Export chưa khôi phục lịch sử/auth/media/ID/ngày; PW-21 vẫn cần backup/restore đầy đủ và rollback code riêng. Schema push chỉ dùng DB thử; migration tích hợp chưa được kiểm.
- Không chọn provider/ngân sách/media/video/xóa, không mở index/production. S01 đã thu hẹp một lát nháp riêng tư và cách kiểm; chưa Active vì thiếu capacity/ngày và đánh giá editor của Sơn.

Bộ phiên bản, lệnh tái hiện, bản vá và demo tại [README spike](../../spikes/pw15/README.md). Quyết định tại ADR/decision register; story status chỉ ở backlog.

Kiểm tra cuối bộ bàn giao: root `npm run check` PASS (13 HTML, 220 liên kết source, 232 liên kết tài liệu); `npm run check:plan` PASS (7 nhu cầu, 20 FR/NFR, 8 UC, 7 UI, 13 test intent, 42 backlog item). Typecheck bản sao sạch không có output Next/generated env cũng PASS. So diff/whitespace không có lỗi, kiểm credential không thấy secret thử trong bộ commit; source prototype, AGENTS và root package/Vercel config giữ nguyên. Đây là check local, chưa phải CI.

## E-G0-01 — Review phạm vi R1 theo Product brief và feasibility

Ngày 22/11/2026. Đầu vào: PR #1, nhánh `feature/pw15-authoring-spike`, commit `4b9d51c847e4f9a64da3bcb44679196d621ae76b`; main còn tại `6d0aa0f3e1e8d6c2857b93fed5e311d10e4baf65`. Đã đọc AGENTS/rules hiện hành; sáu tệp chịu tác động đã được so SHA blob với PR head trước sửa, không ghi đè thay đổi local không rõ nguồn.

Đầu ra là [Review G0/R1](../01-product/r1-review.md): mục tiêu có căn cứ REQ/D, người dùng và giả thuyết; scope ra mắt/phần sau; phép kiểm tính hữu ích; kết luận khả thi có điều kiện; nguồn lực/rủi ro; tác động, thời điểm và phần việc vẫn tiếp tục được khi quyết định còn mở. Phạm vi R1 phân biệt với S01 và vẫn ở đề xuất.

Cập nhật feasibility theo bằng chứng PW-15 đã có, bổ sung D-01 đang mở vào decision register, làm rõ người/capacity của D-02 và thứ tự Review G0 → yêu cầu → thiết kế/kiểm kỹ thuật → Planning trong SDLC. Không suy kiểm kỹ thuật thành UAT/giá trị thị trường. Ngân sách production chưa chốt không chặn review/nghiên cứu/local.

Đây là rà soát hồ sơ, không phải lần chạy lại PW-15 hoặc nghiệm thu sản phẩm. Sơn chưa được ghi là đã duyệt ưu tiên/scope/editor/chi phí; S01 vẫn Forecast. Kết quả E-PW15-01 giữ nguyên là bằng chứng lịch sử, không thay bằng một lần kiểm tài liệu.

Kiểm cuối: `npm run check` PASS (13 HTML, 220 liên kết source, 242 liên kết tài liệu); `npm run check:plan` PASS (7 nhu cầu, 20 FR/NFR, 8 use case, 7 màn hình, 13 test intent, 42 backlog item). Diff chỉ sáu tệp tài liệu, không có lỗi whitespace; không đổi requirement IDs, schema/API, runtime hoặc trạng thái story/Sprint. Không chạy lại build/browser/DB vì thay đổi này chỉ rà soát hồ sơ; không ghi đây là CI hoặc UAT.
