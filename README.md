# Son’s Space

Website cá nhân của Sơn, dùng Next.js/React, Payload CMS và Supabase PostgreSQL. Source chuẩn là quangson2809/son-space. Runtime hiện ở root; prototype tĩnh được giữ tại prototype để tham khảo. Không coi source tích hợp hoặc Preview là bản đã ra mắt.

## Phạm vi hiện hành

Ưu tiên mới trước các bước ra mắt: Sơn yêu cầu tự seed khung giới thiệu/nội dung mẫu rồi lập sprint nghiên cứu tham chiếu và cải thiện visual. [Khung mẫu](docs/01-product/sample-content-frame.md) đã có trên Preview; [nghiên cứu cập nhật](docs/02-research/visual-reference-review-20261125.md) và [VIS-01](docs/05-agile/sprints/VIS-01.md) là đầu vào tiếp theo. VIS-01 giữ Forecast, chưa Active. Sơn đã chọn Studio và yêu cầu bớt cảm giác AI/tĩnh. [Studio và motion](docs/03-design/studio-motion-20261125.md) đã tích hợp vào homepage; [hai phương án](docs/03-design/visual-proposals-20261125.md) giữ bối cảnh lựa chọn. Browser/mobile/hover/reduced-motion và cảm xúc vẫn cần kiểm trực tiếp.

Bước 1–5 đã được bàn giao; Sơn đã yêu cầu **bắt đầu bước 6 — chuẩn bị ra mắt V1**. [Readiness hiện hành](docs/05-agile/v1-launch-readiness.md) giữ cổng còn lại, nguồn/bằng chứng và quyết định cần chốt. Chưa có quyết định phát hành Production; không tự ghi browser/UAT đã đạt hoặc kích hoạt Sprint.

Trước thay đổi, đọc [AGENTS](AGENTS.md), [project rules](docs/06-decisions/project-rules.md), [requirements](docs/01-product/requirements.md), [use cases](docs/01-product/use-cases.md), [screen specifications](docs/03-design/screen-specifications.md) và source liên quan.

## Chức năng trong source

| Đường dẫn | Hành vi |
|---|---|
| / | Giới thiệu ngắn từ hồ sơ đã publish, bài mới và dự án công khai |
| /bai-viet | Danh sách từ CMS, tìm tiếng Việt có/không dấu và phân trang |
| /bai-viet/:slug | Trang đọc bản published; slug được giải mã đúng một lần |
| /du-an, /du-an/:slug | Danh sách/case study có trạng thái, phần đóng góp và bằng chứng |
| /ve-son, /lien-he | Hồ sơ và các kênh được chủ nội dung publish |
| /thu-nghiem/studio, /thu-nghiem/notebook | Studio đã chọn và Notebook tham khảo, bằng CMS; các route thử chỉ Preview, ngoài Preview trả 404 |
| /admin | Native Payload Admin, Posts, Projects và global Hồ sơ và liên hệ |
| /xem-truoc/:id, /xem-truoc/du-an/:id | Bản lưu gần nhất, kiểm phiên/quyền ở server |

Bài/dự án giữ slug sau lần publish đầu. Ngày publish/cập nhật public và trường tìm kiếm do server quản lý; lưu nháp mới không đổi bản công khai. Nội dung mẫu/fixture không phải thành tích hoặc tiểu sử đã được duyệt. Hồ sơ/dự án/liên hệ chưa có dữ liệu public thì hiển thị trạng thái rỗng; không tự lấy email quản trị làm kênh liên hệ.

## Chạy và kiểm tra

Node 24.22.3, phiên bản/lockfile kế thừa PW-15. Sao chép .env.example thành .env.local, điền secret bằng kênh riêng; không commit env. DATABASE_CA_CERT là CA công khai để xác minh TLS, không tắt rejectUnauthorized.

```sh
npm ci
npm run dev
npm run check
npm run check:plan
npm run typecheck
npm run check:prototype
```

