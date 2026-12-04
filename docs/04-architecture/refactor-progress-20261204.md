# Tiến độ refactor kiến trúc — 04/12/2026

> **Trạng thái:** Phase 2 đã bắt đầu; lát private content reader đã được commit. Chưa nghiệm thu runtime.
> **Repository:** `quangson2809/son-space`
> **Branch:** `refactor/project-architecture`
> **Runtime snapshot:** `93455a29d04a95990bdd12930e179bce2bcde341` (trước các commit chỉ cập nhật tài liệu trong chuỗi báo cáo này)
> **Baseline:** `c456b6fdbe2c7de1efca4b1389407a1c6a58e6c2`
> **PR:** [#6 — Draft](https://github.com/quangson2809/son-space/pull/6)

## 1. Xác nhận trạng thái hiện tại

Đã đối chiếu branch ref, PR và GitHub Actions trực tiếp:

- Runtime snapshot là `93455a2`; sau đó branch chỉ nhận các commit tài liệu. PR #6 vẫn mở, Draft, target `main`.
- CI cho runtime snapshot: [Run #47291814969](https://github.com/quangson2809/son-space/actions/runs/47291814969), kết luận **success**.
- Hai job đều PASS: source/plan/prototype checks và application type-check/dependency audit.
- Run #47291814969 khớp với runtime snapshot `93455a2`. Các commit tài liệu phát sinh sau đó có CI riêng; xem run branch mới nhất trước khi kết luận trạng thái HEAD hiện hành.
- CI trên đây không chứng minh browser visual regression, full Preview integration hoặc Next production build trên HEAD.

## 2. Lát runtime đã thực hiện

Commit [873e0bb](https://github.com/quangson2809/son-space/commit/873e0bb053be9025e11195446814691aea332f8c) đưa phần xác thực/đọc dữ liệu riêng tư dùng chung vào `src/content/private-reader.ts`. Commit [93455a2](https://github.com/quangson2809/son-space/commit/93455a29d04a95990bdd12930e179bce2bcde341) tiếp tục thay dynamic import cấu hình Payload bằng static import.

Ba reader sử dụng:

- `readPrivateDraft` — collection `posts`.
- `readPrivateProject` — collection `projects`.
- `readPrivateSpace` — collection `spaces`.

Phần dùng chung chỉ bao gồm khởi tạo Payload Local API, xác thực owner từ request headers và chuyển lỗi 404 thành `null`. Từng reader vẫn giữ nguyên collection, ID, user, `overrideAccess`, `draft`, `depth` và projection riêng.

**Contract guard khi review:**

- Không đổi request/response hoặc dữ liệu trả về của các route.
- Không đổi quyền owner/guest, draft/public hoặc cách route xử lý `null` bằng 404.
- Không đổi schema, migration, CMS content hay Production.
- Không thêm dependency.

Đây là một bước tách trách nhiệm nhỏ theo Rule of Three, không phải hoàn tất data-access layer. Diff runtime của lát này (hai commit `873e0bb` và `93455a2`) thêm 36 dòng, xóa 25 dòng, net **+11 LOC** trong bốn file reader. Vì vậy lát này loại bỏ phần logic trùng lặp nhưng chưa giảm tổng LOC; chi phí type/helper cần được đánh giá bằng lợi ích bảo trì và kiểm chứng runtime. Không lấy lát này làm bằng chứng đạt KPI 30%. Cần tiếp tục kiểm tra test/runtime trước khi mở rộng abstraction.

## 3. Bằng chứng kiểm chứng

| Gate | Trạng thái | Bằng chứng / giới hạn |
|---|---|---|
| Branch và commit identity | PASS | HEAD `93455a2` |
| Source/document checks | PASS | [Actions #47291814969](https://github.com/quangson2809/son-space/actions/runs/47291814969) |
| Type-check | PASS | Job `Application types and dependency audit` |
| High/critical dependency audit | PASS | Cùng job; không có advisory high/critical làm fail gate |
| Prototype checks/build | PASS | Job `Application, prototype and plan` |
| Next production build cho runtime HEAD | NOT_VERIFIED | Không nằm trong hai job CI nêu trên |
| Payload/HTTP integration trên runtime HEAD | NOT_VERIFIED | Kết quả Preview cũ không được gán cho commit này |
| Browser visual regression | BLOCKED / NOT_RUN | Chưa có browser session được cấp quyền và screenshot baseline |
| Full lint | NOT_RUN | Repository hiện chưa khai báo lint script riêng |
| LOC sau lát refactor | AWAITING_MEASUREMENT | CI chạy paired LOC measurement; cần đọc số candidate từ output/log trước khi công bố |

Không dùng CI xanh để suy ra các gate NOT_VERIFIED đã PASS.

## 4. Kế hoạch thực thi tiếp theo

### Phase 2 — Data access và CMS

1. Kiểm tra toàn bộ reader và call sites, phân biệt logic thực sự cùng ngữ nghĩa với những query chỉ giống cú pháp.
2. Kiểm tra `private-reader` về lỗi auth, lỗi Payload ngoài 404, headers, owner scope và lifecycle.
3. Chạy Preview build và integration phù hợp trên đúng commit sau mỗi lát.
4. Chỉ tiếp tục abstraction nếu có ít nhất ba caller cùng semantics; giữ projection/query riêng của từng collection.
5. Không thay đổi schema, migration, public output, CMS data hoặc API contracts.

### Phase 3 — Routing và page composition

Sau khi Phase 2 có bằng chứng phù hợp, rà soát route preview/detail. Ưu tiên helper nhỏ cho mẫu lặp đủ ba caller; giữ nguyên URL, params, metadata, canonical, status và 404.

### Các phase sau

UI/CSS và motion chỉ được sửa khi có baseline browser đủ dùng. Dead-code cleanup chỉ thực hiện sau khi kiểm tra import tĩnh/động, route, registry, hook, script entrypoint và test references.

## 5. LOC và mục tiêu 30%

- Baseline khóa: **7.124 LOC**.
- Mục tiêu tối đa: **4.986 LOC** (giảm ròng tối thiểu 2.138 LOC).
- Candidate trước runtime refactor được ghi nhận là **7.364 LOC** trong báo cáo chương trình; con số này không đại diện cho HEAD hiện tại.
- Chưa công bố LOC sau commit `93455a2` cho đến khi lấy được số đo paired baseline/candidate của CI mới nhất.
- Không xóa test, fixture, migration, generated code hoặc prototype cần thiết để đạt KPI. Không nén nhiều câu lệnh trên một dòng hay đổi phạm vi đếm.

## 6. Giới hạn vận hành

- Không sửa `main`, không merge PR #6, không force-push.
- Không thay đổi Production, deployment protection, schema/migration hoặc CMS content.
- PR tiếp tục ở Draft cho tới khi tất cả acceptance gates có bằng chứng.
- Báo cáo này là bản ghi tiến độ tại HEAD nêu trên; mọi kết quả sau đó phải gắn commit/run/deployment cụ thể.
