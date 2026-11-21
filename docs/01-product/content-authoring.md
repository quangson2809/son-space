# Tạo và định dạng bài viết

Ngày ghi nhận: 21/11/2026. Trạng thái: yêu cầu đã xác nhận; cơ chế triển khai và bộ công cụ cụ thể cần làm rõ.

## Yêu cầu Sơn đã nêu

Sơn muốn có cơ chế tạo và định dạng bài viết, không phải sửa trực tiếp HTML/CSS để đưa từng bài lên website.

Nội dung bài cần được quản lý riêng với phần giao diện dùng chung. Đây là nhu cầu sản phẩm cốt lõi, không chỉ là thao tác thay chữ cho các trang mẫu.

## Hiện trạng đối chiếu từ source

- src/bai-viet/chon-dung-van-de.html chứa trực tiếp các đề mục và đoạn văn của một bài.
- src/bai-viet.html chứa các thẻ và liên kết bài viết trong danh sách.
- src/app.js tải src/search-index.json để tìm kiếm; chưa có trình soạn thảo hoặc luồng xuất bản trong nguồn đã đọc.
- package.json hiện chỉ có công cụ chạy local và kiểm tra nguồn.

Bản phác thảo chưa đáp ứng cơ chế tạo/định dạng bài theo yêu cầu này.

## Luồng biên tập đề xuất để lựa chọn

Mở nơi soạn bài → tạo nội dung → định dạng → lưu → xem trước → xuất bản → chỉnh sửa.

Lưu nháp, lịch sử phiên bản, tự lưu, hẹn giờ, ẩn bài và quy trình duyệt là các khả năng cần chọn theo nhu cầu; chưa tự chốt tất cả vào phiên bản đầu.

## Công cụ định dạng ứng viên

| Nhóm | Khả năng để làm rõ |
|---|---|
| Văn bản | Đoạn, đề mục, đậm/nghiêng, liên kết, danh sách |
| Nội dung dài | Trích dẫn, ghi chú, bảng khi có nhu cầu |
| Nội dung kỹ thuật | Đoạn mã và ngôn ngữ mã |
| Hình ảnh | Ảnh, chú thích và mô tả ảnh |
| Video | Chèn nội dung video theo cách được chọn; chưa chọn nền tảng hoặc tự lưu |
| Thông tin bài | Tiêu đề, mô tả, ảnh đại diện, đường dẫn và chủ đề nếu cần |

Bảng là đề xuất công cụ, chưa phải danh sách chức năng đã duyệt hoặc schema dữ liệu.

## Những phần cần liên kết với việc xuất bản

Đề xuất: bài mới hoặc bài sửa được thể hiện nhất quán ở trang chi tiết, danh sách bài, chủ đề, tìm kiếm và thông tin chia sẻ tương ứng. Tránh việc Sơn phải tự đồng bộ từng nơi bằng tay.

Trang đọc dùng mẫu giao diện và kiểu chữ của website. Định dạng bài diễn đạt cấu trúc nội dung; khả năng tùy biến màu, font hoặc HTML tùy ý cần cân nhắc để giữ trải nghiệm đọc nhất quán.

## Quyết định còn mở

1. Cách soạn: trình trực quan với thanh công cụ, Markdown hay một cơ chế khác.
2. Nơi Sơn muốn viết: trang quản trị riêng hoặc công cụ quản lý nội dung khác.
3. Cách lưu và xuất bản: CMS, tệp nội dung cùng bộ tạo trang hoặc giải pháp khác.
4. Nhu cầu nháp, xem trước, sửa, khôi phục và thời điểm bài xuất hiện công khai.
5. Cách dùng hình/video, quyền chỉnh sửa và ngân sách vận hành.

Chọn cách soạn là bước khai thác tiếp theo. Không tự suy ra cần database, editor cụ thể, provider hoặc viết CMS riêng.

## Liên hệ kế hoạch

PW-15 và PW-16 cần được refinement sớm cho nhu cầu này trước khi mở rộng kho bài. Cần có một lát tạo → định dạng → hiển thị để kiểm chứng bằng nội dung thật. Chưa khởi động sprint hoặc đánh dấu hạng mục hoàn thành.

Xem [yêu cầu](requirements.md), [ADR nội dung](../04-architecture/adr/0003-content-authoring.md) và [kế hoạch Agile](../05-agile/agile-plan.md).
