# Hero tràn màn hình từ video Dennis — 26/11/2026

Sơn yêu cầu hero nằm trên phần giới thiệu; khung đầu chỉ có tên và tóm tắt trên ảnh, bố cục theo Dennis. Nền tích hợp là source9d55ca87 trên feature/pw15-payload-spike, giữ các cải tiến hover/reveal của bản đó và bổ sung readiness gate cho intro. Không đổi dữ liệu CMS hoặc cổng phát hành.

## Nguồn và nhận xét

[Trang Dennis](https://www.dennissnellenberg.com/), video desktop09-04-30(1) dài22,69s, video khung hẹp09-06-31(1) dài23,73s do Sơn cung cấp. Đã xem contact sheet từ các frame cách2s/3s và đối chiếu source tham khảo đã lưu trong nghiên cứu trước. Các giá trị100svh/crop/thời lượng dưới đây là lựa chọn triển khai, không phải số đo chính xác CSS Dennis từ video.

| Quan sát trong video | Áp dụng cho trang Sơn |
|---|---|
| Hero là một bề mặt ảnh tràn ngang/dọc; header nằm trên ảnh | Hero100svh, ảnh cover và header absolute; nội dung còn lại có container riêng |
| Tên rất lớn chạy ngang phần thấp của hero | StudioMarquee dùng tên CMS, hai nhóm bằng nhau để nối vòng; không có nút dừng |
| Vai trò ngắn nằm bên phải trên desktop | Headline đã publish đặt trên ảnh, không tự thêm chức danh/địa điểm |
| Khung hẹp đưa vai trò xuống dưới tên | Crop riêng để giữ mặt Sơn, tên ở vùng thấp và summary dưới tên |
| Giới thiệu dài và nút About xuất hiện sau khi cuộn | Introduction, nút tròn, lời chào và ảnh phụ chuyển vào studio-about bên dưới |
| Mở lại trang có màn chào tối | Intro chờ DOM + hai frame; mở trực tiếp/reload Home phát, navigation nội bộ/history dùng chuyển trang riêng |

Ảnh nền là IMG_2709(2).jpg Sơn gửi:2048×1536; WebP chất lượng87 còn240282byte. Không chỉnh khuôn mặt hoặc tạo dữ kiện mới. Registry lưu src/alt/kích thước/crop desktop/mobile; headline/introduction/name vẫn từ Payload. Giữ Manrope/Newsreader đã có; không tải font Dennis hoặc thêm thư viện animation.

## Thay đổi và bảo trì

StudioHome tách studio-hero và studio-content; hero chỉ có h1 cho trình đọc, ảnh nền, headline và marquee. Ảnh priority/sizes100vw; các ảnh bên dưới lazy. studio.css giữ100svh, vị trí lớp phủ và breakpoint. SiteImage hỗ trợ mobilePosition tùy chọn nên ảnh khác giữ vị trí hiện có. Motion image reveal dùng clip-path, drift dùng transform riêng; pointer/CTA/reveal dự án của9d55 được bảo toàn.

Reduced-motion không chạy intro/loop/parallax và giữ một tên tĩnh; viewport/tab ẩn tự dừng chuyển động trang trí. Không còn state/storage/nút pause. Các lớp chữ lặp aria-hidden, tên thật vẫn là h1. Header overlay không transform để không thay hệ tọa độ menu fixed. CMS, slug, draft/auth/schema và Production không bị sửa.

## Kiểm chứng

Typecheck, check:motion10 nhánh lifecycle và Next static export các component thật đã chạy thành công. HTTP verifier bổ sung kiểm cấu trúc hero: ảnh được duyệt, tên/summary trong hero, introduction/CTA nằm sau hero, không còn controls/cờ phiên cũ; đây không phải phép đo geometry.

Browser QA của đợt này BLOCKED bởi URL security policy của công cụ. Không dùng server/browser khác để đi vòng; không nhận bố cục desktop/mobile, crop, contrast, keyboard hoặc timing trên browser đã PASS. Cần kiểm trực tiếp trên Preview với quyền xem hiện có. Kết quả CI/build/HTTP và URL đúng phiên bản được bổ sung ở delivery register sau deployment; không nhận UAT hoặc ra mắt Production.
