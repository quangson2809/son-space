# Tiến độ refactor kiến trúc — cập nhật 07/12/2026

> **Trạng thái:** Phase 3 COMPLETE; Phase 6 đã xử lý hai lát trùng lặp an toàn: Preview fingerprint (-8 LOC) và exact CSS duplicates (-2 LOC). CI #47851288326 PASS. Candidate paired gần nhất 7.363 LOC (+239 so baseline); North Star chưa đạt. Browser baseline vẫn BLOCKED cho các thay đổi UI/CSS tiếp theo.
> **Repository:** `quangson2809/son-space`
> **Branch:** `refactor/project-architecture`
> **Latest code HEAD:** `66815015b2fb3ebe4c0cf02884384033d4f8c925` (`refactor(styles): remove exact duplicate responsive rules`); **latest docs HEAD before this update:** `546a7b0705c754938d434fccd63333818512725b`; previous code slice: `58362511a8d5281b64230498ec8f22aca8f4e477`; previous runtime candidate: `97ab7b492122434e46979d5ae0b6b3a651bfc3f5`
> **Baseline:** `c456b6fdbe2c7de1efca4b1389407a1c6a58e6c2`
> **PR:** [#6 — Draft](https://github.com/quangson2809/son-space/pull/6)

## 1. Trạng thái Git và CI

- Branch HEAD khi kiểm tra: `06212b708b1387d28cb3635352da3a2c83bc565e` (docs-only commit sau runtime candidate `97ab7b4`).
- PR #6 vẫn **Open / Draft**, target `main`; không merge.
- Sau lần cập nhật hồ sơ tiếp theo, CI [#47298471882](https://github.com/quangson2809/son-space/actions/runs/47298471882) PASS cả hai job trên đúng HEAD `06212b7`. Docs-only Preview deployment `dpl_BKdtNRyASDpbqo1r4kedMmWevsBA` cũng **READY** trên cùng commit; build, read-only HTTP, PW-15 integration và HTTP fixture smoke đều PASS. URL: [Preview docs HEAD](https://son-personal-6tuqgqd52-quangson2809s-projects.vercel.app).
- GitHub Actions [#47295478616](https://github.com/quangson2809/son-space/actions/runs/47295478616) chạy trên đúng HEAD; cả hai job PASS:
  - Application, prototype and plan.
  - Application types and dependency audit.
- Job logs xác nhận các kiểm tra source, motion controller, resource/media, contact, plan, prototype, type-check và high/critical dependency audit đều PASS.
- Các lần chạy bị cancel thuộc các commit tài liệu trung gian; không phải lỗi build. Run #47295478616 là run hoàn tất trên HEAD runtime candidate.

## 2. LOC — số đo mới nhất có thể đối chiếu

CI paired measurement [#47295478616](https://github.com/quangson2809/son-space/actions/runs/47295478616) đo merge tree `171218d9b277d0af9cb7cf616bbd490cfecbdb67`, là merge của baseline `c456b6f` và candidate `97ab7b4`.

| Nhóm | Baseline files | Baseline LOC | Candidate files | Candidate LOC | Delta |
|---|---:|---:|---:|---:|---:|
| Runtime | 93 | 3.092 | 94 | 3.104 | +12 |
| Scripts / test / operations | 28 | 2.056 | 30 | 2.271 | +215 |
| Config / CI | 11 | 247 | 11 | 272 | +25 |
| Prototype | 18 | 257 | 18 | 257 | 0 |
| TypeScript migrations | 6 | 759 | 6 | 759 | 0 |
| Generated | 3 | 713 | 3 | 713 | 0 |
| **Tổng code/config** | **159** | **7.124** | **162** | **7.376** | **+252** |

- Candidate hiện tăng **252 LOC (+3,54%)** so với baseline; chưa có LOC reduction.
- Phần tăng tập trung ở tooling kiểm chứng: scripts +215, config/CI +25; runtime +12.
- Mục tiêu vẫn là tối đa **4.986 LOC**, tức candidate hiện còn phải giảm ròng ít nhất **2.390 LOC**.
- 5 JSON schema snapshots (14.768 LOC) tiếp tục nằm ngoài phép đo, nhất quán với baseline. Không đổi phạm vi đếm.
- Đây là paired measurement hợp lệ của PR candidate; không nhầm merge SHA với branch HEAD.

## 3. Runtime refactor đã thực hiện

Hai commit:
- [873e0bb](https://github.com/quangson2809/son-space/commit/873e0bb053be9025e11195446814691aea332f8c): thêm `src/content/private-reader.ts`.
- [93455a2](https://github.com/quangson2809/son-space/commit/93455a29d04a95990bdd12930e179bce2bcde341): chuyển Payload config sang static import.

Ba caller dùng chung phần xác thực owner, Payload Local API access và chuyển 404 thành `null`:
- `readPrivateDraft` — posts.
- `readPrivateProject` — projects.
- `readPrivateSpace` — spaces.

Query, collection, ID, projection và options riêng vẫn ở caller. Diff runtime của lát này thêm 36 dòng, xóa 25 dòng, net **+11 LOC**. Có giảm trùng lặp auth/404 nhưng chưa giảm LOC; giữ lại chỉ vì nó tạo ranh giới trách nhiệm có ích, không dùng nó làm bằng chứng đạt KPI.

## 4. Preview runtime — PASS trên đúng candidate

Vercel Preview deployment:
- ID: `dpl_3BiRVBZ7Gc68XHTR1zL3VEaraUkZ`
- Commit: `97ab7b492122434e46979d5ae0b6b3a651bfc3f5`
- State: **READY**
- URL: [Preview](https://son-personal-c57w9qoom-quangson2809s-projects.vercel.app)
- [Build logs](https://vercel.com/quangson2809s-projects/son-personal-web/3BiRVBZ7Gc68XHTR1zL3VEaraUkZ)

Build command chạy trên Preview có guard:
`npm run typecheck && node scripts/require-preview.ts && npm exec -- payload run scripts/check-schema-snapshot.ts && npm run build && npm run verify:http && npm exec -- payload run scripts/integration-smoke.ts && npm run verify:http:fixtures`

Kết quả:
- Next production build: **PASS**.
- Schema snapshot: **PASS**, không có pending schema difference.
- HTTP integration: **PASS**, 17 assertions; gồm guest/owner private access, draft/public revision, publish/republish, slug validation, metadata/search/pagination, project và space preview.
- Native Payload integration: **PASS**, 14 assertions; gồm owner login, draft save/reopen, private versions, publish/republish, export/restore và bảo toàn nội dung.
- HTTP fixture/read-only site verification: **PASS**; fixture được dọn sau test.
- Không thay đổi schema/migration, CMS content hoặc Production.

Phạm vi không được suy rộng: đây là server/HTTP/SSR integration, không phải browser pixel comparison, editor UAT, keyboard/mobile UAT hay full DB/media backup-restore.

## 5. Cảnh báo và giới hạn

Build log có các cảnh báo được quan sát:
- Vercel Project Settings đang đặt Node 26.x nhưng `package.json` engines yêu cầu Node 24.x; Vercel đã dùng Node 24.x. Chưa sửa Project Settings.
- npm báo cấu hình `cache-dir` không được hỗ trợ trong phiên bản tương lai.
- npm báo install scripts của ba phiên bản esbuild chưa nằm trong allowScripts.
- npm audit vẫn báo 5 moderate advisories; high/critical gate PASS.
- CI có Node `ExperimentalWarning: stripTypeScriptTypes`.

Không đủ bằng chứng để phân loại tất cả là cảnh báo mới hay cũ; do đó không tuyên bố “không có warning mới”. Không tự động approve install scripts hoặc đổi cấu hình Vercel chỉ để làm sạch log.

Browser visual baseline vẫn **BLOCKED** do Preview authentication/browser session chưa được cấp. Không có screenshot desktop/mobile đủ điều kiện so sánh; không sửa UI/CSS/motion.

## 6. Phase status và bước tiếp theo

| Phase | Trạng thái | Bằng chứng / điều kiện |
|---|---|---|
| 1. Baseline và khóa hành vi | **Baseline/code + server tests PASS; browser baseline BLOCKED** | Paired LOC; Preview server integration |
| 2. Data access và CMS | **PASS cho private-reader slice** | Next build, schema, 17 HTTP + 14 Payload assertions trên đúng Preview candidate |
| 3. Routing/page composition | **Review đang thực hiện, chưa sửa code** | Đang phân biệt trùng lặp thực sự với query/projection/route semantics khác nhau |
| 4. UI components/CSS | BLOCKED | Cần browser baseline |
| 5. Motion/interaction | BLOCKED | Cần browser visual/timing/accessibility comparison |
| 6. Dead code/scripts | Chưa bắt đầu | Cần import/reference/entrypoint proof |
| 7. Full acceptance | Chưa bắt đầu | Cần LOC cuối, build/typecheck/test/audit và UI/API regression |

### Route review hiện tại

- Ba private preview route có chung numeric ID validation, owner-only read và preview navigation; nội dung render khác nhau.
- Hai public detail route post/project có decode slug và filter theo space tương tự, nhưng metadata, data projection và nội dung khác nhau.
- Space detail và space preview chia sẻ phần tải danh sách post/project/space nhưng trạng thái private/public và banner khác nhau.
- Đã đọc trực tiếp cả sáu route liên quan và các content reader (`read-post`, `read-site`, `read-spaces`, `private-reader`). Các điểm lặp còn lại là validation ID/slug và hình thức query; selector, projection, metadata, access context, trạng thái public/private và renderer khác nhau. Không đủ lợi ích để trừu tượng hóa mà không làm mờ semantics hoặc tăng LOC. Không thay đổi runtime code trong lượt rà soát này.

### Kết luận rà soát route/content reader (04/12, lượt tiếp theo)\n\n- Public post/project detail cùng giải mã slug, đọc public record và kiểm tra bộ lọc space; nhưng metadata bài viết có publication timestamps, project có evidence/contribution/image và RichText renderer riêng.\n- Private post/project/space preview dùng cùng owner-only reader đã tách ở Phase 2; phần ID parsing và banner/back-link ngắn, không tạo thêm service/wrapper.\n- `readPublishedPost`, `readPublishedProject`, `readPublishedSpace` có cùng khung Payload query nhưng khác collection, projection, depth và semantics. Không gộp thành generic repository vì sẽ chuyển khác biệt vào tham số cấu hình, tăng gián tiếp thay vì giảm độ phức tạp.\n- Các script kiểm thử motion chạy trên controller thật với mock environment riêng theo từng loại tương tác; không gom thành harness chung khi lifecycle và event model khác nhau.\n- Kết luận: **không có lát refactor route/content-reader an toàn, có lợi ích LOC đủ rõ trong phạm vi hiện tại**. Tiếp tục chuyển trọng tâm sang dead-code/reference audit, không tạo commit runtime giả để có tiến độ.\n\n## 7. Guardrails

- Không sửa `main`, không merge PR #6, không force-push.
- Không deploy/promote Production, không đổi deployment protection, schema/migration, CMS data hoặc secrets.
- Không sửa UI/CSS/routing behavior trước khi có baseline và test phù hợp.
- Mỗi lát runtime phải có commit riêng, diff nhỏ, kiểm tra đúng Preview candidate.
- PR #6 tiếp tục Draft cho tới khi Phase 7 có đầy đủ bằng chứng.


## 8. Cập nhật 05/12/2026 — CI, Preview và reference audit

- GitHub Actions [#47299166894](https://github.com/quangson2809/son-space/actions/runs/47299166894) **SUCCESS** trên docs HEAD `96aa672`; hai job hoàn tất. Source/plan, motion checks, resources/media, contact, prototype, typecheck và high/critical dependency gate đều PASS.
- Vercel Preview deployment `dpl_GNNEzEiBAa3iznhzEkqJqJP3WMcS` **READY** trên đúng SHA `96aa672`; URL: [Preview](https://son-personal-5opek8qae-quangson2809s-projects.vercel.app). Đây là docs-only build, không phải browser visual/UAT.
- Paired LOC từ run #47299166894 dùng merge tree `b666834dac61c8a59347827d7561ff6688778f94`: baseline 7.124 LOC; candidate 7.376 LOC (+252); nonblank 6.786 -> 7.017; bytes 600.200 -> 614.510. Target <= 4.986, còn cần giảm ròng 2.390 LOC.
- Reference audit cho 10 module/symbol ứng viên không tìm thấy dead runtime module; toàn bộ đều có caller cụ thể. Scripts kiểm thử/diagnostic/performance có entrypoint hoặc mục đích vận hành. Không xóa code chỉ dựa trên ít reference.
- Báo cáo chi tiết và bảng ưu tiên: [Dead-code và cơ hội giảm LOC — 05/12/2026](dead-code-and-loc-opportunity-audit-20261205.md).
- **Không có runtime slice mới trong checkpoint này**: route/content reader khác semantics; các module nghi dead đều đang dùng; CSS/motion chưa được phép sửa khi browser baseline BLOCKED. Không tạo abstraction chỉ để tăng số commit.
- Lát tiếp theo: chọn một cụm CSS/UI hoặc scripts có cùng semantics, đo baseline riêng theo file, chứng minh output equivalence trước khi sửa; nếu không có baseline cần thiết thì giữ nguyên. Mỗi lát ghi LOC/nonblank/bytes và test/Preview SHA trước khi nhận.


## 9. Cập nhật 05/12/2026 — reference audit và lát access policy

### Reference audit trên branch HEAD 392c51c

- CSS: kiểm kê 19 stylesheet frontend/component; phân biệt selector theo class, pseudo-state, media query, data-state và motion. Không xóa selector ở lát này vì một số selector được kích hoạt bởi state/attribute/runtime motion; chưa có browser computed-style baseline để chứng minh selector nghi trùng là dư thừa.
- Payload registration: src/payload.config.ts đăng ký đủ 6 collections (Users, Posts, Projects, Spaces, ContactMessages, Media), global SiteProfile và S3 storage plugin. Admin import map được cấu hình qua src/app/(payload)/admin/importMap.ts. Không phát hiện collection/global mồ côi.
- Import map: 26 bindings được Payload generate cho Lexical RSC/client features, CollectionCards và S3 upload handler. Admin route truyền import map vào RootPage; Payload config trỏ đúng file. Không chỉnh sửa file generated.
- Dynamic imports: rà soát 107 file TypeScript/JavaScript ngoài migrations, generated types và prototype. Có một runtime dynamic import hợp lệ: await import('./bootstrap-owner') trong scripts/bootstrap-job.ts, thuộc bootstrap job riêng. import('payload') trong import map là type annotation, không phải runtime loader. Không phát hiện dynamic import nào khác trong phạm vi quét.
- Kết luận: không có CSS selector, Payload registration, import-map binding hoặc dynamic-import module đủ bằng chứng để xóa. Không thay đổi CSS, collection registration, import map, migration hoặc CMS schema.

### Lát refactor đã triển khai

- Commit: https://github.com/quangson2809/son-space/commit/392c51c126bce4cd608005fc2b46af3a501bfb2a
- Tách access policy giống hệt của Posts và Projects thành authenticatedContentAccess() trong src/collections/content-hooks.ts; mỗi collection nhận một object mới.
- Bảo toàn nguyên trạng create/read/update/delete/readVersions, điều kiện owner, public published-only và thao tác xóa bị từ chối. Không áp dụng policy này cho Spaces, Users, Media hay ContactMessages vì semantics khác.
- Diff ba file: 107 -> 104 LOC (-3); bytes giảm 31. Không thay đổi request/response, route, schema, migration hoặc UI.

### CI và paired LOC

- GitHub Actions #47539651639: SUCCESS, cả hai jobs PASS; typecheck, source/plan checks, motion/resource/contact/prototype checks và high/critical dependency gate đều PASS.
- Paired measurement của CI dùng baseline c456b6f và candidate merge tree 6045bcb08a98fb21c1b388f0cb390b21f58588f3:
  - Baseline: 7.124 LOC / 6.786 nonblank / 600.200 bytes.
  - Candidate: 7.373 LOC / 7.013 nonblank / 614.479 bytes.
  - So với checkpoint candidate trước đó: -3 LOC / -4 nonblank / -31 bytes.
  - So với baseline: vẫn +249 LOC / +227 nonblank / +14.279 bytes. Target <= 4.986 LOC, còn cần giảm ròng 2.387 LOC.
- CI không chạy native Payload integration smoke trên commit này; không ghi nhận test đó là PASS. Typecheck và source-level checks PASS; cần giữ riêng xác minh access behavior ở Preview.
- Vercel Preview deployment của commit 392c51c: dpl_BomRu6bzfxesGjbQDSXN8yJyd11g, URL https://son-personal-7xtf1mepy-quangson2809s-projects.vercel.app. Trạng thái tại thời điểm ghi hồ sơ: BUILDING; chỉ chuyển thành READY sau khi Vercel xác nhận.
- PR #6 tiếp tục Draft, không merge. Browser visual baseline vẫn BLOCKED.


## 10. Cập nhật 06/12/2026 — tìm cụm runtime trùng lặp lớn hơn

### Phạm vi đã rà soát

- Frontend route handlers: danh sách và chi tiết bài viết, dự án, không gian; preview routes.
- Content readers: published/private readers, search, metadata, post media và image publication.
- Payload collections: Posts, Projects, Spaces, Media, ContactMessages, Users và content hooks.
- UI/runtime: Article, ContentList, SiteNavigation, SiteShell, ContactForm, StudioHome, ResourceCards, SpaceNavigation, StudioMotion, MotionChrome, pointer/scroll/intro controllers.
- Scripts kiểm thử được xem xét riêng, không coi boilerplate test là runtime duplication để xóa.

### Các cụm tương đồng và quyết định

| Cụm | Trùng lặp quan sát được | Quyết định |
|---|---|---|
| postForPage / projectForPage | Cùng decode URI slug, bắt URIError và gọi notFound; khối nhỏ | Không tạo generic route repository; lợi ích LOC thấp, tăng indirection |
| PublicationDate / PostDate | Cùng validate date và format vi-VN theo Asia/Ho_Chi_Minh | Nhỏ; tách component riêng có nguy cơ tăng import/abstraction nhiều hơn LOC tiết kiệm |
| Posts / Projects | Access policy đã dùng chung; publication fields, hooks và slug field đã chia sẻ | Giữ phần field riêng vì collection schema khác nhau |
| Content readers | Cùng dùng Payload Local API nhưng khác collection, projection, depth, sort, search context và access semantics | Không gộp thành generic reader |
| Studio motion controllers | Có RAF scheduling/cleanup pattern nhưng khác thuật toán, event lifecycle, media gates, reduced-motion behavior và route exclusions | Không hợp nhất controller |
| Contact flow | Form UI, parser, server action và DB submission là các layer khác nhau, không phải bản sao logic | Giữ tách bạch |

### Kết luận checkpoint

- Chưa tìm thấy cụm runtime có semantics tương đương và quy mô đủ lớn để dự kiến giảm hàng chục LOC một cách an toàn.
- Không có runtime code thay đổi ở checkpoint này; không tạo commit code chỉ để tăng số lượng refactor.
- Không sửa CSS/motion vì chưa có browser visual baseline; không xóa selector dựa trên static text scan.
- Quyết định: tiếp tục tìm theo các cụm runtime lớn và cấu trúc dữ liệu lặp; chỉ sửa khi đo trước/sau cho thấy LOC và độ phức tạp thực sự giảm. Nếu không đạt, revert.
- North Star vẫn chưa đạt: checkpoint paired gần nhất là 7.373 LOC / 7.013 nonblank / 614.479 bytes so với baseline 7.124 / 6.786 / 600.200; còn cần giảm tối thiểu 2.387 LOC từ candidate paired đó.
- PR #6 giữ Draft; không merge, không thay đổi Production.


## 11. Phase 3 complete — routing và page composition (06/12/2026)

### Phạm vi đã kiểm tra

Đã đọc trực tiếp toàn bộ 13 frontend route pages tại branch HEAD `39adfb768c45d8d5d042802e3a0e88a2fa44e277`:

- Home.
- Posts list/detail.
- Projects list/detail.
- Spaces index/detail.
- Contact.
- About.
- Ba private preview routes: post, project, space.
- Catch-all 404 route.

Đối chiếu composition với `StudioHome`, `ContentList`, `ResourceCards`, `ProjectCard`, `SpaceContent`, `SpaceNavigation`, content readers, route metadata helper và config URL/space.

### Kết quả architecture review

| Khu vực | Tổ chức hiện tại | Quyết định |
|---|---|---|
| Home composition | Route chỉ đọc profile/posts/spaces/projects và truyền dữ liệu cho `StudioHome`; selection project phụ thuộc profile | Giữ route làm composition boundary; không chuyển query vào component |
| Posts/projects list | Tái sử dụng `ContentList` (`PostList`, `ProjectList`, `EmptyState`, `Pagination`); page riêng giữ query/filter/empty-state và result semantics | Đã có shared composition phù hợp; không tạo generic list-page factory |
| Content detail | Post dùng `Article`; project dùng project-specific metadata, image, contribution, evidence và RichText; cả hai đã dùng chung `ContentSpaceLinks` và URL helpers | Giữ renderer và projection riêng; không ép về một detail template |
| Space detail/private preview | Cùng dùng `SpaceContent`; private preview chỉ truyền banner/back-link qua children | Composition reuse đã tồn tại; không thêm wrapper |
| Private previews | Ba route cùng parse positive safe integer, gọi owner-only reader và 404 khi invalid/missing; phần render/admin target khác nhau | Đã xác nhận mẫu ba caller. Helper route-level sẽ thêm module/import boundary nhưng không giảm tổng LOC có ý nghĩa; không tạo abstraction |
| Post/project detail slug | Hai route cùng decode URI slug và chuyển URIError thành 404 | Chỉ có hai caller, dưới Rule of Three; không trừu tượng hóa |
| Metadata | Các route gọi `publicMetadata`, nhưng title/description/path/article fields và nguồn record khác nhau | Giữ metadata declaration theo route; không generic metadata config |
| Space filtering | Post/project list/detail cùng gọi `readSpaceFilter`, nhưng filter validity và content-space membership được xử lý tại route riêng | Giữ rõ semantics; không chuyển 404/authorization thành một generic wrapper |

### Quyết định về code

- **Không có runtime source change trong Phase 3.** Đây là kết quả review có chủ đích, không phải thiếu triển khai.
- Các điểm giống nhau đã có abstraction phù hợp (`ContentList`, `SpaceContent`, `SpaceNavigation`, `contentHref/contentListHref`, `publicMetadata`, private content readers).
- Phần trùng lặp còn lại hoặc chỉ có hai callers, hoặc không giảm LOC sau khi tính helper/import, hoặc chứa khác biệt về renderer, query projection, metadata, access và private/public behavior.
- Không thay route path, query parameter, URL encoding, canonical metadata, 404 behavior, Payload access, page output, DOM, CSS hay interaction.
- Do không có source diff, không tạo commit runtime hoặc tuyên bố LOC reduction từ Phase 3.

### Verification và paired LOC

- CI [#47546958450](https://github.com/quangson2809/son-space/actions/runs/47546958450): **SUCCESS**, cả hai jobs PASS trên PR merge candidate.
- Job application/prototype/plan: paired LOC measurement, source/document links, intro/scroll/pointer controller checks, resource/media, contact validation, plan traceability và prototype check/build đều PASS.
- Job application types/dependency audit: typecheck và high/critical dependency gate PASS.
- CI paired merge tree: `03861d0c47b99775e973d9a32d92511e0bd4bd62`.
  - Baseline: **7,124 LOC / 6,786 nonblank / 600,200 bytes**.
  - Candidate: **7,373 LOC / 7,013 nonblank / 614,479 bytes**.
  - Delta: **+249 LOC / +227 nonblank / +14,279 bytes**.
  - Runtime candidate: 3,101 LOC (+9); scripts/test/operations: 2,271 (+215); config/CI: 272 (+25); prototype, migrations và generated giữ nguyên.
  - Target <= 4,986 LOC; còn cần giảm ròng **2,387 LOC**.
- Đây là paired merge-tree measurement của CI, không phải số đo riêng branch HEAD. Phase 3 không đổi source nên không có LOC reduction mới để ghi nhận.
- Vercel Preview docs HEAD: deployment `dpl_2v6TaXCjiLo6uzdU9jGwxAJip5a7`, **READY**, commit chính xác `39adfb7`; [Preview](https://son-personal-efp2jvdvr-quangson2809s-projects.vercel.app).
- Browser screenshot/DOM comparison, editor UAT, keyboard/mobile UAT và visual regression vẫn **BLOCKED / NOT_RUN**; CI source checks không thay thế các kiểm tra này.

### Phase decision

**Phase 3: COMPLETE.** Routing/page composition đã được review trên toàn bộ route pages; không còn lát refactor nào đáp ứng đồng thời Rule of Three, semantics equivalence và lợi ích LOC/complexity trong phạm vi đã khảo sát. Phase 4 UI/CSS và Phase 5 motion/interaction vẫn BLOCKED cho đến khi browser baseline được cấp. Phase 1 browser gate chưa được nghiệm thu; North Star 30% LOC chưa đạt. PR #6 tiếp tục Draft/Open; không merge và không thay đổi Production.


## 12. Cập nhật 07/12/2026 — Hợp nhất Preview data fingerprint

### Lát refactor

Đã xác nhận năm Preview integration/job scripts lặp lại cùng một thuật toán fingerprint bảng PostgreSQL để chứng minh dữ liệu gốc không bị thay đổi trước/sau fixture:

- `scripts/integration-smoke.ts`
- `scripts/v1-integration.ts`
- `scripts/contact-inbox-job.ts`
- `scripts/content-spaces-job.ts`
- `scripts/media-preview-job.ts`

Đã tạo `scripts/preview-fingerprint.ts` làm một implementation duy nhất:
- Danh sách bảng được allowlist tĩnh; không nhận tên bảng tùy ý để ghép vào SQL.
- Hash các row theo thứ tự ID, sau đó trả fingerprint có cấu trúc để caller so sánh trước/sau.
- Năm caller dùng chung helper; mỗi job vẫn tự chọn đúng tập bảng thuộc phạm vi fixture của nó.
- Giữ nguyên thời điểm chụp baseline, thời điểm so sánh, cleanup/rollback và assertion thông điệp. Không thay runtime, API, CMS schema hoặc dữ liệu.

Diff của lát này: 6 file liên quan; **net -8 LOC** theo Git diff (helper mới được tính vào tổng). Đây là giảm trùng lặp test/operations, không phải giảm LOC toàn dự án.

### Verification

- GitHub Actions [#47849565040](https://github.com/quangson2809/son-space/actions/runs/47849565040) trên code commit và [#47850405067](https://github.com/quangson2809/son-space/actions/runs/47850405067) trên docs HEAD: **SUCCESS**, cả hai jobs PASS.
- TypeScript typecheck PASS trên tất cả scripts đã đổi.
- Source/document links, motion controller, resource/media, contact validation, plan traceability, prototype checks/build PASS.
- Dependency gate `npm audit --audit-level=high` PASS; vẫn còn **5 moderate advisories** và cảnh báo install scripts của ba bản esbuild. Node `stripTypeScriptTypes` vẫn phát ra ExperimentalWarning.
- Vercel Preview exact code commit `5836251`: deployment `dpl_7fjQVQUgUabj2FpcyGZSAS8uK5nT` **READY**; [Preview URL](https://son-personal-63l08uibb-quangson2809s-projects.vercel.app). Next production build, schema snapshot, read-only HTTP/SSR (18 route checks), native PW-15 integration (14 assertions) và HTTP fixture suite (17 assertions) đều **PASS**; `fixturesRemoved: true`. Đây là Preview, không phải Production.

### Paired LOC checkpoint

CI #47849565040 đo merge tree `a88afdbcc35c80a5e19f16f936be093f8172f658` (baseline + branch candidate):

| Chỉ số | Baseline | Candidate | Delta |
|---|---:|---:|---:|
| Code/config files | 159 | 163 | +4 |
| LOC | 7.124 | 7.365 | **+241** |
| Nonblank LOC | 6.786 | 7.003 | +217 |
| Bytes | 600.200 | 613.067 | +12.867 |

| Nhóm | Baseline LOC | Candidate LOC | Delta |
|---|---:|---:|---:|
| Runtime | 3.092 | 3.101 | +9 |
| Scripts/test/operations | 2.056 | 2.263 | +207 |
| Config/CI | 247 | 272 | +25 |
| Prototype | 257 | 257 | 0 |
| Migrations | 759 | 759 | 0 |
| Generated | 713 | 713 | 0 |

Target vẫn **<= 4.986 LOC**; candidate còn phải giảm ròng **2.379 LOC**. Candidate hiện cao hơn baseline 241 LOC; North Star chưa đạt. Đây là paired merge-tree measurement, không phải phép đo riêng branch HEAD.

### CSS duplicate-selector audit

Quét tĩnh 19 stylesheet frontend/component. Những selector xuất hiện nhiều lần chủ yếu là breakpoint/mobile overrides, reduced-motion/state variants hoặc thay đổi có chủ đích theo cascade. Không phát hiện block duplicate đủ bằng chứng để xóa an toàn chỉ bằng text scan. Không xóa selector và không sửa CSS/motion vì browser screenshot/computed-style baseline vẫn BLOCKED.

### Kết luận checkpoint

- Lát test fingerprint là abstraction hợp lệ theo Rule of Three và giảm ròng 8 LOC.
- Không có bằng chứng để xóa test, fixture, migrations, generated code hoặc các selector CSS đang phục vụ responsive/state.
- Phase 4–5 vẫn BLOCKED; Phase 6 tiếp tục audit các cụm scripts/runtime còn lại. PR #6 giữ Draft; không merge, không thay đổi Production.

## 13. Cập nhật 07/12/2026 — Xóa CSS duplicate đã chứng minh tương đương

### Phát hiện và sửa

Static scan trên 19 stylesheet tìm được ba rule occurrences dư thừa trong `src/app/(frontend)/reading.css`:

1. Hai dòng `@media(prefers-reduced-motion:reduce){html{scroll-behavior:auto}}` lặp lại. Rule đầu tiên đã nằm trong media block reduced-motion lớn hơn và khai báo cùng `html{scroll-behavior:auto}`; hai dòng lặp không bổ sung selector, property hay condition.
2. `.content-row h2 a{text-decoration:none}` trong mobile breakpoint lặp nguyên declaration ở base stylesheet; không có mobile override khác phụ thuộc vào rule lặp.

Đã xóa hai dòng media query trùng và declaration mobile trùng:
- 2 nonblank LOC giảm trong file.
- 171 bytes giảm.
- Không đổi markup, class, media condition, breakpoint, selector còn hiệu lực, token hoặc property value. Computed result giữ nguyên theo cascade: declaration base/giữ lại vẫn áp dụng ở đúng điều kiện.

Đây là cleanup các declaration duplicate có thể chứng minh tĩnh; **không** mở rộng thành refactor CSS nói chung. Browser screenshot/computed-style baseline vẫn bắt buộc cho mọi thay đổi CSS khác.

### Verification

- GitHub Actions [#47851288326](https://github.com/quangson2809/son-space/actions/runs/47851288326): **SUCCESS**, cả hai jobs PASS; paired LOC measurement, source/document checks, motion, resource/media, contact, plan, prototype, typecheck và high/critical dependency gate PASS.
- Vercel deployment exact CSS commit `6681501`: `dpl_qU3CKteVKUY3VHeUtQ6drt7Fv9e4`; trạng thái **BUILDING** tại thời điểm ghi nhận. Chưa tuyên bố Next build/Preview PASS cho commit này.
- Code commit trước đó `5836251` có Preview **READY** và Next production build, schema snapshot, 18 read-only route checks, 14 native Payload assertions, 17 HTTP fixture assertions đều **PASS**; fixtures được cleanup. Đây là bằng chứng cho test fingerprint helper, không phải deployment exact CSS commit.

### Paired LOC checkpoint

CI #47851288326 đo merge tree `9afa38f670e4a69d4204c1beb493b68ddde73a6e` (baseline + candidate):

| Chỉ số | Baseline | Candidate | Delta |
|---|---:|---:|---:|
| Code/config files | 159 | 163 | +4 |
| LOC | 7.124 | 7.363 | **+239** |
| Nonblank LOC | 6.786 | 7.001 | +215 |
| Bytes | 600.200 | 612.896 | +12.696 |

| Nhóm | Baseline LOC | Candidate LOC | Delta |
|---|---:|---:|---:|
| Runtime | 3.092 | 3.099 | +7 |
| Scripts/test/operations | 2.056 | 2.263 | +207 |
| Config/CI | 247 | 272 | +25 |
| Prototype | 257 | 257 | 0 |
| Migrations | 759 | 759 | 0 |
| Generated | 713 | 713 | 0 |

Target vẫn **<= 4.986 LOC**; candidate còn phải giảm ròng **2.377 LOC**. Candidate cao hơn baseline 239 LOC; North Star chưa đạt. Đây là paired merge-tree measurement, không phải số đo riêng branch HEAD.

### Kết luận

- Hai lát gần nhất giảm tổng cộng **10 LOC ròng** (fingerprint -8, CSS duplicates -2) và loại bỏ lặp thuật toán/khai báo có cùng semantics.
- Không có căn cứ để xóa các test/fixture, migrations, generated code, Payload registrations, import-map bindings, CSS selectors hoặc motion controllers khác.
- Phase 6 chưa thể đánh dấu hoàn tất toàn dự án; Phase 4–5 và full acceptance còn blocked. PR #6 vẫn Draft, không merge, không sửa Production.