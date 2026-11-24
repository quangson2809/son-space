# Son's Space

Phần mềm website cá nhân của Sơn: nhà tuyển dụng tìm hiểu năng lực phát triển phần mềm; người đọc xem bài viết/video, dự án đã làm/đang làm và những chia sẻ về bản thân.

**Baseline phát triển hiện hành: SDLC 3.0 — 21/11/2026.** Thay thế cách điều hành 1.x/2.0; dùng lại nghiên cứu và prototype có nguồn. Git là nguồn chuẩn của mã và tài liệu.

## Đọc và bắt đầu công việc

Luồng Git/review: [CONTRIBUTING](CONTRIBUTING.md). [Đợt chuẩn bị hiện tại](docs/05-agile/current-iteration.md) và [hồ sơ chọn công nghệ](docs/04-architecture/technology-decision-brief.md).

Trước task mới: đọc [AGENTS.md](AGENTS.md) và [bộ quy tắc dự án PRJ-01–PRJ-24](docs/06-decisions/project-rules.md). Rules chỉ rõ phạm vi, cách áp dụng và bằng chứng phải có; không tự chốt stack hoặc kích hoạt CI.

1. [Kết quả rà soát bản Git cũ](docs/02-research/baseline-audit.md): thiếu gì, giữ gì, thay gì.
2. [Kế hoạch SDLC](docs/05-agile/sdlc-plan.md): bảy giai đoạn, đầu ra, trách nhiệm, điều kiện chuyển bước.
3. [Yêu cầu](docs/01-product/requirements.md) → [kịch bản](docs/01-product/use-cases.md) → [thiết kế màn hình](docs/03-design/screen-specifications.md).
4. [Kiến trúc](docs/04-architecture/architecture.md), [công nghệ theo từng phần](docs/04-architecture/technology-stack.md), [dữ liệu/API](docs/04-architecture/api-and-data.md).
5. [Product Backlog](docs/05-agile/product-backlog.md), [S01](docs/05-agile/sprints/S01.md), [kiểm thử](docs/05-agile/test-strategy.md), [trạng thái/bằng chứng](docs/05-agile/delivery-register.md).

[Mục lục và nơi quản lý từng loại thông tin](docs/README.md). [Phác thảo cấu trúc ba màn hình](docs/03-design/wireframes.svg).

## Hiện trạng, không nhầm với thiết kế đích

| Phần | Trạng thái thực tế |
|---|---|
| Source | Prototype 13 trang ở src được giữ; bộ thử Next/Payload có Preview riêng ở spikes/pw15, chưa thay toàn bộ sản phẩm |
| Tạo/lưu/publish | Sơn đã tạo post, DB xác nhận đã publish; có kiểm server/HTTP và phục hồi một bài thử. Browser/editor đầy đủ chưa nghiệm thu |
| CMS, tài khoản quản trị | Admin/REST đã có, owner thật đã bootstrap riêng. Fixture đã dọn; mật khẩu không đưa vào source/log |
| PostgreSQL thử | Payload từ Vercel đã kết nối son-space-dev, chạy migration 10 bảng; TLS client→pooler đã xác minh CA/hostname; upstream SSL=true sau Enforce SSL |
| GitHub Actions | [CI source 28975c8](https://github.com/quangson2809/son-space/actions/runs/45444249622) PASS: source/plan/build prototype, clean install/typecheck và audit high/critical; kiểm DB/HTTP chạy riêng ở Vercel Preview |
| Next.js + Payload + PostgreSQL | Đã chọn A, có lockfile và lát tích hợp Preview; [PW-15](docs/04-architecture/pw-15-experiment.md) đang thực hiện, chưa Done |
| SDLC 3.0 | Hồ sơ thiết kế/kế hoạch mới, chưa phải phần mềm R1 đã nghiệm thu |
| Sprint | Chưa Active; không tự đặt lịch hoặc sức chứa cho Sơn |
| Vercel | [CMS Preview kiểm chứng](https://son-personal-3m71foofr-quangson2809s-projects.vercel.app/) READY tại 28975c8; giữ Protection/noindex. Bản tiếp theo và bằng chứng ở delivery register; chưa promote Production |

## Chạy và kiểm tra phần hiện có

Cần Node.js 22 trở lên. Không cần cài package cho prototype.

```sh
npm run dev
npm run check
npm run check:plan
npm run build:preview
```

Mở http://127.0.0.1:4173. Hai lệnh kiểm tra xác minh source tĩnh và tính nhất quán hồ sơ; build xuất runtime vào dist, không phát hành snapshot/tài liệu trong src. Các lệnh này không thay cho kiểm thử CMS, UI hoặc UAT.

## Cấu trúc và quy tắc

| Vị trí | Nội dung |
|---|---|
| docs/01-product | Tầm nhìn, khả thi, yêu cầu, kịch bản và biên tập |
| docs/02-research | Nghiên cứu cũ, audit, nguồn phương pháp |
| docs/03-design | UX, màn hình, UI, motion, wireframe |
| docs/04-architecture | Hiện trạng/đích, công nghệ, dữ liệu/API, ADR và vận hành |
| docs/05-agile | SDLC, backlog, sprint, kiểm thử, truy vết và bằng chứng |
| docs/06-decisions | Quyết định, thay đổi và chính sách tài liệu |
| src | Prototype ứng dụng; giữ để tham khảo và đối chiếu khi thay nền |
| scripts | Công cụ chạy và kiểm tra prototype/hồ sơ |
| spikes/pw15 | Next/Payload, collections, migration và phép kiểm DB thử; [hướng dẫn riêng](spikes/pw15/README.md) |

Không sửa HTML từng bài để phát triển kho nội dung mới. Không tự coi dữ liệu mẫu là tiểu sử, thành tích hoặc nội dung đã duyệt. Giữ noindex cho preview. Chưa chọn giấy phép phân phối source; tài sản của website tham khảo chỉ được dẫn nguồn.

Lịch sử cũ nằm trong Git; không vận hành nhiều bản kế hoạch song song. Các tệp xuất cũ trong src chỉ là snapshot, xem [nguồn gốc](docs/04-architecture/source-provenance.md).

## Thử luồng biên tập Preview

Mở [CMS Preview](https://son-personal-3m71foofr-quangson2809s-projects.vercel.app/admin), đăng nhập bằng email đã cung cấp và mật khẩu Sơn đặt qua Vercel PW15_OWNER_PASSWORD. Trong Posts tạo bài, nhập title/slug/excerpt/body, lưu nháp và dùng Preview. Publish để đọc tại /bai-viet/<slug>; sửa thành nháp giữ bản public cũ đến khi publish lại. Preview riêng dùng /xem-truoc/<id> và cùng renderer.

Source có kiểm server/HTTP/DOM, Sơn chưa nghiệm thu browser/clipboard. Audit hiện 0 high/critical, còn 5 moderate ở tooling; [hồ sơ audit](docs/04-architecture/pw-15-dependency-audit.md). PW-15 In Progress, không phải R1 ra mắt.

[Các bước thử editor trên Preview](docs/04-architecture/pw-15-editor-check.md) hướng dẫn lưu/mở lại, quyền xem trước, publish/nháp sửa, clipboard, lỗi lưu/hết phiên và kiểm tra kích thước/bàn phím. Kết quả thực tế tiếp tục ghi ở delivery register.

Bản Preview hiện hành đã sửa lookup slug: giải mã URL đúng một lần trước truy vấn, giữ nguyên slug đã lưu. Phép thử có slug tiếng Việt/khoảng trắng/dấu %, URL ASCII và URL mã hóa lỗi. Xem bằng chứng hiện hành trong delivery register.
