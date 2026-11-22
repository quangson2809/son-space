# Nghiên cứu lựa chọn nguồn nhập nội dung

Ngày: 22/11/2026. Căn cứ: REQ-06/08, bài mẫu “Tổng quan thị trường IT”, yêu cầu hỗ trợ A/B/C và chỉ dẫn mới của Sơn: **“Nghiên cứu và quyết định đi”**.

Phạm vi: chọn nguồn C đầu tiên, cách nhập/chuyển đổi và bộ thành phần để kiểm chứng. Không nghiên cứu số liệu thị trường IT, không giả định Sơn đang dùng một CMS cụ thể, không mở tài nguyên trả phí.

## Kết luận

Chọn **Notion API làm nguồn kết nối đầu tiên**. A là luồng biên tập nền; B dùng chuyển đổi .docx có làm sạch; C đọc một trang Notion được cấp quyền theo yêu cầu người dùng. Tất cả tạo kết quả để rà soát rồi lưu thành nháp mới. WordPress là ứng viên bổ sung khi có nguồn thật, chưa là cam kết phải tích hợp.

[ADR 0004](../04-architecture/adr/0004-content-import.md) ghi quyết định thiết kế có hiệu lực theo ủy quyền. Stack Next/Payload/PostgreSQL vẫn cần PW-15; nghiên cứu không chứng minh đã có importer chạy thật.

## Tiêu chí so sánh

Khả năng lấy cấu trúc bài; quyền đọc riêng tư; không cần sửa giao diện theo từng bài; ánh xạ về cùng editor; xử lý ảnh/file; mức phụ thuộc; công sức cấu hình và khả năng kiểm thử. Không chấm điểm giả hoặc tuyên bố thị phần/chi phí chưa đo.

| Phương án | Căn cứ kỹ thuật | Đánh giá áp dụng cho dự án | Quyết định |
|---|---|---|---|
| Notion qua API block | N1/N2/N3: có quyền theo kết nối và dữ liệu block | Phù hợp việc viết theo tài liệu; ánh xạ từng cấu trúc và cảnh báo phần thiếu | Nguồn C đầu tiên |
| Notion qua Markdown API | N4: đã có endpoint đọc Markdown, có dialect/version riêng | Có thể hữu ích cho luồng Markdown; thêm bước xử lý dialect đối với editor có cấu trúc | Chưa chọn làm đường nhập chính |
| WordPress REST API | W1/W2: có API bài và cơ chế auth | Hợp lý nếu có blog WordPress thật cần chuyển; chưa có thông tin nguồn đó | Ứng viên sau Notion, không tạo site WordPress mới |
| CMS bất kỳ / cào HTML mọi URL | Chưa có provider/schema/quyền cụ thể để đối chiếu | Khó cam kết mapping và quyền cho nguồn chưa biết | Không nhận “mọi CMS/mọi URL” làm phạm vi triển khai |
| Word .docx | M1: Mammoth chuyển theo ngữ nghĩa, không giữ mọi layout | Dùng chung pipeline biên tập, cần kiểm nội dung và cảnh báo | Chọn Mammoth cho phép thử bộ chuyển đổi, chưa khóa package production |

Lựa chọn Notion là đánh giá thiết kế của dự án, không phải kết luận Notion luôn tốt hơn WordPress. Xem lại nếu Sơn có kho bài WordPress/CMS thực tế hoặc không thể cấp quyền workspace phù hợp.

## Phát hiện từ nguồn chính thức

