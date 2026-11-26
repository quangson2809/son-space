# Sửa intro không nhìn thấy và gỡ nút dừng

Yêu cầu mới của Sơn ngày 25/11/2026 thay chính sách ở bản Home trước: bỏ các nút dừng chuyển động và xem lại intro vì chưa thấy. Phân tích lỗi bắt đầu từ source cbe7909; bản tích hợp cuối đối chiếu9d55ca87 trên feature/pw15-payload-spike để giữ các cải tiến hover/reveal đồng thời.

## Căn cứ và thay đổi

- Mã cũ đọc studio-intro-seen trong sessionStorage và trả về ngay nếu đã có cờ. Vì thế cùng một tab có thể không phát intro mới. Cờ còn được ghi trước khi animation thật sự hoàn tất; nó không chứng minh người xem đã thấy màn chào.
- CSS cũ bắt đầu timeline ngay khi curtain được render. Với trang stream/hydrate chưa sẵn sàng, nhịp mở nội dung có thể lệch với nhịp intro; đây là rủi ro từ source, chưa phải phép đo browser trên deployment của Sơn.
- Bản mới bỏ cờ đã xem. Mở trực tiếp hoặc reload trang chủ phát intro; điều hướng từ trang nội bộ, history Back/Forward và native page transition không phát thêm màn chào. Không chặn điều hướng thực của anchor.
- intro-script.ts bật trạng thái pending với câu đầu đứng yên. Sau DOMContentLoaded và hai frame, mới chuyển playing và ghi thời điểm bắt đầu. StudioMotion chờ tín hiệu đó và tính phần delay còn lại, tránh tiêu hết intro trong lúc parse hoặc cộng thêm toàn bộ delay sau hydration muộn.
- Ba lời chào và nhịp1900ms vẫn ở cấu hình chung. animationend/pagehide, native transition và thay đổi reduced-motion dọn trạng thái/callback. JS không chạy thì curtain mặc định ẩn; editor/draft không bật intro.
- Gỡ hẳn nút dừng của marquee và decor, nhãn, CSS điều khiển, state và khóa lưu lựa chọn. useAmbientMotion chỉ còn theo dõi viewport/tab; không đọc các khóa pause cũ. Chữ chạy/decor vẫn tự dừng khi khuất màn hình, tab ẩn hoặc người xem chọn reduced-motion ở hệ điều hành.

## Kiểm chứng và giới hạn

check:motion chạy script head thật trong môi trường sự kiện cô lập: DOM chậm, reload với trạng thái phiên cũ, thực thi lại khi hydrate, history, navigation nội bộ/private, reduced-motion, native transition, pagehide và đổi preference. Đây là kiểm logic, không thay browser rendering. Bộ kiểm này được thêm vào CI hiện có, không thêm package.

Typecheck/source/plan/diff whitespace và build QA static export đã chạy thành công. Browser QA lần này bị công cụ từ chối theo URL security policy; không dùng đường vòng hoặc nhận UI đã PASS. Pipeline Preview tiếp tục kiểm Next build/HTTP read-only; source/deployment/receipt được ghi vào delivery register sau khi có kết quả.

[Hướng dẫn bảo trì](../03-design/presentation-maintenance.md) giữ nguồn của lời chào, timing và các component. Không đổi CMS/schema/provider/protection hoặc phát hành Production trong lần sửa này.
