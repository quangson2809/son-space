# Nhật ký thay đổi

## 21/11/2026 Chuẩn bị repository

- Tạo docs theo sáu nhóm Sơn yêu cầu.
- Nhập kế hoạch Agile và nghiên cứu bốn website.
- Tách các đầu vào UX, UI, motion và danh mục mẫu để tra cứu.
- Phục hồi baseline static vào src từ bản xuất nguồn của Vercel.
- Thêm hướng dẫn chạy local và kiểm tra tĩnh.
- Ghi trạng thái chờ tạo/push remote; chưa khởi động sprint hoặc thay đổi production.

Bằng chứng kỹ thuật được ghi riêng trong [verification](../04-architecture/verification.md).

## 21/11/2026 Nhập nguồn vào son-space

- Sơn cung cấp repository private quangson2809/son-space.
- Khôi phục 59 tệp từ manifest đã lưu, cập nhật tên repository và các trạng thái đang chờ tạo remote.
- Kiểm tra lại nguồn trên môi trường Linux trước khi nhập main.
- Git trở thành nơi cập nhật mã và tài liệu hiện hành; các bản ChatGPT giữ vai trò truy nguồn lịch sử.
- Giữ sprint, nội dung mẫu và các quyết định chưa xác nhận đúng trạng thái. Chưa kết nối Vercel hoặc thay đổi production.

## 21/11/2026 Làm rõ mục tiêu từ trao đổi với Sơn

- Ghi nhận nhà tuyển dụng IT là nhóm mục tiêu đã được nêu; vị trí và cấp độ còn mở.
- Xác nhận mục tiêu chia sẻ kiến thức/trải nghiệm bằng bài viết, video; dự án đã làm và đang làm; nội dung về bản thân.
- Ghi nhận chất liệu ngoài lập trình: xã hội, trải nghiệm, góc nhìn cuộc sống, bảo hiểm, tài chính và các chủ đề khác.
- Ghi nhận dự án không có hạn hoàn thành cố định; chưa suy ra sức chứa hoặc chọn lại phương pháp làm việc.
- Đồng bộ brief, yêu cầu, ghi chú kế hoạch, roadmap, trạng thái sprint và decision log. Chưa khởi động sprint hoặc triển khai tính năng.

## 21/11/2026 Bổ sung hướng nghề nghiệp và chủ đề

- Sơn xác nhận hướng vị trí phát triển phần mềm; cấp độ và chuyên hướng còn mở.
- Làm rõ chủ đề ngoài lập trình: tâm lý học, bán hàng, hoạch định tài chính – bảo hiểm.
- Cập nhật brief, yêu cầu và decision log; chưa đặt thêm phạm vi tính năng hoặc thay đổi mã ứng dụng.

## 21/11/2026 Xác nhận cơ chế tạo và định dạng bài viết

- Sơn yêu cầu tạo/định dạng bài qua cơ chế riêng, không sửa HTML/CSS từng bài.
- Đối chiếu source: nội dung bài và danh sách hiện nằm trong HTML, tìm kiếm dùng JSON; chưa có trình soạn.
- Ghi yêu cầu sản phẩm, ADR giải pháp còn mở và ảnh hưởng tới kiến trúc.
- Đề xuất PW-15/PW-16 vào refinement gần; kiểm chứng cơ chế cùng bài thật đầu tiên, trước khi mở rộng nội dung.
- Các công cụ định dạng và bước nháp/xem trước/xuất bản trong tài liệu mới là đề xuất để lựa chọn; chưa chọn editor, CMS, database hoặc provider.
- Chưa triển khai tính năng, thay đổi source ứng dụng hay deployment.

## 21/11/2026 Tái lập kế hoạch điều hành 2.0

- Thay kế hoạch 1.x bằng một bộ điều hành có Product Goal, backlog có thứ tự, phạm vi R1 và roadmap theo mốc.
- Giữ các ID PW gốc, chia nguồn/release và cơ chế biên tập thành các lát có tiêu chí. Chỉ phần nhập nguồn được tính Done với bằng chứng đã có.
- Chuẩn bị S01 soạn/lưu/đọc thử và S02 xuất bản đến người đọc, gồm task, phụ thuộc và kiểm chứng.
- Thiết lập working agreement, DoD, quality/release, decision/risk register, delivery register và change control.
- Đồng bộ baseline yêu cầu, tài liệu kiến trúc và điểm bắt đầu. Thêm hướng dẫn làm việc trong AGENTS.md để giữ quy trình qua các phiên.
- Ngừng cập nhật rải rác theo từng câu chat; thay đổi được đánh giá và bàn giao theo bộ có ý nghĩa.
- Chưa kích hoạt Sprint, thiết lập CI, chọn provider hoặc triển khai chức năng trong lần bàn giao kế hoạch này.

