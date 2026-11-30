# Upload ảnh và trình bày tài nguyên —26/11/2026

Phạm vi hiện hành theo Sơn: hoãn video để nghiên cứu lại; sửa upload ảnh bằng Supabase Storage trong son-space-dev và adapter chính thức của Payload; nghiên cứu hai trang Wecommit để áp dụng cách trình bày. Nhánh video thử đã giữ riêng, PR4 đóng và deployment job bị hủy trước migration. Không đưa YouTube API/collection video vào thay đổi này.

## Nguồn và cách áp dụng

[Trang tài nguyên](https://www.wecommit.com.vn/tai-nguyen) có điều hướng nhanh, nội dung nổi bật lớn và thẻ phụ; từng nhóm nội dung tách rõ. [Trang bài mẫu](https://www.wecommit.com.vn/bai-viet/token-la-gi-va-vi-sao-chat-ai-cang-dai-cang-ton-tien) có header giữa trang, cột đọc hẹp, mục lục, điểm neo heading, ảnh/chú thích và bảng xen nội dung. Đã đọc nguồn và quan sát trực tiếp trong browser.

Giữ nhận diện Studio/tokens sáng tối của Son’s Space. Thẻ bài dùng ảnh bìa thực từ CMS khi có, đồ họa hiện có khi chưa có ảnh; không chép ảnh/nội dung nguồn. Article dùng header/tóm tắt ở giữa, ảnh bìa, cột đọc 70ch; heading có ID sinh từ cấu trúc rich text, mục lục mở/đóng được và chuyển sang sidebar sticky khi đủ rộng. Ảnh có kích thước/alt/chú thích, bảng và code cuộn riêng. Không thêm thư viện UI.

## Upload và quyền

Source cũ không có collection upload hoặc storage adapter. Collection Media mới dùng native Payload upload/editor với alt bắt buộc, chú thích tùy chọn. Adapter @payloadcms/storage-s3 3.94.1 kết nối endpoint S3 của Supabase; khóa chỉ ở server Preview, bucket son-space-media-preview riêng tư. File phục vụ qua đường file của Payload và kiểm access, không dùng public bucket hoặc bỏ kiểm quyền.

JPG/PNG/WebP/GIF/AVIF tối đa4MiB mỗi file, để multipart dưới giới hạn4.5MB của Vercel Functions. SVG bị loại. Không resize ảnh trên server hoặc thêm image pipeline trong đợt này. Mỗi lần tải có tên riêng; giữ file trong Storage, không ghi lên filesystem tạm của Vercel.

Ảnh mới mặc định private. Owner đọc và dùng trong nháp/preview. Khi Posts/Projects/Spaces/SiteProfile được publish, hook server cho phép đọc đúng ảnh được tham chiếu ở body/cover, trong cùng request/transaction. Field isPublic không cho client tự sửa. Ảnh đã từng xuất bản vẫn xem được để giữ các tham chiếu/chia sẻ cũ; không tự thu hồi ảnh khi sửa nháp hoặc bỏ khỏi một bài có thể được dùng chung. File đã public không được ghi đè bằng thao tác thay file; tải ảnh mới rồi thay trong bản nháp. Chưa mở xóa ảnh để tránh đứt tham chiếu.

Readers chi tiết/preview dùng depth1 để nhận metadata upload theo quyền; ảnh bìa được thêm vào Posts và native versions. Không sửa body hoặc xuất bản lại bài có sẵn. Migration thêm Media, FK/index/nullable cover fields và RLS/revoke; không xóa cấu trúc cũ.

## Cấu hình và kiểm tra

1. Thêm SUPABASE_S3_ACCESS_KEY_ID và SUPABASE_S3_SECRET_ACCESS_KEY vào Vercel Preview bằng giao diện bảo mật.
2. Schema đã được áp/kiểm ở đợt trước; job MEDIA_PREVIEW_JOB hiện chỉ chạy với guard DB son-space-dev và schema snapshot riêng, không tự migrate. Native ảnh/bài thử nằm trong một transaction rồi rollback.
3. Có khóa thì job kiểm/tạo bucket qua S3 API, tải PNG thật bằng native Payload trong transaction, đọc lại so sánh bytes, rollback DB và xóa đúng file của lần chạy. Không gọi schema Storage để tự tạo metadata object.
4. Build web mặc định tiếp tục chỉ đọc. Không đặt khóa vào Git/client/log, không thay Production hoặc protection.

Khi chưa có khóa, job ghi live upload BLOCKED, không nhận upload đã hoạt động. Native/logic checks không thay browser/editor/mobile/UAT. Bằng chứng thực tế được bổ sung vào delivery register khi có.


30/11: hai khóa đã có và web redeploy, nhưng S3 HeadBucket403, log SignatureDoesNotMatch. [Báo cáo hiện hành](../04-architecture/cms-images-20261130.md) giữ bằng chứng; chưa có upload thật PASS.
