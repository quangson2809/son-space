# Nhật ký quyết định

| ID | Ngày | Nội dung | Trạng thái và căn cứ |
|---|---|---|---|
| D-03 | 21/11/2026 | Repository riêng quangson2809 với docs sáu nhóm, src và README | Sơn đã yêu cầu và cung cấp repository quangson2809/son-space |
| D-09 | 21/11/2026 | Giữ tên hiển thị Son's Space, dùng repository son-space | Tên thực tế trong liên kết do Sơn cung cấp |
| D-10 | 21/11/2026 | Repository private | Đã đối chiếu metadata repository; giữ quyền truy cập hiện tại |
| D-11 | 21/11/2026 | Phục hồi baseline static, giữ noindex | Phù hợp phạm vi nhập nguồn; không đổi production |
| D-01 | 21/11/2026 | Nhà tuyển dụng IT và người đọc/người xem là các nhóm mục tiêu được Sơn nêu | Đã xác nhận mục tiêu và hướng phát triển phần mềm; cấp độ, chuyên hướng và thứ tự đầu tư còn mở |
| D-13 | 21/11/2026 | Chia sẻ bằng bài viết/video, trình bày dự án đã làm/đang làm và bản thân | Sơn trực tiếp nêu; phương thức kỹ thuật chưa quyết định |
| D-14 | 21/11/2026 | Không cố định thời gian phát triển dự án | Chưa đặt hạn hoàn thành; sức chứa và nhịp làm việc vẫn mở |
| D-15 | 21/11/2026 | Chủ đề ngoài lập trình được làm rõ: tâm lý học, bán hàng, hoạch định tài chính – bảo hiểm | Sơn trực tiếp bổ sung; kinh nghiệm và dạng nội dung từng lĩnh vực còn cần khai thác |
| D-17 | 21/11/2026 | Có cơ chế tạo và định dạng bài viết mà không sửa HTML/CSS từng bài | Yêu cầu đã được Sơn xác nhận; trình soạn và cách quản lý/lưu/xuất bản còn mở |
| D-18 | 21/11/2026 | Tái lập bộ kế hoạch điều hành 2.0, thay thế 1.x | Theo yêu cầu Sơn: phát triển dựa trên kế hoạch; chat đi qua change control |
| D-19 | 21/11/2026 | Chọn cách chia sẻ video qua task có bằng chứng | Chưa chọn giải pháp; xử lý trước PW-31 |
| D-16 | 21/11/2026 | Hướng vị trí tuyển dụng: phát triển phần mềm | Đã được Sơn nêu; cấp độ và chuyên hướng chưa chốt |
| D-12 | 21/11/2026 | Git là nguồn cập nhật mã và tài liệu hiện hành | Nhập bộ nguồn vào repository do Sơn cung cấp |

Các điểm còn mở được điều hành theo [decision register](../05-agile/decision-register.md). Các mã từ kế hoạch: D-01 cấp độ/chuyên hướng tuyển dụng và thứ tự đầu tư giữa các mục tiêu; D-02 sức chứa/nhịp làm việc; D-04 thông tin công khai; D-05 kênh liên hệ/provider; D-06 cách soạn, quản lý/lưu và xuất bản sau yêu cầu D-17; D-07 public launch/index; D-08 ngân sách.

Nhật ký này cập nhật lựa chọn repository và mục tiêu sản phẩm so với mốc kế hoạch 20/11. Không suy ra các quyết định còn mở đã được chốt.

Mỗi dòng mới cần: câu hỏi, người quyết định, căn cứ, trạng thái, tài liệu/story chịu ảnh hưởng và điều kiện xem lại khi có.

## Quy tắc sau khi tái lập

Baseline SDLC 3.0 thay thế bộ điều hành 1.x/2.0. Mỗi thông tin mới được phân loại và đi qua change control, không tự động trở thành một đợt sửa mọi tài liệu. Sức chứa, lựa chọn giải pháp và nội dung công khai được quyết định tại đúng công việc phụ thuộc.