## 21/11/2026 Tái lập baseline SDLC 3.0

- Audit source/config/docs tại commit 2dfa4ce; kết luận bản cũ chưa đủ cho triển khai.
- Giữ nghiên cứu bốn nguồn, provenance và source prototype; không reset lịch sử hoặc đổi production.
- Viết lại product brief/requirements; bổ sung khả thi, actor, FR/NFR, use case thành công/lỗi/quyền và phạm vi chưa chọn.
- Thiết kế IA, màn hình, wireframe, UI/motion; kiến trúc đích, công nghệ theo phần, data/API và ADR Proposed.
- Đặt SDLC làm khung vòng đời; chuẩn bị nền trước lát đầu, tổ chức Scrum theo Increment và capacity thật.
- Giữ ID backlog cũ, bổ sung enabler phân tích/thiết kế/vận hành, lập lại S01/S02 ở Forecast.
- Nối yêu cầu với use case/màn hình/story/test; thêm npm run check:plan để kiểm ID, đường dẫn và phụ thuộc.
- Bổ sung test strategy, deploy/migration/backup/rollback/maintenance và release gate; không nhận hướng dẫn chưa chạy là vận hành đã đạt.
- Công nghệ khuyến nghị chưa được cài/chốt; CMS/DB/API/R1/CI/UAT/deployment mới chưa được thực hiện trong đợt hồ sơ này.

## 21/11/2026 Thiết lập bộ quy tắc dự án 1.0

- Tập hợp các quy tắc hiện có thành PRJ-01–PRJ-24 tại project-rules.md: scope, source, quyết định, thiết kế, code, kiểm chứng, dữ liệu, Git và bàn giao.
- AGENTS yêu cầu đọc rules theo đúng branch/commit, xác định scope/unknown/checks, tự đối chiếu và bàn giao có bằng chứng.
- Làm rõ thứ tự chỉ dẫn, rule theo phạm vi, ngoại lệ và cách tiếp tục ở phiên mới; không dựa riêng vào memory.
- Giữ chi tiết SDLC/DoD/test/change control ở nguồn cũ bằng liên kết; không viết lại backlog hoặc yêu cầu sản phẩm.
- Phân biệt rules hướng dẫn, kiểm tra local, CI/required checks và review con người; chưa thiết lập CI hoặc bảo vệ nhánh.
- Không chốt công nghệ, quy ước framework hoặc chiến lược branch/merge chưa được lựa chọn.

## 22/11/2026 Làm rõ nguồn nhập nội dung A/B/C

- Ghi nhận chủ đề mẫu “Tổng quan thị trường IT” và nhu cầu cả viết/dán, nhập .docx, nhập từ liên kết/kết nối Notion hoặc CMS.
- Phân biệt nhu cầu nhập được xác nhận với bộ thành phần, nguồn cụ thể, sync hai chiều, thứ tự triển khai và phạm vi R1/S01 chưa chọn.
- Cập nhật yêu cầu, use case, luồng nhập/chuẩn hóa, màn hình và hợp đồng dự kiến trong một bộ CR-20261122-01.
- Thêm PW-37/38/39 ở Refinement, chưa xếp kỳ; thêm test intent T-14/15/16 và truy vết tương ứng.
- Giữ ADR 0003 ở Proposed; PW-15 đánh giá nền và khả năng tích hợp, không trở thành task phải hoàn tất mọi importer production trước S01.
- Không sửa source, cài dependency, tích hợp dịch vụ, chạy importer, kích hoạt Sprint hoặc tạo deployment.

## 22/11/2026 Chọn phương án nhập theo ủy quyền nghiên cứu