npm run verify:preview chỉ chạy với DB dev son-space-dev và VERCEL_ENV=preview: guard → type/định dạng/snapshot → native migration → kiểm server → kiểm V1. npm run build sinh import map và Next build. npm run verify:http kiểm production server loopback với fixture riêng sau build. Các lệnh ghi dữ liệu thử dọn đúng ID trong finally, không reset DB.

Root vercel.json hiện dành cho Preview có các cổng trên; chưa là cấu hình phát hành Production. Không chạy down/reset/fresh trên dữ liệu thật hoặc bootstrap lại owner đã tồn tại. Không thêm DB/provider/package ngoài phạm vi đã giao.

## Candidate chuẩn bị ra mắt V1

[Website Preview](https://son-personal-i990i2mkm-quangson2809s-projects.vercel.app/), [CMS](https://son-personal-i990i2mkm-quangson2809s-projects.vercel.app/admin), [bài viết hiện có](https://son-personal-i990i2mkm-quangson2809s-projects.vercel.app/bai-viet/Sinh%20vi%C3%AAn%20). Runtime source **d3f94a50c23281cf25d53ee5a1cb9296624b9aca**; head tài liệu có thể mới hơn runtime. [Chuẩn bị bước 6](docs/05-agile/v1-launch-readiness.md) và E-STUDIO-MOTION-09 trong [delivery register](docs/05-agile/delivery-register.md) giữ kết quả/giới hạn. Đây là Preview chưa ra mắt; các Preview chẩn đoán/job receipt cũ chỉ là bằng chứng lịch sử.

## Quản trị nội dung

Preview hiện có một hồ sơ, ba dự án, hai bài mẫu và ba kênh minh họa được gắn nhãn; một bài thật được giữ nguyên. Các kênh example.com/example.invalid không phải địa chỉ nhận liên hệ của Sơn. Thay nội dung tại CMS theo [khung mẫu](docs/01-product/sample-content-frame.md). Seed là job riêng, không tự chạy khi deploy web thường lệ; xem [receipt](docs/04-architecture/evidence/sample-seed-verification.json).

- Posts: tạo bài, lưu nháp, xem trước rồi publish có chủ đích. Sửa nháp giữ bản public cũ.
- Projects: nhập tên/slug/tóm tắt/trạng thái, vai trò/đóng góp, phần nội dung và liên kết bằng chứng được phép công khai; dùng Draft/Preview/Publish chuẩn.
- Hồ sơ và liên hệ: nhập thông tin muốn chia sẻ, chủ đề quan tâm, kênh đã được phép công khai và dự án nổi bật; publish để đưa lên website. Nháp global bị chặn trên cả API và SSR.
- Tiếp tục biên tập bằng URL CMS của Preview hiện hành tại delivery register; các Preview cũ giữ làm bằng chứng lịch sử, không dùng làm điểm biên tập sau chuyển nền.

Email recovery, provider media, nhập Word/Notion và public launch chưa được nhận hoàn tất từ đợt này. Danh sách/tìm kiếm đọc kho nội dung hiện hành, không dùng search-index.json sửa tay.

## Hồ sơ và bằng chứng

[Product Backlog](docs/05-agile/product-backlog.md) giữ trạng thái story; [current iteration](docs/05-agile/current-iteration.md) giữ task; [delivery register](docs/05-agile/delivery-register.md) giữ kết quả theo commit/Preview; [test strategy](docs/05-agile/test-strategy.md) giữ test intent. [Kiến trúc](docs/04-architecture/architecture.md) và [data/API](docs/04-architecture/api-and-data.md) mô tả ranh giới đã triển khai và phần còn đề xuất.

[Checklist editor](docs/04-architecture/pw-15-editor-check.md), [release gate](docs/05-agile/quality-and-release.md), [runbook](docs/04-architecture/deployment-and-operations.md). Dừng trước các thao tác ra mắt; dữ liệu thật, browser/UAT và phục hồi đầy đủ cần được kiểm ở bước 6.
