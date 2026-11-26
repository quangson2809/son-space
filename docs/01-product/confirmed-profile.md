# Hồ sơ Quang Sơn — nội dung đã xác nhận, 25/11/2026

Nguồn là câu trả lời trực tiếp của Sơn trong task thay dữ liệu mẫu bằng thông tin thật. Nội dung biên tập không thêm thành tích, số năm, chứng chỉ, khách hàng hoặc kết quả chưa có căn cứ. Bản dữ liệu áp dụng qua native Payload tại scripts/confirmed-content.ts; CMS là nguồn nội dung vận hành sau đợt chuyển này, không tự chạy lại để ghi đè các chỉnh sửa sau của Sơn.

| Mục | Nội dung được phép hiển thị |
|---|---|
| Tên | Quang Sơn |
| Lĩnh vực | Phát triển phần mềm; quản trị rủi ro tài chính; phát triển con người |
| Người đọc | Khách thuê freelancer, nhà tuyển dụng, cộng sự, người đọc |
| Hướng liên hệ | Tư vấn quản trị rủi ro tài chính; hợp tác phát triển phần mềm; trò chuyện, kết nối và giao lưu học hỏi |
| Giọng giới thiệu | Lặn lội để trở thành developer, nhìn nhận cuộc sống dưới góc độ tài chính, sẵn lòng lắng nghe điều người khác chia sẻ |
| Công việc nhận | Freelancer phát triển phần mềm; tư vấn quản trị rủi ro tài chính |
| Facebook | [Tài khoản Sơn đã cung cấp](https://web.facebook.com/profile.php?id=61576088054147&sk=directory_category) |
| YouTube ở chân trang | [Kênh Sơn đã cung cấp](https://www.youtube.com/@son-lg8so) |
| GitHub ở chân trang | [Hồ sơ quangson2809](https://github.com/quangson2809) |
| LinkedIn | Để trống và ẩn; không tạo nút hoặc URL dự phòng |
| Dự án trước tiên | FIDO, cá nhân; “Thiết kế và gia công dự án.”; mô tả ngắn và ảnh; không hiển thị giai đoạn |

## FIDO

Tên hiển thị: **FIDO — Hệ thống thương mại điện tử thời trang**. Tóm tắt: “Hệ thống thương mại điện tử thời trang với backend Spring Boot, frontend React/TypeScript và cơ sở dữ liệu MySQL.” Đối chiếu README, backend/build.gradle.kts, catalog/checkout controller và cây module tại [demo1 c501849](https://github.com/quangson2809/FIDO/tree/c5018491defcd85d73e93483040382480901dae0). Quyền tác giả/phần đóng góp dựa vào xác nhận của Sơn; không suy từ lịch sử commit.

Ảnh giao diện trang chủ thực từ repo FIDO, blob 20ef5f231ddb340eadfc5d96cce0564b4d5c7716, 1440×3426, được sao sang public/images/fido-home.png và hiển thị phần đầu bằng CSS. Đây là ảnh giao diện, không phải thành tích hoặc bằng chứng vận hành Production. Không đổi schema hoặc thêm provider media.

Homepage trong metadata repo trỏ tới https://fido-rosy.vercel.app; GET trong job ngày 25/11 trả **404**, vì vậy dự án không có nút mở Production. Không suy ra FIDO không có bất kỳ bản Production khác; chỉ chưa xác minh được một URL hợp lệ. Không tự thêm GitHub làm nút thay thế khi Sơn yêu cầu ưu tiên bản chạy.

## Ảnh chân dung còn chờ

Sơn đã cung cấp IMG_1854.JPG (dọc, bên thác) và IMG_2709.jpg (ngang, cảnh xanh), đồng ý dùng trên website. Cả hai đã được thấy trong hội thoại. Môi trường truy cập tệp hiện không sử dụng được; chưa xử lý/đưa hai tệp này vào Git hoặc bản chạy. Không tạo ảnh thay thế hoặc gắn src hỏng, không yêu cầu Sơn gửi lại ảnh đã có. Tiếp tục từ hai tệp đã cung cấp khi môi trường trở lại; giữ khuôn mặt tự nhiên, tối ưu kích thước và bỏ metadata vị trí trước đưa asset lên.

## Thay dữ liệu mẫu

Chỉ xóa manifest seed chưa được chủ nội dung sửa: posts 89/90 và projects 15/16/17, đối chiếu ID/slug/updatedAt trước ghi. Hồ sơ mẫu ID11 được thay bằng hồ sơ đã xác nhận, chọn FIDO ID22. Bài thật ID9, slug có dấu cách cuối “Sinh viên ”, hai versions và tài khoản hiện có được giữ nguyên.

Gỡ banner mẫu, trang /thu-nghiem/studio và /thu-nghiem/notebook, component so sánh và script/config seeder cũ khỏi source chạy. Giữ kiểm chất lượng, quyền preview bản nháp và lịch sử tài liệu/phiên bản nội bộ; không nhận các tài liệu cũ là nội dung đang hiển thị. [Khung mẫu](sample-content-frame.md) là lịch sử đã bị thay thế.

[Readiness](../05-agile/v1-launch-readiness.md) và E-REAL-CONTENT-10 trong [delivery register](../05-agile/delivery-register.md) ghi kết quả thực tế. Quyền dùng nội dung không tự là quyết định phát hành Production.