- Đối chiếu tài liệu chính thức Notion, WordPress, Payload và Mammoth; lưu báo cáo nguồn và đánh đổi.
- Chọn Notion API block/internal connection chỉ đọc làm nguồn C đầu tiên; nhập chủ động, không sync nền/hai chiều.
- Chọn baseline định dạng và rà soát/lưu thành nháp mới; nhập lại không ghi đè; .docx chuyển qua Mammoth và làm sạch; media cần bản lưu bền/riêng tư.
- Không phụ thuộc bắt buộc vào feature bảng EXPERIMENTAL của Payload; dùng hướng block bảng đơn giản nếu stack này qua PW-15.
- Giải D-27/D-28 ở mức thiết kế qua ADR 0004; đồng bộ luồng, contract, backlog và test intent. Stack ADR 0003 vẫn Proposed.
- Không cài package, dùng token tài khoản, chạy importer/live API/UI/UAT hoặc thay production. S01/R1 chưa bị mở rộng tự động.

## 23/11/2026 — Chuẩn bị giao hàng và quyết định công nghệ

Tổ chức nhánh/PR theo mục tiêu, thêm hướng dẫn đóng góp/mẫu PR; chuẩn bị hồ sơ A/B/C và quyền theo chỉ dẫn mới. Build prototype chỉ xuất runtime vào dist; gắn nhãn thử nghiệm, giữ noindex. Chưa cài CMS/DB/package, kích hoạt CI hoặc nhận PW-15/S01 đã hoàn thành. Bằng chứng thực tế nằm trong delivery register.

## 23/11/2026 — Chọn stack A, DB thử và CI

Ghi nhận lựa chọn trực tiếp Next.js/Payload/PostgreSQL, Neon Free và GitHub Actions; cập nhật tài liệu phân biệt Selected với Verified. Khôi phục 91 tệp đúng SHA ở Windows; chuẩn bị Node portable tương thích và workflow kiểm source/plan/build có action SHA cố định. Chưa tích hợp Neon/CMS hoặc thay preview runtime.

## 24/11/2026 — Supabase thay Neon và CI

Đổi provider DB thử theo Sơn; tạo son-space-dev trên organization Free, xác nhận healthy và PostgreSQL 17.12 bằng query. Không sửa project cũ. Cập nhật hướng dẫn để bỏ yêu cầu cài Neon; giữ lịch sử quyết định cũ. Đẩy workflow GitHub Actions có action SHA và Node cố định; không nhận chỉ cấu hình là CI PASS. App CMS/credential/schema và kiểm persistence vẫn còn mở.

## 25/11/2026 Hồ sơ Quang Sơn và gỡ mẫu

Thay hồ sơ/kênh mẫu bằng thông tin Sơn xác nhận; FIDO cá nhân có mô tả ngắn và ảnh thực, không hiển thị giai đoạn hoặc link chạy 404. Gỡ hai bài/ba dự án mẫu, banner/trang so sánh/seeder; bảo toàn bài thật 9/hai versions/tài khoản. Default web deploy chỉ đọc, fixture giữ làm lệnh riêng. Hai ảnh chân dung còn chờ môi trường tệp; chưa nhận browser/UAT hoặc ra mắt. [E-REAL-CONTENT-10](../05-agile/delivery-register.md) và [receipt](../04-architecture/evidence/real-content-verification.json) giữ bằng chứng.


## 04/12/2026 — Khởi động refactor kiến trúc toàn dự án

- Giao PW-41 với North Star giảm ròng ít nhất 30% LOC và giữ nguyên UI/UX, routing, API request/response contracts.
- Khóa baseline tại `c456b6fdbe2c7de1efca4b1389407a1c6a58e6c2`: 304 tracked files, 159 code/config files, 7.124 LOC; target tối đa 4.986 LOC.
- Tạo refactor program làm nguồn chiến lược/phase gates; backlog giữ trạng thái story, delivery register giữ bằng chứng.
- Bổ sung test intent T-18 cho UI/API before-after comparison.
- Cập nhật CI để đo baseline và candidate cùng một run; không thay runtime, schema, dependency hoặc Production trong bước khởi động.


## 04/12/2026 — Tái lập baseline và xử lý DOMPurify High advisory