| Mã | Phát hiện đã đối chiếu | Hệ quả thiết kế |
|---|---|---|
| N1 | Internal connection thuộc một workspace, có token riêng và được cấp quyền đọc các trang | Dùng kết nối nội bộ, chỉ đọc; không cần luồng OAuth nhiều người cho lát đầu |
| N2 | Nội dung block có phân trang và có thể có block con | Đọc đủ các trang kết quả/nhánh nội dung của trang đã chọn; không quét toàn workspace |
| N3 | File do Notion lưu có URL tạm | Không dùng URL đó làm nguồn ảnh lâu dài của bài; cần bản media bền hoặc báo chưa nhập ảnh |
| N4 | API Markdown tồn tại; định dạng v1 đã bị đánh dấu deprecated, có v2 | Không coi dữ liệu đó là CommonMark thuần hoặc ưu tiên v1; nếu dùng về sau phải chỉ rõ dialect |
| N5 | API có version header; các link hiển thị có thể đổi dạng | Lưu page ID làm định danh, không lấy URL hiển thị làm khóa nguồn |
| N6 | Giới hạn request có thể đổi, 429 có Retry-After | Điều tiết và retry theo đáp ứng, không hardcode một tốc độ để cam kết hiệu năng |
| P1 | Payload có feature bảng EXPERIMENTAL; có thể đổi ngay trong stable release | Không lấy feature này làm nền bắt buộc cho lưu trữ bảng lâu dài |
| P2 | Có chuyển HTML sang Lexical; ảnh cần xử lý upload/reference riêng | Không giả định đổi HTML tự nhập được mọi media hoặc đã lưu bài |
| M1 | Mammoth giữ cấu trúc ngữ nghĩa; không sanitize nội dung đầu vào | Không dùng HTML chuyển đổi trực tiếp; giới hạn đầu vào và làm sạch trước ánh xạ |
| W1/W2 | WordPress có REST cho bài và application password qua HTTPS | Là đường nhập có căn cứ nếu có provider thật; không cần tự cào giao diện WordPress |

## Phân định đã biết và chưa được thử

Đã đọc tài liệu chính thức; chưa có token Notion, kết nối workspace, bộ converter tích hợp hoặc dữ liệu nguồn thật trong repo. Không gọi API trên tài khoản người dùng, không tạo integration, không cài package và không tuyên bố giữ nguyên 100% nội dung nguồn.

Bảng đơn giản/ảnh/code là baseline kỹ thuật được chọn để thử theo ủy quyền, không phải tuyên bố Sơn đã liệt kê từng thành phần. Bộ phiên bản package, UI thao tác, lưu/đọc/quyền thật vẫn phải chứng minh ở PW-15 và các story importer.

Các giới hạn cụ thể về kích thước, số block, thời gian và rate được cấu hình sau phép thử và đối chiếu nền deploy; chưa đặt số tùy ý như quota sản phẩm.

## Nguồn đã mở ngày 22/11/2026

- N1 — [Notion internal connections](https://developers.notion.com/guides/connections-and-tokens/internal-connections.md).
- N2 — [Retrieve block children](https://developers.notion.com/reference/get-block-children), [block object](https://developers.notion.com/reference/block.md).
- N3 — [Notion file object](https://developers.notion.com/reference/file-object).
- N4 — [Working with markdown content](https://developers.notion.com/guides/data-apis/working-with-markdown-content.md).
- N5 — [Notion versioning](https://developers.notion.com/reference/versioning.md).
- N6 — [Notion request limits](https://developers.notion.com/reference/request-limits).
- P1 — [Payload official rich-text features](https://payloadcms.com/docs/rich-text/official-features).
- P2 — [Payload HTML conversion](https://payloadcms.com/docs/rich-text/converting-html).
- M1 — [Mammoth.js, repository của tác giả](https://github.com/mwilliamson/mammoth.js/).
- W1 — [WordPress REST posts](https://developer.wordpress.org/rest-api/reference/posts/).
- W2 — [WordPress REST authentication](https://developer.wordpress.org/rest-api/using-the-rest-api/authentication/).

Không dùng nguồn blog tổng hợp để xác định API hiện hành. Endpoint Markdown .md cụ thể có lần không mở được; khả năng đọc Markdown được xác minh từ guide chính thức N4, không suy từ lỗi fetch rằng API không tồn tại.
