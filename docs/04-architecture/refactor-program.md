# Chương trình tái cấu trúc kiến trúc toàn dự án

> **Trạng thái:** Phase 3 COMPLETE; Phase 6 đã giảm ròng 10 LOC qua Preview fingerprint và exact CSS duplicate cleanup. Paired candidate 7.363 LOC (+239 so baseline), North Star chưa đạt. Browser baseline BLOCKED cho các thay đổi UI/CSS tiếp theo.  
> **Cập nhật:** 07/12/2026  
> **Repository:** `quangson2809/son-space`  
> **Branch:** `refactor/project-architecture`  
> **Baseline:** `c456b6fdbe2c7de1efca4b1389407a1c6a58e6c2`  
> **PR:** [#6 — Refactor architecture](https://github.com/quangson2809/son-space/pull/6) (Draft)

## 1. Mục tiêu

Tái cấu trúc toàn bộ codebase để:

1. Giảm ròng ít nhất **30% LOC** so với baseline đã khóa.
2. Loại bỏ code trùng lặp ở UI, CSS, API, state và data access.
3. Tách rõ trách nhiệm; có thể thay thế một thư viện hoặc tầng xử lý mà không kéo theo thay đổi không liên quan.
4. Ưu tiên xóa code chết, file thừa và abstraction vô nghĩa; không tạo generic wrapper chỉ để làm đẹp sơ đồ kiến trúc.

Mốc giảm LOC là mục tiêu đo lường, không phải lý do để xóa test, migration, generated code hoặc chức năng đang được sử dụng.

## 2. Bất biến và quy tắc thiết kế

### Bất biến tuyệt đối

- **UI/UX:** Không thay đổi bố cục, màu sắc, CSS/computed styles, routing, nội dung hiển thị, trạng thái, timing, animation, hover, scroll, keyboard/focus hoặc responsive behavior.
- **API/data contract:** Không thay đổi request/response shape, status/error semantics, query/filter/sort/pagination, field projection, thứ tự kết quả, quyền truy cập, draft/published behavior hoặc metadata/canonical output.
- Không thay đổi nội dung CMS, schema/migration, secrets, Production configuration hoặc deployment protection trong phạm vi refactor này.

### Quy tắc thiết kế

- Chỉ gom logic/UI khi có ít nhất **3 vị trí cùng ngữ nghĩa** (Rule of Three).
- Không coi hai đoạn code giống cú pháp là cùng một nghiệp vụ.
- Logic truy vấn, xác thực, quyền và nghiệp vụ không đặt trong component giao diện.
- Route Next.js tiếp tục là composition boundary; tận dụng Payload Local API và cơ chế framework hiện có.
- Không thêm package, provider, repository layer hoặc generic abstraction nếu chưa chứng minh được lợi ích và không có quyết định phù hợp.
- Giữ migration, generated files, test/fixture và prototype cần thiết trong phép đo; không xóa để làm đẹp KPI.

## 3. Quy ước đo LOC

Đếm dòng vật lý từ Git blob tại một commit xác định; bỏ dòng rỗng cuối file. Giữ cùng script, nhóm file và cách phân loại trước/sau.

**Phạm vi được tính:** runtime source, scripts/test/operations, config/CI, prototype, TypeScript migrations và generated code.

**Ngoài phép đo:** tài liệu Markdown, assets, package lockfile và 5 JSON schema snapshots. Không được chuyển code sang loại trừ hoặc nén nhiều câu lệnh vào một dòng để giảm số liệu.

### Baseline đã ghi nhận

| Nhóm | File | LOC |
|---|---:|---:|
| Runtime `src` | 93 | 3.092 |
| Scripts / test / operations | 28 | 2.056 |
| Application config và CI | 11 | 247 |
| Prototype | 18 | 257 |
| TypeScript migrations | 6 | 759 |
| Generated | 3 | 713 |
| **Tổng** | **159** | **7.124** |

- Tổng tracked files: **304**.
- 5 JSON schema snapshots: 14.768 dòng, không tính vào LOC code/config.
- Target sau refactor: **không quá 4.986 LOC** (giảm ròng ít nhất 2.138 LOC so với baseline).
- Báo cáo nguồn: [Baseline 30/11/2026](refactor-baseline-20261130.md).

### Candidate mới nhất đã kiểm chứng

GitHub Actions [#47851288326](https://github.com/quangson2809/son-space/actions/runs/47851288326) đo merge tree `9afa38f670e4a69d4204c1beb493b68ddde73a6e`, là merge của baseline `c456b6f` và candidate `6681501`:

| Nhóm | File baseline | LOC baseline | File candidate | LOC candidate | Delta |
|---|---:|---:|---:|---:|---:|
| Runtime `src` | 93 | 3.092 | 94 | 3.099 | +7 |
| Scripts / test / operations | 28 | 2.056 | 31 | 2.263 | +207 |
| Application config và CI | 11 | 247 | 11 | 272 | +25 |
| Prototype | 18 | 257 | 18 | 257 | 0 |
| TypeScript migrations | 6 | 759 | 6 | 759 | 0 |
| Generated | 3 | 713 | 3 | 713 | 0 |
| **Tổng** | **159** | **7.124** | **163** | **7.363** | **+239** |

Candidate tăng **239 LOC (+3,36%)** so với baseline; chưa đạt LOC reduction. Mục tiêu 4.986 LOC còn cách 2.377 LOC. Hai lát mới nhất hợp nhất fingerprint SQL của năm Preview test/job scripts (-8 LOC) và xóa CSS declaration trùng đã chứng minh tương đương (-2 LOC), tổng giảm ròng 10 LOC so với candidate 7.373 LOC. Phần tăng scripts/config chủ yếu là tooling và gate kiểm chứng; runtime tăng 7 LOC. Giữ nguyên phạm vi đo, không chuyển code sang nhóm loại trừ. Báo cáo chi tiết: [progress 07/12/2026](refactor-progress-20261204.md), mục 13.

## 4. Năm hotspot cần xử lý theo bằng chứng

Các con số dưới đây là LOC vật lý của những file tiêu biểu. Đây là thứ tự ưu tiên review theo kích thước và rủi ro trùng lặp, không phải kết luận rằng mọi file đều phải hợp nhất.

| Khu vực | Source evidence | Rủi ro cần kiểm tra |
|---|---|---|
| Test / operations | `http-smoke.ts` 277; `verify-site-content.mjs` 186; `integration-smoke.ts` 176; `media-preview-job.ts` 137; `content-spaces-job.ts` 120 — **896 LOC** | Setup, guard, fixture cleanup và HTTP assertions có thể lặp; không bỏ assertion hoặc gộp các job có side effect khác nhau |
| Motion / interaction | `motion-effects.ts` 205; `StudioMotion.tsx` 104; `FallingLeaves.tsx` 83; `SiteNavigation.tsx` 77; `scroll-smoothing.ts` 69 — **538 LOC** | Event/observer/RAF lifecycle, cleanup, reduced motion, timing và pointer behavior |
| UI / CSS | `studio.css` 119; `StudioHome.tsx` 104; `tokens.css` 101; `ResourceCards.tsx` 49; `SpaceContent.tsx` 39 — **412 LOC** | JSX/CSS trùng ngữ nghĩa, selector không dùng, token/cascade; phải khóa DOM và screenshot trước khi sửa |
| Routing / page composition | 9 route page tiêu biểu — **245 LOC** | Ba preview route lặp parse ID; hai detail route lặp decode slug; cần giữ metadata, canonical, 404 và access behavior |
| Content / CMS readers | `read-post.ts` 47; `read-site.ts` 42; `read-spaces.ts` 41 — **130 LOC** | Ba private readers lặp auth + 404 handling; ba published detail readers có mẫu query slug nhưng projection khác nhau |

Không có `src/lib`, `src/services` hoặc `src/hooks` hiện hữu. Không tạo các thư mục/tầng đó chỉ để khớp một sơ đồ kiến trúc.

## 5. Lộ trình và trạng thái phase

| Phase | Phạm vi | Trạng thái | Điều kiện chuyển phase |
|---|---|---|---|
| 1 | Baseline, build/type-check/test hiện trạng và khóa UI/API behavior | **Một phần hoàn tất; browser/fixture baseline còn mở** | Đo baseline có thể tái lập; xác nhận read-only API; có browser snapshot và fixture integration baseline hoặc ghi rõ blocker |
| 2 | Data access và CMS layer | **PASS cho private-reader slice** | Next build, schema snapshot, HTTP/Payload integration trên đúng Preview candidate |
| 3 | Routing và page composition | **COMPLETE — review toàn bộ frontend routes; không có lát runtime đạt ngưỡng lợi ích** | Đã kiểm tra 13 route pages; URL, params, metadata, canonical, 404, access và page composition được giữ nguyên. Các điểm giống cú pháp không đạt Rule of Three hoặc không giảm LOC/độ phức tạp nên không trừu tượng hóa |
| 4 | UI components và CSS | Chưa bắt đầu — phụ thuộc browser baseline | Screenshot/DOM/accessibility comparison trên viewport/theme/state cố định |
| 5 | Motion và interaction engine | Chưa bắt đầu — phụ thuộc browser baseline | Lifecycle, timing, hover, scroll, keyboard và reduced-motion được kiểm trực tiếp |
| 6 | Clean dead code và scripts | Đang audit; đã hợp nhất fingerprint helper dùng chung cho 5 Preview jobs | Chỉ xóa khi có chứng cứ không còn caller/reference; giữ nguyên test/fixture cần thiết |
| 7 | Full acceptance checks | Chưa bắt đầu | Build, typecheck, checks, test suite, audit, UI/API regression và LOC report đều có kết quả |

### Phase 1 — Kết quả và phần còn mở

**Đã có bằng chứng:**

- Baseline Git tree: 304 tracked files, 159 code/config files.
- CI [#47288527371](https://github.com/quangson2809/son-space/actions/runs/47288527371): hai jobs thành công; source, motion, resources, contact, plan, prototype, typecheck và dependency audit đã chạy. Phép đo baseline/candidate tái lập thành công: 7.124 → 7.364 LOC; runtime không đổi.
- Preview build exact baseline SHA đã qua Next production compile, schema snapshot và read-only HTTP verification theo [baseline report](refactor-baseline-20261130.md).
- Đã kiểm tra `package.json`: không có lint script riêng.

**Chưa được nghiệm thu:**

- Browser screenshot baseline: **BLOCKED** do Preview yêu cầu Vercel authentication và môi trường browser hiện tại không có session được cấp quyền.
- Browser desktop/mobile, keyboard, reduced-motion và visual comparison: **NOT_RUN**.
- Write integration fixtures (`verify:preview`, `verify:v1`, `verify:http:fixtures` và các fixture jobs): chưa chạy lại trên exact baseline SHA.
- Dependency audit: High advisory mới ở DOMPurify 3.4.17 (transitive từ Monaco Editor) đã được xử lý bằng override 3.5.0 và lockfile commit `b9e7a74`; CI #472885 xác nhận `npm ci`, typecheck và `npm audit --audit-level=high` PASS, còn 5 moderate/0 high/0 critical. Advisory: [GHSA-hrxw-jjj6-2g2j](https://github.com/advisories/GHSA-hrxw-jjj6-2g2j), fixed in 3.5.0.
- npm `install-scripts` warnings cho ba bản esbuild và Node `ExperimentalWarning: stripTypeScriptTypes` vẫn là warning hiện hữu; không được coi là đã xử lý.

Không thay đổi deployment protection, không dùng Payload owner session để kiểm public UI và không chạy fixture ghi dữ liệu trên kho nội dung thật khi chưa xác nhận guard/rollback/cleanup.

## 6. Tiêu chuẩn nghiệm thu cuối

1. LOC cuối không vượt **4.986**, đo bằng cùng script và cùng phạm vi với baseline.
2. Báo cáo số file/dòng giảm ròng theo từng nhóm; nêu riêng generated, migration, prototype và test.
3. API contracts giữ nguyên: request/response, status/error, query semantics, auth, draft/public, metadata và canonical.
4. UI giữ nguyên: screenshot pixel comparison ở 360/768/1440, light/dark, reduced motion; DOM/text/links/controls và keyboard behavior không đổi.
5. Build, typecheck và toàn bộ checks/test phù hợp đều PASS; không có warning mới. Không có lint script hiện tại nên không được ghi lint PASS hoặc thêm linter dependency âm thầm.
6. Mọi abstraction mới có ít nhất ba caller cùng ngữ nghĩa; báo cáo rõ component/service nào đã hợp nhất và vì sao.
7. Không còn dead code chỉ khi đã kiểm tra static import, dynamic import, route, registry, CMS hook, script entrypoint và test references.
8. Mỗi lát có commit riêng, dễ review/rollback. Không merge PR, đổi Production hoặc phát hành website khi chưa được giao.

## 7. Kỷ luật thực hiện

- Backlog giữ trạng thái story `PW-41`; tài liệu này giữ chiến lược/phase gates; delivery register giữ bằng chứng chạy; ADR giữ quyết định kiến trúc.
- Làm từng lát nhỏ. Sau mỗi lát, review diff và chạy checks phù hợp trước khi tiếp tục.
- Nếu UI baseline hoặc fixture baseline chưa thể khóa, chỉ tiếp tục phần độc lập không ảnh hưởng contract; không đánh dấu gate đã đạt.
- Không force-push, không rewrite history, không sửa `main`, không chạy Production migration/deployment.

## 8. Bước tiếp theo

1. Baseline SHA và candidate đã được đo song song trong CI #472885; tiếp tục khóa API/browser behavior.
2. Kiểm lại API/read-only baseline và xác định cách chạy fixture integration có guard/cleanup trên Preview.
3. Phase 2 private-reader slice đã PASS trên Preview candidate `97ab7b4`: Next build, schema snapshot, 17 HTTP assertions và 14 native Payload assertions; xem [E-REF-03](../05-agile/delivery-register.md) và [progress report](refactor-progress-20261204.md).
4. Phase 3 đã COMPLETE sau khi rà soát đủ 13 frontend route pages (list/detail/space/home/about/contact/private preview/catch-all). Không có abstraction an toàn vừa đạt Rule of Three vừa giảm LOC hoặc complexity; không tạo helper/component mới chỉ để có diff. Kết quả chi tiết ở [progress report](refactor-progress-20261204.md), mục 11. Phase 4–5 tiếp tục BLOCKED cho đến khi có browser baseline.

