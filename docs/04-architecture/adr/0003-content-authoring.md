# ADR 0003 — Cơ chế nội dung và công nghệ đích

Ngày cập nhật: 24/11/2026. Trạng thái: **Selected for PW-15 — Sơn đã chọn A; kiểm chứng kỹ thuật còn mở**. Chọn hướng không thay bằng chứng lưu/quyền/renderer hoặc nghiệm thu tích hợp.

## Vấn đề và ràng buộc

REQ-06 yêu cầu tạo/định dạng không sửa HTML/CSS. Prototype hiện đang hardcode bài, danh sách và search JSON. Cần luồng từ biên tập đến đọc có lưu bền, quyền riêng tư, khả năng xuất dữ liệu và vận hành phù hợp dự án nhỏ.

## Phương án được khuyến nghị để thử

Next.js/React/TypeScript cho web, Payload cho Admin/auth/access/draft/API, Lexical cho nội dung có cấu trúc, PostgreSQL cho persistence. CSS kế thừa chất liệu prototype; media/video chỉ tích hợp sau quyết định nguồn/quyền. Không tự viết CMS/auth riêng.

[Technology stack](../technology-stack.md) ghi phương án thay thế, công nghệ ở từng phần và nguồn chính thức. [Data/API](../api-and-data.md) là mô hình logic dự kiến.

## Vì sao chưa xác minh để tích hợp

Sơn đã chọn stack và thay provider DB thử sang Supabase PostgreSQL ngày 24/11/2026. Đã có bộ phiên bản/lockfile, app connection và test server lưu/quyền/publish trên Preview; SSL đã xác minh, renderer/private preview đã được kiểm HTTP; còn đánh giá editor/browser/clipboard, lỗi lưu UI và phục hồi đầy đủ. Provider/budget production và media vẫn chưa chốt. Không dùng sự tồn tại của tài liệu công cụ làm bằng chứng vận hành của dự án.

## Phép thử để chốt

- Cài bộ phiên bản tương thích và lưu lockfile.
- Một bài có nhãn đi qua tạo/định dạng/lưu/mở lại/preview/publish/sửa nháp/publish lại.
- Chứng minh public vẫn thấy bản đã publish khi có nháp mới; khách không đọc/ghi nháp qua URL/API.
- Thử lỗi lưu, export/restore một bài và cách bootstrap/chặn đăng ký quản trị.
- Đo công sức/cấu hình và ghi chi phí/giới hạn thực tế của phương án vận hành.
- Sơn đánh giá thao tác trực quan; nếu không phù hợp, đối chiếu CMS/Markdown thay vì tự suy ra sở thích.

Chấp nhận khi có bằng chứng kỹ thuật và quyết định cho các tác động thao tác/chi phí liên quan. Nếu chưa chọn dịch vụ production, vẫn có thể chốt skeleton local bằng dữ liệu thử; không tuyên bố sẵn sàng vận hành.

## Hệ quả nếu chấp nhận

Một codebase giảm tích hợp rời; vẫn phải quản lý schema migration, backup, access control và cập nhật dependency. DB/media không nằm trong Git. Xuất/khôi phục dữ liệu phải thử; rich text JSON có chi phí đổi renderer/editor.

Điều kiện xem lại: thao tác không phù hợp, spike quyền/publish thất bại, chi phí vượt giới hạn, hosting không hỗ trợ bộ phiên bản, hoặc yêu cầu biên tập thay đổi.

## Bổ sung ngày 22/11/2026 — Đầu vào A/B/C

Sơn xác nhận cả viết trực tiếp/sao chép-dán, nhập .docx và nhập qua liên kết/kết nối Notion hoặc CMS khác. Bài đại diện là “Tổng quan thị trường IT”. Sau ủy quyền nghiên cứu, baseline thành phần kỹ thuật đã được chọn ở ADR 0004; không nhận là kết quả UAT.

ADR vẫn Proposed. Khi thử nền cần đánh giá đường ánh xạ về cấu trúc editor, khả năng bảo toàn bộ định dạng được chọn, cảnh báo phần không hỗ trợ và cách tích hợp bộ nhập phù hợp. Không giả định Payload/Lexical có sẵn mọi import hoặc rằng lựa chọn này đã được chấp thuận.

