# Son's Space

Phần mềm website cá nhân của Sơn: hồ sơ phát triển phần mềm, dự án đã làm/đang làm, bài viết, video và những chia sẻ về bản thân.

Repository private: [quangson2809/son-space](https://github.com/quangson2809/son-space). Git là nguồn cập nhật mã và tài liệu.

## Bắt đầu phát triển

1. Đọc [kế hoạch điều hành 2.0](docs/05-agile/agile-plan.md) và [baseline yêu cầu](docs/01-product/requirements.md).
2. Chọn việc theo [Product Backlog](docs/05-agile/product-backlog.md), đối chiếu [Sprint S01](docs/05-agile/sprints/S01.md).
3. Đọc [kiến trúc](docs/04-architecture/architecture.md), ADR và source liên quan trước khi triển khai.
4. Bàn giao theo [Definition of Done](docs/05-agile/definition-of-done.md) và [quy trình chất lượng/release](docs/05-agile/quality-and-release.md).

[Mục lục toàn bộ tài liệu](docs/README.md). [Quy trình nhận yêu cầu thay đổi](docs/05-agile/change-control.md).

## Hiện trạng phần mềm

Có baseline HTML/CSS/JavaScript tĩnh, chưa có cơ chế soạn/lưu/xuất bản. Phần nền tiếp theo là luồng nội dung thật, không mở rộng bằng cách thêm từng bài vào HTML.

S01 đang Prepared, S02 Forecast. Có báo cáo kiểm tra baseline; chưa có CI tự động hoặc nghiệm thu tính năng biên tập. Xem [trạng thái](docs/05-agile/sprint-status.md) và [bằng chứng](docs/05-agile/delivery-register.md).

## Chạy baseline tại máy

Cần Node.js 22 trở lên và Git; hiện chưa có dependency cần cài.

```sh
npm run dev
```

Mở http://127.0.0.1:4173.

```sh
npm run check
```

Lệnh check hiện kiểm tra tĩnh baseline; không thay cho kiểm tra UI hoặc chức năng mới. Kiểm tra phải được cập nhật khi kiến trúc thay đổi.

## Cấu trúc

| Vị trí | Trách nhiệm |
|---|---|
| docs/01-product | Tầm nhìn, yêu cầu và cơ chế biên tập |
| docs/02-research | Nghiên cứu nguồn, thị trường và mẫu tham khảo |
| docs/03-design | UX/UI/motion làm đầu vào cho lát chức năng |
| docs/04-architecture | Kiến trúc, API/dữ liệu và ADR |
| docs/05-agile | Bộ kế hoạch điều hành hiện hành |
| docs/06-decisions | Quyết định, thay đổi và quản lý tài liệu |
| src | Baseline mã ứng dụng |
| scripts | Công cụ local và kiểm tra hiện có |

## Triển khai và dữ liệu

Bản phác thảo trước đây ở https://son-personal-web.vercel.app/. Chưa có bằng chứng deploy từ repository mới. Giữ noindex cho môi trường thử; public launch theo quyết định và release gate.

Nguồn gốc: [source provenance](docs/04-architecture/source-provenance.md). Tệp kế hoạch/verification/SOURCE.json trong src là snapshot của phác thảo cũ; không dùng để điều hành hiện tại.

Mọi nội dung cá nhân, vai trò và tài nguyên công khai cần đúng nguồn/quyền sử dụng. Chưa chọn giấy phép phân phối mã nguồn. Không đưa credential hoặc dữ liệu chưa được phép công khai vào Git.
