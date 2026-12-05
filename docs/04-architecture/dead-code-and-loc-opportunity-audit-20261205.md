# Dead-code và cơ hội giảm LOC — 05/12/2026

> Repository: `quangson2809/son-space`  
> Branch: `refactor/project-architecture`  
> HEAD kiểm tra: `96aa67256050904e4b6b6a0a5f08fbc5c15c0fbc`  
> Baseline: `c456b6fdbe2c7de1efca4b1389407a1c6a58e6c2`

## 1. CI và Preview gate

- GitHub Actions run [#47299166894](https://github.com/quangson2809/son-space/actions/runs/47299166894): **SUCCESS**, cả hai jobs hoàn tất.
- Job application/prototype/plan: source checks, motion controller checks, resources/media, contact, plan traceability, prototype check/build đều PASS.
- Job application types/dependency audit: typecheck và high/critical dependency gate PASS.
- Vercel Preview deployment `dpl_GNNEzEiBAa3iznhzEkqJqJP3WMcS`: **READY**, source commit chính xác là `96aa67256050904e4b6b6a0a5f08fbc5c15c0fbc`.
- [Preview URL](https://son-personal-5opek8qae-quangson2809s-projects.vercel.app). Đây là docs-only commit; không coi là một lần xác nhận mới cho browser visual/UAT.

## 2. Kết quả dead-code/reference audit

### Phạm vi đã rà soát

- Đọc tree tại HEAD, package scripts, các content readers và các module ứng viên có vẻ ít caller.
- Đối chiếu code search references cho các symbol/module dưới đây.
- Đối chiếu entrypoint từ route và các lệnh npm đối với các script kiểm thử đã xem.
- Đọc trực tiếp các route/content reader trong lượt audit trước đó; xem kết luận ở `refactor-progress-20261204.md`.

### Kết quả

| Module / symbol | Reference tìm thấy | Kết luận |
|---|---|---|
| `SiteImage` | StudioHome, trang giới thiệu, StudioContact và ProjectImage | Đang dùng |
| `ProjectImage` | ProjectCard và project detail | Đang dùng |
| `VideoPlayer` | ResourceCards | Đang dùng |
| `ContentLoading` | Trang bài viết và dự án | Đang dùng |
| `StudioDecor` | StudioHome | Đang dùng |
| `useAmbientMotion` | StudioDecor, StudioMarquee | Đang dùng |
| `MagneticLink` | StudioHome, SpaceContent | Đang dùng |
| `articleOutline` | Article | Đang dùng |
| `readSpaceFilter` | Bài viết list/detail và dự án list/detail | Đang dùng |
| `relatedSpaceIDs` | Content-space job và hai trang detail | Đang dùng |

Không phát hiện ứng viên runtime nào trong nhóm kiểm tra này đủ bằng chứng để xóa. Không xóa file chỉ vì ít caller hoặc không xuất hiện trong một đường đi public; CMS admin, private preview, lazy import, CSS selector và runtime registry đều có thể là entrypoint.

### Script và kiểm thử

- `check:intro`, `check:scroll`, `check:pointer` được gọi qua `check:motion`; mỗi script khóa một lifecycle/event model riêng.
- `check-app`, `check-contact`, `check-plan`, `check:resources`, `check-media`, prototype checks là các package entrypoint hiện hành.
- `http-smoke`, `integration-smoke`, `v1-integration`, media/contact/content-space jobs và fixture cleanup không phải dead code chỉ vì không phải mọi job đều chạy trong CI source-only.
- `diagnose-cms.mjs`, `measure-home.mjs` là công cụ chẩn đoán/performance read-only đã được review trước đó; giữ lại.
- Không xóa assertion, fixture, migration, generated code, prototype hay script vận hành để giảm KPI.

**Giới hạn:** đây là static reference audit theo tree/package entrypoint và các ứng viên đã truy vấn, chưa phải chứng minh toàn cục bằng compiler-aware dead-code analyzer. Dynamic import, Payload hooks/collection registration, CSS selectors, import map và lệnh CI cần được rà riêng trước khi kết luận một file bất kỳ là dead.

## 3. Xếp hạng cơ hội giảm LOC

Xếp hạng theo kích thước cụm mã đã thấy, khả năng kiểm chứng và rủi ro. Không đưa ra ước lượng LOC khi chưa có diff thực tế.

| Ưu tiên | Cụm | Tiềm năng | Rủi ro | Cách tiếp cận / điều kiện |
|---:|---|---|---|---|
| 1 | Studio UI + CSS: `StudioHome`, `studio.css`, `StudioMotion`, `SiteNavigation`, các style liên quan | Cao theo kích thước cụm | Cao | Phân tích declaration/selector trùng nghĩa; chỉ gom sau khi browser baseline có thể so pixel/DOM ở desktop, tablet, mobile và light/dark |
| 2 | Motion controllers: `motion-effects`, `scroll-smoothing`, `StudioMotion`, intro/ambient | Trung bình–cao | Rất cao | Giữ nguyên event lifecycle, RAF, reduced-motion, route exclusions và timing; chỉ refactor khi test controller + browser timing chạy được |
| 3 | CSS theo component: navigation, resources, spaces, contact, reading | Trung bình | Trung bình–cao | Kiểm tra selector usage/cascade trước; không đổi DOM/class/computed style; không chuyển style sang abstraction làm tăng specificity |
| 4 | Scripts/test harness | Trung bình về tổng quy mô, nhưng phần lớn là oracle cần giữ | Thấp–trung bình | Chỉ hợp nhất boilerplate nếu có ít nhất 3 caller cùng semantics và tổng LOC sau helper thực sự giảm; giữ nguyên mọi assertion |
| 5 | Content readers/API access | Thấp | Trung bình | Ba public readers khác collection/projection/depth; private reader đã gom owner auth/404. Không tạo generic repository hoặc wrapper mới khi chưa có lợi ích đo được |

### Những gì không nên làm

- Không gộp `readPublishedPost`, `readPublishedProject`, `readPublishedSpace` chỉ vì cùng dùng `payload.find`: projection, collection, depth, metadata và semantics khác nhau.
- Không gộp scroll/pointer/intro test thành một framework chung; event model và lifecycle khác nhau.
- Không tạo thêm UI primitive hoặc component wrapper cho hai trường hợp.
- Không xóa các script chẩn đoán, performance, fixture hoặc kiểm thử chỉ để đạt LOC.
- Không sửa CSS/motion khi browser baseline vẫn BLOCKED.

## 4. LOC checkpoint

Phép đo paired gần nhất từ CI [#47299166894](https://github.com/quangson2809/son-space/actions/runs/47299166894) dùng baseline `c456b6f` và candidate merge tree `b666834dac61c8a59347827d7561ff6688778f94`:

| Chỉ số | Baseline | Candidate | Delta |
|---|---:|---:|---:|
| Code/config files | 159 | 162 | +3 |
| LOC | 7.124 | 7.376 | +252 |
| Nonblank LOC | 6.786 | 7.017 | +231 |
| Bytes | 600.200 | 614.510 | +14.310 |

Target <= 4.986 LOC. Candidate cần giảm ròng ít nhất 2.390 LOC. Không được diễn giải số đo merge tree là số đo chính xác của docs-only branch HEAD; script vẫn phải được chạy trên merge tree tương ứng của mỗi checkpoint.

## 5. Quyết định và checkpoint kế tiếp

- **Không xóa runtime code ở checkpoint này:** không có dead-code candidate đủ bằng chứng.
- Không thực hiện refactor CSS/motion trước khi browser baseline được mở khóa.
- Lát tiếp theo phải có bảng trước/sau cho từng cụm: file thay đổi, LOC/nonblank/bytes, contract được khóa, test command, CI/Preview SHA và rollback commit.
- Ưu tiên một lát giảm trùng lặp có thể kiểm chứng ở cụm scripts/test hoặc component/style, nhưng chỉ chọn sau khi xác nhận cùng semantics và đo trước thay đổi.
- Nếu một abstraction làm tăng LOC hoặc không giảm độ phức tạp có thể chứng minh, revert lát đó thay vì giữ chỉ để có thêm commit.
- PR vẫn Draft; không merge, không thay đổi Production, schema/migration, CMS content hoặc deployment protection.


## 6. Reference audit mở rộng và lát refactor — 05/12/2026

### 6.1 CSS selector inventory

- Kiểm kê 19 stylesheet frontend/component: global reading, article, contact, resources, navigation, spaces, studio, motion, theme, tokens, typography và media module.
- Nhóm selector có class, pseudo-state, :has, :is, data attributes, keyframes, media query và reduced-motion. Selector motion/data-state có thể được thiết lập từ JS/observer sau hydration; không thể kết luận dead chỉ từ việc không thấy literal class trong JSX.
- Không xóa selector. Browser computed-style/screenshot baseline chưa được cấp nên mọi thay đổi CSS cascade vẫn bị chặn. Prototype stylesheet được giữ độc lập và không bị trộn vào frontend audit.

### 6.2 Payload registration

- src/payload.config.ts đăng ký Users, Posts, Projects, Spaces, ContactMessages, Media; global SiteProfile; plugin s3Storage.
- Các collection được import trực tiếp và có registration trong config; hooks/fields dùng chung được khai báo tại src/collections/content-hooks.ts và src/collections/Spaces.ts.
- Không xóa registration hoặc collection. Policy của Spaces, Users, Media và ContactMessages khác policy của hai collection nội dung public, không được gộp chung.

### 6.3 Payload import map

- File: src/app/(payload)/admin/importMap.ts; 26 bindings generated.
- Gồm Lexical RSC/client features, CollectionCards và S3ClientUploadHandler.
- Admin catch-all route import map và truyền vào RootPage; payload.config.ts trỏ importMapFile đúng đường dẫn.
- Giữ nguyên generated file; không xóa binding chỉ dựa trên việc không thấy import thủ công khác.

### 6.4 Dynamic imports

Static scan trên 107 file TypeScript/JavaScript (không gồm migrations, generated Payload types và prototype):
- Runtime dynamic import duy nhất: await import('./bootstrap-owner') trong scripts/bootstrap-job.ts; đây là bootstrap job được gọi qua package script bootstrap:job, không phải dead code.
- import('payload') trong src/app/(payload)/admin/importMap.ts là JSDoc type annotation, không thực thi dynamic loading.
- Không phát hiện runtime dynamic import khác trong phạm vi scan.

### 6.5 Lát trùng lặp access policy

Posts và Projects có cùng access semantics: create/update/readVersions cần user; guest chỉ đọc published; delete luôn false. Đã tách factory dùng chung:
- src/collections/content-hooks.ts: thêm authenticatedContentAccess().
- src/collections/Posts.ts, src/collections/Projects.ts: thay hai block access bằng factory.
- Spaces, Users, Media, ContactMessages không dùng factory vì access semantics khác.
- Không thay đổi quyền hoặc public/private contract.

| File | LOC trước | LOC sau | Delta |
|---|---:|---:|---:|
| content-hooks.ts | 43 | 51 | +8 |
| Posts.ts | 32 | 26 | -6 |
| Projects.ts | 32 | 27 | -5 |
| **Tổng** | **107** | **104** | **-3** |

Bytes: -31. CI paired merge-tree measurement sau lát này: 7.373 LOC, 7.013 nonblank, 614.479 bytes; so với checkpoint candidate trước đó giảm 3 LOC, 4 nonblank, 31 bytes. So với baseline 7.124 LOC vẫn tăng 249 LOC; chưa đạt North Star.

### 6.6 Verification / limitations

- CI #47539651639: SUCCESS; hai jobs PASS, gồm typecheck, source/plan checks, motion/resource/contact/prototype checks và high/critical dependency gate.
- Native Payload integration smoke không chạy trong CI này; không tuyên bố access behavior đã được integration-tested trên đúng commit.
- Preview dpl_BomRu6bzfxesGjbQDSXN8yJyd11g được tạo trên commit 392c51c; trạng thái lúc ghi nhận là BUILDING. Chưa gọi là READY.
- CSS selector inventory không thay thế browser computed-style proof; chưa xóa selector hoặc thay đổi UI.
- Không merge PR, không chạm Production, không thay schema/migration/CMS content.


## 7. Runtime duplication review — 06/12/2026

### 7.1 Scope

Reviewed route list/detail/preview pages, content readers, Payload collections and hooks, contact submission layers, media helpers, Studio components and motion controllers. Test scripts were considered separately so test assertions and fixtures are not mistaken for dead runtime code.

### 7.2 Similar blocks reviewed

| Candidate | Why it looks similar | Why it was not abstracted |
|---|---|---|
| postForPage / projectForPage | Same URI decoding, URIError handling and notFound behavior | Small block; a generic route reader adds indirection for only a few lines saved |
| PublicationDate / PostDate | Same date validation and vi-VN / Asia-Ho_Chi_Minh formatting | Small block; extracting a shared component adds a module/import boundary and does not produce meaningful LOC reduction |
| Posts / Projects | Shared access policy, publication fields, hooks and slug field | Shared pieces already extracted; remaining field definitions and admin preview routes have different semantics |
| Published content readers | Similar Payload find calls | Collection, query, projection, depth, sort, search context and access semantics differ; generic repository would obscure contracts |
| Studio motion controllers | RAF, event listeners and cleanup patterns | Pointer spring, scroll smoothing, reveal, parallax and route transitions have different algorithms/lifecycles/media gates |
| Contact flow | Form state, validation, action and persistence appear in same feature | They are distinct UI/domain/server/data layers, not duplicate implementations |

### 7.3 Decision

- No safe, semantics-identical runtime cluster of sufficient size (tens of LOC) was found in this review.
- No runtime code was changed in this checkpoint. This is intentional; no speculative factory/repository/wrapper was introduced.
- CSS and motion changes remain blocked until browser visual baseline is available. Static selector similarity alone is not proof of equivalence.
- Continue the audit with measured before/after checkpoints; any slice that fails to reduce LOC or complexity must be reverted.

### 7.4 Measurement status

No source files changed in this checkpoint. Therefore source LOC/nonblank/bytes are unchanged from the preceding code checkpoint; no new paired CI measurement is claimed. Last paired merge-tree measurement remains 7.373 LOC / 7.013 nonblank / 614.479 bytes, versus baseline 7.124 / 6.786 / 600.200; candidate remains +249 LOC. North Star target remains <= 4.986 LOC.


## 8. Routing/page-composition audit — 06/12/2026

### Scope

Đã rà soát đủ 13 frontend route pages trên branch HEAD `39adfb7`: home; posts list/detail; projects list/detail; spaces index/detail; contact; about; ba private preview routes; catch-all. Đọc kèm các component composition và URL/content helpers được route sử dụng.

### Shared composition đã tồn tại

- `ContentList`: PostList, ProjectList, EmptyState, Pagination.
- `ResourceCards` và `ProjectCard`: renderer riêng cho hai content types.
- `SpaceContent`: dùng lại cho public space detail và private space preview.
- `SpaceNavigation`: gateway, switcher, filter và related-space links.
- `contentHref/contentListHref/spacePath`: URL generation dùng chung.
- `publicMetadata`: metadata base dùng chung.
- `private-reader`: owner auth, Payload Local API read và 404-to-null đã dùng chung cho post/project/space.

### Similarities deliberately not extracted

| Pattern | Evidence | Decision |
|---|---|---|
| Positive safe-integer ID parsing | Có ở cả ba private preview routes | Ba caller cùng semantics nhưng helper riêng không tạo LOC reduction có ý nghĩa sau khi tính module/import; giữ inline để tránh abstraction không có lợi |
| URI slug decoding + URIError to 404 | Có ở post/project detail | Chỉ hai callers; không đạt Rule of Three |
| List-page shell | Posts/projects có filter và Pagination chung | Shared primitives đã được tách; query, search, empty state và result contracts khác nhau |
| Detail-page shell | Post/project cùng có back link và related spaces | Hai renderer có fields, media, evidence, RichText và metadata khác nhau; không tạo generic detail renderer |
| Public/private space composition | Public detail và preview dùng cùng SpaceContent | Đã reuse qua children slot; không thêm wrapper |
| Route metadata | Dùng chung publicMetadata helper | Route-specific content/path/article metadata khác nhau; giữ khai báo tại route |

### Outcome

- Không có runtime code thay đổi ở Phase 3.
- Không đổi route, URL/query, canonical/metadata, status/404, access policy, payload query/projection, DOM hay page output.
- Không sửa UI/CSS/motion; browser baseline vẫn BLOCKED.
- Phase 3 được đánh dấu **COMPLETE — review complete, no safe LOC-positive extraction**. Đây không phải tuyên bố toàn bộ refactor hoặc North Star đã hoàn thành.
- Paired LOC gần nhất CI #47546958450: 7,373 LOC / 7,013 nonblank / 614,479 bytes so với baseline 7,124 / 6,786 / 600,200; delta +249 LOC. Không claim Phase 3 LOC reduction.
