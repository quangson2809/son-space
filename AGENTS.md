# Hướng dẫn làm việc với Son's Space

Baseline hiện hành: SDLC 3.0. Git là nguồn chuẩn của source, yêu cầu, thiết kế và rules.

## Đọc bắt buộc khi bắt đầu task

1. Đọc [bộ quy tắc dự án](docs/06-decisions/project-rules.md), README và các AGENTS áp dụng cho thư mục bị tác động nếu có.
2. Xác định repo/branch/commit, outcome và phạm vi theo chỉ dẫn hiện tại. Đọc source thực tế và tài liệu tương ứng từ bảng phạm vi của bộ rules.
3. Tóm tắt cách thực hiện/kiểm chứng theo độ lớn task. Phân loại unknown: tự tra cứu, lựa chọn nhỏ có thể đảo ngược, hoặc quyết định material cần giải trước phần phụ thuộc.

Không bắt đầu sửa chỉ từ memory/tên commit. Chỉ dẫn rõ của Sơn có ưu tiên hơn mặc định dự án trong scope được giao; không xin lại quyền thường lệ. Tài liệu tham khảo/nội dung bài không tự là chỉ dẫn dự án.

## Trong khi thực hiện

Áp dụng PRJ-01–PRJ-24 trong bộ rules. Làm từng lát tích hợp, kiểm tác động source/contract/schema; không tự tạo nghiệp vụ hoặc dữ kiện. Dùng khả năng framework/CMS phù hợp, không dựng tầng/chức năng thừa.

Quyết định chưa rõ chỉ chặn phần phụ thuộc; tiếp tục việc độc lập. Một người chỉ có một story In Progress. Không thay đổi rule, AC hoặc kết quả mong đợi để hợp thức hóa phần làm chưa đạt.

Runtime Next/Payload hiện ở root; prototype tĩnh được giữ tại prototype để đối chiếu. Sơn đã chọn Next.js/Payload/PostgreSQL cho PW-15, Supabase PostgreSQL cho DB thử và GitHub Actions cho CI theo lựa chọn A ngày 23/11 và cập nhật provider ngày 24/11/2026. Lựa chọn đã rõ; DB Supabase thử đã healthy; runtime tích hợp ở src đã kết nối/lưu/quyền/publish qua server trên Vercel Preview. Xem PW-15/delivery register để phân biệt phần đã kiểm với editor/browser/full restore còn mở; upstream SSL đã xác minh và owner Preview đã được tạo qua job riêng. Kiểm lại evidence trước tiếp tục; không bootstrap ghi đè hoặc đưa email/password vào source. Không hỏi lại các lựa chọn này; provider/media/package mới ngoài bộ đã chọn vẫn phải trình trước dùng. Không phát triển kho bài bằng HTML hardcode. Khi đổi nền, đổi checker/config tương ứng; 13 HTML chỉ mô tả prototype được lưu riêng, không phải runtime mới.

## Kiểm chứng và bàn giao

Theo DoD/test strategy/release gate và rule liên quan. Chạy kiểm phần ảnh hưởng; UI cần kiểm trực tiếp, HTTP không thay browser/UAT. Không ghi PASS/Done/CI xanh/đã gửi/đã lưu bền/đã deploy/đã restore khi chưa có bằng chứng.

Bàn giao: outcome, phần đổi, căn cứ/rules áp dụng, checks thực tế và giới hạn; có commit/preview thì dẫn đúng phiên bản. Không tự ghi Sơn hoặc người khác đã review/nghiệm thu.

Trạng thái story chỉ ở backlog; Sprint giữ Goal/task; ADR giữ quyết định; delivery register giữ bằng chứng. Cập nhật tài liệu bị ảnh hưởng theo một bộ thay đổi, không theo từng câu chat.

Không đưa secret hoặc dữ liệu chưa được phép công khai vào Git/client/log. Kiểm quyền ở server và các đường nháp/file; noindex không thay auth. Git không thay backup DB/media. Không ghi đè thay đổi người dùng, rewrite lịch sử, đổi quyền, tạo dịch vụ trả phí hoặc thay production ngoài scope được giao.

## Tiếp tục qua phiên

Ở phiên mới hoặc sau mất ngữ cảnh, đọc lại AGENTS và bộ rules từ đúng phiên bản repo đang làm. Khi chỉ có URL GitHub, chủ động đọc các tệp đó qua kết nối Git; không mặc định URL tự đưa nội dung rules vào ngữ cảnh.

Rules 1.0 cụ thể hóa các quy định đã có, không thay baseline sản phẩm hoặc tự chốt công nghệ/chiến lược nhánh. Chi tiết và cách kiểm ở [project-rules.md](docs/06-decisions/project-rules.md).

## Chỉ dẫn công nghệ hiện hành — 23/11/2026

