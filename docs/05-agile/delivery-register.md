# Bằng chứng giao hàng

## E-REF-03 — Preview runtime acceptance và paired LOC, 04/12/2026

- Candidate branch commit: `97ab7b492122434e46979d5ae0b6b3a651bfc3f5`; branch `refactor/project-architecture`.
- GitHub Actions [#47295478616](https://github.com/quangson2809/son-space/actions/runs/47295478616): cả hai job PASS trên đúng HEAD; source/plan/prototype checks, motion controller checks, typecheck và high/critical dependency audit đều thành công.
- Vercel Preview `dpl_3BiRVBZ7Gc68XHTR1zL3VEaraUkZ` READY trên đúng commit. [Build logs](https://vercel.com/quangson2809s-projects/son-personal-web/3BiRVBZ7Gc68XHTR1zL3VEaraUkZ).
- Build pipeline có guard `require-preview.ts`; Next production build PASS, schema snapshot PASS, HTTP integration PASS (17 assertions), native Payload integration PASS (14 assertions), HTTP fixture/read-only verification PASS. Fixture được dọn. Scope là server/HTTP/SSR, không phải browser UAT hoặc full database/media restore.
- Paired LOC run #47295478616 đo merge tree `171218d9b277d0af9cb7cf616bbd490cfecbdb67` (baseline `c456b6f` + candidate `97ab7b4`): baseline 7.124 LOC / 159 code-config files; candidate 7.376 LOC / 162 files; delta +252. Runtime +12, scripts +215, config +25, các nhóm prototype/migration/generated không đổi. Target tối đa 4.986 LOC; còn phải giảm ròng ít nhất 2.390 LOC.
- Build logs ghi nhận 5 moderate advisories và warning về Node project setting, npm `cache-dir`, esbuild install-scripts và `stripTypeScriptTypes`. High/critical audit gate PASS. Chưa phân loại được mọi warning là mới hay cũ; không tuyên bố không có warning mới.
- Browser screenshot/visual regression vẫn BLOCKED do chưa có browser session được cấp quyền. Không sửa UI/CSS/motion hoặc Production.

Chi tiết và kế hoạch: [Refactor progress 04/12/2026](../04-architecture/refactor-progress-20261204.md).

## E-REF-02 — Lát private content reader, 04/12/2026

- Repository/branch: `quangson2809/son-space`, `refactor/project-architecture`; HEAD tại thời điểm ghi nhận: `93455a29d04a95990bdd12930e179bce2bcde341`.
- Commit [873e0bb](https://github.com/quangson2809/son-space/commit/873e0bb053be9025e11195446814691aea332f8c) thêm `src/content/private-reader.ts`; commit `93455a2` chuyển cấu hình Payload sang static import để chia sẻ xác thực owner, Payload Local API access và chuyển 404 thành `null` cho ba reader draft posts/projects/spaces. Query, collection, projection và options riêng vẫn nằm ở caller.
- CI [#47291814969](https://github.com/quangson2809/son-space/actions/runs/47291814969) chạy trên đúng HEAD; cả hai jobs PASS: source/plan/prototype checks, TypeScript type-check và high/critical dependency audit.
- Diff runtime của lát `873e0bb` + `93455a2`: 36 additions, 25 deletions, net +11 LOC trong bốn file reader. Ba caller không còn lặp khối auth/404; helper mới thêm type/wrapper code. Đây là consolidation, không phải LOC reduction.
- Giới hạn: run này không chứng minh Next production build, Preview runtime integration hoặc browser visual regression trên HEAD. Các gate đó chưa xác minh; không gán kết quả Preview cũ cho commit này.
- LOC sau refactor chưa được công bố; cần lấy số paired candidate từ output CI mới nhất. Baseline 7.124 LOC, target tối đa 4.986 LOC.
- Không thay schema/migration, CMS content, Production hoặc PR state. PR #6 tiếp tục Draft.

Báo cáo chi tiết: [Refactor progress 04/12/2026](../04-architecture/refactor-progress-20261204.md).

## E-DELIVERY-PREP-01 — Nền preview và hồ sơ chọn công nghệ, 23/11/2026

Đầu vào main b19491009e91a6074495291bec37a2404344ae40. Đối chiếu 86/86 SHA blob và tree; phục hồi checkout shallow đúng commit bằng Git object được kiểm SHA, bảo toàn các snapshot cũ. Thay đổi áp dụng cho nhánh chore/delivery-foundation và các commit của bộ bàn giao này.

- Theo chỉ dẫn mới, chuẩn bị lựa chọn công nghệ trước tích hợp; chưa cài package/CMS/DB hoặc chạy PW-15.
- Local Linux, Node 24.22.3: npm run check PASS (13 HTML, 218 liên kết runtime); npm run check:plan PASS (8 nhu cầu, 22 FR/NFR, 10 use case, 7 màn hình, 16 test intent, 45 backlog item). Đây là kiểm nguồn/tài liệu, không là nghiệm thu chức năng CMS.
- npm run build:preview PASS: 19 runtime files trong dist. Kiểm mọi href/src nội bộ trong artifact có đích; không có SOURCE.json, VERIFICATION.md, KE_HOACH.md, vercel.json hoặc Markdown. Build dùng Node built-ins đã có, không thêm dependency/công nghệ nền mới.
- Browser Chrome desktop, viewport rộng 1348 px: thấy nhãn thử nghiệm; mở tìm kiếm, tìm fido có kết quả; Escape lần đầu xóa search đang nhập, lần tiếp đóng hộp và trả focus đúng nút; theme đổi sáng/tối, banner không vượt chiều rộng viewport; trang kế hoạch dẫn GitHub và mô tả đúng hướng biên tập. Đây là kiểm trực tiếp theo phần thay đổi, chưa UAT.
- git diff --check PASS ở lần kiểm cuối. Mẫu PR/CONTRIBUTING và task chuẩn bị có liên kết hợp lệ; không nhân bản trạng thái story.
- Chưa chạy mobile, đo hiệu năng, auth/nháp, database restore, CI hoặc rollback code. PW-02B/PW-15 chưa Done; S01 chưa Active. Giữ noindex và nội dung mẫu có nhãn.
- Deployment/PR: ghi bằng chứng thực tế tiếp theo sau khi thao tác có kết quả; bản ghi này không tự khẳng định đã deploy.

Áp dụng PRJ-01/02/04/06/07/09/13/14/15/16/18/21/23/24. [Hồ sơ công nghệ](../04-architecture/technology-decision-brief.md) và [task hiện tại](current-iteration.md) giữ việc tiếp theo.

## Bằng chứng nền đã có

| ID | Sự việc có bằng chứng | Nguồn | Giới hạn |
|---|---|---|---|
| E-BASE-01 | Nguồn và tài liệu đã nhập vào repository private | [Commit nhập nguồn](https://github.com/quangson2809/son-space/commit/6c299e45da145b93041fe77b2440c1bf6d85215a) | Hoàn thành phần quản lý nguồn, chưa phải release phần mềm mới |
| E-BASE-02 | Có hướng dẫn chạy local và báo cáo kiểm tra tĩnh/HTTP lần nhập | [Báo cáo nhập nguồn](../04-architecture/verification.md) | Chỉ là kết quả lịch sử của baseline; chưa kiểm tra các chức năng biên tập chưa triển khai |

PW-02A chỉ bao gồm phần đã nêu ở trên. PW-02B/PW-21 và các luồng biên tập chưa được đánh dấu Done.

## Baseline hiện hành

SDLC 3.0 thay thế phần điều hành 1.x/2.0 sau audit. Các kết quả của 2.0 ở dưới là lịch sử, không phải nghiệm thu hồ sơ mới. Đợt tái lập này bàn giao phân tích/thiết kế/kế hoạch, chưa là Increment tính năng.

## Bằng chứng sản phẩm cần bổ sung khi làm

| Mốc | Chưa có bằng chứng |
|---|---|
| Preview từ Git | Đã có E-VERCEL-PREVIEW-01 bên dưới; chưa thay nghiệm thu toàn bộ PW-02B |
| CI/rollback code | GitHub Actions run và thử quay phiên bản chưa chạy |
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

## E-INPUT-01 — Phân tích nguồn nhập A/B/C

Ngày 22/11/2026. Đầu vào là main tại 6d0aa0f3e1e8d6c2857b93fed5e311d10e4baf65; 84 tệp local khớp SHA blob của tree remote trước chỉnh sửa.

- Nhu cầu mới: Sơn chọn cả A/B/C về nguồn nhập. Ghi REQ-08/D-26 và CR-20261122-01; không suy thành chọn mọi thành phần, mọi CMS, sync hai chiều hoặc chốt R1/S01.
- Cập nhật theo bộ: requirements/use case/content-authoring, màn hình/hợp đồng dự kiến, ADR, backlog/decisions, test intent/traceability và nhật ký.
- npm run check: PASS — 13 HTML, 220 liên kết nội bộ/fragment, 195 liên kết tài liệu, JSON/JS và Vercel output.
- npm run check:plan: PASS — 8 nhu cầu, 22 FR/NFR, 10 use case, 7 màn hình, 16 test intent, 45 backlog item; không có ID/tham chiếu thiếu/chu trình trong phạm vi checker.
- Source, dependency, scripts, cấu hình runtime, Sprint và các rule không đổi. PW-37/38/39 ở Refinement, chưa xếp kỳ.
- T-14/T-15/T-16 là NOT_RUN: chưa có editor/importer/connector mới để kiểm chứng chức năng. Kiểm hồ sơ không thay thử Word/Notion/CMS, UI/UAT, CI hoặc triển khai.
- Điểm còn mở trước phần tích hợp: D-27 nguồn/quyền/thứ tự; D-28 định dạng, phần không hỗ trợ, nhập lại/ghi đè/giữ file; media/video và cách sửa bản public theo quyết định tương ứng.

## E-DECISION-01 — Nghiên cứu và chọn thiết kế nhập nội dung

Ngày 22/11/2026. Mốc đầu vào main: 678d1e131d54f422f41932e9b8bda72944023f43; 84 tệp local khớp SHA blob remote trước thay đổi.

- Sơn giao nghiên cứu/quyết định sau câu hỏi nguồn C. Đã đọc tài liệu chính thức Notion, WordPress, Payload và repository Mammoth; báo cáo tại docs/02-research/content-input-research.md.
- ADR 0004 chốt Notion trước, kết nối nội bộ chỉ đọc, nhập chủ động thành nháp mới, baseline chuyển đổi và thứ tự kỹ thuật A → B → C. D-27/D-28 được giải ở mức thiết kế.
- Đã đồng bộ yêu cầu/use case/luồng, UI/hợp đồng, technology/ADR, backlog, test intent và traceability; không tự thay R1/S01.
- npm run check: PASS — 13 HTML, 220 liên kết nội bộ/fragment, 209 liên kết tài liệu, JSON/JS và Vercel output.
- npm run check:plan: PASS — 8 nhu cầu, 22 FR/NFR, 10 use case, 7 màn hình, 16 test intent, 45 backlog item; không có tham chiếu thiếu/chu trình theo checker.
- Giữ nguyên source ứng dụng, dependency, scripts và cấu hình runtime. Không cài package, tạo tài nguyên hoặc dùng credential người dùng.
- T-14/T-15/T-16, live Notion, CMS, browser/UAT, CI/deployment: NOT_RUN. Tài liệu nhà cung cấp và kiểm consistency không thay test tích hợp thật.
- ADR 0003 vẫn Proposed; không ghi PW-15/37/38/39 Done. Cần thử editor/phiên bản/mapping và cấp quyền Notion khi tới tích hợp, media provider/ngân sách vẫn giải đúng thời điểm.

## E-VERCEL-PREVIEW-01 — Preview từ Git, 23/11/2026

- PR: [#2](https://github.com/quangson2809/son-space/pull/2), nhánh chore/delivery-foundation; hai commit triển khai ban đầu: 0017245af44d5098c1fa0538e8409bd36dfe566d (build/runtime), 6d191b14cb48f4b79d2116952df604478ffdce36 (hồ sơ/review). Commit bằng chứng sau đó chỉ đổi tài liệu, không đổi runtime đã deploy.
- Team Vercel: team_vAvdjMnH28cfPiC8VFxTA7gd, Hobby đã có. Project son-personal-web, prj_lnfSfadHlkDS365PLcxLhFs0Hoks; dùng project hiện có, không đổi gói hoặc tạo DB/storage/CI mới.
- Deployment: dpl_HnUFZETnQUZE5atKgT9j9QVicq11, **READY**, preview (target null trong API), từ Git SHA **6d191b14cb48f4b79d2116952df604478ffdce36**.
- URL: https://son-personal-n8rif0x3o-quangson2809s-projects.vercel.app/ . Giữ Deployment Protection hiện có; URL không phải tuyên bố mở public production.
- Build log Vercel chạy check, check:plan và build:preview thành công; 13 HTML, 218 runtime links, 235 doc links tại commit deploy; 8 nhu cầu/22 FR-NFR/10 use case/7 màn hình/16 test intent/45 backlog item; 19 runtime files. npm có cảnh báo config môi trường cache-dir, không làm build fail.
- Smoke bằng connector có xác thực: / trả 200 và có nhãn thử nghiệm, X-Robots-Tag: noindex, nofollow; /styles.css 200; /search-index.json 200; /SOURCE.json 404 như mong đợi. Không lưu token/share bypass vào repo hoặc bản ghi.
- Local tree của bộ 33 tệp thay đổi đã đối chiếu đúng a19df52a8dd0bf1c254d43e662c57c375e8593c6 trước commit bằng chứng; nhánh remote giữ parent main thật, không push snapshot lịch sử giả.
- Không promote/rollback production; không kích hoạt GitHub Actions; không nhận CMS/DB/quyền nội dung đã làm. Browser kiểm trên local tương ứng runtime; chưa browser toàn bộ URL remote/mobile/UAT/hiệu năng.

Đợt chuẩn bị có đầu ra thực tế để review. PW-02B còn CI/rollback và phạm vi đích; PW-15 còn chờ lựa chọn công nghệ và phép thử. Giữ trạng thái story tại backlog, không nhận preview prototype là R1.

## E-A-CHOICE-01 — Lựa chọn A và chuẩn bị môi trường, 23/11/2026

Đầu vào nhánh chore/delivery-foundation tại 2c9219135cf416e2b06531046d4c14507bc314b9. Đã khôi phục 91/91 tệp, so SHA blob trước chỉnh sửa, giữ bản Windows cũ. Sơn chọn A rồi chọn Neon Free và GitHub Actions. Node portable 24.22.3 tải từ nodejs.org, checksum SHA256 đúng manifest chính thức và chạy đúng version; không đổi Node toàn máy. npm view xác nhận metadata Payload/Next/Lexical/React, chưa install/lockfile/build CMS.

Vercel list_integration_configurations(view=account, neon) trả danh sách rỗng. Plugin discovery tìm thấy Neon (installed=false). Chưa có DB/credential được cấp cho ứng dụng. Workflow CI được thêm trong bộ thay đổi; run thực tế được ghi riêng sau khi GitHub trả kết quả. Không nhận cấu hình workflow là CI PASS. Chưa có CMS, test lưu/quyền/restore hoặc UAT. Preview runtime cũ giữ nguyên. [Phép thử](../04-architecture/pw-15-experiment.md).

## E-SUPABASE-01 — Đổi provider và kiểm DB thử, 24/11/2026

D-33 thay Neon bằng Supabase theo chỉ dẫn của Sơn. Connector đọc được organization quangson2809's projects (vercel_icfg_E9tbpMAhBQPkBx5Seo29q6UY), gói free/tier_free; có một project cũ INACTIVE không được thay đổi. Tạo project thử riêng son-space-dev (uozuwvafdlpdupuzgtnb), ap-southeast-1, get_project xác nhận ACTIVE_HEALTHY. select current_database(), server_version và đếm bảng public trả postgres / 17.12 / 0. Không có DDL hoặc dữ liệu ứng dụng được tạo, không bật gói trả phí.

Đã đọc changelog/docs kết nối/giá hiện hành. Tích hợp Payload vẫn NOT_RUN: chưa có server connection string/credential, lockfile, renderer/editor hoặc phép thử lưu/quyền/restore. Hướng dẫn hiện hành ở [Supabase PostgreSQL](../04-architecture/supabase-postgres.md). Workflow CI commit cd9f98007c4797c6526e58cfc26081be313cdbeb được kiểm run riêng, không suy từ cấu hình. Các ghi chú Neon ngày 23/11 ở trên là lịch sử trước thay đổi provider.

## E-CI-01 — GitHub Actions run đầu tiên đã qua, 24/11/2026

Workflow .github/workflows/check.yml và .node-version ở commit cd9f98007c4797c6526e58cfc26081be313cdbeb trên PR #2. [Run 45318967274](https://github.com/quangson2809/son-space/actions/runs/45318967274) completed/success; job 138192549879 Prototype and plan có các bước checkout, setup Node, npm run check, npm run check:plan và npm run build:preview đều completed/success. Actions được khóa SHA, token contents: read, không có secret DB/production. Đây là CI prototype/plan/build; không nhận là kiểm CMS hoặc PW-02B Done (rollback còn thiếu).

Local Windows Node portable 24.22.3 cũng chạy check/check:plan/build:preview PASS trên bộ thay đổi chuẩn bị; kiểm lại hồ sơ sau cập nhật provider trước commit bàn giao. Workflow hiện tại không gọi Supabase và không phụ thuộc DB. Run kế tiếp của commit tài liệu được đối chiếu riêng, không suy từ run trước.

## E-PW15-SOURCE-01 — Chuẩn bị mã thử và Preview secret, 24/11/2026

Đầu vào 182cfd4bf407039280869e9c4ac0c237c0acfd78. Đã kiểm Vercel env metadata: trước cấu hình không có biến nào; tạo PAYLOAD_SECRET bằng randomBytes, lưu sensitive/preview, không ghi value vào source/log. Supabase son-space-dev vẫn ACTIVE_HEALTHY. Vercel Supabase integration Free có projects=[]; chưa có PostgreSQL connection string. Không tạo DB, nâng gói, đổi Production hoặc schema.

Có bộ source Next/Payload cô lập, cấu hình Posts/Users/draft/access và route chuẩn; push=false, fail-fast khi thiếu server env, không có credential/admin mặc định. package-lock-only resolve thành công; cài đầy đủ trên Windows chưa hoàn tất. Typecheck local trên dependency chưa đủ FAIL thiếu Next declaration, chưa là kết luận code đúng. Check source/plan ở root PASS (13 HTML/218 links, truy vết 45 backlog item), không thay test CMS. CI có thêm clean install/typecheck và được đối chiếu sau push. Browser, build/import map, DB save/publish/quyền/restore: NOT_RUN, chờ metadata kết nối và kiểm chứng. PW-15 chưa Done, S01 chưa Active.


## E-PW15-DB-01 — Kết nối Payload từ Vercel và phép thử server, 24/11/2026

Đầu vào: source spike ca7fe3f trên draft [PR #3](https://github.com/quangson2809/son-space/pull/3), base chore/delivery-foundation. Sơn cung cấp session pooler host/port/database/user và cho phép chỉ dùng son-space-dev + Vercel Preview. Không tạo database mới, nâng gói, reset postgres password, sửa project cũ, đổi Production hoặc merge PR.

### Nguồn và deployment đã kiểm

- Source **ac6ce89aacd65fdadbb8445b0b5d86bc91cc42ce**; [CI 45343169598](https://github.com/quangson2809/son-space/actions/runs/45343169598) completed/success. Hai job prototype/plan/build và clean npm ci/typecheck CMS đã qua.
- Deployment **dpl_H8tgeBWqUMUuZxwuFse9zuddrSRA**, READY, target null (Preview); [URL kiểm chứng](https://son-personal-j0nf3c1c6-quangson2809s-projects.vercel.app/). Đóng gói source từ spikes/pw15 bằng files API, Git SHA/ref gắn metadata đúng; giữ project-wide framework/root/protection và Production.
- Một lần deploy Git bị root vercel.json prototype chi phối; chuyển sang cấu hình riêng của spike. Hai lỗi kiểm kiểu/negative TLS ở lượt trung gian được sửa; không nhận các lượt ERROR là thành công. pg ghi đè ssl.servername bằng hostname kết nối; phép thử identity sai dùng checkServerIdentity chuẩn của Node.
- Cài local sạch thành công trong runtime staging, typecheck qua; query local EACCES và sau đó host unavailable. Build/test có DB thật chạy ở Vercel, không nhận là browser local đã kiểm.

### Kết nối, schema và quyền

Tạo son_space_payload bằng verifier SCRAM, không log plaintext credential; LOGIN/CONNECT/schema USAGE+CREATE, không superuser/createdb/createrole/bypassrls/replication. Vercel DATABASE_URL/PAYLOAD_SECRET sensitive, DATABASE_CA_CERT plain là public certificate; cả ba target preview, không có biến Production.

CA tải theo URL trong mã nguồn Supabase Studio, kiểm subject/issuer/expiry/fingerprint. Ứng dụng→pooler xác thực CA/hostname; thiếu CA bị SELF_SIGNED_CERT_IN_CHAIN, identity sai bị ERR_TLS_CERT_ALTNAME_INVALID. Native Payload migration 20261124_063301_initial_cms chạy qua app role, payload_migrations ghi batch 1. 10 bảng thuộc son_space_payload, RLS=true, anon/authenticated SELECT=false. Advisor có 10 INFO no-policy: deny-all Data API có chủ đích; [remediation/reference](https://supabase.com/docs/guides/database/database-linter?lint=0008_rls_enabled_no_policy).

Chặng **pooler→PostgreSQL SSL=false** trong pg_stat_ssl. TLS client→pooler đã xác minh không thay được chặng upstream. Cần bật SSL enforcement trong Database settings và kiểm lại; công cụ hiện có không có thao tác này. Đã hỏi Sơn; chưa ghi đã bật. Bootstrap owner của bản tiếp theo có guard upstream SSL trước tạo tài khoản thật.

### Phép thử đã chạy

Server integration log trả PASS cho 10 mục: app-role connection; từ chối thiếu CA; từ chối sai hostname; chặn create-user bypass; bootstrap fixture riêng + native login; draft save/reopen; khách bị chặn nháp/versions/write; public giữ revision cũ khi có draft mới; republish cập nhật public; JSON body export/import cùng DB. Dọn đúng fixture; query cuối users=0, posts=0, _posts_v=0. Không tạo owner thật hoặc để mật khẩu mặc định.

HTTP qua connector Vercel có xác thực: /health **200** với connected/verify-full và upstreamTLS=false; /api/posts **200** danh sách rỗng; /api/users **403**. Các route giữ X-Robots-Tag noindex,nofollow. Không lưu bypass token/share secret vào tài liệu hoặc source.

Snapshot schema native được tạo bằng cùng adapter/config và thu hồi từ build khi local unavailable; không lấy schema/nội dung bằng suy đoán. Snapshot được commit cùng native migration và security guard; bản tiếp theo kiểm không có schema diff trước chạy migration.

### Giới hạn / bước tiếp

Không nhận UI/browser/editor/mobile, renderer/private preview, đầy đủ định dạng, lỗi lưu UI, Word/Notion/video/media, full DB/versions/media restore hoặc UAT đã qua. JSON body round-trip cùng DB không thay diễn tập phục hồi kho khác. Owner email/password riêng và upstream SSL còn mở; email delivery/recovery chưa cấu hình. PW-15 In Progress, ADR Selected for PW-15, S01 chưa Active, R1 chưa ra mắt. Kết nối bằng env không phải link Marketplace integration (projects=[]).

### Bản bàn giao cùng lượt — source de2bd34

Source **de2bd34b42751a70063dfa31e2eec17cea19d304** có native schema snapshot, check no-diff, bỏ emitter tạm và guard bootstrap theo Preview/upstream SSL. [CI 45344277727](https://github.com/quangson2809/son-space/actions/runs/45344277727) completed/success.

Deployment **dpl_9STkYjGYPuKNmYi9zNTQUhLWf5Zk**, [Preview bàn giao](https://son-personal-mq9lepq86-quangson2809s-projects.vercel.app/), READY, target null, metadata trùng source SHA. Snapshot no-diff PASS, migration idempotent không chạy lại initial, 10 server checks PASS; import map và Next build qua. HTTP /health 200 (upstreamTLS vẫn false), /api/posts/versions 403, /admin 200 trả HTML; không nhận HTTP này là browser/UAT. Query cuối users/posts/_posts_v đều 0; payload_migrations count 1.

[Npm audit riêng](../04-architecture/pw-15-dependency-audit.md) phát hiện 5 moderate/3 high trên các package liên quan; chưa vá, chưa nhận vulnerability reachability đã kiểm hết. Diagnostic deployment dpl_EcoHp9fw85NGbsdFY1esThqDZ12g trả exit 1 có chủ đích do audit; không có app/migration/test DB và không thay Preview ứng dụng READY. Giữ cổng dữ liệu thật/owner/phát hành cho đến xử lý các điểm còn mở. Bản cập nhật sau de2bd34 chỉ tài liệu, không thay runtime deployment này.


## E-PW15-SSL-02 — SSL, bản vá và luồng biên tập Preview, 24/11/2026

Sơn xác nhận đã bật Enforce SSL. Kiểm lại từ deployment cũ de2bd34 trả /health 200, verify-full/upstreamTLS=true; không chỉ dựa vào trạng thái Dashboard. Supabase vẫn ACTIVE_HEALTHY. Không tạo database, đổi gói hoặc thay Production.

### Source và kiểm chứng

- Khôi phục workspace mới từ branch feature/pw15-payload-spike tại b062525, đối chiếu 121/121 SHA blob, giữ các bản cũ. Không ghi đè bản cũ hoặc rewrite lịch sử.
- Security commit **77c3db9f66418f1d8d118de8cd3a4c9e4ad10ffa**: override giới hạn happy-dom 21.0.4, type sinh từ Payload, CI audit high/critical, TLS guard và email adapter fail-fast.
- Source UI/HTTP sau chuẩn hóa fixture JSON: **aab8a1e2c3aff40812ca0a70d822ccb635e0de23**; [CI 45361888583](https://github.com/quangson2809/son-space/actions/runs/45361888583) completed/success.
- Deployment ứng dụng **dpl_2n7xtQk9vTsAD3nkkPXAyvhUNoY7**, [Preview](https://son-personal-29vp1oq9z-quangson2809s-projects.vercel.app/), READY, target null, Git metadata đúng source SHA.
- Typecheck local PASS; npm audit --audit-level=high --json exit 0, 5 moderate/0 high/0 critical; [JSON audit](../04-architecture/evidence/pw15-npm-audit.json) lưu đầy đủ. So lock chỉ happy-dom 20.14.6→21.0.4 đổi version. Không dùng --force/downgrade CMS.
- HTML→Lexical→React PASS cho 8 nhóm định dạng và escaping code. Input fixture chuẩn JSON trước lưu vì undefined không thuộc JSON; vẫn giữ deep equality sau lưu/mở lại.
- Schema snapshot no-diff PASS, migration cũ không chạy lại; không thêm schema/DB. Có 11 nhóm kiểm server PASS, gồm app role, upstream SSL, negative CA/hostname, bootstrap/login fixture, nháp/quyền/publish/republish và body JSON round-trip.
- Có 7 nhóm HTTP/SSR PASS trên Next production server loopback: chặn first-register, login cookie thật, REST tạo nháp rich text, private preview owner-only/no-store/không serialize email, public renderer/escaping/noindex, giữ revision cũ khi nháp sửa + chặn khách, republish cập nhật public.
- Sau các test và trước bootstrap thật: users/posts/_posts_v đều 0. Không suy HTTP/DOM thành browser, clipboard hoặc UAT.

### Owner thật qua job riêng

Sơn cung cấp email riêng và đặt PW15_OWNER_PASSWORD. Metadata xác nhận password sensitive, chỉ target preview; không đọc giá trị. Email chỉ lưu ở server Preview, không ghi vào Git như thông tin liên hệ công khai.

Ops source **9ad968e29f59ae833a72ae2eec116c9114ddc63b**, [CI 45362805058](https://github.com/quangson2809/son-space/actions/runs/45362805058) completed/success. Job **dpl_9o6ZZbezMNHuEMXTWyv9ijtmaACM** READY, target null; dùng vercel.bootstrap.json được chọn riêng với metadata dirty=true/configurationFile rõ. Job chạy private bootstrap rồi chỉ xuất receipt tĩnh; không có API bootstrap, không đổi cấu hình web chính. Build log chỉ báo owner created, không có credential.

DB xác nhận users_count=1, owner_count=1 theo email đã cung cấp, hash/salt được khởi tạo. Không đọc giá trị hash/salt hoặc nhận Sơn đã đăng nhập. Bootstrap từ chối owner đã tồn tại; không dùng lại job để reset mật khẩu.

### Kết luận đúng phạm vi

SSL được kiểm ở cả hai chặng; phía client xác minh CA/hostname, pg_stat_ssl chứng minh upstream có mã hóa, không tự khẳng định chế độ xác minh certificate nội bộ của pooler. Current /health trả 200/verify-full/upstreamTLS=true. Shared Article/RichText, /bai-viet/[slug], /xem-truoc/[id] và Native Admin Preview đã có source/HTTP checks.

Còn browser/editor/clipboard, thao tác lỗi/hết phiên, bảng/code block/media, Word/Notion và full restore DB/versions/media. Moderate ở tooling chưa được vá, cần rà trước Production. PW-15 vẫn In Progress; ADR Selected for PW-15, S01 chưa Active, R1 chưa ra mắt. Production/env/gói và project cũ không thay đổi.

## E-PW15-CONTINUE-03 — Đối chiếu bàn giao và chuẩn bị thử editor, 24/11/2026

Đối chiếu trực tiếp PR #3: draft/open, base chore/delivery-foundation, head 24e2744253f38f7222ab5dbc17c54c2cffbf2813; tài liệu E-PW15-SSL-02 đã có trên Git, không phải thay đổi còn nằm riêng ở workspace. Commit này chỉ cập nhật hồ sơ so với 9ad968e; runtime Preview vẫn là aab8a1e.

[CI 45364311538](https://github.com/quangson2809/son-space/actions/runs/45364311538) của head 24e2744 completed/success. Hai job Prototype and plan và Payload spike types đều success, gồm clean install/typecheck và audit gate high/critical. Không nhận các job này đã chạy kiểm browser hoặc DB.

Kiểm lại deployment dpl_2n7xtQk9vTsAD3nkkPXAyvhUNoY7 vẫn READY, target null, Git metadata aab8a1e đúng URL đã bàn giao. GET /health qua connector có xác thực lúc 23:12 ngày 24/11/2026 (Asia/Saigon) trả 200, ready=true, database=connected, tls=verify-full, upstreamTLS=true, Cache-Control=no-store và X-Robots-Tag=noindex,nofollow.

Browser/editor trong lượt này BLOCKED: môi trường không có Playwright dùng được; lần thử khởi chạy Chrome headless qua CDP pipe hết thời gian và không tạo được phiên điều khiển. Không cài thêm package/test runner. Chưa thử đăng nhập CMS, chưa tạo/sửa bài hoặc thay tài khoản/dữ liệu DB trong lượt này. Chuẩn bị [kịch bản thử editor](../04-architecture/pw-15-editor-check.md) từ source collection/renderer và test intent hiện có, phân biệt lớp Vercel với CMS; chờ kết quả thao tác thực tế để kiểm tiếp.

Không thay runtime, env, schema, Production hoặc gói dịch vụ; không bootstrap lại owner, merge PR hoặc nhận PW-15/UAT đã hoàn tất. Full restore vẫn chưa được kiểm chứng.


## E-PW15-AUTO-04 — Tiếp tục tự động sau post thật, 24–25/11/2026

Sơn báo đã tạo post và giao tự động thực hiện bước tiếp. Đọc DB xác nhận post ID 9 đã published, có hai version và một owner. Không suy ra toàn bộ thao tác editor/clipboard/mobile đã được nghiệm thu. Lượt này chỉ dùng son-space-dev và Vercel Preview hiện có.

### Lỗi thực tế và source đã sửa

Trang đọc bài thật trả 404 dù REST /api/posts/9 trả published. Native Next production HTTP tái hiện bằng fixture có slug tiếng Việt/khoảng trắng cuối; tham số route quan sát được còn percent-encoding, khác giá trị lưu trong DB.

- **055a8e361b4cfe926d9e7190118e6e6ce18ba091** giải mã URL đúng một lần trước lookup published; giữ nguyên slug/nội dung của Sơn. Hồi quy gồm tiếng Việt, khoảng trắng cuối, literal %2F và %, không double-decode.
- **a7bcc72f79896ad5ad5d7a71a4635b8202c52f2a** mở rộng disk export/restore một bài thử và đối chiếu fingerprint bài/versions có sẵn trước/sau.
- **8bbe85386b14f8ca4129a6aa73ac28a0b031ddef** bổ sung xử lý URI error khi lấy params. Trường hợp malformed vẫn phát sinh trước page, nên **28975c839c8ea2e3dd1a141144737e31d75dd504** dùng Proxy Next.js gốc, matcher chỉ /bai-viet/:path*, từ chối mã hóa lỗi trước dynamic route. Không chuyển auth/quyền sang Proxy.
- Không thêm package, đổi lockfile, schema, migration hoặc provider. Không tạo slug policy mới hay tự sửa dữ liệu để vượt test.

Diagnostic dpl_7o4PcBTm66A2neNPqvpiufqXWVEu và dpl_7QErMrj7kGYQ1Qp5fxqoNZte1ydG có dirty=true so với c9fe7be; HTTP fail 404 dùng để tái hiện, không nhận PASS. Các deployment dpl_6suHDqBAADRB5c9LFrQaaxgtaDBJ tại a7bcc72 và dpl_Ep9ZKcjwKBvKxx4Sj9FG357FfCH6 tại 8bbe853 tiếp tục fail negative malformed URL (500). Regression này được giữ, bản 28975c8 đã qua.

### CI, build và kiểm tích hợp

[CI source 28975c8 — run 45444249622](https://github.com/quangson2809/son-space/actions/runs/45444249622) completed/success. CI kiểm source/plan/build prototype, clean npm ci/typecheck spike và audit high/critical; kiểm DB/HTTP dưới đây chạy ở Vercel, không nhận GitHub CI đã chạy browser hoặc DB.

Deployment **dpl_FvEaedpVqfR39JEsPYstQgBuyr4D**, [Preview hiện hành](https://son-personal-3m71foofr-quangson2809s-projects.vercel.app/), READY, target null; metadata source **28975c839c8ea2e3dd1a141144737e31d75dd504**. Source đóng gói từ thư mục spike đã lưu trong Git, dirty=false; giữ cấu hình project-wide/Production.

- Clean install/typecheck, HTML→Lexical→React cho tám nhóm định dạng và code escaping PASS.
- Snapshot schema no-diff; migration cũ không chạy lại. Không DDL/migration mới.
- **14 nhóm server PASS**: app role/upstream TLS, CA/hostname negative, chặn create-user bypass, native bootstrap/login fixture, nháp/lưu/mở lại, quyền khách/versions/write, giữ public cũ/republish, disk export/checksum, restore public + draft, nháp sau restore còn riêng tư và invariant bài/versions có sẵn không đổi.
- **12 nhóm HTTP/SSR PASS**: first-register bị chặn, cookie login thật, tạo nháp rich text, preview owner-only/no-store/không serialize email, renderer escaping, encoded slug, public cũ khi sửa nháp/quyền khách, republish, slug trùng, thiếu title khi publish, phiên không hợp lệ không lưu/không đổi public, URL ASCII/không tồn tại/malformed.
- Dọn đúng fixture trong finally. Không đổi/xóa bài hoặc owner thật để chạy test; không bootstrap lại owner.
- Dependency vẫn 5 moderate/0 high/0 critical; không nhận moderate đã được vá hoặc sản phẩm đủ điều kiện Production.

### Phạm vi phục hồi đã chứng minh

Xuất published + latest draft của fixture thành tệp JSON riêng trong thư mục tạm; đọc lại/so SHA-256; xóa đúng fixture rồi phục hồi qua native Payload vào bản ghi mới có cùng slug. So title/slug/excerpt/body/status của cả hai trạng thái; khách vẫn chỉ đọc bản published. Xóa tệp và fixture sau phép thử.

Đây là **phục hồi nội dung một bài trong cùng DB dev**. Không giữ ID/timestamp/lịch sử phiên bản gốc; không có media trong schema thử. Chưa là backup/restore toàn DB/media hoặc phục hồi sang môi trường biệt lập của PW-21. Chưa triển khai nút export/restore cho sản phẩm.

### Kiểm deployment thật và bảo toàn dữ liệu

Kiểm lúc khoảng **00:07 ngày 25/11/2026 (Asia/Saigon)** qua quyền xem Vercel sẵn có; không lưu share token/cookie:

- [URL bài thật](https://son-personal-3m71foofr-quangson2809s-projects.vercel.app/bai-viet/Sinh%20vi%C3%AAn%20) trả **200**, có đúng title và article body; cache private/no-store, noindex/nofollow.
- /health **200**, ready=true, database=connected, tls=verify-full, upstreamTLS=true, no-store/noindex.
- /xem-truoc/9 không có cookie CMS trả **404**, không có title bài và không cache public.
- Query cuối: posts=1, versions=2, users=1, published_id=9. Fingerprint row post ID 9 trước và sau cùng **9beed38d51f7efe6d04cfff15c485588**; invariant server cũng so tất cả bài/versions có sẵn. Không còn fixture.

### Giới hạn và điểm tiếp tục

Browser automation BLOCKED: kết nối loopback tới DevTools Edge bị EACCES, sau đó workspace Windows unavailable. Tiếp tục bằng GitHub/Vercel/Supabase; không cài thêm package để đổi môi trường. HTTP/SSR và kiểm JSON không thay thao tác browser/editor/mobile/clipboard/lỗi lưu UI hoặc đánh giá sự dễ dùng của Sơn. Báo đã tạo post chỉ xác nhận bước người dùng đã nêu, không suy các bước khác đã thử.

[Checklist editor](../04-architecture/pw-15-editor-check.md) và README trỏ Preview hiện hành. PW-15 giữ In Progress, ADR Selected for PW-15; S01 chưa Active. Phần còn lại là kiểm browser/lỗi UI/clipboard và đánh giá thao tác; full restore DB/media tiếp tục theo PW-21. Không tạo DB mới, nâng gói, thay Production, đổi quyền truy cập hoặc merge PR.

## E-V1-IMPLEMENT-05 — Tích hợp bước 1–5, dừng trước chuẩn bị ra mắt V1, 25/11/2026

### Phạm vi và nguồn chuẩn

Sơn giao làm liên tục các bước 1–5 và dừng khi bước sang **6 — chuẩn bị ra mắt V1**; browser/editor/mobile/clipboard đã được tạm hoãn. Đợt này là task trực tiếp, không tự kích hoạt S01 hoặc ghi lịch/capacity. Đọc source đầu vào **d7720fd49ed8c58e33dd51e577294518d05702e1**, requirements/use cases/screens, architecture/data/API, working agreement và rules. Dùng stack/provider đã chọn; không mở lại quyết định hoặc thêm package.

Commit tích hợp **0df8261ce3714b47e376d0ace758a4ac6eb66470** đưa Next/React/Payload từ spikes/pw15 về root; giữ 13 trang cũ tại prototype, cập nhật checker/CI/lockfile/config cùng đợt. Không rewrite lịch sử hoặc merge PR. Các sửa tiếp theo **1b5073e**, **66517e4**, **cfb263b**, **5e34d50** và **b5c112e** giữ lỗi và cách sửa trong lịch sử. Runtime bàn giao cuối là **b5c112e8e941aa4ded309e64167a4c6a78716d43**; các commit chỉ tài liệu sau đó không đổi runtime.

### Đầu ra các bước 1–5

- Native Posts/Projects và global Hồ sơ và liên hệ, draft/version/auth/access dùng cơ chế Payload. Owner đã có, không bootstrap lại.
- Preview riêng kiểm phiên trước đọc; shared renderer, public giữ revision cũ khi có nháp sửa; slug giữ sau publish. Ngày publish/cập nhật public do server quản lý.
- Danh sách/tìm kiếm tiếng Việt có/không dấu và phân trang chỉ đọc published. Index dẫn xuất searchText không trả qua API public; server context riêng cho query, không lấy context từ request REST.
- Homepage, trang đọc, dự án/case study, giới thiệu, liên hệ, điều hướng và theme hệ thống/sáng/tối. CSS có responsive/focus/reduced motion; chưa nhận đã qua browser.
- Nội dung lấy từ CMS đã publish. Không seed tiểu sử, thành tích, project hoặc email quản trị làm kênh liên hệ. Hồ sơ/dự án/liên hệ chưa có dữ liệu public thì hiện empty state thật; việc duyệt nội dung tiếp tục ở bước 6.
- Native migration **20261124_173558_v1_content** thêm 12 bảng và các cột/index/FK; RLS/revoke cho bảng mới. Bảng cũ/nội dung không bị drop; không chạy down/reset/fresh. Ngày bài cũ backfill từ published versions có thật, index tìm kiếm từ nội dung có sẵn.

### Vấn đề phát hiện và xử lý, không bỏ hồi quy

1. Deployment **dpl_F73qQEL69VCMA7DdM1FfivEdCanq** tại 0df8261 đã áp dụng migration, nhưng V1 test FAIL vì Payload không cho query searchText khi field read access luôn false. **1b5073e** cho Local API context riêng quyền query field, giữ overrideAccess=false/draft=false/select public; REST giả mạo context vẫn bị từ chối.
2. Deployment **dpl_2dkvgE916YTdYccURvqyK3GoWFvc** tại 1b5073e qua server nhưng HTTP FAIL: nháp trả 200 vì loading chung bắt đầu streaming trước notFound. **66517e4** giới hạn Suspense/loading vào phần kết quả danh sách, giữ route chi tiết/preview trả đúng 404 trước streaming. Đồng thời giữ regression URL tiếng Việt/khoảng trắng/literal percent.
3. Kiểm DB sau test phát hiện global fixture còn sót: native global không trả ID như collection, nên finally kiểm ID không chạy. **cfb263b** dọn bằng nhãn UUID riêng khi bảng ban đầu rỗng, xác nhận global/versions về rỗng; không sửa/xóa hồ sơ owner để thử. Các lượt còn fixture hoặc bỏ qua global không được tính là đã kiểm đầy đủ global.
4. Kết nối Supabase connector chỉ đọc, trả permission denied khi thử DML dọn fixture; không đổi grants. Dùng app role hiện có qua job Preview riêng. Vercel ưu tiên vercel.json trong source nên buildCommand override không chạy preflight; không nhận deployment **dpl_GZV5caCBW3RLseStyqFDSXtwWfiy** là đã sửa fixture.
5. **5e34d50/b5c112e** lưu script sửa và vercel.fixture-repair.json riêng. Job **dpl_CgLKzZP6wWwmwjdMDAjYDhmGsj5S** READY, target null, receipt: xóa đúng một hồ sơ mẫu và ba version. Guard so ID/tên/giới thiệu/thời điểm tạo; SQL transaction rollback khi không khớp. Không chạm owner/bài thật. Job chọn config riêng được ghi rõ dirty=true so với root config, không phải website bàn giao.
6. Môi trường Linux ngắt kết nối rồi khởi động thất bại; tiếp tục qua GitHub/Vercel/Supabase. Không dùng lỗi môi trường để nhận thiếu kiểm đã đạt. Source được đọc theo SHA, cập nhật ref có lease, không ghi đè thay đổi khác.

### Preview và kiểm tự động cuối

[Website Preview](https://son-personal-58e7vts6a-quangson2809s-projects.vercel.app/), [CMS](https://son-personal-58e7vts6a-quangson2809s-projects.vercel.app/admin), deployment **dpl_4LjpQTCDGiuR515V1DbSG9tKh2rF**, **READY**, target null, metadata Git **b5c112e8e941aa4ded309e64167a4c6a78716d43**, dirty=false. Đóng gói runtime từ source đã lưu trong Git; không dùng job receipt làm bản demo.

[CI runtime — run 45463996959](https://github.com/quangson2809/son-space/actions/runs/45463996959) completed/success: clean npm ci, source/link/plan, typecheck/audit và prototype check/build. DB/HTTP chạy riêng ở Vercel, không ghi CI đã chạy browser hoặc DB. Dependency audit 5 moderate, 0 high/critical; không nhận moderate đã được vá hoặc toàn bộ security review đã xong.

Build Vercel chạy clean npm ci → verify:preview → build → verify:http; các cổng thực tế:

| Phần kiểm | Kết quả / giới hạn |
|---|---|
| Type và rich text | Typecheck PASS; HTML→Lexical→React cho tám nhóm định dạng, code escaping PASS; không thay clipboard/editor browser |
| Schema/migration | Native snapshot no-diff PASS; migration đã journal, chạy lại không tạo schema mới |
| Nền server | **14 nhóm PASS**: role/TLS/upstream, negative CA/hostname, bootstrap/login fixture, draft/access/versions/write, publish/republish, disk export/checksum/restore public+draft và invariant bài/versions có sẵn |
| V1 server | **6 nhóm PASS**, có global thật được chạy: nháp thiếu trường không publish; tìm không dấu chỉ public; slug/ngày/republish/phân trang; project/evidence URL; global profile/link/draft/versions; bảo toàn dữ liệu/dọn fixture |
| Next production HTTP/SSR | **16 nhóm PASS**, gồm REST/cookie/preview/publish, slug/URL/404, search/context giả, dự án và global profile/contact trên REST/SSR; không có nhánh global bị bỏ qua trong lượt cuối |
| Browser/UAT | **NOT_RUN** theo chỉ dẫn tạm hoãn; không nhận HTTP/SSR thành thao tác người dùng đã đạt |

[Receipt kiểm chứng](../04-architecture/evidence/v1-verification.json) giữ các JSON PASS nguyên phạm vi và kiểm URL cuối; không có cookie/token/credential hoặc body riêng tư. Local trước khi mất môi trường có type/source/plan/prototype check/build PASS; dependency local dùng lại từ workspace nên không nhận là clean npm ci. CI/Vercel là bằng chứng clean install chính.

### Kiểm URL thật và bảo toàn dữ liệu

Kiểm lại lúc **08:51:07 25/11/26 (Asia/Saigon)** qua connector Vercel có quyền xem; không dùng browser và không lưu share token:

- /, /bai-viet, tìm q=sinh+vien, không kết quả, /du-an, /ve-son, /lien-he đều **200**, đúng bài/empty state dự kiến, không còn fixture.
- [Bài thật](https://son-personal-58e7vts6a-quangson2809s-projects.vercel.app/bai-viet/Sinh%20vi%C3%AAn%20) **200**, đúng title. Slug Unicode/khoảng trắng cuối được giữ nguyên, không tự sửa dữ liệu để lookup.
- /xem-truoc/9 không có cookie CMS **404**, không có title bài. /SOURCE.json **404**. /admin **200** không được tính là đã login/thử editor.
- /api/globals/site-profile?draft=true từ khách **200** nhưng không có dữ liệu mẫu/private; quyền nháp và versions còn có native/HTTP tests riêng.
- /health **200**, database=connected, tls=verify-full, upstreamTLS=true, no-store/noindex. Trang public/preview giữ noindex/nofollow và no public cache; không coi noindex thay quyền.

DB cuối: **posts=1, users=1, _posts_v=2; projects/_projects_v/site_profile/_site_profile_v đều 0**. Fingerprint nội dung post ID 9 trên title/slug/excerpt/body/status trước/sau migration và cuối cùng **233ded1e7db75cd7c33c62d80217bbd2**, không đổi. Đây là fingerprint phần nội dung; whole-row fingerprint cũ không so trực tiếp sau thêm cột. Mốc public backfill **2026-11-24T16:41:15.137Z**; không dùng ngày sửa nháp. Journal có initial_cms và v1_content; **22 bảng app-owned, 0 bảng thiếu RLS**.

Trước migration đã lưu checkpoint riêng bài thật và hai versions trong posts-before-v1-migration.json; không đưa body riêng tư vào Git. Checkpoint này không phải full DB/media backup hoặc diễn tập phục hồi sang môi trường biệt lập.

### Điểm dừng và phần chưa nhận hoàn tất

Đầu ra source bước 1–5 chuyển Review trong backlog, không tự ghi Done. [Bàn giao bước 6](v1-launch-handoff.md) giữ nội dung thật/kênh được phép public, browser/editor/mobile/clipboard/UAT, hiệu năng/metadata, phục hồi đầy đủ/rollback code, vận hành và quyết định ra mắt. Word/Notion importer, media/video provider và email recovery chưa được triển khai trong đợt này; không tự mở rộng phạm vi.

**Dừng khi bước sang 6 — chuẩn bị ra mắt V1.** Không merge PR, mở index, đổi Production/env/alias, tạo DB/provider mới hoặc ghi Sơn đã nghiệm thu.

## E-V1-LAUNCH-06 — Bắt đầu chuẩn bị ra mắt V1, 25/11/2026

Sơn yêu cầu chuyển sang bước 6 sau mốc dừng tại 802a9cc. Đọc lại AGENTS/rules, handoff, release gate, decisions/runbook/test strategy và source thực tế. Đây là chuẩn bị candidate, chưa là D-07 hoặc thay Production. S01 chưa Active. [Readiness](v1-launch-readiness.md) giữ cổng còn lại và phương án cấu hình cần chốt.

### Thay đổi thực tế

**24b10cb** bổ sung helper publicMetadata và metadata các trang; title/excerpt/mốc public từ Posts, title/summary từ Projects, canonical từ SITE_URL được chọn hoặc VERCEL_URL của Preview. Không lấy draft/account hoặc tự công khai email/profile. Thêm .env.example cho SITE_URL server-only, không đặt env thật, không bật indexing. Không thay package, lockfile, migration hoặc DB/provider.

**951de0f** thêm quan sát title khi regression fail; **ed9777b** kiểm social bot theo cơ chế Next, public revision khi có nháp sửa/canonical và ghi baseline SSR. **6f4791f** sửa giải mã slug metadata: params metadata đã decode, không decode thêm như page. Trang đọc giữ xử lý URL đã được kiểm trước; hai bề mặt dùng cùng reader published có quyền.

### Lỗi và cách xác minh

- **dpl_9uQKtcRsvFBwMsi3nPB29fiZhWwp** tại 24b10cb fail assertion title từ HTML Node; **dpl_4fJSa8UtUkhyfJzM917mupAfgtZi** tại 951de0f ghi observed title còn mặc định Sơn — Son’s Space.
- Đối chiếu [Next generateMetadata/streaming](https://nextjs.org/docs/app/api-reference/functions/generate-metadata#streaming-metadata): client thường và HTML-limited bot có cách nhận metadata khác nhau. Không nhận test Node HTML là toàn bộ hành vi trình duyệt, không vô hiệu streaming toàn cục.
- **dpl_kx5MtR9j4pBAFWYUjU26Ze1tHRJB** tại ed9777b thử facebookexternalhit, phát hiện **404** trên fixture slug Unicode/literal percent. Đây là lỗi thật ở metadata decode; không xóa ca %2F/%/khoảng trắng hoặc đổi slug của Sơn để làm xanh.
- 6f4791f đọc params metadata đúng dạng đã giải mã, page vẫn giải mã URL đúng một lần. Candidate sau sửa qua cả body/metadata/canonical, ASCII/malformed/missing URL và quyền. Hồi quy khi lưu draft mới vẫn chỉ cho bot metadata của public cũ.

### Candidate và kiểm cuối

Source **6f4791fc8621f632756018369a12841227eae465**, [Preview](https://son-personal-l1q3r4pb2-quangson2809s-projects.vercel.app/), [CMS](https://son-personal-l1q3r4pb2-quangson2809s-projects.vercel.app/admin), deployment **dpl_Be79RoEvBooGFRTfirew8KtsUCML**, READY, target null, Git metadata đúng source, dirty=false. Đây là candidate chuẩn bị, không phải Production; chưa kiểm trực tiếp URL deployment mới qua browser vì ràng buộc quyền/capability bên dưới.

[CI runtime 45533847105](https://github.com/quangson2809/son-space/actions/runs/45533847105) completed/success. Clean install/source/plan/typecheck/audit/prototype check/build qua; audit 5 moderate/0 high/0 critical. Vercel chạy verify:preview → build → verify:http, snapshot no-diff; **14 nhóm nền + 6 V1 + 16 HTTP/SSR PASS**, gồm các assertion share metadata/canonical/published revision mới. Không nhận các kiểm này là browser/UAT.

[Receipt chuẩn bị](../04-architecture/evidence/v1-launch-verification.json) lưu phạm vi và kết quả. DB cuối posts=1, versions=2, users=1; projects/project versions/profile/profile versions=0; fingerprint nội dung bài ID9 vẫn **233ded1e7db75cd7c33c62d80217bbd2**; không còn fixture hoặc bảng app thiếu RLS. Không bootstrap/reset/restore ghi đè owner.

### Baseline SSR, chưa phải nghiệm thu performance

Mỗi route chỉ một warm loopback GET trên Vercel build machine với fixture; đo từ trước request đến khi đọc xong HTML, không tải JS/assets/paint hoặc đo thiết bị người dùng:

| Route | HTML ready (ms) | HTML bytes |
|---|---:|---:|
| / | 2287 | 18024 |
| /bai-viet | 461 | 17985 |
| /du-an | 462 | 13630 |
| /ve-son | 239 | 12865 |
| /lien-he | 238 | 12404 |

Trang chủ là điểm cần đo lại theo deployment/thiết bị và chọn xử lý có căn cứ. Không gán một ngưỡng đạt tự tạo, không chuyển các số này thành LCP/INP/CLS hoặc nhận T-12 đã đạt. Chưa đổi region/caching chỉ từ một mẫu.

### Browser và tài nguyên bị chặn

Windows có Node portable 24.22.3 và Chrome/Edge, nhưng Playwright loader lỗi export/default, Python shim không chạy. Chrome headless crashpad thất bại; Edge pipe hết thời gian; chuyển sang CDP port thì Browser.getVersion trả Edg/158.0.4370.33, nhưng navigation/Runtime không hoàn tất. Probe độc lập single-process trả ECONNRESET. Chỉ chứng minh browser process/CDP version, **không có screenshot hoặc UI/editor/mobile/clipboard pass**. Không cài package/provider mới để đổi công cụ.

Local dùng env app-role hiện có để thử DB, chỉ query metadata/count, nhận **EACCES**; không in credential. Docker daemon không chạy, không tìm được pg_dump/psql; chưa thực hiện full DB/auth/versions/media restore trong kho biệt lập. Không tạo Supabase branch tính phí hoặc restore đè project thật. Native restore một bài từ pha trước vẫn giữ đúng giới hạn.

Tạo share link xem Vercel bị **automatic approval review từ chối** vì link có thể mở deployment được bảo vệ cho người cầm link, chưa có chấp thuận riêng. Không có link mới; không thay protection/grants/Production hoặc dùng web fetch/cách khác để lách sự từ chối. Có thể tiếp tục bằng tài khoản Vercel đã có của Sơn và checklist, hoặc xin quyền cụ thể cho cách chia sẻ nếu thật sự cần. Browser/performance/UAT còn mở.

### Review advisories và Production

Supabase security chỉ trả 22 INFO RLS-enabled/no-policy trên bảng app; giữ mô hình server-only với revoke, không thêm allow policy. Performance có 31 unused-index INFO trên DB ít dữ liệu; không coi là code/index thừa hoặc drop index. [RLS explanation](https://supabase.com/docs/guides/database/database-linter?lint=0008_rls_enabled_no_policy), [index explanation](https://supabase.com/docs/guides/database/database-linter?lint=0005_unused_index).

5 moderate nằm trong chuỗi esbuild/core-utils/esm-loader/drizzle-kit/db-postgres. [Advisory gốc](https://github.com/evanw/esbuild/security/advisories/GHSA-67mh-4wv8-2f99) nói về serve API; xem trực tiếp core-utils local có hai transform call, không có serve call, nhưng không nhận đây là chứng minh reachability toàn bộ runtime hoặc đã vá. Giữ audit gate; không force override toolchain chưa kiểm tương thích.

Đọc project metadata: project defaults Node 26.x/framework null; candidate file/deployment dùng Next/24.x đã kiểm. Domain son-personal-web.vercel.app đã có/verified, chưa tự được chọn làm domain public. Root pipeline hiện gọi require-preview và từ chối Production; cần phương án Production không ghi fixture/DB dev trước D-07. [Readiness](v1-launch-readiness.md) có bảng thực tế/phương án chuyển, chưa apply project-wide/env/alias.

**Đang chuẩn bị, chưa đủ điều kiện ra mắt.** Cần nội dung/kênh public, môi trường dữ liệu/backup/recovery và kiểm browser/UAT/performance; không tự nhận Done, merge, promote, đổi Production hoặc mở index.

## E-SAMPLE-VIS-07 — Khung mẫu, seed Preview và kế hoạch visual, 25/11/2026

### Phạm vi và kết quả

Sơn yêu cầu tạo khung giới thiệu, tự seed nội dung mẫu rồi lập sprint nghiên cứu các tham chiếu đã chọn để cải thiện visual trước các bước ra mắt. Đọc AGENTS/rules, source Posts/Projects/SiteProfile, các trang đang chạy, research/UI và working agreement/backlog. Chỉ dẫn mới cho phép AI soạn mẫu có nhãn trên Preview; không suy thành dữ kiện cá nhân được phép phát hành.

[Khung mẫu](../01-product/sample-content-frame.md) giữ nội dung có thể thay; [nghiên cứu cập nhật](../02-research/visual-reference-review-20261125.md) giữ nguồn/giới hạn; [VIS-01](sprints/VIS-01.md) là Forecast hai tuần đề xuất, chưa Active. Không đổi trạng thái story hoặc chốt lịch/capacity của Sơn.

### Source và bản chạy

- Backend **a772d4e902ddd0269c2320ee96cd7108ffef5a02** thêm bộ mẫu/Native Payload seed có guard, helper rich text dùng lại, HTTP readback và cấu hình job riêng.
- Runtime **e72448f5300f1f826e51a65e8a68c2cf86d798ec** thêm thông báo nội dung mẫu trên Preview, dùng token sẵn có và giữ hồi quy HTTP. Không thay package/schema/provider hoặc thêm endpoint/bootstrap.
- [Website Preview](https://son-personal-4ak0ns9w0-quangson2809s-projects.vercel.app/), [CMS](https://son-personal-4ak0ns9w0-quangson2809s-projects.vercel.app/admin), deployment **dpl_7s9j7EAXActQPhCkZciQAVHw3PCN**, READY, target null, dirty=false, source metadata đúng runtime.
- [CI runtime 45544533534](https://github.com/quangson2809/son-space/actions/runs/45544533534) completed/success. Source/link/plan/types/audit/prototype đã qua; audit vẫn 5 moderate/0 high/0 critical, không nhận các moderate đã vá.

Web build trước seed qua schema no-diff, **14 nhóm nền + 6 V1 + 16 HTTP/SSR**, có kiểm global đầy đủ khi bảng chưa có profile. Fixture dọn đúng phạm vi. Helper HTML→Lexical dùng lại vẫn qua tám nhóm định dạng. Không gọi lại toàn bộ bộ fixture sau seed để ghi đè hồ sơ; lượt sau seed kiểm riêng dữ liệu persistent qua 12 route.

### Seed và tính toàn vẹn

Job riêng **dpl_B9FWdXwRnN764CktokXnZzaswAPg**, READY, target null, dùng source runtime trên với vercel.sample-seed.json được map thành root config **chỉ cho job này**, ghi rõ dirty=true. Output là receipt tĩnh, không dùng URL job làm website demo, không thay project-wide/Production. Web deployment vẫn dùng root config thường lệ.

Native Payload chạy seed hai lần: lượt đầu tạo posts **89/90**, projects **15/16/17** và profile; lượt hai tái dùng cùng ID, không tạo thêm/ghi đè, profile preserved. Guard chỉ cho Preview/son-space-dev; không tạo account. Seed không tự chạy mỗi lần deploy web.

Mẫu gồm một hồ sơ năm mục, ba dự án, hai bài và ba kênh dự phòng. Title/headline/body/contact và banner đều có nhãn; không seed số năm, khách hàng, học vị, doanh thu hoặc thành tích giả. mailto:son@example.invalid và example.com là minh họa, không nhận liên hệ thật.

Hai lượt so hash non-sample posts/versions/projects và account IDs trước/sau đều PASS. Native publish/draft/access không đổi. Global chỉ tạo khi cả dữ liệu/version rỗng; giữ hồ sơ/draft đã có và phần owner sửa khi chạy lại.

### Kiểm sau seed và DB

[Receipt](../04-architecture/evidence/sample-seed-verification.json) lưu hai seed run, baseline trước seed và kiểm Next production HTTP/SSR sau seed. **12 route PASS/200**: home/About/contact, list/ba project detail, list/hai sample post detail, bài thật slug Unicode/khoảng trắng cuối và tìm “mau”. Assertion có nội dung mẫu/heading/nhãn/contact href, published guest readback, không còn fixture transient. Đây là loopback trong job Preview, không nhận là browser hoặc đã kiểm trực tiếp protected deployment bằng renderer.

Read-only DB đối chiếu cuối: **posts=3, post versions=4, projects=3, project versions=3, profile=1, profile versions=1, users=1**. Bài thật ID9 vẫn có hai versions; fingerprint title/slug/excerpt/body/status **233ded1e7db75cd7c33c62d80217bbd2**, khớp mốc trước seed. Không bootstrap/reset/xóa/restore đè dữ liệu thật.

### Research và phần tiếp theo

Đọc lại trang công khai Dennis/Lynn/Code Dạo/Wecommit, case tác giả và CSS Dennis/Lynn (HTTP200/hash trong research). Phân biệt author-described/observed/proposed và tư liệu Dennis2022 với live. Chưa có screenshot/hover/touch/mobile pass; không sao chép asset/font/CSS vào sản phẩm.

VIS-01 có mười task và cổng chuyển: baseline → kiểm sâu tham chiếu → hai composition/token → hero/work → reading/About/contact → kiểm trước/sau/demo. Hero/work và reading là Must; polish About/contact là Should, một chi tiết cá tính là Could. Chưa triển khai redesign, chưa chọn hướng hoặc nhận feedback/UAT của Sơn. [Current iteration](current-iteration.md) ghi ưu tiên này trước các cổng ra mắt còn lại.

Giữ browser/editor/mobile/clipboard/performance/full restore/recovery và quyết định Production mở ở [readiness](v1-launch-readiness.md). Không dùng mẫu để đóng D-04/D-05/D-07; không thêm package/provider, tạo share link, merge/promote/đổi env/alias/index hoặc tự Active Sprint.

## E-VIS-PROTOTYPE-08 — Hai phương án visual bằng CMS để chọn hướng, 25/11/2026

### Outcome và phạm vi

Sơn yêu cầu tiếp tục sau khung mẫu/kế hoạch VIS-01. Đọc lại AGENTS/rules, README/VIS-01/current iteration, source readers/template/types/styles, screens/UI/motion, working agreement/DoD/test strategy và nghiên cứu hiện hành từ **87ab4554935cf3018422853c41b40c7d1ce44886**. Không suy “tiếp tục” thành Sơn đã chọn A hoặc B.

Source **3643f2d723bfefd416a769496817f8faa555a060** dựng hai home composition độc lập, [A — Editorial studio](https://son-personal-ml9bentz0-quangson2809s-projects.vercel.app/thu-nghiem/studio) và [B — Notebook](https://son-personal-ml9bentz0-quangson2809s-projects.vercel.app/thu-nghiem/notebook); [bảng so sánh](../03-design/visual-proposals-20261125.md) giữ token/đánh đổi và phần cần chọn. Homepage hiện hành còn dùng để đối chiếu, chưa tích hợp hướng chủ đạo hoặc nhận toàn site đã redesign.

A có tên lớn/system sans, intro lệch cột và dự án đầu toàn hàng; B dùng serif, khung giấy, dấu chương và SVG sổ tay nguyên gốc. Ba cover minh họa nguyên gốc có nhãn, không phải ảnh/bằng chứng dự án. Tất cả dữ liệu profile/project/post lấy published reader hiện có; giữ selectedProjects order và nhãn Mẫu. Link mở các route thật; không có nút chọn/ghi cấu hình giả.

Không thay schema, version package/lockfile, CMS/auth/owner hoặc seed lại. Route chỉ cho VERCEL_ENV=preview; direction sai hoặc môi trường khác trả 404 trước đọc dữ liệu. PreviewNotice thêm lối vào so sánh; CSS riêng cho các class bản thử, dùng token/theme sẵn có.

### Runtime, CI và kiểm thực tế

Deployment **dpl_3mjVVPvFG3tshGSsSn3CDzsHoMrp**, [Preview](https://son-personal-ml9bentz0-quangson2809s-projects.vercel.app/), [CMS](https://son-personal-ml9bentz0-quangson2809s-projects.vercel.app/admin), READY, target null, source metadata **3643f2d723bfefd416a769496817f8faa555a060**, dirty=false. Đóng gói 69 runtime files từ Git commit, root vercel.json thường lệ; không dùng cấu hình seed/job receipt, không đổi project-wide/env/alias/Production/protection/share link.

[CI runtime 45549588936](https://github.com/quangson2809/son-space/actions/runs/45549588936) completed/success: clean npm ci/source/link/plan/types/audit/prototype. Build Vercel clean install/typecheck/schema no-diff/migration/Next compile qua; audit giữ 5 moderate, 0 high/critical.

[Receipt](../04-architecture/evidence/visual-prototype-verification.json) giữ JSON thực tế:

- Rich text: tám nhóm định dạng/escaping PASS.
- Nền server: 14 checks PASS, cleanup fixture và invariant bài/versions có sẵn.
- V1: năm nhóm hành vi/cleanup PASS và một nhánh **skip global fixture write** để giữ profile đã có. Không nhận đã thử lại global draft-write trên hồ sơ mẫu/owner.
- HTTP hồi quy: **15 checks PASS**, fixturesRemoved=true. Global HTTP fixture không chạy vì đã có profile; lần đầy đủ trước seed vẫn giữ ở E-SAMPLE-VIS-07, không thay bằng count mới.
- HTTP visual read-only: A/B **200**, direction sai **404**; nhãn, named navigation/current page, anchor target, noindex/no-store và published guest project selection/order PASS.
- Cùng Next production build chạy child với VERCEL_ENV=production: A/B **404**, không có nội dung bản thử hoặc link so sánh. Đây là phép thử loopback trong Preview, không phải deploy/thay Production.

Cặp màu solid tính theo luminance: light ink/muted/accent trên paper lần lượt 13.43/5.54/5.36:1; dark 13.95/8/7.9:1. Không nhận đây là accessibility/theme/browser pass toàn trang. Baseline SSR có trong receipt chỉ là một warm loopback GET trên fixture, chưa đo performance của hai bản visual hoặc Web Vitals.

### Bảo toàn dữ liệu và giới hạn

Read-only DB cuối: posts=3, post versions=4, projects=3, project versions=3, profile=1, profile versions=1, users=1. Post IDs **9/89/90**, project IDs **15/16/17**; bài thật ID9 giữ hai versions và fingerprint nội dung **233ded1e7db75cd7c33c62d80217bbd2**, khớp trước. Không còn fixture transient; không reset/bootstrap/restore đè dữ liệu thật.

Môi trường Windows mất kết nối khi đọc chuẩn bị browser; exec-server recovery timeout, sau đó environment unavailable. Tiếp tục qua GitHub/Vercel/Supabase thay vì dừng toàn bộ task. Chưa có screenshot baseline, hover/touch/keyboard/zoom/theme/reduced-motion thực hoặc UAT; HTTP không thay renderer. Không tạo Vercel share link hoặc dùng đường vòng protected deployment.

Đọc lại trang công khai Dennis, case Lynn và Home Code Dạo; bổ sung phân biệt edition/footer và quyết định responsive riêng của tác giả. [Research](../02-research/visual-reference-review-20261125.md) giữ source/giới hạn; không copy font/ảnh/CSS vào sản phẩm.

### Bước phụ thuộc còn lại

VIS-01 giữ Forecast; T01/browser và T02 tương tác nguồn chưa hoàn tất. T03 có hai bản thử cụ thể để Sơn xem/chọn, chưa chốt hướng. Sau lựa chọn mới tích hợp một nền cho homepage và các trang còn lại; không hạ cổng before/after/mobile/phím/performance để nhận Done. [Current iteration](current-iteration.md) và [readiness](v1-launch-readiness.md) đã cập nhật; chưa ra mắt Production hoặc tự ghi Sơn đã review.

## E-STUDIO-MOTION-09 — Studio đã chọn, sửa cảm giác lạnh/tĩnh, 25/11/2026

### Chỉ dẫn và thay đổi

Sơn chọn **Studio** và phản hồi prototype có cảm giác AI, thiếu cảm xúc con người, tĩnh và thiếu hover. Không hỏi lại A/B. Đối chiếu source **3643f2d723bfefd416a769496817f8faa555a060**, AGENTS/rules, VIS-01, style/data readers/types và bộ kiểm đang có; giữ stack/provider đã chọn.

Source **d3f94a50c23281cf25d53ee5a1cb9296624b9aca** thay homepage bằng StudioHome. Lời chào, tên serif/nét mực, SVG sổ/bút/cốc và ba bìa phác thảo nguyên gốc thay cách thể hiện cũ; giảm nhãn in hoa/đánh số. Copy giao diện gần gũi hơn, không bịa dữ kiện cá nhân. Reader/quyền/public revision/slug/selectedProjects order không đổi; nội dung mẫu và bài thật không bị viết lại.

[Đặc tả Studio/motion](../03-design/studio-motion-20261125.md) giữ trigger/thời gian/fallback: entry 620ms/stagger65, nét mực950 một lượt, reveal520 một lần/khối, pointer cover RAF với biên7px/5px/1.3°, focus-visible tương đương, lời chào local620ms, menu/contact hover. Không có vòng lặp tự chạy, scroll hijack hoặc custom cursor bắt buộc. Reduced-motion đổi là cancel/reset/cleanup; HTML hiện sẵn nếu JS không chạy.

StudioMotion là client boundary nhỏ cho animation/listener, không nhận full CMS object hoặc tự fetch server state; StudioHello chỉ phản hồi local qua status, không báo gửi tin. Artwork/StudioHome là presentation server. PreviewNotice dùng native details, giữ summary/nhãn mẫu. /thu-nghiem/studio cùng Studio mới, Notebook giữ tham khảo. Test nhận biết Studio đã chọn thay tiêu chí “chưa chọn” theo chỉ dẫn thực tế; không giảm test quyền/404.

### Kiểm và bản chạy

Local **node node_modules/typescript/bin/tsc --noEmit PASS**, Node24.22.3/React19.3.1/TSC5.9.3 từ bộ cài có sẵn; không nhận là clean install. [CI 45568110210](https://github.com/quangson2809/son-space/actions/runs/45568110210) completed/success: clean install/source/link/plan/types/audit/prototype, audit vẫn 5 moderate/0 high/0 critical.

Deployment **dpl_DD7XtjGbshmd1seiCUFtjJ4WELEX**, [Preview](https://son-personal-i990i2mkm-quangson2809s-projects.vercel.app/), [CMS](https://son-personal-i990i2mkm-quangson2809s-projects.vercel.app/admin), READY, target null, metadata đúng source, dirty=false. Đóng gói 73 runtime files từ Git source; root pipeline thường lệ, không đổi project-wide/env/alias/protection/share/Production.

[Receipt](../04-architecture/evidence/studio-motion-verification.json) giữ JSON gốc: tám định dạng rich text PASS; 14 nhóm nền; năm nhóm V1 hành vi/cleanup và nhánh giữ profile có sẵn; 15 HTTP hồi quy PASS với fixture dọn; năm kiểm visual route PASS (Studio/Notebook200, direction sai404, child mang Production env404). Global draft-write/HTTP fixture không chạy trên profile đã có; lần đầy đủ trước seed giữ ở E-SAMPLE-VIS-07.

HTTP gồm homepage/metadata, published guest project projection/order, nhãn, named nav/current direction/noindex/no-store và các hồi quy URL/search/draft/access. Không nhận source có animate hoặc HTTP200 thành motion đã nhìn thấy. Thời gian SSR trong receipt là một warm loopback GET trên build machine/fixture, chưa là browser performance hoặc phép so hiệu quả cảm xúc.

### Dữ liệu và giới hạn

Read-only DB cuối: posts3/post versions4, projects3/project versions3, profile 1/profile versions 1, users 1. Bài thật ID9 giữ hai versions; fingerprint nội dung **233ded1e7db75cd7c33c62d80217bbd2** không đổi. Không seed lại, reset/bootstrap, thay schema/package version/provider hoặc Production.

Môi trường Linux mới có bộ dependency phù hợp, local component fixture build được từ source/seed AI, không kết nối live DB hoặc tự đăng nhập. HTTP server loopback không truy cập được từ phiên kiểm; không nhận screenshot/interaction PASS. Browser Chrome mới mở được nhưng Preview chuyển tới **Vercel login**; không có phiên xem deployment. Không mở share token, hạ protection hoặc dùng alternate browser/đường vòng để đọc trang bị policy chặn. Bước auth chỉ dùng capability an toàn hoặc user takeover phù hợp; không đọc/ghi credential qua model.

Chưa có screenshot, mobile/focus/hover/touch/theme/reduced-motion/editor/clipboard/UAT hoặc xác nhận bản mới có cảm xúc tốt hơn. Chỉ ghi lựa chọn Studio và phản hồi của Sơn với bản cũ, không nhận Sơn đã nghiệm thu bản sửa. Tiếp tục kiểm browser khi có quyền xem và sửa theo bằng chứng; các cổng V1/readiness, full restore/recovery và Production vẫn mở. VIS-01 chưa Active hoặc Done.

## E-REAL-CONTENT-10 — Hồ sơ Quang Sơn, FIDO và dọn mẫu, 25/11/2026

Sơn đã xác nhận [hồ sơ thật](../01-product/confirmed-profile.md), Facebook, LinkedIn để trống và FIDO cá nhân do Sơn thiết kế/gia công; không hiển thị giai đoạn hoặc tự bịa thành tích. Đối chiếu source FIDO demo1 c5018491defcd85d73e93483040382480901dae0 để mô tả Spring Boot/React/TypeScript/MySQL. Ảnh trang chủ FIDO thật blob 20ef5f231ddb340eadfc5d96cce0564b4d5c7716, 1440×3426/668019 bytes, sao sang public/images/fido-home.png và hiển thị phần đầu bằng CSS. URL trong metadata FIDO trả 404, không đặt nút Production; không kết luận không có bản chạy khác.

### CMS và bảo toàn

Job native Payload **dpl_8x1tv3DvfbYjfbhKs7NuAGPfxYuK**, READY/target null, source **625e541b13045ad1051941d3f27b4cc8812d0344** với override vercel.content-update.json, dirty=true; receipt riêng, không phải website. Guard đúng DB dev/Preview, kiểm toàn bộ ID/slug/updatedAt/title manifest trước ghi; không thay schema, reset/bootstrap, env hoặc owner. Cập nhật profile 11/chọn FIDO 22, xóa posts 89/90 và projects 15/16/17 qua trusted Local API; không mở quyền xóa Admin/REST.

Hash toàn bộ hàng posts/versions ngoài seed, dự án ngoài manifest và danh sách tài khoản trước/sau khớp. SQL đọc sau: **posts 1/post versions 2, projects 1/project versions 1, profile 1/profile versions 2, users 1**; không còn seed IDs. Bài thật9 giữ title/slug dấu cách cuối/updated_at, hai versions và tài khoản được bảo toàn. Không nhận kiểm hash là full restore.

### Source, CI và Preview

Runtime **625e541b13045ad1051941d3f27b4cc8812d0344**, [CI 45586686821](https://github.com/quangson2809/son-space/actions/runs/45586686821) completed/success. Gỡ banner, hai route thử, component so sánh và seeder/config mẫu. Giữ StudioMotion, core bản nháp/quyền và kiểm chất lượng. Default web build chuyển sang typecheck/guard/schema snapshot/Next build/HTTP chỉ đọc; verify:preview và verify:http:fixtures giữ để kiểm riêng có chủ đích. Không áp migration hoặc tự ghi fixture vào kho nội dung thật trong đợt này.

Deployment **dpl_661Dt7RCdh7AR7LHmthnjEyguXKk**, [Preview](https://son-personal-8ah8r6z1m-quangson2809s-projects.vercel.app/), [CMS](https://son-personal-8ah8r6z1m-quangson2809s-projects.vercel.app/admin), READY/target null, đúng source metadata/dirty=false, Node 24.x/framework nextjs theo override từng deployment. Không đổi project defaults, protection/share/index/alias hoặc promote/merge Production.

[Receipt](../04-architecture/evidence/real-content-verification.json) giữ JSON thực tế: bảy trang chính/bài thật/FIDO 200; hai trang thử, năm slug seed và guest draft-preview 404. API profile/projects/posts, Facebook/LinkedIn/selectedProjects, guest không đọc profile versions, noindex và PNG FIDO PASS. Đây là Next production build/SSR loopback trên máy build, không tạo fixture; không nhận là browser/UAT.

### Phần chưa hoàn tất

**IMG_1854.JPG** và **IMG_2709.jpg** đã nhận/được phép dùng nhưng executor tệp hiện unavailable; chưa xử lý byte hoặc đưa lên Git/bản chạy. Không dựng ảnh thay thế/gắn URL hỏng; tiếp tục từ ảnh đã có khi môi trường trở lại, không hỏi gửi lại hoặc xin lại quyền.

Browser/mobile/hover/phím/theme/reduced-motion/editor/clipboard/UAT, hiệu năng ngoài baseline và full restore còn NOT_RUN. Không thay protection/share sau auto-review rejection lịch sử. Nội dung được xác nhận không tự là nghiệm thu UI hoặc D-07. VIS-01 giữ Forecast; [readiness](v1-launch-readiness.md) giữ cổng còn lại.


## E-VISUAL-APPLIED-11 — Nghiên cứu và áp dụng Studio, 25/11/2026

Sơn yêu cầu tiếp tục nghiên cứu kỹ thuật thiết kế/motion/font từ website tham khảo và video Dennis đã gửi, rồi áp dụng vào website hiện có với dữ liệu tĩnh/config dễ thay. Nền source c401d9e; runtime mới **4a7669290cd9e2f35475e6b685ef026fe2c0c935**, cùng branch feature/pw15-payload-spike. [Nghiên cứu](../02-research/reference-motion-applied-20261125.md) phân biệt video, CSS phân phối và quyết định của Studio; [hướng dẫn bảo trì](../03-design/presentation-maintenance.md) chỉ nguồn thay copy/ảnh/font/motion.

Thẻ ProjectCard dùng chung Home và /du-an, đúng heading h3/h2; nhãn bám chuột đổi từ left/top sang transform trực tiếp, giới hạn trong ảnh. StudioMotion điều phối cleanup/route/media/Suspense; motion-effects giữ listener pointer/scroll. Tăng chữ phụ, chỉnh tracking, giữ Manrope/Newsreader và hai ảnh thật từ bản nguồn trước. Khối kết nối xanh tối toàn chiều ngang có đường cong theo cuộn, nội dung nút magnetic; mobile/reduced-motion có fallback. Các ký tự mũi tên trang trí bị lỗi fallback trên browser QA được gỡ khỏi các phần vừa sửa; thông tin/link có nhãn chữ.

### Kiểm chứng

- Local typecheck/source+links/plan/diff whitespace PASS. Static QA export build PASS, chỉ dùng snapshot public, không nối hoặc ghi DB.
- Browser QA thực tế: desktop 1348px; light/dark; pointer label; focus dự án/kết nối; Enter lời chào báo đúng status. Khung iframe 360/768px có inner clientWidth/scrollWidth 345/345 và 753/753. Đây là kiểm bố cục hẹp, không là điện thoại/touch thật.
- Tràn ngang do nền cong dùng viewport width đã tái hiện và sửa sang container width; desktop clientWidth/scrollWidth cuối 1348/1348.
- [CI 45600754205](https://github.com/quangson2809/son-space/actions/runs/45600754205) completed/success, đúng runtime commit.
- Deployment **dpl_AJmSkeajT4opHgkda8xy1M8JCVS1**, [Preview](https://son-personal-jve15uni5-quangson2809s-projects.vercel.app/), [CMS](https://son-personal-jve15uni5-quangson2809s-projects.vercel.app/admin), READY, target null, lấy GitHub source đúng commit. Clean npm ci, schema snapshot no-diff, Next build và HTTP read-only PASS.
- [Receipt](../04-architecture/evidence/visual-applied-verification.json): bảy trang thật 200, tám URL đã gỡ/guest preview 404; published profile/project/post, Facebook/LinkedIn, asset FIDO, personalMedia và localFonts PASS theo bộ kiểm hiện có.

Không đổi package/lockfile/schema/provider, không ghi CMS/fixture, không thay protection hoặc phát hành Production. Không suy snapshot QA thành browser/editor trên deployment. OS reduced-motion, touch thật, editor/clipboard, Web Vitals và UAT còn NOT_RUN; các cổng phục hồi/ra mắt giữ nguyên. Browser bị mất khi môi trường được khởi động lại ở cuối phiên; phần bàn giao tiếp tục qua GitHub/Vercel, không chạy lại kiểm đã có đủ bằng chứng.

## E-INTRO-NAV-12 — Intro, chuyển mục, hover và decor trưởng thành, 25/11/2026

Yêu cầu mới: phân tích lại Dennis về vào trang/chuyển mục/hover, thêm decor động không trẻ con. [Phân tích](../02-research/intro-navigation-hover-20261125.md) ghi browser Home/Work và source index-new.js của Dennis, phân biệt thời gian tween với tổng timeline. [Hướng dẫn bảo trì](../03-design/presentation-maintenance.md) cập nhật nơi thay thông số/copy/SVG.

Runtime **ca3553f798001653d2a362ff2c4919f1af0114fc**, cùng branch feature/pw15-payload-spike. MotionChrome mở câu Xin chào trong 1100ms một lần/tab; title mask/entry900ms/stagger60. Native cross-document transition620ms, không intercept click/fetch hoặc thêm router. SiteNavigation đánh dấu mục hiện tại. Hover ảnh/row/underline và decor nguyên gốc quỹ đạo24s, nét vẽ1400ms; pause ghi nhớ trong tab, IntersectionObserver/document visibility/reduced-motion có fallback. Không thêm package/schema hoặc ghi CMS.

### Bằng chứng

Local typecheck/check/check:plan/diff whitespace PASS; static QA export build PASS. Browser QA actual components/snapshot: intro hiện rồi tự rút; nội dung cuối đầy đủ; Home→Dự án/Back/brand→Home; mục Dự án có aria-current; intro không lặp ở trang đích; pause toggle và lựa chọn được giữ khi về Home; layout 360/768 trong iframe không tràn ngang (inner345/753); dark decor. Bản QA copy được bỏ app script vẫn hiện SSR heading/nav và không có curtain armed. Đây không phải tắt JS của browser hoặc một phép thử editor/DB.

[CI 45638125976](https://github.com/quangson2809/son-space/actions/runs/45638125976) completed/success đúng runtime. Deployment **dpl_Fvr8cPYyLByzwsjnwXpqSfr4feNz**, [Preview](https://son-personal-2x2j30x0l-quangson2809s-projects.vercel.app/), READY, target null, lấy source GitHub đúng commit. Clean install/schema snapshot/Next build/HTTP read-only PASS: bảy trang thật200, tám route đã gỡ/guest preview404; fonts/media/published profile/projects/posts theo bộ kiểm hiện có. [Receipt](../04-architecture/evidence/intro-navigation-verification.json) lưu phạm vi và giới hạn.

Chưa kiểm physical touch, OS reduced-motion, browser thiếu native API, Web Vitals, editor/UAT hoặc browser trên protected Preview. Không đổi protection/alias Production, không phát hành hoặc nhận VIS-01 Done.


## E-VIDEO-MOTION-13 — Đánh giá lại video Contact và cải thiện motion, 25/11/2026

Sơn giao phân tích video mới rồi cải thiện. [Phân tích theo mốc video](../02-research/contact-video-motion-20261125.md) phân biệt những gì quan sát được với thông số chọn cho Studio; video bắt đầu ở Contact nên không nhận là bằng chứng intro lần đầu. Runtime **df908fefd182b63fa3f370ce314f9ea683e00862**, branch feature/pw15-payload-spike.

Thay chuyển trang 620ms bằng curtain riêng 900ms có tên mục đích, đứng yên trang cũ/mới bên dưới. MotionHead đăng ký pagereveal sớm trong head; giữ visibility tới finished và xử lý vùng nhãn đổi trước hydration. Menu nổi/native dialog có nhịp mở420/đóng280/stagger45; Escape/backdrop/focus dùng hành vi dialog. Mobile giữ anchor khi script chưa sẵn sàng. Magnetic tách nền12×10/chữ6×4px và fill360ms vào từ dưới/thoát lên; vùng bấm cố định. Nhãn và thời gian tiếp tục nằm ở config; font/ảnh/decor chậm hiện có giữ nguyên.

### Bằng chứng

- Local typecheck/check/check:plan/diff whitespace và static QA export build PASS.
- Browser QA actual components/snapshot: menu desktop và iframe360/768 (inner345/753, không tràn ngang); Escape/backdrop đóng và focus về launcher; menu→Home, Back→Dự án, Forward→Home; nhãn Home/Dự án; surface/content nhận transform khác nhau; fill hover; script-stripped mobile vẫn hiện navigation/SSR content.
- Đã xem curtain/nhãn Dự án trên bản QA kéo dài để quan sát frame. Đã gỡ override, xác nhận computed duration900ms và trạng thái sau điều hướng không còn active curtain/open dialog. Lỗi hydration nhãn và visibility dọn tại ready đã được tái hiện/sửa trước push.
- [CI 45643197521](https://github.com/quangson2809/son-space/actions/runs/45643197521) completed/success đúng runtime.
- Deployment **dpl_4RFuTzosfiLEop3b5thXJWe2B6vQ**, [Preview](https://son-personal-50w45dhhb-quangson2809s-projects.vercel.app/), [CMS](https://son-personal-50w45dhhb-quangson2809s-projects.vercel.app/admin), READY, target null, source GitHub đúng runtime. Clean install/schema snapshot/Next build/HTTP read-only PASS. Bảy trang thật200, tám URL mẫu/guest preview404; media/font/profile/FIDO/Facebook/LinkedIn theo bộ kiểm hiện có.
- [Receipt](../04-architecture/evidence/contact-video-motion-verification.json) giữ phạm vi/giới hạn. UI QA không nối DB; HTTP trên Next production build không thay protected deployment browser hoặc UAT.

Không thêm package/provider/schema, không ghi CMS/fixture hoặc thêm form liên hệ giả. Không đổi protection/Production. Physical touch, OS reduced-motion, browser không hỗ trợ API, editor/UAT/Web Vitals/full recovery vẫn NOT_RUN; không nhận VIS-01 hoặc cổng ra mắt Done.


## E-HOME-MOTION-14 — Intro lần đầu, chữ chạy hero và hệ nút, 25/11/2026

Sơn giao phân tích video Home mới rồi cải thiện intro lần đầu, hiệu ứng/hình dạng nút, hover tên và chữ chạy hero. [Phân tích video](../02-research/home-intro-buttons-marquee-20261125.md) phân biệt quan sát khi reload với chính sách một lần/tab của Studio; đối chiếu initLoaderHome/initScrollLetters/CSS tên từ source Dennis. Runtime **8d59a78e503c7a5896bdb1a43c224b5a282ce7da**, branch feature/pw15-payload-spike.

Intro ba lời chào1900ms, getIntroTimeline tính theo số lời chào và phối hợp nội dung bắt đầu1380ms; CSS tự mở nền, animationend/pagehide dọn trạng thái. Hero có tên chạy linear26s, bản đọc h1/giới thiệu đứng yên và vòng lặp aria-hidden. useAmbientMotion dùng chung decor/marquee nhưng có khóa pause riêng; dừng theo viewport/tab và reduced-motion. MagneticLink dùng chung CTA tab bất đối xứng/capsule/tròn, nền/chữ tách biên độ, ellipse fill lớn phủ kín, arrow SVG; hover tên trong mask giữ link Home. Không thêm package hoặc dữ kiện cá nhân.

### Bằng chứng

- Local typecheck/check/check:plan/diff whitespace và static QA export build PASS.
- Browser QA actual components/snapshot: tab mới thấy Xin chào, curtain tự kết thúc và dataset được dọn; reload cùng tab không lặp. Bản QA chậm6× được dùng để xem lời chào, source vẫn1900ms.
- Loop26s chạy; pause giữ transform đứng yên qua hai lần đọc; marquee/decor giữ lựa chọn riêng qua Dự án/Back, intro không bật lại. Khuất hero: data-visible=false và animation-play-state paused.
- Hover thương hiệu có lớp cũ/mới đổi transform/opacity; magnetic capsule/tròn có transform nền/chữ riêng và fill đủ mép. Đã quan sát tab shape cuối; bàn phím có outline3px/fill0 tức thời. Light/dark; iframe360/768 inner345/753 không tràn ngang; menu mobile mở/Escape; bản bỏ application scripts vẫn hiện SSR/nav/chữ tĩnh và ẩn pause control chưa hoạt động.
- [CI 45649072930](https://github.com/quangson2809/son-space/actions/runs/45649072930) completed/success đúng runtime. Deployment **dpl_FYGp2fJi3CuBGzfVFdMRdMtS9QYP**, [Preview](https://son-personal-2843j0vtl-quangson2809s-projects.vercel.app/), [CMS](https://son-personal-2843j0vtl-quangson2809s-projects.vercel.app/admin), READY, target null, GitHub source đúng runtime.
- Clean install/schema snapshot/Next build/HTTP read-only PASS: bảy trang thật200, tám route mẫu/guest preview404; profile/FIDO/posts/media/font/kênh liên hệ theo bộ kiểm hiện có. [Receipt](../04-architecture/evidence/home-intro-hero-verification.json) giữ kết quả và giới hạn.

Không ghi CMS/fixture, không đổi schema/provider/protection/Production. UI QA dùng snapshot, không nhận thành browser/editor trên deployment. Chưa kiểm touch thật, OS reduced-motion, tab-hidden độc lập, protected deployment browser, UAT/Web Vitals/full recovery. Các cổng ra mắt/VIS-01 giữ nguyên.


## E-FULL-HERO-15 — Hero tràn màn hình và intro khi reload, 26/11/2026

Sơn yêu cầu nghiên cứu video Dennis mới và dùng ảnh cá nhân làm hero tràn màn hình; khung đầu chỉ có tên/summary trên ảnh, nội dung giới thiệu xuống dưới. Đồng thời giữ yêu cầu bỏ nút dừng và sửa intro chưa nhìn thấy. Runtime **809ea42d457cb07431797f0975373bfc53be7e22**, branch feature/pw15-payload-spike; đã đối chiếu/tích hợp source9d55ca87 đang có để giữ hover/reveal/parallax, không ghi đè bản cập nhật đồng thời.

[Phân tích video desktop/mobile](../02-research/fullscreen-hero-20261126.md) và [sửa intro](../02-research/intro-visibility-fix-20261125.md) phân biệt quan sát với lựa chọn triển khai. Hero100svh dùng ảnh2048×1536 WebP240282byte, header overlay, tên chạy26s và headline CMS; introduction/CTA/ảnh phụ chuyển xuống studio-about. Crop desktop/mobile trong siteMedia.hero; reveal clip-path/parallax giữ lớp riêng. Intro pending chờ DOMContentLoaded + hai frame rồi mới playing; mở trực tiếp/reload Home phát, nội bộ/history dùng chuyển trang riêng. Không còn nút/state/storage pause; vẫn dừng theo viewport/tab/reduced-motion.

### Bằng chứng

- Local typecheck/source/plan/diff whitespace, check:motion10 nhánh lifecycle và Next static export actual components PASS. Cấu trúc SSR xác nhận hero chứa ảnh/tên/summary, introduction/CTA ở sau và không còn controls/cờ phiên cũ. Không nhận kiểm cấu trúc là đo bố cục.
- [CI 45742701228](https://github.com/quangson2809/son-space/actions/runs/45742701228) completed/success đúng runtime.
- Deployment **dpl_r3Lxa2c3wWZeQ13g389c9z3pjUsE**, [Preview](https://son-personal-n4ud391uh-quangson2809s-projects.vercel.app/), [CMS](https://son-personal-n4ud391uh-quangson2809s-projects.vercel.app/admin), READY, target null và GitHub SHA đúng runtime. Clean install/typecheck/guard Preview/schema snapshot/Next build/HTTP read-only PASS. Bảy trang thật200, tám URL mẫu/guest preview404; ảnh hero/ảnh phụ/FIDO/font/profile/Facebook/LinkedIn đúng bộ kiểm. Không ghi fixture hoặc CMS.
- Lượt deployment6aaac9ae build app xong nhưng HTTP assertion ảnh mới FAIL vì chỉ đọc literal src; đã sửa đọc URL Next image optimizer và đối chiếu cả hai dạng URL. Bản runtime hiện tại đã chạy lại toàn pipeline thành công; không bỏ điều kiện đúng ảnh hero.
- Browser QA đợt này **BLOCKED** bởi URL security policy của công cụ; không dùng browser/server khác đi vòng. Chưa xác nhận geometry/crop/contrast/hover/menu/keyboard/timing trên browser của bố cục mới. Kết quả browser ở E-HOME-MOTION-14 là lịch sử, không áp vào hero mới.
- [Receipt](../04-architecture/evidence/full-screen-hero-verification.json) giữ commit/deployment/CI/HTTP, lượt lỗi và giới hạn. [Hướng dẫn bảo trì](../03-design/presentation-maintenance.md) giữ vị trí thay copy/ảnh/crop/motion.

Không đổi package/provider/schema/protection/Production. Touch thật, OS reduced-motion, editor/UAT/Web Vitals/full recovery và cổng ra mắt vẫn cần bằng chứng; không tự nhận VIS-01 hoặc V1 đã nghiệm thu.


## E-HERO-SCROLL-16 — Icon giao diện và cuộn hero, 26/11/2026

Sơn yêu cầu đổi sáng/tối thành icon, giữ tóm tắt ba lĩnh vực và làm chuyển động hero/scroll mượt hơn theo Dennis. Runtime **6e97091708d633911157d461f6b4ddede6f5ab34**, branch feature/pw15-payload-spike, nền070faf51. [Phân tích](../02-research/hero-scroll-theme-20261126.md) phân biệt source tham khảo/MDN với thông số chọn cho Studio.

ThemeControl thành icon44px, giữ Tự động/Sáng/Tối và lưu lựa chọn; aria-label/title chỉ trạng thái/đích tiếp theo. Headline CMS đã đúng nguyên văn, không ghi lại DB. Hero có ba lớp ảnh/copy/name scrub đi-về; transform tách clip-path intro/track marquee. Wheel desktop giảm hệ số0,8 và nội suy theo elapsed time; idle dừng RAF, đảo hướng bỏ đích cũ. Touch/keyboard/nested scroll/form/dialog/zoom/history giữ native; reduced-motion dọn controller. Nhãn/thời gian/biên độ ở config, không thêm dependency.

### Bằng chứng

- Local typecheck/source/plan/diff whitespace và actual-component Next static export PASS. check:motion chạy lại10 nhánh intro và8 nhóm kiểm source scroll controller trong event/geometry mocks: damp/idle, đảo hướng,60/120Hz, native surfaces/modifiers, interruption, external scroll, hero reverse khung hẹp và cleanup. Đây không phải đo FPS/cảm giác trên thiết bị.
- SSR actual-component export xác nhận button SVG có nhãn, gỡ select, giữ headline đúng và ba hook scroll độc lập; không nhận là browser layout PASS.
- [CI 45750365244](https://github.com/quangson2809/son-space/actions/runs/45750365244) completed/success đúng runtime. Deployment **dpl_2dY8CKRhFoQTcq9AENbfJHTBbzVg**, [Preview](https://son-personal-cka1ji3tv-quangson2809s-projects.vercel.app/), [CMS](https://son-personal-cka1ji3tv-quangson2809s-projects.vercel.app/admin), READY, target null và GitHub SHA đúng runtime. Clean install/typecheck/guard Preview/schema snapshot/Next build/HTTP read-only PASS.
- HTTP:7 trang thật200/8 route mẫu hoặc guest preview404; icon/summary/hooks, intro policy/no pause, profile/FIDO/posts/ảnh/font/kênh liên hệ đều qua. [Receipt](../04-architecture/evidence/hero-scroll-theme-verification.json) giữ bằng chứng theo phiên bản.
- Browser vẫn **BLOCKED** theo URL security policy đã ghi ở E-FULL-HERO-15; không thử đi vòng. Chưa quan sát theme cycle/keyboard/touch/nested scroll/trackpad hoặc cảm giác cuộn đã giống Dennis. Không lấy unit/SSR/HTTP hoặc browser cũ thay kiểm trực tiếp. [Bảo trì](../03-design/presentation-maintenance.md) giữ nơi thay thông số.

Không đổi CMS/schema/provider/protection/Production. Cổng browser/editor/UAT/performance/recovery và trạng thái VIS-01/ra mắt giữ nguyên.


## E-CONTACT-INBOX-17 — Trang Kết nối, hộp thư CMS và nhịp chuyển cảnh, 26/11/2026

Sơn yêu cầu học Contact của Dennis và sidebar/chuyển trang chậm, mượt hơn. Khi làm rõ nơi nhận form, Sơn chọn **lưu yêu cầu vào hộp thư quản trị CMS**. Runtime **9deef6e488f83c84cfd6acd47e5b4c7d173606a3**, branch feature/pw15-payload-spike. [Phân tích/thiết kế](../02-research/contact-inbox-layout-20261126.md) và D-05/FR-10/UC-07 ghi lựa chọn/phạm vi.

StudioContact có nền tối, headline lớn, form01–05 và ảnh/kênh/dịch vụ thật bên cạnh; native server action lưu ContactMessages riêng. Pending chặn gửi lặp; server kiểm input/honeypot, chuẩn hóa xuống dòng và mã lượt gửi unique; lỗi giữ values và chỉ báo success sau persistence. Owner đọc/đánh dấu Đã xử lý trong native Admin. Không mở email provider hoặc tự dùng email quản trị làm kênh liên hệ.

Route1400ms, sidebar mở720/đóng560/stagger70ms, sceneEase(.77,0,.175,1); đóng giữa chừng capture transform đang hiển thị, cleanup khi dialog đóng/unmount/reduced-motion. Không thay anchor/router/history hoặc intro/hero đã có.

### Bằng chứng

- Local typecheck/check:contact/check:motion, snapshot no-diff, source/plan/diff whitespace và actual-component static export PASS. Markup có labels/required/optional/submit cùng route token. Action QA không ghi DB; không nhận snapshot là browser submit.
- Native migration **20261126_044140_contact_inbox** áp dụng bằng app role ở job riêng, thêm table/enum/index và relation nullable; RLS/revoke direct-client. Native integration kiểm lưu/read-back/replay, guest bị chặn, owner đánh dấu xử lý, email window và cleanup3 fixture; fingerprint hồ sơ, bài/phiên bản bài, dự án và tài khoản không đổi. [Job đầu](https://son-personal-bgwu0hgte-quangson2809s-projects.vercel.app/) READY, target null.
- Job hoàn chỉnh **dpl_9dFR93k9pbAiBqiRojmMCF3bzAFG**, Git source **1adaefe03b0ef4d49d2a634c2daa19d21f2867e3**, [receipt job](https://son-personal-qrwqj7fsg-quangson2809s-projects.vercel.app/), READY/target null. Source app giống runtime, chỉ chọn vercel.contact-inbox.json thay root config cho job. Native integration PASS; Next HTTP POST qua form action thật PASS: lỗi giữ input, lưu/read-back, replay không tạo trùng, guest API read/create và context giả bị từ chối; cleanup1 fixture HTTP. Chỉ xuất receipt tĩnh, không có endpoint job/migration công khai.
- Lượt HTTP trước phát hiện multipart CRLF khác LF. Đã chuẩn hóa trong parser, thêm regression và chạy lại toàn bộ job thành công; không bỏ assertion read-back. [Receipt](../04-architecture/evidence/contact-inbox-verification.json) giữ cả lượt lỗi.
- DB đọc độc lập sau job: migration có trong native history,23/23 bảng app bật RLS, inbox owner son_space_payload, fixtureMessages0. Không xóa dữ liệu thật.
- [CI 45759430990](https://github.com/quangson2809/son-space/actions/runs/45759430990) completed/success đúng runtime. Deployment **dpl_37Jc7vnNW4dmMGVPQfa5zAm79B7W**, [Preview](https://son-personal-9940wjc8p-quangson2809s-projects.vercel.app/lien-he), [hộp thư quản trị](https://son-personal-9940wjc8p-quangson2809s-projects.vercel.app/admin/collections/contact-messages), READY/target null, đúng GitHub SHA. Clean install/typecheck/guard/snapshot/Next build/HTTP read-only PASS:7 trang200/8 URL mẫu hoặc guest preview404, contact SSR và guest inbox bị chặn, các invariant cũ giữ nguyên.

Browser/Native Admin thao tác thật, mobile/keyboard/focus/timing/UAT vẫn **BLOCKED/NOT_RUN** do URL security policy hiện có; không đi vòng. Không nhận native HTTP là browser hoặc cảm giác đã được Sơn nghiệm thu. Rate window theo email là guard cơ bản, chưa nguyên tử/chống bot hoàn chỉnh. [Bảo trì](../03-design/presentation-maintenance.md) giữ field/config/job; web build thường lệ không auto migrate/fixture. Không đổi Production/provider/protection hoặc đóng cổng full recovery/ra mắt/VIS-01.


## E-LAUNCH-ORDER-18 — Đồng bộ trình tự ra mắt V1, 26/11/2026

Sơn đưa sáu bước: chốt nội dung → kiểm website/CMS → đo hiệu năng/phụ thuộc → DB/backup/restore/recovery → cấu hình Production/domain/canonical/pipeline → Sơn duyệt rồi triển khai/kiểm lại. [Readiness](v1-launch-readiness.md) giữ bảng duy nhất cùng kết quả chuyển bước và phần còn thiếu. README/current iteration trỏ về đó; không tạo Sprint hoặc nhận nội dung/UI/recovery đã được Sơn duyệt.

Đối chiếu receipt E-CONTACT-INBOX-17 phát hiện đầu trang readiness còn trỏ candidate8d59 cũ; đã sửa về runtime9deef6e4/deployment dpl_37Jc7vnNW4dmMGVPQfa5zAm79B7W. Bỏ yêu cầu chờ/gửi lại ảnh đã tích hợp; D-04 giữ review V1 cuối cùng còn mở. Các số audit/advisor/SSR và giới hạn công cụ cũ được ghi là bằng chứng lịch sử, cần kiểm lại tại bước tương ứng. Không đổi code runtime, DB, deployment, protection hoặc Production trong đợt tài liệu này.

Kiểm local check/check:plan và diff whitespace PASS; không dùng các kiểm tài liệu này thay browser/UAT hoặc quyết định D-07. Bằng chứng runtime vẫn ở E-CONTACT-INBOX-17; không phát hành một Preview mới chỉ vì đổi kế hoạch.


## E-COPY-19 — Góp ý Home và Về mình khi review V1, 26/11/2026

Theo yêu cầu Sơn, Home bỏ khối icon/nút Vẫy tay chào và phản hồi tương tác; gỡ StudioHello, React state/handler/import, CSS riêng, home.hello và motion.greeting không còn dùng. Trang Về mình đổi tiêu đề “Những điều mình quan tâm” thành “Mình có thể giúp những gì”, đặt nhãn tại sitePresentation.aboutPage.helpTitle; giữ profile.interests và nội dung CMS, không đổi schema hoặc tự thêm dịch vụ. [Bảo trì](../03-design/presentation-maintenance.md) giữ vị trí thay nhãn.

Runtime source **daf9887060051629964ab61dca838e513d6e551c**. [CI 45763022412](https://github.com/quangson2809/son-space/actions/runs/45763022412) completed/success đúng SHA: source/document links, motion/contact checks, plan/prototype, typecheck và audit theo workflow hiện có. Deployment **dpl_5sBP1oq5mFguku2m3JaDQKpTMLPL**, [Preview](https://son-personal-c1amsa3pd-quangson2809s-projects.vercel.app/), [Về mình](https://son-personal-c1amsa3pd-quangson2809s-projects.vercel.app/ve-son), READY/target null, đúng Git source. Clean install/typecheck/Preview guard/schema snapshot/Next build và read-only HTTP PASS; HTTP xác nhận Home không còn khối vẫy tay, About có tiêu đề mới, 7 trang200/8 đường dẫn mẫu hoặc guest preview404 và các invariant hiện hành còn đạt. Không có fixture hoặc ghi DB trong đợt này.

README/readiness cập nhật cùng candidate; current iteration ghi góp ý đã sửa, bước1 vẫn chờ Sơn chốt nội dung. Browser trực tiếp vẫn BLOCKED bởi giới hạn URL đã ghi ở E-CONTACT-INBOX-17; không thử đi vòng hoặc nhận CI/HTTP là UI/UAT. Không đổi Production, protection, provider, dependency hoặc cấu hình CMS.


## E-CONTENT-SPACES-20 — Ba không gian và quan hệ nhiều không gian, 26/11/2026

Sơn xác nhận một bài thuộc nhiều không gian và giao triển khai. REQ-09/FR-15, UC-11/UI-08, PW-40/T-17 và CR-20261126-SPACES nối yêu cầu với CMS/query/UI/kiểm chứng; không kích hoạt Sprint. Spaces native giữ ba giới thiệu có draft/preview/publish, Posts/Projects dùng relationship hasMany. Home/index/ba landing dùng chung template; filter/search/count/pagination thực hiện tại server, detail/back giữ context và một canonical. Slug bài/dự án cũ không đổi; nội dung chưa phân loại vẫn đọc chung.

Native migration **20261126_061532_content_spaces** thêm6 bảng/cột nullable locked relation; khởi tạo ba giới thiệu một lần, chỉ backfill quan hệ. Đã đọc bài9 về AI/tư duy/kỹ năng/tự học trước xếp phần mềm + con người; FIDO22 thuộc phần mềm; không tạo bài/dự án tài chính giả. Không sửa body/slug/ngày hoặc publish working copy cũ.

Lượt job đầu **dpl_HD32BHt7VACYi5SEms7nCjhFLYWg** phát hiện ID không gian không tồn tại lọt tới FK DB; sửa bằng native relationship filterOptions, không bỏ assertion. Lượt **dpl_7YD1D1ifr1uWdrhsAfDksQ14Gej8** xác nhận guest draft trả404; harness trước đó kỳ vọng kết quả public cho draft:true. Sửa oracle thành phải bị từ chối, đồng thời kiểm draft:false đọc public; giữ access rule. Các lượt finally dọn đúng fixture; không che lỗi hoặc ghi PASS cho lượt fail.

Job hoàn chỉnh **dpl_3JmHGb635vqTz9TcCEXBgEyTMApF**, source **6fba8256f83266878b3888f4e73ad1bfe4bf53d6**, [receipt job](https://son-personal-ciz7zxvpi-quangson2809s-projects.vercel.app/), READY/target null. Native integration PASS: save/read multi-space, search giao filter/count/pagination, reassign draft/public/republish/clear, dự án, giới thiệu riêng và guest quyền. Dọn4 fixture; transaction thử giới thiệu rollback. Fingerprint posts/versions/projects/versions/profile/versions/users/inbox không đổi. Đọc độc lập: posts[9], projects[22], postVersions2, spaceVersions3, fixture0;29/29 bảng app bật RLS,6 bảng mới owner son_space_payload và anon/authenticated không được đọc trực tiếp. [INFO no-policy](https://supabase.com/docs/guides/database/database-linter?lint=0008_rls_enabled_no_policy) phù hợp mô hình backend này, không thêm public grant để xóa thông báo.

Runtime **2dbc47a00481aeedd4f4168273ba159ac4710d82**, [CI 45769694066](https://github.com/quangson2809/son-space/actions/runs/45769694066) completed/success đúng SHA. Web **dpl_p5RtmEBSVYxfqa5izjr4KB8v1vfm**, [Preview](https://son-personal-rnsmlwgk4-quangson2809s-projects.vercel.app/khong-gian), [CMS Không gian](https://son-personal-rnsmlwgk4-quangson2809s-projects.vercel.app/admin/collections/spaces), READY/target null. Typecheck/guard/native snapshot/Next build/HTTP chỉ đọc PASS:11 trang200/8 URL mẫu hoặc guest preview404, các bộ lọc không trộn nội dung, URL context/canonical, private space preview/version và invalid query, cùng các invariant hero/theme/intro/contact cũ. [Receipt](../04-architecture/evidence/content-spaces-verification.json) giữ chi tiết, failed attempts và giới hạn.

README/readiness cùng candidate, current iteration là task hiện hành; PW-40 ở Review để Sơn kiểm. Browser/Admin UI/mobile/phím/motion/UAT còn BLOCKED/NOT_RUN vì giới hạn URL hiện có; không thử đi vòng hoặc coi HTTP là UI. Vẫn bước1, không nhận nội dung V1/restore/recovery đã được duyệt. Không đổi dependency/provider/protection/Production; web build không auto migrate/seed/fixture.


## E-PALETTE-21 — Nền trung tính và ba màu nhấn, 26/11/2026

Sơn giao cải thiện sau đánh giá kem/xanh rêu hơi hoài cổ. Theo hướng đã đưa, dùng nền sáng trung tính #f7f8fa/chữ xám than #242832, cobalt phần mềm #2a51cf, teal tài chính #00737c và cam đất con người #a94b2a, kèm giá trị dark phù hợp. Contact/sidebar/khối kết nối đổi charcoal, lớp phủ hero/bóng ảnh bỏ sắc xanh. Giữ tên không gian, aria-current và đường gạch; không dùng mỗi màu làm thông tin phân loại.

Mọi mã màu public component đưa về tokens.css; light/dark aliases dùng chung cho Tối và theo hệ thống. Space tone kế thừa accent vào link/hover/focus/nút; danh sách lọc và chi tiết có context nhận cùng data-space-tone. Input có control-line riêng, placeholder và selection rõ; nền ProjectImage theo surface. Không đổi font/ảnh/bố cục, timing/motion/controller, thư viện, CMS/schema hoặc dữ liệu.

Đo40 cặp màu nguồn: text/secondary/accent trên paper/surface, chữ nút, control boundary và Contact placeholder sau opacity. Ngưỡng4.5 cho chữ,3 cho boundary theo [W3C text contrast](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html)/[non-text](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html); kết quả so unrounded PASS, min text 4.775, boundary 3.280. Không nhận đây là kiểm trên ảnh, anti-aliasing, animation frames hoặc chứng nhận WCAG toàn site.

Runtime **aaa4f385de3047959c08b35b4e9b5b2d1d767559**, [CI 45779656544](https://github.com/quangson2809/son-space/actions/runs/45779656544) completed/success đúng SHA. Deployment **dpl_RZjJb3wwBxtj9Dym8CZEXAmu1sJD**, [Preview](https://son-personal-qv6kcm778-quangson2809s-projects.vercel.app/), READY/target null. Typecheck/guard/schema snapshot/Next CSS/build và HTTP chỉ đọc PASS:11 trang200/8 URL mẫu hoặc guest preview404, filter/context/canonical/private preview, hero/theme/intro/contact invariant đều giữ. Không chạy job schema/fixture hoặc Supabase mutation trong đợt màu. [Receipt](../04-architecture/evidence/palette-verification.json) giữ palette/các cặp số và output HTTP; [bảo trì](../03-design/presentation-maintenance.md) giữ nơi đổi token.

README/readiness cùng candidate; current iteration ghi góp ý mới, vẫn bước1 chờ Sơn review V1. Browser/mobile/phím/visual và UAT còn BLOCKED/NOT_RUN do giới hạn URL hiện có; không đi vòng hoặc dùng HTTP/kiểm màu thay browser. Không đổi protection/provider/domain/Production hoặc tự nhận các cổng ra mắt đã đạt.


## E-GOLD-22 — Bỏ xanh nước biển, dùng vàng hơi đậm, 26/11/2026

Sơn yêu cầu bỏ xanh nước biển và thay bằng vàng hơi đậm. Các token cobalt #2a51cf/#9db6ff và xanh nhạt Contact #abc0ff đã được thay: vàng mù tạt #c59b28 cho nền nút/hover/badge/stamp/selection với chữ than #171b22, vàng sẫm #886300 cho link/focus trên nền sáng và #d8b453 trên dark/Contact. Tách accent-fill khỏi foreground accent; các ngữ cảnh Finance/People giữ on-space-accent theo theme, tránh đổi sang chữ tối trên nền teal/cam đất. Màu vẫn chỉ định nghĩa tại tokens.css; không sửa CMS/data/font/ảnh/layout/timing/provider.

Đo lại40 cặp màu nguồn, toàn bộ PASS theo ngưỡng đã đặt: min text 4.665, boundary 3.280. Kiểm mã màu cobalt cũ trong CSS public không còn; gạch/link/outline dùng foreground, các nền có chữ dùng accent-fill. [Receipt](../04-architecture/evidence/gold-verification.json) giữ số chưa làm tròn và phạm vi; không nhận đây là kiểm chữ trên ảnh/animation hoặc chứng nhận WCAG đầy đủ.

Runtime **22e02a6de1ca3e457bb91c01d5aec52f1d5a50a9**, [CI 45788047818](https://github.com/quangson2809/son-space/actions/runs/45788047818) completed/success đúng SHA. Deployment **dpl_B5tZD5uqEWSLvCxHqQdd6pAcZh4W**, [Preview](https://son-personal-o73uq7m9v-quangson2809s-projects.vercel.app/), READY/target null. Typecheck/guard/schema snapshot/Next CSS/build và HTTP chỉ đọc PASS:11 trang200/8 URL mẫu hoặc guest preview404; filter/context/canonical/private preview và hero/theme/intro/contact invariant vẫn đạt. Không chạy job fixture/migration hoặc ghi DB cho thay đổi màu này.

README/readiness/current iteration cập nhật cùng candidate. E-PALETTE-21 giữ lịch sử cobalt; browser/mobile/phím/visual/UAT vẫn BLOCKED/NOT_RUN theo giới hạn URL hiện có, không đi vòng. Vẫn bước1 review V1; không đổi Production/protection hoặc tự đóng cổng ra mắt.


## E-TETRADIC-HOVER-23 — Hover nghiêng/nảy nhẹ và Tetradic vàng chủ đạo, 26/11/2026

Sơn giao thiết kế hover nút/link có rung lắc dịch chuyển nhẹ và áp dụng Tetradic, một màu chủ đạo. Nâng controller pointer hiện có, không thêm thư viện: CTA nền6×4px/nghiêng1,2°, chữ3×2px/nghiêng ngược0,4°; menu/icon/filter/link điều hướng/kênh liên hệ2,5×1,5px/nghiêng0,6°. Lò xo tắt dần theo thời gian, đổi đích từ vị trí hiện tại, không rung lặp và dừng RAF khi nghỉ. Transform chỉ ở lớp con, hit target cố định; managed CSS không nội suy thêm. Giữ native form/anchor/aria-current, reset khi focus/press/cancel/scroll/blur, không gắn pointer cho touch/reduced-motion. Menu marker tách class để không áp CSS ẩn chấm vào nhãn chữ.

Bảng nhấn theo hai họ màu bù RYB vàng–tím, cam đỏ–xanh ngọc; các sắc trầm là biến thể thiết kế, không tuyên bố bốn hex là180° theo RGB/HSL. Vàng giữ vai trò chính; tím #73509a/#bca0dc chỉ ở nét quỹ đạo và nhãn/gạch dưới Ghi chép. Teal tài chính/cam đất con người giữ nhận diện; cobalt không trở lại. tokens.css giữ giá trị, motion.pointer giữ biên độ/nhịp; [motion](../03-design/motion.md), [UI](../03-design/ui-and-design-system.md) và [bảo trì](../03-design/presentation-maintenance.md) giữ chi tiết/căn cứ.

Local typecheck/check/check:plan/check:motion và diff whitespace PASS. Motion kiểm intro10 nhánh, scroll/hero và pointer controller thật trong mock sự kiện/geometry: entry/exit/đảo hướng, fill interruption,60/120Hz, vùng bấm đứng yên, touch/drag/disabled, ngắt bằng focus/press/cancel/scroll/blur, cleanup và ảnh/label dự án. Không nhận mock là browser feel. Đo lại44 cặp màu, PASS theo ngưỡng4.5 chữ/3 boundary, min chữ4.665 và boundary3.280; không thay full accessibility audit.

Runtime **ccaa8ad3bf5d04995d62589df8dd17472e3a6418**, [CI45792595196](https://github.com/quangson2809/son-space/actions/runs/45792595196) completed/success đúng SHA. Deployment **dpl_BXe4vp6iywKiKtK5Zcz2Zo8pWhkD**, [Preview](https://son-personal-7w8avcnai-quangson2809s-projects.vercel.app/), READY/target null. Vercel typecheck/Preview guard/schema snapshot/Next build/HTTP chỉ đọc PASS:11 trang200 và8 URL mẫu/guest preview404, filter/context/canonical/private preview và invariant intro/hero/theme/contact. [Receipt](../04-architecture/evidence/tetradic-hover-verification.json) giữ output theo phiên bản.

Không sửa CMS/schema/nội dung, dependency/provider/protection/domain/Production và không chạy fixture DB. README/readiness cùng candidate; vẫn bước1 chờ Sơn review V1. Browser rendering/hover feel/mobile/phím/UAT vẫn BLOCKED/NOT_RUN do URL policy hiện có, không thử đường vòng. Source/HTTP/kiểm màu không thay UI; VIS-01 Forecast và các cổng hiệu năng/restore/recovery/ra mắt vẫn mở. E-GOLD-22 là lịch sử trước đợt này.

## E-LEAVES-RESOURCES-21 — nền lá và thẻ bài/video26/11

Sơn yêu cầu nghiên cứu nền lá rơi theo gió và áp dụng cách trình bày tài nguyên Wecommit. [Phân tích/cách bảo trì](../02-research/falling-leaves-resources-20261126.md) ghi quan sát desktop trực tiếp, cấu hình thiết kế, mapping với ba Không gian và giới hạn dữ liệu. Baseline tree tương ứng feature/pw15-payload-spike6552ec6704e78aa0affeb11c59c18b9eaa2cb36b; giữ palette/hover mới.

- Đã triển khai Canvas24/12 lá, gió chung/tumble/mặt sau/gân, wrap ngoài khung, delta cap, DPR cap/30fps, mask giảm lá giữa nội dung, reduced-motion/visibility/cleanup. Không có lá trong body bài/editor/form/private preview.
- Thẻ bài nổi bật/lưới dùng chung Home/danh sách/Không gian; thanh nhảy mục, search/filter/pagination giữ luồng cũ. Hình bìa SVG trang trí, không thêm ảnh hoặc bài mẫu vào CMS.
- Video nhận từ link/autolink YouTube trong bài published theo bộ kết quả/trang; loại URL lạ/trùng, chỉ tạo iframe sau click, có nguồn/bài đi cùng; body không được gửi trong summary. Không sửa schema/access/DB/dependency.
- Local typecheck, check, check:plan, check:motion, check:resources PASS. Next static export component thật tại QA cô lập PASS; snapshot một bài thật được giữ, bản nhiều thẻ/video được gắn nhãn thử và không đưa vào runtime. Đây là build/SSR, không phải browser.
- Browser tham chiếu Wecommit đã quan sát được thẻ nổi bật, lưới, thanh bám cuộn và widget video. Browser Preview bị đăng nhập Vercel; auto-review từ chối web_fetch_vercel_url do tạo/reuse share link. Không mở protection hoặc dùng route khác để vượt từ chối. Local browser không kết nối được server thử và bị policy từ chối quan sát trang lỗi; không tiếp tục thử đường vòng.
- Browser UI mới/mobile/phím/reduced-motion/video playback/FPS/UAT: BLOCKED/NOT_RUN, không nhận nghiệm thu. CI và Preview mới chỉ bổ sung khi có kết quả thật; Production vẫn chưa phát hành.


Bản cuối E-LEAVES-RESOURCES-21: runtime **a7e025f48fe0dee2eacc40123eccbfceb5b68c47**. [CI45799771635](https://github.com/quangson2809/son-space/actions/runs/45799771635) completed/success. Deployment **dpl_EmaKibWMBUNx6Xb7hQQBJTnkoHw1**, [Preview](https://son-personal-b9g22n3ac-quangson2809s-projects.vercel.app/), READY/target null, Git SHA đúng runtime. Clean install/typecheck/schema snapshot/Next build/HTTP read-only PASS:11 trang public200 và8 route mẫu/private404; kiểm bổ sung resource layout, thanh mục, canvas trang chủ/danh sách, không iframe trước click và không canvas ở bài chi tiết đều PASS. [Receipt](../04-architecture/evidence/leaves-resources-verification.json) giữ phạm vi/giới hạn.

SSR của QA export phát hiện canvas chưa hiện khi URL có dấu / cuối; đã chuẩn hóa pathname và chạy lại build/SSR PASS cho một bài thật và fixture sáu thẻ. Fixture video chưa có iframe trước click; chưa kiểm click/phát trong browser. Người dùng được hỏi riêng về quyền tạo liên kết truy cập Preview tạm thời; chưa có trả lời thì giữ nguyên protection. Browser/mobile/performance/UAT vẫn chưa được nghiệm thu. Source/tài liệu lưu GitHub; chưa merge Draft PR3 hoặc phát hành Production.


## E-MEDIA-READING-26 —26/11/2026

Theo yêu cầu mới, video API được hoãn; PR4 đóng và deployment dpl_4xavmczVSMYUcn6KP95kJqHhj7Nu bị hủy trước migration. DB được kiểm vẫn chỉ có bốn native migrations cũ, không có Videos.

Source Media dùng Supabase Storage + adapter chính thức đã được Sơn đồng ý; ảnh private đến lúc nội dung publish, Posts có ảnh bìa; Article/ResourceCards áp dụng nhịp đọc và ảnh CMS theo Wecommit. Chi tiết tại [thiết kế](../02-research/media-reading-20261126.md).

Local PASS: npm run typecheck, npm run check, npm run check:resources, native schema snapshot và Next16.4.6 Turbopack build. Audit --audit-level=high exit0: còn5 moderate kế thừa toolchain Drizzle/esbuild, không high/critical. Native migration/access/publish PASS ở job Preview dpl_2EZXqvJpD6TfAvLYkXMH9jR8Eijg: ảnh nháp private, publish mở đúng ảnh body/cover, nháp sau đó giữ ảnh public cũ; rollback fixture và fingerprint nguyên vẹn. DB xác nhận không còn fixture, không có bảng Videos.

Runtime **06d17ea1081b967f74af9f3deff585e57c02100e** tại [Preview](https://son-personal-aisx75v3r-quangson2809s-projects.vercel.app) và [CMS](https://son-personal-aisx75v3r-quangson2809s-projects.vercel.app/admin), deployment dpl_Gh7huj5KSfkbRv6BMffisAmR5unE READY. Native schema snapshot, build và read-only HTTP/SSR trên nội dung thật PASS; CI run45845455074 success cho đúng runtime commit. SSR fixture riêng PASS mục lục/điểm neo và heading tag an toàn; không coi là visual browser.

Browser Preview bị chặn ở đăng nhập Vercel, không đổi protection/share link. Live upload còn BLOCKED: hai khóa S3 chưa có trong Preview; bucket chưa được tạo vì chưa có credential. Chưa nhận upload file thật/editor/mobile/UAT PASS. [Receipt](../04-architecture/evidence/media-reading-verification.json) giữ trạng thái; [PR5](https://github.com/quangson2809/son-space/pull/5) giữ Draft, chưa merge hoặc phát hành Production.


## E-LEAVES-LAYER-27 — Lá nằm sau nội dung, 27/11/2026

Sơn báo lá vàng che ảnh/chữ và giao sửa theo phương án đã trao đổi. Body frontend có ngữ cảnh xếp lớp riêng, canvas ở lớp 0 và wrapper nội dung ở lớp 1. Mặt nạ loại hoàn toàn vùng giữa theo site-width/site-gutter; lá chỉ hiện ở hai lề với mép chuyển tiếp 8px nằm trong lề. Mobile dùng lề 20px và giảm 12 xuống 8 lá; giữ 24 lá desktop, bảng màu, gió, tốc độ, pointer-events:none, reduced-motion và dừng khi tab ẩn. Chi tiết tại [motion](../03-design/motion.md).

Runtime **8e1f4a5aad90624040facb433c54747a8ca6d708**, [CI 45934823589](https://github.com/quangson2809/son-space/actions/runs/45934823589) completed/success đúng SHA: cả hai job nguồn/liên kết/motion/resources/contact/plan/prototype và typecheck/audit đều qua. Deployment **dpl_4qLQNpbzgSBXhaVp4gyiGQb5nsa6**, [Preview](https://son-personal-qcwykhk0n-quangson2809s-projects.vercel.app/), READY/target null, Git SHA đúng runtime. Vercel clean install/typecheck/Preview guard/schema snapshot/Next build và HTTP chỉ đọc PASS: 11 trang public 200, 8 URL mẫu/private 404; invariant intro/hero/theme/contact và phân loại nội dung hiện hành vẫn đạt. Không chạy fixture, migration hoặc ghi dữ liệu cho bản sửa lá.

Chỉ đổi CSS, một class body và số lá mobile; không đổi CMS, dependency, cấu hình storage, protection hoặc Production. Phiên này không có executor/browser khả dụng; browser Preview trước đó dừng ở đăng nhập Vercel. Cuộn/hover/menu/theme/mobile và đánh giá trực quan còn NOT_RUN, không nhận CI/build/HTTP là nghiệm thu UI. PR5 giữ Draft vì hạng mục upload ảnh trước đó vẫn chờ khóa S3 như E-MEDIA-READING-26. Bản ghi bằng chứng chỉ đổi tài liệu; Preview ở trên giữ runtime SHA đã kiểm.


## E-LEAVES-FULL-28 — Lá đi khắp nền trang công khai, 28/11/2026

Sơn làm rõ muốn lá phía sau chữ và các phần tử trên các trang công khai, thay giới hạn hai lề của E-LEAVES-LAYER-27. Nguồn kiểm tại feature/media-reading **640583a9acdef7d91fe90c0618b88129de77a0ef**; khôi phục riêng 294 blob, đối chiếu SHA từng blob và root tree trước sửa, giữ nguyên hai workspace cũ có thay đổi. Nguyên nhân trong source: whitelist chỉ Home/danh sách bài/Không gian; mask xóa toàn bộ vùng giữa; section Không gian có nền đặc. Không dùng giả định bố cục quá sát để tự tăng khoảng cách.

Bỏ mask, giữ canvas lớp 0/nội dung lớp 1 và pointer-events:none; opacity .28 desktop/.2 mobile, vẫn 24/8 lá và cùng màu/gió/tốc độ. Bật mọi route frontend công khai gồm bài/dự án chi tiết, Về Sơn và Liên hệ; loại /xem-truoc cùng đường con. Admin dùng layout riêng. Bỏ nền đặc của section Không gian, giữ bề mặt ảnh/hero/thẻ/control và khối kết nối tối. [Motion](../03-design/motion.md) ghi thiết kế hiện hành; không thay spacing, CMS/schema/storage/dependency hoặc Production/protection.

Runtime **2dbf6509f96d09e5957ac4280c94a56a67237846**, [CI 46113881897](https://github.com/quangson2809/son-space/actions/runs/46113881897) completed/success đúng SHA. Local Node 24.22.3: typecheck, check nguồn/liên kết (489 doc links), check:motion, check:resources và git diff --check PASS; kiểm lại typecheck/cú pháp script sau cập nhật oracle HTTP PASS. Deployment **dpl_A2BPde4NDs1Q8duTsWnyeiVSaEKm**, [Preview](https://son-personal-igvjaqkca-quangson2809s-projects.vercel.app/), READY/target null và Git SHA khớp. Vercel typecheck/guard/schema snapshot/Next build/HTTP chỉ đọc PASS: 11 trang public 200, 8 URL mẫu/private 404. Oracle HTTP mới kiểm canvas trên cả 11 trang public và không có canvas trong preview Không gian; thay điều kiện cũ cấm canvas ở bài chi tiết theo yêu cầu mới, không bỏ kiểm quyền/dữ liệu.

Browser trực quan vẫn BLOCKED/NOT_RUN: Playwright local không khởi động được do /usr/bin/chromium là launcher nhưng thiếu /usr/lib/chromium/chromium; fixture cô lập chưa được browser chạy và không đưa vào runtime/Git. Cloud browser mở đúng Preview /ve-son nhưng chuyển sang Login – Vercel, chưa xem được nội dung site. Không mở protection, tạo share link hoặc nhận desktop/mobile/reduced-motion/hover/menu/FPS đã PASS từ source/HTTP. Không chạy fixture/migration/ghi DB trong đợt này; PR5 giữ Draft vì upload Media trước đó vẫn chờ khóa S3. Commit bằng chứng chỉ đổi tài liệu, Preview giữ runtime SHA ở trên.


## E-HOME-PERF-28 — Bước 3: đo và tối ưu trang chủ, 28/11/2026

Sơn giao bước3, đặc biệt kiểm tốc độ Home. Đọc lại rules/source/candidate tại 237f41f06298cba304af448caf82fb4899f9e306; root tree local khớp1124684a77175e807dc50ec5d64f7a4edfb11945. [Báo cáo](../04-architecture/home-performance-20261128.md), [mẫu số đo](../04-architecture/evidence/home-performance-20261128.json) và [audit](../04-architecture/evidence/dependency-audit-20261128.json) giữ điều kiện, số liệu và giới hạn.

Job baseline **dpl_F6bYDPWEnSpkVp6ynR5N7t5o7LXx**, job tối ưu **dpl_A87qWEsqwCDCQmkpN8Y95wJFahdq** và lặp **dpl_Bytj9Trse5BH9Bp9eCfKKabhxmXr** đều hoàn tất. Next production server trên máy build, loopback HTTP dùng DB Preview: mỗi route một lần đầu process và5 warm tuần tự. Home trung vị warm1148.4ms →904.7/877.9ms; lần đầu4319.1ms →3558.2/3500.4ms. Route bài viết đối chiếu908ms →895.4/864.5ms cho thấy có nhiễu môi trường. Home giảm khoảng21–24% ở warm trong các lượt này; không quy thành cải thiện cùng tỷ lệ trên mạng/thiết bị thật. Hai log JSON đầu bị Vercel cắt; chỉ khôi phục object home/posts đầy đủ, không dựng phần còn thiếu. Sửa harness chia dòng log; lượt lặp giữ đầy đủ route/asset/image.

Sửa Home đọc profile depth0 thay populate dự án chỉ để lấy ID, và bắt đầu lấy dự án ngay khi profile sẵn sàng, đồng thời với posts/spaces. Default depth1 vẫn giữ cho nơi cần nội dung/ảnh. Không thêm persistent cache/TTL, thay quyền/draft/publish, schema, package, nội dung hoặc intro/lá/hover. Intro cấu hình1900ms giữ nguyên. Job đo có guard Preview/DB và cờ riêng, không tự chạy trong pipeline web thường lệ; root vercel.json của nhánh không đổi. Không chạy fixture/migration hoặc ghi DB.

Runtime **0b211c631e7872dc58480be5a28e57e47f013550**, [CI46116164859](https://github.com/quangson2809/son-space/actions/runs/46116164859) completed/success đúng SHA. Local typecheck/check/check:resources/check:plan/node --check/diff whitespace PASS. Deployment web **dpl_9kHphk7uRN1Vx2W8TVDmRixuZRDD**, [Preview](https://son-personal-9r6lpbc8s-quangson2809s-projects.vercel.app/), READY/target null, Git SHA khớp. Vercel typecheck/guard/schema snapshot/Next build và HTTP chỉ đọc PASS:11 trang200,8 URL mẫu/private404, FIDO22 và invariant nội dung/ảnh/motion/Không gian/quyền vẫn đạt. Asset lượt đủ: JS gzip tính192006 bytes, CSS gzip14873 bytes, hero WebP640px32138 bytes/1920px125174 bytes; chưa dùng các tổng này làm số tải browser hoặc chứng minh cần chia bundle/thay ảnh.

npm audit hiện0 high/critical và5 moderate cùng advisory esbuild serve trong chuỗi Drizzle; npm không có safe fix, core-utils pin~0.18.20. Module được kiểm chỉ dùng transform/transformSync, không thấy serve; không nhận toàn bộ reachability an toàn hoặc đã vá. Giữ lockfile/override happy-dom cũ và CI chặn high/critical, không ép dependency khác API hoặc nâng major không liên quan. Có ghi các bản registry mới ở receipt, không coi mọi outdated là lỗi.

Browser/Lighthouse/LCP/INP/CLS/mobile/FPS: BLOCKED/NOT_RUN. Local Chromium thiếu binary; tải bản chính thức qua Playwright trả403, không đổi TLS/network để đi vòng. Cloud Preview hiện đã biết yêu cầu đăng nhập Vercel; không tạo share link hoặc đổi protection. README/readiness/current iteration trỏ candidate và cập nhật phần bước3 đã có bằng chứng; không tự đóng cổng browser performance, bước1/2/4–6, kích hoạt Sprint, merge PR hoặc phát hành Production. Commit bằng chứng/harness sau runtime không đổi mã ứng dụng đã deploy.


## E-CMS-IMAGES-28 — Kho ảnh, chèn ảnh và tải CMS, 28/11/2026

Sơn báo không lưu ảnh vào thư viện, không chèn ảnh vào bài và CMS chậm. Kiểm tại 56db6da3322d259a34d93b4ad2e69bd96b2606f6: Supabase healthy,0 bucket/0 object/0 Media; Vercel Preview chưa có hai khóa SUPABASE_S3_ACCESS_KEY_ID/SUPABASE_S3_SECRET_ACCESS_KEY. Native UploadFeature đã có trong editor mặc định; FixedToolbar chưa được bật. [Chẩn đoán và bước cấu hình](../04-architecture/cms-images-20261128.md), [receipt](../04-architecture/evidence/cms-images-20261128.json) giữ số đo và trạng thái BLOCKED, không nhận upload đã hoàn tất.

Thêm FixedToolbarFeature chính thức, giữ defaultFeatures/UploadFeature và tái sinh import map; thư viện có mô tả rõ kho chưa sẵn sàng. Không thay schema/dependency/provider, giới hạn4MiB, quyền nháp/public hoặc renderer. Cấu hình một region sin1 cho candidate Preview, gần DB Singapore thay iad1; không nâng gói hoặc sửa Production/project protection. Không dùng số loopback để tuyên bố tốc độ sau chuyển region.

Job **dpl_3smbWe1Jeuy3cLJXjwPV5bYkw4BH**, source **7ea5613c3a2c9128ab0ba89ead810c43bbc1ab17**: đăng nhập owner hiện có qua API native thành công, kho ảnh và form tạo bài200; POST multipart PNG tới Media trả503 sau721.9ms với thông báo thiếu kết nối. Login page2406ms, native login2002ms; thư viện1646–1923ms, form tạo bài978–1074ms trong máy build. Job gọi logout phiên kiểm tra, không reset owner hoặc đăng xuất toàn bộ; không chỉnh/publish nội dung. SQL sau job vẫn0 Media/object/bucket. Không nhận guard503 đúng là upload PASS.

Source editor **e6551fb4b2fdc1174680a490daf9bb3045056d9b**, [CI46141227495](https://github.com/quangson2809/son-space/actions/runs/46141227495) success; source vùng **c9b3e3b1c9b82951ce43ecb809254b03cb802833**, [CI46141355267](https://github.com/quangson2809/son-space/actions/runs/46141355267) success. Local import map generation/typecheck/check/check:resources/node --check/diff whitespace PASS. Web **dpl_EYerNeD7SbX8TB245MF5nm3oiTyW**, [CMS](https://son-personal-jc8v44kf2-quangson2809s-projects.vercel.app/admin), READY/target null/regions[sin1], Git SHA khớp c9b3e3b1c9b82951ce43ecb809254b03cb802833. Typecheck/Preview guard/native schema snapshot/Next build/read-only HTTP PASS:11 trang200,8 URL mẫu/private404 và invariant nội dung/motion/quyền.

Upload bytes vào Storage, chèn ảnh thật trong editor, lưu/mở lại/publish và tốc độ browser sau chuyển vùng còn BLOCKED/NOT_RUN. Đã hỏi Sơn URL CMS đang dùng và yêu cầu cấp hai khóa qua Vercel Preview, không gửi key trong chat. Sau khi có khóa: xác nhận metadata, redeploy nhận env mới, chạy job Media riêng để kiểm/tạo bucket private/upload/read-back/dọn fixture và kiểm luồng bài. Không tự chuyển private bucket sang public, bỏ auth, tạo provider/DB hoặc ghi metadata Storage bằng SQL để vượt thiếu credential. PR giữ Draft, không merge/Production.


## E-CMS-IMAGES-30 — Đã nhận khóa, S3 từ chối chữ ký, 30/11/2026

Sơn báo đã thêm cấu hình và giao tiếp tục. Metadata xác nhận hai biến SUPABASE_S3_ACCESS_KEY_ID/SUPABASE_S3_SECRET_ACCESS_KEY là sensitive/Preview; không đọc giá trị. [Báo cáo](../04-architecture/cms-images-20261130.md), [receipt](../04-architecture/evidence/cms-images-20261130.json) giữ bằng chứng.

Web **400e2cb6d733b0698a5e0f239a3b95e4f105fa3f**, [CI46393749717](https://github.com/quangson2809/son-space/actions/runs/46393749717) success; **dpl_B4P5E9Mb61igV1E2LFpK3S8pTZqF** READY, target null, region sin1, SHA khớp. [Website](https://son-personal-dkpusfnqk-quangson2809s-projects.vercel.app/) · [CMS](https://son-personal-dkpusfnqk-quangson2809s-projects.vercel.app/admin). Typecheck/Preview guard/schema snapshot/Next build/read-only HTTP qua11 trang200 và8 URL mẫu/private404. Không đổi mã ứng dụng hoặc schema trong lượt30/11.

Chuẩn bị harness native ảnh/bài trong transaction rollback, chỉ dọn S3 file có UUID của lần chạy; không dùng mật khẩu/phiên owner hoặc commit bài thử public. Source harness **400e2cb6d733b0698a5e0f239a3b95e4f105fa3f**, [CI46393749717](https://github.com/quangson2809/son-space/actions/runs/46393749717) success. Job đầu dpl_CSEph6QfTFLvg28BaJRhsbFvPaA3 dừng ở kết nối; bổ sung chẩn đoán stage/status an toàn, job **461af37d8be27e42bd245b2e02bdf9a3e46aa1f9 / dpl_7SnHSLB8jUFMFV3CbPxx19JKFAwh** ERROR tại **S3 HeadBucket403**, qua typecheck/guard/schema snapshot và kiểm RLS trước đó. Log Storage09:45–09:51 UTC ghi **SignatureDoesNotMatch**. Không lấy authorization header/secret hoặc diễn giải đây là upload PASS.

Truy vấn độc lập:0 bucket/object/Media/post fixture. Job dừng trước tạo bucket và transaction nên chưa ghi ảnh/bài; quyền bảng Media không đổi. Health advisor0 lint. Upload bytes, body/cover lưu/mở lại, publish và quyền ảnh thật còn BLOCKED; browser/editor/mobile/file delivery/ảnh website và tốc độ browser còn NOT_RUN. Đã yêu cầu Sơn thay cả cặp S3 cùng dự án qua Vercel Preview, không dùng anon/service_role, không gửi key trong chat; khi có mới redeploy và kiểm tiếp. Root web build vẫn chỉ đọc; không đổi protection/share link/Production hoặc đóng cổng ra mắt. PR5 giữ Draft.

Sơn tiếp tục xác nhận đã Save cả hai tại Vercel Preview và gửi ảnh đúng tên/phạm vi. Retry dpl_4QvMuSYvn7nDKcQJAadJBVu5kjzn vẫn HeadBucket403; metadata updatedAt chưa đổi nhưng không suy điều đó thành kết luận Sơn chưa lưu. Chẩn đoán chỉ đọc **0836155e152bf8ecb98f670c49f0eb3a1ed907be / dpl_72iyWiqHmVjvR34nqY74pL5tknM8** xác nhận boolean định dạng không có whitespace/quote/assignment/non-ASCII/app-key pattern phổ biến, hai giá trị khác nhau; ListBuckets qua cả hai hostname chính thức đều403 SignatureDoesNotMatch. Không có secret/độ dài/hash/header trong log, không ghi DB/bucket/file, không tự thay SDK hoặc provider. Kết nối vẫn BLOCKED; cần đối chiếu cặp S3 gốc đúng dự án.


## E-REF-01 — Khởi động refactor kiến trúc toàn dự án, 04/12/2026

Sơn giao tái cấu trúc toàn dự án với mục tiêu giảm ròng tối thiểu 30% LOC, loại bỏ trùng lặp và giữ nguyên UI/UX cùng API contracts. Công việc được theo dõi tại [PW-41](product-backlog.md), chiến lược/phase gates tại [refactor program](../04-architecture/refactor-program.md). Thực hiện trên `refactor/project-architecture`, không sửa `main` hoặc Production.

Baseline source `c456b6fdbe2c7de1efca4b1389407a1c6a58e6c2`: Git tree có 304 tracked files; phép đo code/config ghi nhận 159 files, 7.124 LOC. Nhóm runtime 3.092; scripts/test/ops 2.056; config/CI 247; prototype 257; migrations 759; generated 713. Target cuối không quá 4.986 LOC. Năm hotspot và quy ước đếm nằm trong baseline report/refactor program.

Branch head khi bắt đầu `7634f1527817d4fcd5528cfcb4850328577805c9`; compare với `main`: ahead 2, behind 0. Diff lúc này chỉ gồm baseline report, LOC/visual-regression tooling và CI; chưa có thay đổi runtime. Candidate tree trong CI [#47288527371](https://github.com/quangson2809/son-space/actions/runs/47288527371) có 308 tracked files, 161 code/config files và 7.350 LOC; tăng 226 LOC do hai script tooling (+203) và application config/CI (+23), không phải runtime refactor.

CI run #47288527371 completed/success, hai jobs đều PASS: clean install, source/document checks, motion, resources, contact, plan, prototype checks/build, TypeScript typecheck và dependency audit ngưỡng high/critical. Log hiện có npm `install-scripts` warning cho esbuild 0.18.20/0.25.12/0.28.2 và Node `ExperimentalWarning: stripTypeScriptTypes`; không có lint script riêng trong package.json.

Preview baseline exact SHA đã qua Next production compile, schema snapshot và read-only HTTP verification theo [baseline report](../04-architecture/refactor-baseline-20261130.md). Không promote Production.

Browser snapshot/desktop/mobile/keyboard/reduced-motion: BLOCKED/NOT_RUN do Preview protection và không có browser session được cấp quyền. Fixture write suites chưa chạy lại trên exact baseline SHA; cần xác minh guard, transaction rollback và cleanup trước khi chạy. Không đổi protection hoặc dùng dữ liệu CMS thật để tạo fixture.

Trong đợt ghi nhận này không thay runtime, schema, dữ liệu, Vercel configuration hoặc Production. Dependency security patch chỉ pin DOMPurify 3.5.0 và cập nhật lockfile; không thêm package. Workflow đã đo baseline/candidate trong cùng CI run.


CI đối chiếu baseline/candidate [#47288527371](https://github.com/quangson2809/son-space/actions/runs/47288527371) completed/success, cả hai jobs PASS. Run dùng full Git history và cùng `measure-refactor-loc.mjs` trên baseline `c456b6f` và candidate merge tree `9def391`: baseline 304 tracked/159 counted/7.124 LOC/6.786 nonblank; candidate 308 tracked/161 counted/7.350 LOC/6.995 nonblank. Delta: runtime 0; scripts +203; config/CI +23; prototype/migrations/generated 0. Target vẫn <=4.986 LOC.

### Dependency audit finding — DOMPurify

CI run [#47287875073](https://github.com/quangson2809/son-space/actions/runs/47287875073) phát hiện High advisory mới trong `dompurify@3.4.17`, được kéo theo từ `monaco-editor@0.58.0` qua Payload UI. GitHub Advisory Database xác nhận phiên bản bị ảnh hưởng là <3.5.0, patched version 3.5.0: [GHSA-hrxw-jjj6-2g2j](https://github.com/advisories/GHSA-hrxw-jjj6-2g2j). Advisory moderate trước đó có patched version 3.4.18: [GHSA-qm7q-q8h9-jg8q](https://github.com/advisories/GHSA-qm7q-q8h9-jg8q).

Đã thêm override `dompurify: 3.5.0` và cập nhật lockfile trong commit `b9e7a74199214d1e879d4456c8c7943fb2809328`; không thêm package. CI [#47288527371](https://github.com/quangson2809/son-space/actions/runs/47288527371) xác nhận clean `npm ci`, TypeScript typecheck và `npm audit --audit-level=high` PASS; còn 5 moderate, 0 high, 0 critical. Override/lockfile là security patch riêng, không phải runtime refactor.


### E-REF-02 — Khóa API/Preview integration behavior, 04/12/2026

- Candidate commit \`24268f2d9b78cdce85836b35669517e8de38ee05\` bổ sung assertion cho private space preview và ID route không hợp lệ trong \`scripts/http-smoke.ts\`; root Preview build chỉ chạy sau \`require-preview.ts\` guard, schema snapshot và typecheck.
- [GitHub Actions #47289232203](https://github.com/quangson2809/son-space/actions/runs/47289232203): cả hai jobs PASS, gồm clean \`npm ci\`, typecheck, audit high/critical, source, motion, resources, contact, plan, prototype checks/build và phép đo LOC paired.
- [Vercel Preview dpl_8FdcUWYYogWzvSAeWpLFhn8XSMFE](https://vercel.com/quangson2809s-projects/son-personal-web/8FdcUWYYogWzvSAeWpLFhn8XSMFE), SHA khớp candidate, READY/target null. Build: typecheck, Preview guard, schema snapshot no-diff, Next production compile và read-only HTTP PASS.
- Native Payload integration PASS: application-role/TLS, private bootstrap, login, draft save/reopen, published revision isolation, republish, article JSON export/restore và privacy. \`existing-articles-and-versions-unchanged\`, \`fixturesRemoved: true\`.
- HTTP fixture suite PASS: registration denied, login cookie, create draft, owner-only article/project/space previews, published page/share metadata/canonical, guest versions/write denied, invalid session, duplicate slug, incomplete publish, search/projection/context forgery, malformed URL/invalid preview IDs. \`fixturesRemoved: true\`.
- Existing content/data fingerprint unchanged. Không chạy browser/editor UAT, full database/media backup/restore hoặc Production release.
- Paired LOC CI: baseline 7.124; candidate merge tree 7.364; delta +240 (runtime 0, scripts +215, config/CI +25). Đây là test/tooling overhead, không phải runtime refactor.


## E-REF-04 — Hợp nhất Preview data fingerprint, 07/12/2026

- Branch: `refactor/project-architecture`; code commit [5836251](https://github.com/quangson2809/son-space/commit/58362511a8d5281b64230498ec8f22aca8f4e477).
- Xác định năm Preview integration/job scripts lặp thuật toán fingerprint bảng dữ liệu để kiểm chứng fixture không làm thay đổi dữ liệu có sẵn.
- Tạo `scripts/preview-fingerprint.ts` với allowlist tên bảng tĩnh và dùng chung ở `integration-smoke.ts`, `v1-integration.ts`, `contact-inbox-job.ts`, `content-spaces-job.ts`, `media-preview-job.ts`.
- Net diff: **-8 LOC**. Giữ nguyên phạm vi bảng theo từng job, thời điểm baseline/after, cleanup/rollback và assertion bảo toàn dữ liệu. Không thay đổi runtime/API/CMS schema.
- GitHub Actions [#47849565040](https://github.com/quangson2809/son-space/actions/runs/47849565040): SUCCESS, cả hai jobs PASS; typecheck, source, motion, resource/media, contact, plan, prototype và high/critical dependency gate PASS.
- Paired LOC merge tree `a88afdb`: baseline 7.124; candidate 7.365; delta +241. Scripts 2.056 → 2.263 (+207), runtime +9, config/CI +25. Target <=4.986, còn cần giảm ròng 2.379 LOC.
- Vercel Preview deployment exact SHA: `dpl_7fjQVQUgUabj2FpcyGZSAS8uK5nT` **READY**; [Preview](https://son-personal-63l08uibb-quangson2809s-projects.vercel.app). Next production build, schema snapshot, read-only HTTP/SSR (18 route checks), native PW-15 integration (14 assertions) và HTTP fixture suite (17 assertions) đều PASS; `fixturesRemoved: true`. Preview không phải Production.
- Browser visual comparison/editor UAT chưa chạy. Không merge PR, không sửa main/Production, không thay migration hoặc CMS content.

## E-REF-05 — Xóa CSS duplicate đã chứng minh tương đương, 07/12/2026

- Branch: `refactor/project-architecture`; commit [6681501](https://github.com/quangson2809/son-space/commit/66815015b2fb3ebe4c0cf02884384033d4f8c925).
- File: `src/app/(frontend)/reading.css`.
- Xóa hai dòng media reduced-motion trùng và một declaration mobile trùng base. Rule tương đương còn lại giữ nguyên computed result; không thay đổi UI/DOM/breakpoint.
- Net: **-2 LOC**, -171 bytes.
- CI [#47851288326](https://github.com/quangson2809/son-space/actions/runs/47851288326): SUCCESS, hai jobs PASS.
- Paired merge-tree: 7.363 LOC, baseline 7.124, delta +239; mục tiêu 4.986, còn 2.377 LOC.
- Vercel Preview exact commit `6681501` đang BUILDING tại thời điểm ghi nhận; chưa tuyên bố READY. Preview exact code commit trước đó `5836251` đã READY với Next build, schema snapshot, 18 HTTP/SSR route checks, 14 native Payload assertions và 17 HTTP fixture assertions PASS.
- Không sửa Production, không merge PR, không xóa test/fixture/migration/generated code.