# Phát triển và review Son's Space

Đọc [AGENTS](AGENTS.md), [rules](docs/06-decisions/project-rules.md) và [kế hoạch SDLC](docs/05-agile/sdlc-plan.md) trước khi sửa. Repo chuẩn: quangson2809/son-space; các bản snapshot cũ không là nhánh phát triển.

## Luồng Git áp dụng từ 23/11/2026

- main giữ phiên bản đã review và kiểm tra; không force push hoặc thay lịch sử.
- Một nhánh theo mục tiêu: feature/…, fix/… hoặc chore/…. Không mở nhiều nhánh cho cùng lát chức năng.
- PR trình bày vấn đề, hành vi sau thay đổi, phạm vi, cách kiểm chứng và phần chưa đạt; dẫn story/ADR liên quan.
- Nhóm commit theo thay đổi có thể review riêng; không trộn thay nền, nội dung cá nhân và chỉnh giao diện trong một commit lớn.
- Tự review diff trước cập nhật nguồn chung. Không tự ghi Sơn đã review. Không cấu hình branch protection hoặc thay quyền truy cập trong đợt chuẩn bị này.

## Kiểm tra phần hiện có

```sh
npm run check
npm run check:plan
npm run build:preview
```

Không cần dependency cho prototype. Build tạo dist từ danh sách tệp runtime cho phép; không đưa SOURCE.json, báo cáo kiểm tra, kế hoạch hoặc vercel.json trong src vào web. dist là đầu ra sinh lại, không commit.

UI thay đổi phải thử trực tiếp; kiểm source, browser, CI và UAT là các loại bằng chứng khác nhau. Chưa có CI run thì không báo CI xanh. Khôi phục code không thay backup nội dung DB/media.

## Ranh giới kiến trúc khi chuyển nền

Hiện chỉ src là prototype. Cấu trúc đích nằm trong [kiến trúc](docs/04-architecture/architecture.md); chưa tạo các thư mục module rỗng hoặc cài framework để minh họa kế hoạch.

Nếu Sơn chọn phương án Next.js/Payload: route đảm nhiệm điều phối; CMS giữ collections, validation và access; server giữ truy vấn có kiểm quyền; component hiển thị nhận dữ liệu phù hợp; importer chuyển nguồn về mô hình chung. Không tạo backend/auth song song với CMS khi không có lý do.

Chốt công nghệ trước cài/tích hợp theo [hồ sơ lựa chọn](docs/04-architecture/technology-decision-brief.md). Version/lockfile, schema, checker và cấu hình deploy phải đổi cùng PR chuyển nền.

## Bàn giao và tiếp tục phiên

Backlog giữ trạng thái story; Sprint giữ Goal/task; ADR giữ quyết định; delivery register giữ kiểm chứng. [Đợt chuẩn bị hiện tại](docs/05-agile/current-iteration.md) chỉ giữ mục tiêu/task của đợt, không nhân bản bảng trạng thái story. Ghi đúng commit, preview, giới hạn và việc tiếp theo.