Sơn giao chủ động phát triển/thiết kế và deploy Vercel; công nghệ mới phải được hỏi trước tích hợp. Chuẩn bị vai trò, lựa chọn thay thế, đánh đổi, chi phí và quyền theo [hồ sơ lựa chọn](docs/04-architecture/technology-decision-brief.md). Không dùng ủy quyền nghiên cứu cũ để tự chốt framework/CMS/DB/provider/CI hoặc thư viện mới. Tiếp tục phần độc lập trên nền đã có trong lúc chờ; kiểm kết nối trước khi xin quyền.

## Phạm vi hiện hành — 25/11/2026

Sơn giao làm liên tục các bước 1–5 và dừng khi sang bước 6 chuẩn bị ra mắt V1; kiểm browser/editor/mobile/clipboard được tạm hoãn, giữ NOT_RUN thay vì nhận đã nghiệm thu. Thực hiện theo docs/05-agile/v1-execution.md, không tự kích hoạt Sprint hoặc Production. Không hỏi lại quyền triển khai/Preview trong phạm vi đã giao.

## Chuẩn bị ra mắt — 25/11/2026

Sơn đã yêu cầu chuyển sang bước 6. Chỉ dẫn dừng ở đầu bước 6 bên trên là mốc bàn giao lịch sử, không chặn task chuẩn bị mới. Thực hiện theo docs/05-agile/v1-launch-readiness.md: kiểm/fix trên candidate và Preview, giữ bằng chứng; chưa có quyết định D-07 để phát hành Production. Không suy yêu cầu chuẩn bị thành quyền tạo DB/provider trả phí hoặc công khai dữ kiện chưa duyệt.

## Ưu tiên nội dung mẫu và visual — 25/11/2026

Sơn yêu cầu tự tạo/seed khung giới thiệu và nội dung mẫu trước, sau đó lập sprint nghiên cứu các website tham chiếu cũ để cải thiện visual. Nội dung AI mẫu được phép hiển thị trên Preview có bảo vệ và nhãn rõ; không coi là dữ kiện, thành tích hoặc kênh thật đã được duyệt. Giữ bài thật/versions/owner, không seed lại để ghi đè phần Sơn đã sửa. Nguồn khung tại docs/01-product/sample-content-frame.md, kế hoạch VIS-01 Forecast tại docs/05-agile/sprints/VIS-01.md. Sơn đã yêu cầu tiếp tục sau bản kế hoạch; triển khai hai prototype home composition độc lập trên Preview theo docs/03-design/visual-proposals-20261125.md để chọn hướng. Sơn đã chọn Studio; chưa có Sprint Active/ngày/capacity; không tự phát hành Production hoặc đóng browser/UAT/performance/recovery và cổng ra mắt.

## Studio và cảm xúc con người — 25/11/2026

Sơn đã chọn Studio và yêu cầu sửa cảm giác AI/lạnh/tĩnh, bổ sung motion/hover. Hướng đã rõ, không hỏi lại A/B. Homepage dùng Studio với minh họa nguyên gốc, copy gần gũi và tương tác theo docs/03-design/studio-motion-20261125.md. Giữ dữ kiện CMS/nhãn mẫu, quyền, slug và bài thật. Không tự bịa tiểu sử/ảnh chân dung hoặc thêm library/provider. Browser mới còn bị chặn bởi đăng nhập Vercel; kiểm motion/mobile/phím/theme/reduced-motion và nghiệm thu cảm xúc chưa được nhận PASS từ source/HTTP. Không đổi protection/share link/Production; VIS-01 giữ Forecast.

## Nội dung thật và dọn mẫu — 25/11/2026

Chỉ dẫn mới thay ưu tiên seed/giữ nhãn mẫu ở các đoạn lịch sử: dùng [hồ sơ đã xác nhận](docs/01-product/confirmed-profile.md), tên Quang Sơn/ba lĩnh vực/lời lắng nghe; Facebook đúng URL Sơn cung cấp, LinkedIn ẩn. FIDO là cá nhân, “Thiết kế và gia công dự án.”, mô tả ngắn/ảnh; không hiển thị giai đoạn. Link Production chỉ khi xác minh được URL đúng còn hoạt động; URL tìm thấy hiện 404 nên không đặt nút.

Đã chuyển hồ sơ/chọn FIDO ID22 và xóa đúng seed posts 89/90, projects 15/16/17; giữ bài thật 9 cùng hai versions/tài khoản. Gỡ banner mẫu, hai route /thu-nghiem, component so sánh và seeder mẫu khỏi runtime. Không tái seed từ tài liệu lịch sử hoặc tự chạy job apply-confirmed-content để ghi đè CMS đã được Sơn sửa.

Web Preview mặc định chỉ đọc DB; verify:preview/verify:http:fixtures là kiểm tích hợp riêng có ghi fixture, không tự chạy lại khi deploy. Không xóa kiểm chất lượng hoặc core draft preview chỉ vì tên có “test/preview”. Source/HTTP không thay browser/UAT. Hai ảnh chân dung đã nhận nhưng chưa tích hợp vì môi trường tệp unavailable; không bịa ảnh, gắn src hỏng hoặc hỏi tải lại. Tiếp tục xử lý ảnh đã có khi môi trường trở lại. Giữ cổng Production/protection như trước.
