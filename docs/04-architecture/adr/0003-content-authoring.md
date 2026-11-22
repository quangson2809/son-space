# ADR 0003 — Cơ chế nội dung và công nghệ đích

Ngày cập nhật: 21/11/2026. Trạng thái: **Proposed, cần spike PW-15**. Thay thế ghi chú chờ lựa chọn bằng một đề xuất đủ cụ thể để đánh giá; chưa coi là Accepted.

## Vấn đề và ràng buộc

REQ-06 yêu cầu tạo/định dạng không sửa HTML/CSS. Prototype hiện đang hardcode bài, danh sách và search JSON. Cần luồng từ biên tập đến đọc có lưu bền, quyền riêng tư, khả năng xuất dữ liệu và vận hành phù hợp dự án nhỏ.

## Phương án được khuyến nghị để thử

Next.js/React/TypeScript cho web, Payload cho Admin/auth/access/draft/API, Lexical cho nội dung có cấu trúc, PostgreSQL cho persistence. CSS kế thừa chất liệu prototype; media/video chỉ tích hợp sau quyết định nguồn/quyền. Không tự viết CMS/auth riêng.

[Technology stack](../technology-stack.md) ghi phương án thay thế, công nghệ ở từng phần và nguồn chính thức. [Data/API](../api-and-data.md) là mô hình logic dự kiến.

## Vì sao chưa Accepted

Chưa có thử nghiệm tích hợp, chưa chốt bộ phiên bản, Sơn chưa thử editor, chưa có ngân sách/provider DB/media. Không dùng sự tồn tại của tài liệu công cụ làm bằng chứng vận hành của dự án.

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

Sơn xác nhận cả viết trực tiếp/sao chép-dán, nhập .docx và nhập qua liên kết/kết nối Notion hoặc CMS khác. Bài đại diện là “Tổng quan thị trường IT”; bộ thành phần ảnh/code/bảng/sơ đồ/video chưa được chọn cụ thể.

ADR vẫn Proposed. Khi thử nền cần đánh giá đường ánh xạ về cấu trúc editor, khả năng bảo toàn bộ định dạng được chọn, cảnh báo phần không hỗ trợ và cách tích hợp bộ nhập phù hợp. Không giả định Payload/Lexical có sẵn mọi import hoặc rằng lựa chọn này đã được chấp thuận.

PW-15 tiếp tục chứng minh nền biên tập và tính phù hợp; PW-37/38/39 giữ phần triển khai nhập riêng, chưa tự đưa vào S01 hoặc bắt làm hết trước khi có một lát dùng được. D-27/D-28 cần giải cho phần tích hợp tương ứng; ngân sách production chưa chốt không chặn phân tích/local thử.

Nhu cầu nhập từ nguồn ngoài không tự bao gồm sync hai chiều, truy cập mọi CMS hoặc import hàng loạt.
