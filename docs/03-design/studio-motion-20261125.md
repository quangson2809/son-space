# Studio — giọng điệu và chuyển động, 25/11/2026

**Cập nhật nội dung sau tài liệu này:** [hồ sơ thật](../01-product/confirmed-profile.md) thay mẫu, banner/trang so sánh đã gỡ và ảnh giao diện FIDO thay bìa mẫu. Giữ cơ chế motion ở dưới; các đoạn mô tả nhãn mẫu/route so sánh là lịch sử. Hai ảnh chân dung chưa tích hợp do môi trường tệp unavailable.

Sơn đã chọn **Studio** và phản hồi bản cũ có cảm giác AI, lạnh và quá tĩnh. Quyết định hướng đã rõ; không hỏi lại A/B. Bản sửa đưa Studio vào homepage, giữ CMS/public revision và các cổng ra mắt.

## Hướng thể hiện

Mở bằng lời chào, tên serif nghiêng với nét mực nguyên gốc và một góc sổ/bút/cốc được vẽ bằng SVG. Giảm nhãn in hoa/đánh số và khung so sánh ở trang chính; trưng bày dự án qua bìa phác thảo có nhãn, phần đóng góp và đường đọc rõ. Copy của giao diện thân mật hơn, không tự bịa câu chuyện đời, sở thích, ảnh chân dung, khách hàng hoặc thành tích của Sơn.

Thông tin CMS và nhãn Mẫu giữ nguyên. Banner giải thích chuyển sang native details để không chiếm hết màn hình đầu; summary vẫn nêu rõ bản xem thử có mẫu. Không sửa bài thật, seed lại hoặc lấy email quản trị làm liên hệ.

## Đặc tả chuyển động đã triển khai

| Vùng | Trigger / phản hồi | Thời gian / giới hạn | Fallback |
|---|---|---|---|
| Mở đầu | Khi client mount: các phần mở đầu xuất hiện từ dưới lên, giữ chữ đọc được | 620ms, lệch nhịp 65ms; nét mực 950ms một lượt | HTML luôn có và hiện; không ẩn nội dung khi JS chưa chạy |
| Khối nội dung | IntersectionObserver khi khối tới vùng nhìn | 520ms, một lần/khối | Không có observer thì hiện tĩnh |
| Bìa dự án | Con trỏ fine/hover tạo lệch nhẹ theo vị trí, hover mở nhãn đọc | RAF; x tối đa 7px, y 5px, góc 1.3°; CSS hồi 340ms | Bàn phím có focus state; touch có CTA sẵn, không phụ thuộc hover |
| Bìa/focus | Focus-visible nhấc bìa nhẹ, hiện nhãn và underline tên | Không đổi vị trí vùng click | Link và đường đọc luôn có |
| Góc làm việc | Hover làm sổ/bút/ngôi sao và nét hơi cốc phản hồi | 450–550ms, không có vòng lặp tự chạy | Minh họa vẫn có khi không hover |
| Lời chào | Bấm/Enter vào “Vẫy tay chào”: bàn tay vẫy và dòng chào đổi | 620ms; status báo ngắn | Giảm chuyển động vẫn đổi lời chào; không gửi tin hoặc giả thao tác server |
| Điều hướng/kết nối | Hover/focus gạch chân/chi tiết phản hồi | 180–380ms | Focus rõ và semantic links |
| Reduced motion | Kiểm media query, lắng nghe thay đổi preference | Hủy animation/RAF/observer và reset biến khi đổi | CSS tắt motion trang trí; nội dung và thao tác giữ nguyên |

Không có custom cursor bắt buộc, autoplay âm thanh, scroll hijacking, page transition chặn link, animation lặp vô hạn hoặc thư viện mới. Chuyển động dùng Web Animations API/CSS/IntersectionObserver sẵn có.

## Source và ranh giới

- StudioHome và artwork là server presentation; CMS readers vẫn ở page server.
- StudioMotion chỉ quản lý DOM animation/listener, cleanup khi unmount hoặc đổi media preference. Pointer không đưa vào React state.
- StudioHello giữ một trạng thái giao diện, có status; không thêm API/DB/business rule.
- CSS theme kế thừa paper/ink/accent; thêm tông cover theo sáng/tối trong scope Studio.
- /thu-nghiem/studio dùng cùng Studio mới; Notebook giữ làm phương án lịch sử, không là hướng cần chọn lại.

[Xem trang chủ Preview](https://son-personal-i990i2mkm-quangson2809s-projects.vercel.app/) · [Bản Studio riêng](https://son-personal-i990i2mkm-quangson2809s-projects.vercel.app/thu-nghiem/studio).

## Kiểm và điều còn thiếu

Local TypeScript và CI/build/HTTP được ghi đúng scope tại E-STUDIO-MOTION-09 trong [delivery register](../05-agile/delivery-register.md). Không nhận HTTP hoặc source có animate thành chuyển động đã được nhìn thấy trong browser.

Chrome mới mở được nhưng Preview chuyển tới đăng nhập Vercel. Local fixture build được từ source và seed; phiên browser không truy cập được server loopback, nên không có screenshot hoặc pass responsive/hover/touch/phím/theme/reduced-motion từ fixture. Không mở share token, hạ protection hoặc dùng đường vòng quyền.

Sau khi có phiên Vercel, kiểm 360/768/1280px, hover/focus/touch, lời chào, theme và reduced motion trên chính candidate; chụp trước/sau và sửa lỗi có bằng chứng. Cảm giác con người của bản mới cần phản hồi thật của Sơn; lựa chọn hướng không tự là nghiệm thu bản sửa.
