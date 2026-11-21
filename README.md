# Son's Space

Website cá nhân của Sơn: nơi người lạ, đối tác, bạn bè và khách hàng tìm hiểu con người, đánh giá công việc và bắt đầu kết nối.

Repository: [quangson2809/son-space](https://github.com/quangson2809/son-space), chế độ private. Tên hiển thị: **Son's Space**. Đây là nguồn chuẩn của mã ứng dụng và tài liệu phát triển.

## Bắt đầu từ đây

1. Đọc [mục lục tài liệu](docs/README.md) và [tầm nhìn, phạm vi](docs/01-product/product-brief.md).
2. Xem [nghiên cứu bốn website](docs/02-research/reference-study.md) và [20 mẫu đã chắt lọc](docs/02-research/pattern-catalog.md).
3. Đọc [kiến trúc hiện tại](docs/04-architecture/architecture.md), rồi chạy bản phác thảo.
4. Chọn công việc từ [kế hoạch Agile](docs/05-agile/agile-plan.md); ghi quyết định vào [nhật ký](docs/06-decisions/decision-log.md).

## Cấu trúc

| Đường dẫn | Nội dung |
|---|---|
| [docs/01-product/](docs/01-product/README.md) | Tầm nhìn, phạm vi, đối tượng và yêu cầu |
| [docs/02-research/](docs/02-research/README.md) | Website tham khảo, đối chiếu và câu hỏi thị trường |
| [docs/03-design/](docs/03-design/README.md) | UX, UI, design system và motion |
| [docs/04-architecture/](docs/04-architecture/README.md) | Kiến trúc, API, dữ liệu và ADR |
| [docs/05-agile/](docs/05-agile/README.md) | Roadmap, sprint và tiêu chí nghiệm thu |
| [docs/06-decisions/](docs/06-decisions/README.md) | Quyết định, thay đổi và điều còn mở |
| [src/](src/) | Bản phác thảo HTML, CSS, JavaScript đã khôi phục |
| [scripts/](scripts/) | Chạy local và kiểm tra nguồn, không cần thư viện ngoài |

## Chạy tại máy

Cần Node.js 22 trở lên và Git. Không cần cài dependency.

```sh
npm run dev
```

Mở http://127.0.0.1:4173. Server local hỗ trợ URL không có đuôi HTML như bản Vercel.

```sh
npm run check
```

Kiểm tra JSON, cú pháp JavaScript, liên kết nội bộ, fragment và ID trùng. Đây là kiểm tra tĩnh, không thay thế thao tác trên trình duyệt/mobile.

## Hiện trạng

- Khôi phục bản phác thảo từ SOURCE.json của https://son-personal-web.vercel.app/; nguồn gốc chi tiết trong [source-provenance.md](docs/04-architecture/source-provenance.md).
- Nền tảng hiện có: HTML/CSS/JavaScript tĩnh, 13 trang HTML; chưa có backend gửi email.
- Bài viết mẫu vẫn là nội dung mẫu. Nội dung cá nhân và thành tích cần Sơn duyệt.
- Đã xác nhận nhu cầu [tạo và định dạng bài qua cơ chế riêng](docs/01-product/content-authoring.md). Bản hiện tại chưa có trình soạn thảo; lựa chọn kỹ thuật còn mở.
- Giữ noindex của phác thảo. Repository này chưa thay đổi production.
- Kế hoạch Agile là đề xuất; chưa có sprint được khởi động hoặc story được nghiệm thu nhờ việc nhập tài liệu.

## Nguồn tài liệu chuẩn

Repository này là nơi cập nhật source, yêu cầu, thiết kế, kế hoạch và quyết định. Tài liệu phải phân biệt **đã xác nhận**, **đề xuất**, **chưa rõ** và **đã kiểm chứng**.

Các bản ChatGPT trước khi nhập chỉ dùng để truy nguồn. Tài nguyên dung lượng lớn có thể lưu bên ngoài và dẫn link từ tài liệu; không đưa token, mật khẩu, dữ liệu khách hàng hoặc thông tin chưa được phép công khai vào Git.

Xem [quy tắc cập nhật](docs/06-decisions/documentation-policy.md).

## Vercel

File [vercel.json](vercel.json) giữ các quy tắc của bản phác thảo và đặt outputDirectory là src. Chưa kết nối repository này với Vercel hay tạo deployment mới trong lần nhập nguồn.

Các tệp KE_HOACH.md, VERIFICATION.md và SOURCE.json trong src là tài nguyên xuất kèm bản phác thảo cũ để giữ các liên kết đang có. Tài liệu hiện hành nằm trong docs. Xem [ghi chú phục hồi](docs/04-architecture/source-provenance.md) trước khi thay thế cơ chế xuất nguồn.

## Quyền sử dụng

Chưa chọn giấy phép phân phối mã nguồn. Không coi các hình, bài viết, nhận diện hoặc code của website tham khảo là tài sản được cấp quyền dùng lại.
