# Quản lý video và trình bày tài nguyên —26/11/2026

Yêu cầu hiện hành của Sơn: video được quản lý riêng; thông số lấy từ API, không nhập URL video; sửa upload ảnh Payload; áp dụng cách tổ chức tài nguyên/trang đọc của Wecommit. Đây là thay đổi được yêu cầu trực tiếp, thay cơ chế suy video từ hyperlink trong bài.

## Tham chiếu đã đọc và quan sát

- [Tài nguyên Wecommit](https://www.wecommit.com.vn/tai-nguyen): điều hướng nhanh, một nội dung nổi bật, các thẻ phụ và các khu bài/video riêng. Trình bày video có thumbnail, tiêu đề, ngày, thời lượng và nguồn.
- [Trang bài Wecommit](https://www.wecommit.com.vn/bai-viet/token-la-gi-va-vi-sao-chat-ai-cang-dai-cang-ton-tien): tiêu đề/tóm tắt giữa trang, cột đọc hẹp, video đầu bài, heading có điểm neo, mục lục bên cạnh, ảnh và bảng xen nội dung.

Áp dụng cấu trúc và nhịp đọc, giữ nhận diện Studio/tokens sáng tối của Son’s Space; không chép nội dung/ảnh hoặc dùng widget video bên thứ ba của nguồn.

## Luồng video

Collection Videos dùng auth, versions, draft/publish, relationship Spaces và Posts chuẩn của Payload. Owner chọn từ danh sách API có phân trang; không có ô nhập URL. Server lấy lại video theo ID, loại video không công khai và bỏ qua metadata giả mạo từ client. Tiêu đề, mô tả, thumbnail, ngày YouTube, kênh, thời lượng, lượt xem và quyền nhúng thuộc nguồn API. Ghi chú, phân loại, bài liên quan và nổi bật là nội dung biên tập.

YouTube API key chỉ ở server. Endpoint chọn video yêu cầu phiên CMS; timeout/quota/thiếu key có lỗi tiếng Việt, không trả lỗi thô hoặc secret. Kênh mặc định dựa trên URL Sơn đã cung cấp: @son-lg8so; lựa chọn chỉ kênh này hay toàn YouTube đang chờ trả lời. Không tự bật tìm toàn YouTube hoặc OAuth.

Website đọc bản đã publish từ DB, không gọi YouTube API trên mỗi lượt xem trang. API metadata được lưu khi chọn/lưu; checkbox lấy lại thông tin dùng khi cần cập nhật. URL nguồn/nhúng được dựng từ Video ID. Thumbnail tải lazy; iframe youtube-nocookie chỉ tạo sau click; link mở YouTube luôn có, kể cả video không cho nhúng.

Tìm kiếm và Không gian áp dụng trước phân trang trên cả kho bài và kho video. Hai kho có bộ đếm và page/videoPage riêng. Home chỉ đọc một nhóm video; bài chi tiết lấy video qua relatedPost. Không lấy body của toàn bộ bài chỉ để tạo danh sách video.

Script migrate-legacy-videos chỉ chạy riêng trên Preview với cờ rõ ràng. Đọc published posts theo trang, khử trùng Video ID, lấy metadata API và tạo nháp; không sửa bài/versions, không tự xuất bản. Nếu API lỗi thì báo ID cần xử lý, giữ link gốc. Chưa chạy khi thiếu key; không nhận nội dung đã chuyển.

## Upload ảnh: nguyên nhân và phương án còn chờ

Source hiện không có upload collection hoặc storage adapter; Lexical dùng cấu hình mặc định. Chưa có luồng nhận/lưu/phục vụ ảnh hoàn chỉnh để sửa bằng thay đường dẫn đơn thuần. Không ghi file lên filesystem tạm của Vercel.

Đã đề xuất Supabase Storage trong chính son-space-dev và adapter chính thức @payloadcms/storage-s3 cùng phiên bản Payload. Quy định dự án yêu cầu chốt phần media/package mới trước tích hợp, nên đang chờ phản hồi. Cần bucket riêng tư và S3 credentials ở Preview; file phục vụ qua Payload với access, không mở public bucket làm lộ ảnh nháp. Chưa tích hợp hoặc nhận upload đã sửa.

## Kiểm chứng

check:resources bao gồm URL parsing và YouTube API mapping/error/cursor với fetch stub; không coi là live API. Schema do Payload sinh, thêm videos/versions/relations, không bỏ cột cũ; RLS/revoke cho bảng mới. Native Preview job kiểm quyền/publish/metadata với fixture trong transaction rồi rollback. Web build mặc định tiếp tục chỉ đọc DB.

Bằng chứng triển khai/CI/Preview được cập nhật trong delivery register khi thực sự có kết quả. Browser/editor upload và live API còn mở cho đến khi có cấu hình/quyết định và phép kiểm thật.
