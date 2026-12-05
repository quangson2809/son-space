# Baseline refactor toàn dự án — 30/11/2026

## Phạm vi và bất biến

- Baseline `c456b6fdbe2c7de1efca4b1389407a1c6a58e6c2`; nhánh `refactor/project-architecture`. Chưa sửa runtime.
- North Star: giảm ròng ít nhất 30% tổng LOC code/config, không nén dòng hoặc xóa kiểm thử để đạt số liệu. Rule of Three: chỉ gom mẫu có ít nhất ba vị trí cùng ngữ nghĩa. Ưu tiên code chết và lớp thừa; không thêm generic repository hoặc thư viện UI mới.
- Bảo toàn layout, CSS cascade/computed styles, route, text, accessibility, state, timing/hover/intro/scroll, CMS admin, schema/migration, request/response và quyền. Không đổi dữ liệu, production hay secret.
- Chỉ tách logic nghiệp vụ/data khỏi UI; route Next.js vẫn là composition boundary. Tận dụng Local API và cơ chế framework. Không trừu tượng hóa các hành vi chỉ giống cú pháp nhưng khác ngữ nghĩa.

## Số liệu

Đếm dòng vật lý từ các blob tại baseline; không tính dòng rỗng cuối tệp. 304 tệp tracked. Có 159 tệp code/config:

| Nhóm | Tệp | LOC |
|---|---:|---:|
| Runtime tự viết src | 93 | 3092 |
| Scripts / test / ops | 28 | 2056 |
| Config ứng dụng và CI | 11 | 247 |
| Prototype | 18 | 257 |
| Migration TS | 6 | 759 |
| Generated (types/import map/next-env) | 3 | 713 |
| Tổng | 159 | 7124 |