- CI #47288527371 đo cùng script trên baseline/candidate: 7.124 → 7.350 LOC; runtime không đổi; candidate tăng 226 LOC do tooling/config/CI.
- Phát hiện DOMPurify 3.4.17 High advisory transitive từ Monaco Editor; pin override và lockfile ở 3.5.0 theo bản vá chính thức.
- Clean `npm ci`, typecheck và npm audit high/critical PASS; còn 5 moderate, 0 high, 0 critical.
- Browser snapshot và write-fixture integration vẫn là gate mở; không thay đổi Production.

## 04/12/2026 Bắt đầu refactor runtime

- Bắt đầu Phase 2 bằng cách tách phần xác thực owner và xử lý 404 dùng chung cho ba private draft readers; giữ query/projection riêng của posts, projects và spaces.
- CI trên exact HEAD `93455a2` PASS cho source/plan/prototype checks, type-check và high/critical dependency audit.
- Ghi rõ Preview runtime integration, Next production build và browser visual regression của HEAD vẫn chưa xác minh; PR #6 giữ Draft.
- Bổ sung [báo cáo tiến độ refactor](../04-architecture/refactor-progress-20261204.md) và evidence E-REF-02.

## 04/12/2026 — Xác minh private reader và Preview candidate

- Preview candidate `97ab7b4` đạt Next production build, schema snapshot, 17 HTTP assertions và 14 native Payload assertions; fixture cleanup PASS.
- GitHub Actions #47295478616 PASS cả hai jobs; Vercel Preview READY trên đúng commit.
- Paired LOC: 7.124 → 7.376 (+252); runtime +12, scripts +215, config +25. Chưa có LOC reduction; target còn cách 2.390 LOC.
- Phase 2 private-reader slice PASS; Phase 3 route composition đang review, chưa sửa code. Browser visual baseline vẫn BLOCKED.
- Xem [E-REF-03](../05-agile/delivery-register.md) và [progress report](../04-architecture/refactor-progress-20261204.md).


## 07/12/2026 — Hợp nhất Preview fingerprint test harness

- Rà soát các Preview integration/job scripts và xác định năm caller dùng cùng thuật toán fingerprint PostgreSQL trước/sau fixture.
- Tạo `scripts/preview-fingerprint.ts` với allowlist bảng tĩnh; thay SQL fingerprint lặp trong integration-smoke, v1-integration, contact-inbox-job, content-spaces-job và media-preview-job.
- Lát refactor giảm ròng 8 LOC; không thay test scenario, fixture lifecycle, rollback, cleanup hoặc runtime application.
- CI [#47849565040](https://github.com/quangson2809/son-space/actions/runs/47849565040) PASS cả hai jobs. Paired LOC candidate 7.365 so baseline 7.124 (+241); North Star chưa đạt.
- Preview exact code commit `5836251` đạt READY; Next build/schema snapshot/read-only HTTP, native Payload integration và HTTP fixture suite 17 assertions đều PASS; fixturesRemoved true. Preview không phải Production. Browser visual baseline vẫn BLOCKED.
- Chi tiết tại [refactor progress mục 12](../04-architecture/refactor-progress-20261204.md#12-cập-nhật-07122026--hợp-nhất-preview-data-fingerprint).

## 07/12/2026 — Xóa CSS duplicate đã chứng minh tương đương

- Trong `src/app/(frontend)/reading.css`, xóa hai dòng reduced-motion `html{scroll-behavior:auto}` trùng với rule đã có và một declaration mobile `.content-row h2 a{text-decoration:none}` trùng base rule.
- Cascade giữ nguyên vì rule base/giữ lại áp dụng cùng selector/property/value/condition; không thay breakpoint, DOM, class, media condition hoặc giá trị computed.
- Net: **-2 nonblank LOC**, -171 bytes. Không xem đây là quyền mở rộng refactor CSS khi chưa có browser baseline.
- GitHub Actions [#47851288326](https://github.com/quangson2809/son-space/actions/runs/47851288326): SUCCESS, cả hai jobs PASS.
- Paired LOC candidate: 7.363 so baseline 7.124 (+239); target <=4.986, còn 2.377 LOC. Vercel exact CSS commit đang BUILDING tại thời điểm ghi nhận; không ghi nhận Preview PASS khi chưa READY.
- Chi tiết tại [refactor progress mục 13](../04-architecture/refactor-progress-20261204.md#13-cập-nhật-07122026--xóa-css-duplicate-đã-chứng-minh-tương-đương).