# Khung nội dung mẫu để xem Preview

**Tài liệu lịch sử đã bị thay thế bởi [hồ sơ thật](confirmed-profile.md). Bộ mẫu/route/seeder đã gỡ; không chạy lại hoặc dùng nội dung dưới đây làm dữ kiện hiện hành.**

Sơn yêu cầu tự seed dữ liệu mẫu trước khi tiếp tục các cổng ra mắt. Đây là nội dung do AI soạn để xem bố cục và lập VIS-01, không phải hồ sơ/thành tích/kênh liên hệ thật đã được xác nhận.

## Khung giới thiệu đã soạn

| Khối | Nội dung mẫu / cách thay | Trường CMS |
|---|---|---|
| Tên hiển thị | Sơn, kế thừa tên thương hiệu hiện có | SiteProfile.name |
| Định vị | Hồ sơ mẫu · Xây dựng sản phẩm web và chia sẻ cách làm | SiteProfile.headline |
| Mở đầu | Mẫu giới thiệu — Mình thích biến những ý tưởng còn rời rạc thành trải nghiệm web dễ hiểu, dễ dùng và có thể tiếp tục phát triển. | SiteProfile.introduction |
| Một chút về mình | Mối quan tâm về sản phẩm và cách suy nghĩ; thay bằng lời giới thiệu thật | body, mục 1 |
| Đang tập trung vào đâu | Dạng công việc/chủ đề muốn chia sẻ; chưa ghi cấp độ, số năm hoặc khách hàng | body, mục 2 |
| Cách tiếp cận vấn đề | Làm rõ bối cảnh → làm một luồng nhỏ → ghi quyết định → nhận phản hồi | body, mục 3 |
| Ngoài công việc | Chỗ để Sơn bổ sung sở thích/câu chuyện thật | body, mục 4 |
| Cùng trao đổi | Hướng dẫn thay kênh minh họa bằng kênh được phép công khai | body, mục 5 |
| Chủ đề quan tâm | Bốn nhãn mẫu phục vụ thử grouping | SiteProfile.interests |
| Dự án nổi bật | Liên kết ba case study mẫu | SiteProfile.selectedProjects |

Chỉnh tại **CMS → Hồ sơ và liên hệ**. Trang chủ đọc tên/đoạn giới thiệu và dự án nổi bật; trang Về Sơn đọc headline/body/interests. Native Draft/Publish vẫn giữ nguyên.

## Bộ dữ liệu mẫu

| Loại | Nội dung |
|---|---|
| Dự án 1 | Mẫu — Không gian ghi chép |
| Dự án 2 | Mẫu — Bảng điều hành công việc |
| Dự án 3 | Mẫu — Danh mục sản phẩm |
| Bài 1 | Mẫu — Từ một ý tưởng đến bản chạy đầu tiên |
| Bài 2 | Mẫu — Ghi lại một quyết định thiết kế |
| Liên hệ | mailto:son@example.invalid, https://example.com/profile, https://example.com/contact — địa chỉ minh họa, không dùng để nhận liên hệ thật |

Các dự án có bối cảnh, vai trò mẫu, cách tiếp cận và giới hạn. Bài mẫu có heading, đoạn, list/quote để thử nhịp đọc. Không seed khách hàng, bằng cấp, doanh thu, người dùng hoặc chỉ số thành công giả. Bài thật ID9 được giữ riêng.

## Cơ chế và cách dùng

Nguồn sample-content.ts, seed-sample-content.ts và config job riêng vercel.sample-seed.json trong repo. Job chỉ chạy ở Preview/DB dev được guard; không tự chạy seed khi deploy web thông thường.

Seed thêm slug còn thiếu, giữ dữ liệu đã có; gặp reserved slug mang nội dung không có nhãn mẫu thì từ chối thay vì ghi đè. Global chỉ được tạo khi chưa có cả bản lưu lẫn version; không đổi hồ sơ/draft sẵn có. Chạy lại không nhân bản và không cập nhật nội dung owner đã sửa.

Thông báo Preview giải thích nhãn Mẫu. Các nhãn trong title/headline/body/contact vẫn có ngay trong dữ liệu, không dựa vào banner duy nhất.

## Khi chuyển sang nội dung thật

Global có thể được Sơn sửa và publish bằng CMS. Với bài/dự án thật nên tạo bản ghi/slug phù hợp, cập nhật tuyển chọn rồi xử lý các bản mẫu theo manifest/ID được đối chiếu. Collection hiện không cho delete từ Admin; dọn đúng mẫu bằng tác vụ riêng khi được yêu cầu, không mở quyền xóa hoặc reset DB. Trước Production phải review lại các nhãn/kênh mẫu theo [readiness](../05-agile/v1-launch-readiness.md).

[VIS-01](../05-agile/sprints/VIS-01.md) dùng bộ này làm dữ liệu before/after; seed không tự là UAT hoặc hoàn thành visual.