PW-15 tiếp tục chứng minh nền biên tập và tính phù hợp; PW-37/38/39 giữ phần triển khai nhập riêng, chưa tự đưa vào S01 hoặc bắt làm hết trước khi có một lát dùng được. D-27/D-28 đã được giải ở mức lựa chọn thiết kế qua ADR 0004; package/mapper/quyền live vẫn cần thử. Ngân sách production chưa chốt không chặn phân tích/local thử.

Nhu cầu nhập từ nguồn ngoài không tự bao gồm sync hai chiều, truy cập mọi CMS hoặc import hàng loạt.

## Quyết định nguồn nhập theo ủy quyền, ngày 22/11/2026

[ADR 0004](0004-content-import.md) chọn Notion trước, internal connection chỉ đọc, nhập theo yêu cầu thành nháp mới; baseline định dạng, xử lý Word/ảnh và thứ tự kỹ thuật A → B → C. [Nghiên cứu](../../02-research/content-input-research.md) phát hiện feature bảng Lexical của Payload hiện là EXPERIMENTAL; nếu giữ stack này, thử block bảng đơn giản của ứng dụng thay vì phụ thuộc feature đó làm nền bắt buộc.

D-27/D-28 có lựa chọn thiết kế, không còn chờ Sơn nêu tên CMS. ADR 0003 vẫn Proposed vì chưa có PW-15, bộ package khóa, test lưu/quyền/renderer hoặc đánh giá thao tác. Không dùng ADR 0004 làm bằng chứng stack đã triển khai/đạt nghiệm thu.

## Lựa chọn trực tiếp ngày 23/11/2026

Sơn trả lời “chọn A”, sau đó chọn Neon Free và GitHub Actions qua câu hỏi công nghệ. Quyết định này cho phép chuẩn bị/tích hợp stack A để kiểm chứng; không suy ra PW-15 Done, quyền mua gói trả phí hoặc đã nghiệm thu editor. [Phép thử và tương thích hiện có](../pw-15-experiment.md) giữ bộ metadata, ranh giới và phụ thuộc kết nối. Các ghi chú Proposed ngày 22/11 ở trên là lịch sử trước lựa chọn hiện tại.

## Provider hiện hành — 24/11/2026

Theo yêu cầu “thay neon bằng supabase”, Supabase PostgreSQL thay Neon; GitHub Actions và stack A không đổi. Project thử son-space-dev đã ACTIVE_HEALTHY; Payload đã kết nối và kiểm chứng một phần trên Preview, chưa là R1 hoặc PW-15 Done. Chi tiết tại [Supabase PostgreSQL](../supabase-postgres.md). Lựa chọn Neon trong ghi chú ngày 23/11 ở trên là lịch sử đã được thay thế.


## Kết quả tích hợp bước đầu — 24/11/2026

[E-PW15-DB-01](../../05-agile/delivery-register.md) ghi CI/build/server/HTTP và giới hạn. Giữ Selected for PW-15: chưa chấp nhận toàn bộ nền khi chưa có browser/UAT, renderer, lỗi UI và phục hồi phù hợp. Importer/media không được nhận hoàn tất từ test JSON body cùng DB.

## Kết quả tiếp theo — 24/11/2026

Đã kiểm TLS cả hai chặng, xử lý high bằng bản vá dependency đã có, dựng renderer chung/trang đọc/private preview và bootstrap owner thật. Các kiểm server/HTTP/DOM không thay browser/editor UAT. Giữ Selected for PW-15, không tự chuyển Accepted hoặc kích hoạt Sprint. Bằng chứng chi tiết ở delivery register.

## Bằng chứng bổ sung sau post thật

Lượt tự động tiếp tục kiểm DB sau khi Sơn tạo post, tái hiện/sửa lookup URL ở route Next và kiểm one-article disk export/restore bằng native Payload trong DB dev hiện có. Phục hồi giữ trạng thái public/nháp và quyền, không giữ toàn bộ ID/timestamp/lịch sử gốc và không thay PW-21. Source, Preview, CI và fingerprint trước/sau ở delivery register. Chưa có browser/clipboard/mobile/lỗi UI hoặc đánh giá editor đầy đủ nên giữ Selected for PW-15; không tự nhận người dùng đã nghiệm thu hoặc S01 Active.
