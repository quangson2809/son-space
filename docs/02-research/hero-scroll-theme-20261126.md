# Icon giao diện và cuộn hero — 26/11/2026

Yêu cầu của Sơn: đổi sáng/tối thành icon, giữ tóm tắt “Phát triển phần mềm · Quản trị rủi ro tài chính · Phát triển con người”, thêm chuyển động ảnh hero khi cuộn xuống/quay lên, giảm cảm giác cuộn cứng và nhanh. Nền source070faf518958aeaca8465cf4187eb0a4c5acf22b, branch feature/pw15-payload-spike.

## Căn cứ

- [Dennis](https://www.dennissnellenberg.com/) và hai video desktop/mobile đã phân tích ở [hero full-screen](fullscreen-hero-20261126.md). Source tham khảo đã lưu cho thấy initSmoothScroll dùng LocomotiveScroll smooth:true với ScrollTrigger scrollerProxy; tên có data-scroll-direction horizontal/speed4. Đây là đối chiếu source của lần nghiên cứu trước, không là số đo timing hiện tại hoặc cam kết sao chép cảm giác chính xác.
- Source Sơn chỉ có html scroll-behavior:smooth, vốn tác động navigation/CSSOM chứ không làm mượt thao tác cuộn trực tiếp; [tài liệu MDN](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/scroll-behavior) xác nhận phạm vi này. Parallax chỉ36px và chỉ chạy khi pointer fine/màn hình900px, chưa có scrub fade/reverse cho hero.
- Tóm tắt CMS đã đúng nguyên văn Sơn gửi. Giữ dữ liệu đó, không tạo bản headline tĩnh trùng hoặc ghi CMS.

## Áp dụng

| Phần | Hành vi và nguồn cấu hình |
|---|---|
| ThemeControl | Button icon44px: màn hình/mặt trời/mặt trăng, luân phiên Tự động→Sáng→Tối→Tự động. Giữ khóa lưu hiện có; title/aria-label nêu trạng thái và chế độ kế tiếp. Nhãn/thứ tự ở sitePresentation.theme, CSS riêng. |
| Hero | Tiến độ lấy từ vị trí thật của hero. Ảnh dịch tối đa32% chiều cao, scale thêm4%, fade65%; summary/name dịch16%, tên dịch ngang120px; fade bắt đầu15%. Cuộn về đầu trả opacity1/transform ban đầu, không có cờ reveal một lần. Các giá trị ở motion.hero là lựa chọn cho Studio, không đo từ video. |
| Tách lớp | Clip-path intro ở wrapper ảnh; transform/opacity scroll ở lớp drift. Summary có lớp con, marquee scroll ở wrapper ngoài; animation chữ chạy vẫn ở track trong. Không để hai controller ghi transform cùng một lớp. |
| Cuộn chuột | Controller nhỏ dùng scrollY thật và RAF theo elapsed time, hệ số wheel0,8; settleDuration520ms là tham số suy giảm, không phải thời gian cố định của mỗi gesture. Đổi hướng cắt đích quán tính cũ, giới hạn đích trong một viewport và ngừng RAF khi đứng yên. Cấu hình ở motion.scroll. |
| Hành vi native | Chỉ bật wheel smoothing cho hover/pointer fine và không reduced-motion. Touch, bàn phím, zoom/modifier/horizontal wheel, form/media, nested scroll, dialog và data-native-scroll giữ native. Pointer/key/focus/history/hash/resize/tab hidden ngắt quán tính; không transform toàn body hoặc thay anchor/router/history. |

Hero scrub vẫn theo cuộn native trên khung hẹp/touch, trừ reduced-motion. Parallax ảnh phụ/curve giữ điều kiện desktop cũ. Khi giảm chuyển động, controller được dọn và CSS root trả scroll-behavior:auto. Không thêm package, provider, CMS/schema hoặc thay protection/Production.

## Kiểm chứng và giới hạn

check:motion gồm10 nhánh intro và bộ kiểm controller thật trong môi trường event/geometry cô lập: wheel phân bố theo frame/idle stop, đổi hướng ngay,60/120Hz, native surfaces/modifiers, interruption, scroll bên ngoài, hero đi/về và cleanup. Kiểm này không phải browser rendering hoặc phép đo cảm giác cuộn.

Actual-component Next static export đã build thành công; kiểm SSR xác nhận button SVG có nhãn, bỏ select cũ, summary đúng và ba hook scroll tách lớp. HTTP read-only được mở rộng cùng điều kiện; CI/build/Preview được ghi ở delivery register khi có bằng chứng.

Browser trực tiếp vẫn BLOCKED theo URL security policy đã ghi ở E-FULL-HERO-15; không thử lại qua browser/server khác để đi vòng. Chưa xác nhận bằng quan sát rằng cảm giác đã giống Dennis, crop không đổi ngoài ý muốn, theme cycle/focus hoặc nested scroll trên thiết bị thật đã đạt. Cần feel-check trên Preview có quyền xem; không nhận source/unit/SSR là UAT hoặc performance browser PASS.