## Đợt tái lập theo SDLC

| ID | Ngày | Quyết định hoặc đề xuất | Trạng thái/căn cứ |
|---|---|---|---|
| D-20 | 21/11/2026 | Làm lại baseline phát triển theo toàn bộ SDLC, dùng chất liệu cũ có giá trị | Sơn yêu cầu rà soát và làm lại; thực hiện qua audit, không xóa lịch sử/source tùy tiện |
| D-24 | 21/11/2026 | Next.js + Payload + Lexical + PostgreSQL là phương án để kiểm chứng | Proposed tại ADR 0003; chưa cài, chưa được coi là Accepted hoặc dịch vụ đã thuê |
| D-25 | 21/11/2026 | S01/S02 là Forecast sau chuẩn bị yêu cầu/thiết kế/spike | Cách tổ chức của baseline 3.0; chưa có Sprint Active/capacity/ngày được xác nhận |

D-18 là mốc lịch sử của 2.0, được D-20 thay thế về baseline điều hành. D-24 không thay D-06: quyết định editor/lưu vẫn cần bằng chứng PW-15 và đánh giá thao tác/chi phí liên quan. D-21/22/23 là các câu hỏi material đang mở ở decision register, chưa phải hành vi được chốt.

Không xóa quyết định lịch sử; khi thay một lựa chọn, ghi mốc và lý do thay để truy vết.

## Làm rõ cơ chế nhập ngày 22/11/2026

| ID | Ngày | Nội dung | Trạng thái/căn cứ |
|---|---|---|---|
| D-26 | 22/11/2026 | Hỗ trợ cả A: viết/dán; B: nhập .docx; C: nhập qua liên kết/kết nối Notion hoặc CMS khác | Sơn trả lời “Cả 3” cho ba lựa chọn nguồn nhập; REQ-08 đã xác nhận ở mức nhu cầu |

Bài đại diện là “Tổng quan thị trường IT”. Danh sách ảnh/code/bảng/sơ đồ/video chưa được chọn cụ thể. Nguồn CMS cụ thể, mapping định dạng, nhập mới/nhập lại/ghi đè và thứ tự triển khai ở D-27/D-28. D-26 không chấp thuận toàn bộ R1, stack, S01 hoặc sync hai chiều.

### CR-20261122-01 — Đầu vào nội dung A/B/C

- Nguồn: Sơn làm rõ nhu cầu soạn/nhập sau bản rà soát G0; câu hỏi trước đó liệt kê A/B/C và Sơn chọn cả ba.
- Tác động: bổ sung REQ-08, FR-13/14; mở rộng FR-03; UC-09/10; màn hình/hợp đồng nhập đề xuất; PW-37/38/39; T-14/15/16 và traceability.
- Quyết định: ghi nhận ba nguồn nhập là nhu cầu; thứ tự giá trị và phạm vi ra mắt vẫn chờ Sơn chọn. Không tự đưa các importer vào Sprint.
- Cách kiểm chứng: kiểm liên kết/ID/truy vết/phụ thuộc của hồ sơ; các test importer là intent chưa chạy.
- Rủi ro/phụ thuộc: chuyển đổi mất định dạng, file/media riêng tư, quyền nguồn, nhập lại/ghi đè, ngân sách nếu chọn dịch vụ. Xử lý trước đúng phần phụ thuộc.
- Phiên bản: bổ sung vào SDLC 3.0, không tạo baseline điều hành mới.

## Nghiên cứu và quyết định theo ủy quyền, ngày 22/11/2026

| ID | Ngày | Quyết định | Trạng thái/căn cứ |
|---|---|---|---|
| D-29 | 22/11/2026 | Sơn ủy quyền nghiên cứu và lựa chọn phương án cho cơ chế nhập sau câu hỏi nguồn C | Chỉ dẫn “Nghiên cứu và quyết định đi”; không cần hỏi lại cùng lựa chọn provider |
| D-27 | 22/11/2026 | Chọn Notion API block làm nguồn C đầu tiên, internal connection chỉ đọc, nhập theo yêu cầu; thứ tự kỹ thuật A → B → C | Accepted cho hướng thiết kế dựa trên nguồn chính thức, ADR 0004; chưa có live connection |
| D-28 | 22/11/2026 | Baseline cấu trúc/định dạng, nhập mới/nhập lại thành nháp, không ghi đè/public tự động, xử lý file/media | Accepted cho thiết kế theo ủy quyền, ADR 0004; chưa có test/UAT sản phẩm |

