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