JSON snapshot schema: 5 tệp, 14768 dòng, không tính vào LOC code/config. Tài liệu, asset, lockfile ngoài chỉ số code. Target tổng <= 4986 (giảm ròng >= 2138); runtime theo dõi riêng <= 2164. Test và guard mới cũng tính vào tổng sau refactor. Không xóa migration/generated/prototype để làm đẹp KPI. Theo dõi thêm nonblank và bytes; CSS/JSX hiện viết nhiều khai báo một dòng. Đã tái lập phép đo bằng GitHub Actions [#47288527371](https://github.com/quangson2809/son-space/actions/runs/47288527371), checkout toàn bộ Git history và chạy cùng script trên baseline SHA cùng candidate merge tree. Baseline `c456b6f`: 304 tracked files, 159 code/config files, 7.124 LOC và 6.786 nonblank LOC. Candidate merge tree `9def391`: 308 tracked files, 161 code/config files, 7.350 LOC và 6.995 nonblank LOC. Kết quả xác nhận số baseline đã ghi; candidate tăng do tooling/CI, chưa có runtime refactor.

## 5 khu vực ưu tiên từ source review

1. Content/data/CMS: read-post, read-site, read-spaces lặp published slug query, private auth/404, select khác nhau cần giữ; Posts/Projects/Spaces lặp access policy nhưng Spaces không được create. Không làm thay đổi contract hoặc quyền.
2. Motion: motion-effects (205 LOC), StudioMotion (104), FallingLeaves (83), SiteNavigation (77), scroll-smoothing; review từng event/observer/RAF lifecycle, timing, pointer and reduced motion. Không gom nếu chưa có 3 instance cùng trách nhiệm.
3. UI/CSS: StudioHome (104), studio.css (119), tokens.css (101), resource/spaces/contact sections. Giữ class/DOM/CSS cascade, tokens và SVG; audit selector dead bằng toàn bộ route/state trước xóa.
4. Routes/composition: public details, list filters, 3 private preview routes; page chỉ compose, data/params/error mapping được đặt đúng boundary. Giữ metadata/cache/access và URL.
5. Tests/ops: http-smoke (277), integration-smoke (176), verify-site-content (186), media-preview-job (137); kiểm 3+ mẫu request/fixture/startup/cleanup, không bỏ assertion. Job có ghi dữ liệu chỉ trên môi trường được phép.

Đây là thứ tự ưu tiên định tính dựa trên code; chưa phải clone detector toàn repository.

## Baseline kiểm chứng

GitHub Actions [46457415711](https://github.com/quangson2809/son-space/actions/runs/46457415711), event push main, exact SHA, 2 jobs success: clean install, check, check:motion, check:resources, check:contact, check:plan, check:prototype, build:prototype, typecheck, audit high/critical. Không có lệnh lint riêng trong package.json; 5 moderate advisories đã ghi trong evidence cũ, không được tuyên bố hết cảnh báo.

Preview runtime [400e2cb](https://son-personal-dkpusfnqk-quangson2809s-projects.vercel.app/) READY trước đó; delta tới baseline là docs và script media job. Preview baseline exact SHA [build](https://vercel.com/quangson2809s-projects/son-personal-web/6pyXsDWorLWjhw7QsHwHYd8zDm6R) READY; build exact SHA đã qua typecheck, Preview guard, PW15_SCHEMA_SNAPSHOT (no pending schema difference), Next production compile và verify:http (11 route 200, 8 route 404, guest/metadata/media SSR). URL: https://son-personal-9qoy0tntg-quangson2809s-projects.vercel.app/. Không promote Production. Build warnings baseline: npm unknown env config cache-dir và install-scripts (esbuild 0.18.20, 0.25.12, 0.28.2). Giữ lại để so sánh cảnh báo mới.

Các fixture write suite (verify:preview, verify:v1, verify:http:fixtures và jobs media/contact/spaces) chưa chạy lại trên baseline exact SHA. Không chạy migration/fixture ghi dữ liệu trên kho nội dung chung chỉ để lấy PASS; cần môi trường fixture cô lập và cleanup xác nhận. Media S3 lỗi 403 SignatureDoesNotMatch tồn tại trước refactor. Browser/editor/mobile, snapshot, full restore chưa PASS.

## Khóa UI/API trước khi sửa runtime

`scripts/visual-regression.py` bổ sung capture/compare read-only, không thêm package vào runtime. Dùng Python Playwright/Pillow trong môi trường test riêng; cùng Chromium/OS/font, dataset cố định, 360/768/1440, light/dark, reduced motion để ảnh tĩnh ổn định. Capture tất cả route public chính và detail từ API, list filters, menu mobile; so pixel 0 diff, text/links/form contract, JSON response hash và trạng thái guest. Snapshot ảnh và auth state ngoài repo. Guest Vercel auth được phép nhưng không dùng Payload owner session cho test public. Chưa capture được do môi trường browser hiện tại không resolve được hostname Preview và không có Vercel CLI/token được cấp quyền. Không thay protection để vượt qua.

```sh
python scripts/visual-regression.py capture --url BASELINE_ORIGIN --out /tmp/son-baseline --storage-state /tmp/preview-auth.json
python scripts/visual-regression.py capture --url CANDIDATE_ORIGIN --out /tmp/son-candidate --storage-state /tmp/preview-auth.json
python scripts/visual-regression.py compare --before /tmp/son-baseline --after /tmp/son-candidate
```

Harness tĩnh không thay motion test: giữ check:motion và cần browser E2E normal motion intro/reload, hover, scroll, drawer, theme, contact, private preview, editor draft/publish, media; xác nhận không thêm lỗi console/warning. Không giảm oracle nếu ảnh khác hoặc baseline test fail.

## Trình tự commit

- 0: baseline report, reproducible measurement, regression harness; không đổi runtime.
- 1: xác nhận build, fixture/API và browser baseline; nếu chưa có, giữ gate BLOCKED.
- 2: content access/readers (3+), riêng access control và query; giữ generated/schema.
- 3: route composition và state/data boundary.
- 4: component/style reuse; chỉ group CSS khi cascade tương đương, giữ selector và DOM.
- 5: motion controllers, listener cleanup, config; test từng behavior trước/sau.
- 6: dead-code và scripts; audit dynamic imports/registry/CMS generated references; không xóa test/fixture đang cần.
- 7: full build/typecheck/check/linter nếu được bổ sung, audit, API/native integration, browser snapshots, report LOC/net bytes/clone/component/service trước-sau. Từng commit kiểm tra độc lập; không merge main hoặc release nếu gate chưa đạt.

Quyết định thiết kế: modular monolith trên Next/Payload hiện tại. Giữ composition ở app; data/use cases tách khỏi presentational components; adapter cho provider chỉ khi có 3 điểm lặp hoặc boundary thực sự cần thay thế, không tạo generic wrapper. Giữ module hiện hữu trước khi đổi tên/di chuyển hàng loạt. Không thay dependency, schema, migration, UI trong commit baseline.