### CR-20261122-02 — Giải quyết lựa chọn nguồn và chuyển đổi

- Nguồn/ủy quyền: chỉ dẫn trực tiếp của Sơn sau CR-20261122-01.
- Thay đổi: đóng câu hỏi lựa chọn D-27/D-28 ở mức thiết kế, nghiên cứu Notion/WordPress/Word/editor, tạo ADR 0004, làm rõ mapping và giới hạn.
- Tác động: luồng nhập, UI/hợp đồng dự kiến, technology notes, PW-37/38/39 và test intent/truy vết.
- Không tự thay phạm vi R1, lịch/capacity Sprint, tài nguyên trả phí hoặc production. WordPress chưa là cam kết phải triển khai; ADR 0003 vẫn Proposed.
- Bằng chứng: báo cáo nguồn chính thức và kiểm hồ sơ; không có importer/API credential/người dùng thử để nhận đã tích hợp.
- Xem lại khi nguồn thực tế khác ưu tiên, quyền Notion không khả thi, spike editor/converter thất bại hoặc yêu cầu sync/ghi đè xuất hiện.

## D-30 — Phạm vi tự chủ phát triển và quyền chọn công nghệ, 23/11/2026

Sơn giao Codex nghiên cứu, thiết kế, tiếp tục phần mềm, tổ chức Git để review và triển khai Vercel theo kế hoạch. Công nghệ mới phải trình đầy đủ phương án, vai trò/đánh đổi/chi phí và hỏi Sơn trước tích hợp. Việc cần quyền/kết nối phải kiểm khả năng hiện có rồi nêu đúng phần thiếu. Không suy ra quyền tạo dịch vụ trả phí.

Áp dụng [luồng Git](../../CONTRIBUTING.md), [đợt chuẩn bị](../05-agile/current-iteration.md) và [hồ sơ công nghệ](../04-architecture/technology-decision-brief.md). Stack vẫn Proposed; triển khai prototype dùng nền có sẵn không thay kết quả PW-15, Sprint Active hoặc release gate.

## D-31/D-32 — Chọn A và Neon Free/GitHub Actions, 23/11/2026

D-31: Sơn trả lời “chọn A”: Next.js/Payload/PostgreSQL, gồm React/TypeScript và Lexical theo phương án đã trình. D-32: Sơn chọn “Dùng Neon Free và GitHub Actions” trong câu hỏi tiếp theo. Đây là quyết định công nghệ cho môi trường thử/CI, không là xác nhận kỹ thuật đã đạt hoặc quyền tạo gói trả phí. Còn cần kết nối Neon; media/sanitizer/test runner mới chưa tự được chọn. [ADR 0003](../04-architecture/adr/0003-content-authoring.md), [chuẩn bị PW-15](../04-architecture/pw-15-experiment.md).

## D-33 — Supabase thay Neon, 24/11/2026

Sơn yêu cầu thay Neon bằng Supabase. Provider PostgreSQL hiện hành là Supabase; quyết định A và GitHub Actions giữ nguyên. Neon ở D-32 chỉ còn là lịch sử, không tiếp tục yêu cầu cài/kết nối. Đã dùng organization hiện có duy nhất của tài khoản để tạo project thử riêng son-space-dev tại Singapore; API xác nhận organization gói Free, project ACTIVE_HEALTHY và truy vấn PostgreSQL 17.12 thành công. Project cũ không bị sửa. Chưa có CMS/DB schema, server connection string hoặc test quyền/lưu bài. [Cấu hình và bằng chứng](../04-architecture/supabase-postgres.md).
