# Nền lá theo gió và cách trình bày bài viết, video — 26/11/2026

Yêu cầu của Sơn: nghiên cứu Preview son-personal-o73uq7m9v và trang tài nguyên Wecommit, áp dụng nền lá rơi theo gió và cách trình bày nội dung vào website. Source triển khai dựa trên cây feature/pw15-payload-spike tại 6552ec6704e78aa0affeb11c59c18b9eaa2cb36b, bao gồm ba Không gian, màu vàng và hover mới; không quay lại snapshot cũ. Tree local fd61774 đã đối chiếu trùng các blob GitHub.

## Quan sát nguồn

Đã đọc nội dung và trực tiếp xem desktop https://www.wecommit.com.vn/tai-nguyen ngày 26/11/2026. Quan sát: thanh mục nổi bám khi cuộn; từng chuyên mục có heading và đường xem thêm; bài đầu nổi bật chiếm hai cột với ảnh bên trái, nội dung bên phải; các thẻ nhỏ ở lưới ba cột; ảnh rộng, ngày trước tiêu đề, trích đoạn ngắn, viền mảnh và bo góc. Video nằm trong một khu riêng, có banner kênh và danh sách thumbnail/nút phát. Không có bằng chứng về API/CMS hoặc hiệu năng nội bộ của Wecommit; không sao chép nội dung, ảnh, số lượt xem/người đăng ký hay plugin của họ.

Preview Sơn gửi READY tại Vercel nhưng browser chuyển sang đăng nhập. Công cụ đọc Preview bị auto-review từ chối vì tạo/reuse share link làm mở rộng quyền truy cập. Không thay protection, không tạo link khác hoặc public bản sao để vượt hạn chế. Local browser cũng không truy cập được máy chủ thử; chỉ ghi build/SSR/type/logic khi thực sự chạy được, không nhận browser đã đạt.

## Áp dụng vào Studio

| Thành phần | Triển khai | Lý do/giới hạn |
|---|---|---|
| Nền lá | Một canvas fixed, ba silhouette lá có cuống/gân, mặt sau nhạt; tumble làm lá mỏng khi nghiêng | Nhận ra hình lá thay vì chấm hạt; không thêm WebGL/package |
| Gió | Trường gió chung biến thiên chậm; slip phụ thuộc góc lật; mỗi lá có phase/depth/tốc độ cố định | Cùng gió nhưng chuyển động không đồng loạt |
| Tái sinh | Wrap ngoài viewport với lề80px, delta tối đa50ms | Không đuổi bù thời gian tab bị ẩn |
| Mật độ |24 lá desktop,12 ở viewport≤768px; DPR≤1.5, vẽ tối đa30fps | Đây là ngân sách cấu hình, chưa là FPS đo thiết bị |
| Khả năng đọc | Mask làm thưa ở giữa; pointer-events:none, aria-hidden; bỏ canvas ở bài chi tiết, form, editor và preview riêng | Nội dung đọc dài giữ tĩnh; không tạo nút dừng theo yêu cầu trước |
| Giảm chuyển động | Không vẽ khi prefers-reduced-motion; ngừng RAF khi document hidden; cleanup listener/observer/RAF | Không chỉ rút ngắn CSS duration |
| Bài viết | Thẻ nổi bật hai cột + lưới; hover ảnh nhẹ; typography/token kế thừa; mobile về một cột | Một bài thật vẫn có bố cục hoàn chỉnh, không nhân bản nội dung |
| Ảnh bìa | SVG đồ họa lá/đường nét nguyên gốc theo ba màu | Schema hiện chưa có ảnh bìa; không bịa ảnh thật hoặc thêm field/migration |
| Khám phá | Mục Bài viết/Video bám cuộn; Không gian CMS và tìm kiếm tiếng Việt, query/phân trang giữ nguyên | Không đổi taxonomy hoặc menu cấp cao |
| Video | Nhận link/autolink YouTube hợp lệ trong body published; dedupe; player chỉ mount sau click | Video gắn với bài; không thêm collection/provider/kênh giả |
| Nguồn video | HTTPS/hostname allowlist, ID11 ký tự, chặn credential/port lạ; youtube-nocookie embed | Không nhận HTML/iframe tùy ý; luôn có link YouTube và bài đi cùng |

Nội dung video tại /bai-viet theo cùng bộ kết quả tìm kiếm/Không gian/trang hiện tại, tối đa12 bài/trang; trang chủ theo các bài gần nhất được lấy. Chưa có liên kết video trong nội dung thì hiện trạng thái rỗng trung thực trên danh sách, không thêm video mẫu lên website. Home chỉ hiện video khi có nguồn thật. Tên thẻ video dùng tên bài, có nhãn “Video trong bài”, không suy tiêu đề/thời lượng của YouTube.

## Dữ liệu và quyền

Giữ native Payload access, overrideAccess:false, draft:false. Query list lấy body để trích URL ở server rồi bỏ body khỏi summary. Không sửa bài/versions/slug, không seed DB, không thêm migration/dependency. PostList dùng cùng template cho danh sách và Không gian; Home dùng heading h3. Private preview vẫn dùng renderer/kiểm quyền cũ, không thêm animation lá.

## Bảo trì và kiểm chứng

- src/config/ambient.ts: hình/màu/mật độ/tốc độ/DPR/FPS.
- src/components/ambient: một controller canvas và CSS mask.
- src/config/resources.ts: copy; ResourceCards/resources.css: template/tokens/breakpoint.
- src/content/post-media.ts: nhận nguồn video an toàn; VideoPlayer: mount theo click.
- scripts/check-resources.mjs: URL đúng/sai, host giả, credential, protocol, port, link lồng nhau, trùng, body trống; chạy trong CI.

Nguồn kỹ thuật: https://developer.mozilla.org/en-US/docs/Web/API/Window/requestAnimationFrame ; https://developer.mozilla.org/en-US/docs/Web/API/Page_Visibility_API ; https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@media/prefers-reduced-motion . Thông số trên là lựa chọn thiết kế cho Studio, không phải số đo sao chép từ Wecommit.

Bằng chứng các lệnh/build/deployment và giới hạn kiểm trực tiếp được ghi ở delivery register. Browser/mobile/reduced-motion hệ điều hành/video playback/performance/UAT chưa được nhận PASS từ static export. Fixture lưới sáu thẻ/video dùng trong QA cô lập không ghi vào CMS hoặc đóng gói deploy ứng dụng.
