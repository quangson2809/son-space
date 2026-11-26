# Công nghệ theo từng phần và cách chọn

Cập nhật 25/11/2026. **Hiện trạng: Next.js/React/Payload/PostgreSQL đã tích hợp ở root, có lockfile và Preview kết nối Supabase son-space-dev; GitHub Actions kiểm source/plan/types/audit.** Prototype HTML/CSS/JavaScript được giữ tại prototype. Đợt triển khai dừng khi sang bước 6; browser/UAT và vận hành Production chưa được nhận đạt. [Bằng chứng](../05-agile/delivery-register.md) phân biệt kết quả thực tế với các phương án lịch sử bên dưới.

## Tiêu chí lựa chọn

Phải đáp ứng biên tập không sửa HTML, persistence thật, bảo vệ nháp, giao diện riêng, URL/SEO, export/restore và chi phí có thể duy trì. Ưu tiên giảm phần phải tự xây; không chọn theo độ nổi tiếng hoặc vì muốn sử dụng nhiều công nghệ trên portfolio.

## So sánh ở mức kiến trúc

| Phương án | Điểm phù hợp | Đánh đổi cần thử | Đề xuất |
|---|---|---|---|
| WordPress quản lý sẵn hoặc headless | Editor/CMS phổ biến, có nhiều lựa chọn vận hành | Tích hợp preview, theme riêng, plugin/cập nhật và export | Ứng viên đối chiếu nếu thao tác editor quan trọng hơn tích hợp TypeScript |
| Next.js + CMS SaaS | Frontend riêng, giảm một phần vận hành CMS | Gói/giới hạn, dữ liệu ngoài Git, schema/export/preview | Ứng viên nếu ngân sách và phụ thuộc dịch vụ được chấp nhận |
| Next.js + Payload + PostgreSQL | Một codebase, Admin/editor/access/draft, renderer riêng | Cần DB/media bền và kiểm đúng quyền; phụ thuộc tương thích phiên bản | Khuyến nghị thử trước ở PW-15 |
| Astro hoặc bộ tạo trang + nội dung Git/Markdown/CMS Git | Trang đọc nhẹ, source/nội dung phiên bản hóa | Thao tác Markdown/quy trình build, nháp/preview và media | Phương án tốt nếu Sơn chọn luồng viết phù hợp |
| Next.js + backend/editor/auth tự xây | Tùy biến rộng | Khối lượng và rủi ro cao với nghiệp vụ hiện tại | Chưa chọn cho R1 |

Chưa thực hiện benchmark hoặc spike so sánh, vì vậy không chấm điểm số giả. Nếu giải pháp khuyến nghị không qua phép thử thao tác/vận hành, chuyển ứng viên thay vì bảo vệ lựa chọn ban đầu.

## Bản đồ công nghệ đề xuất

| Phần | Công nghệ ứng viên | Dùng để làm gì | Điều kiện chốt |
|---|---|---|---|
| Web public và server | Next.js App Router + React + TypeScript | Route, render HTML, trang bài/dự án, metadata và preview | Tương thích Payload, build/route trực tiếp trên môi trường đích |
| Quản trị/nội dung/quyền | Payload CMS | Collections/globals, Admin UI, validation, auth/access, draft/publish | Test quyền, bootstrap và toàn bộ lát biên tập |
| Soạn bài | Lexical tích hợp Payload | Nội dung có cấu trúc và bộ định dạng được chọn | Sơn thử thao tác, renderer tương đương, export không mất cấu trúc |
| Lưu dữ liệu | PostgreSQL qua adapter Payload | Bài/phiên bản, dự án, hồ sơ, tài khoản; migration | Local/test/prod cùng loại DB; chốt provider/backup trước deploy có dữ liệu |
| Media | Storage adapter tương thích; cân nhắc Vercel Blob hoặc S3-compatible | Giữ ảnh/file ngoài filesystem tạm | D-21 quyền file nháp, export, chi phí và cấu hình được thử |
| Video | Link/nhúng nguồn được chọn | Chia sẻ nội dung xem được, có fallback | D-19; chưa xây máy chủ streaming |
| UI/style | CSS, token và font tiếng Việt kế thừa prototype | Bố cục, typography, responsive, theme | Kiểm nội dung thật/tương phản; chưa cần một UI framework mới |
| Motion | CSS transitions trước | Phản hồi thao tác và nhấn vừa đủ | Thử reduced motion/hiệu năng trước thêm thư viện |
| Kiểm tra | Công cụ TypeScript/lint của stack + runner phù hợp; Playwright cho luồng chính | Build/type, tích hợp DB/quyền, E2E lưu–đọc | Chốt package sau skeleton; không cài chỉ để ghi tên vào kế hoạch |
| CI/CD | GitHub Actions + Vercel preview | Kiểm tra theo thay đổi, preview gắn commit, release có thể quay lại | PW-02B, quyền CI và cấu hình repo thực tế |
| Log/vận hành | Log runtime và lỗi ứng dụng có ngữ cảnh | Phát hiện lỗi biên tập/đọc, điều tra theo phiên bản | Không ghi secret hoặc toàn body nháp |
| Email | Chưa chọn | Chỉ khi kênh liên hệ hoặc khôi phục tài khoản cần | D-05/D-23, không tự tích hợp provider |

PostgreSQL đã được Sơn chọn cùng stack A; Supabase là DB dev đã tích hợp. Không lưu bài hoặc file quan trọng vào filesystem tạm của runtime Vercel. Bảng phương án trên giữ lý do và điều kiện ban đầu, không mở lại lựa chọn đã có quyết định.

## Phiên bản và phụ thuộc

Không dùng một chữ “latest” làm đặc tả tái tạo môi trường. PW-15 phải ghi phiên bản Node/Next/React/Payload/adapter/editor hỗ trợ lẫn nhau, cài cùng dòng tương thích và commit lockfile. Những package @payloadcms đi cùng phiên bản tương thích theo hướng dẫn của nhà cung cấp.

Runtime Preview dùng Node 24.22.3 (24.x), Next 16.4.6, React/React DOM 19.3.1 và Payload/adapter/editor 3.94.1, TypeScript 5.9.3; giữ bộ phiên bản PW-15 trong package/lockfile root. Build sạch và audit high/critical chạy trên CI/Vercel. Preview chưa đủ điều kiện Production; 5 moderate và các cổng release còn được ghi riêng.

## Tài liệu kỹ thuật chính thức đã đối chiếu

- [Payload installation](https://payloadcms.com/docs/getting-started/installation): tích hợp trong Next.js, route quản trị/API và các package cần thiết.
- [Payload rich text](https://payloadcms.com/docs/rich-text/overview): editor và cấu trúc rich text để cấu hình.
- [Payload drafts](https://payloadcms.com/docs/versions/drafts): phân biệt bản nháp mới và bản công khai, cần access control.
- [Payload Local API](https://payloadcms.com/docs/local-api/overview): gọi phía server; overrideAccess mặc định có thể bỏ qua quyền, phải kiểm cấu hình từng đường đọc/ghi.
- [Payload PostgreSQL](https://payloadcms.com/docs/database/postgres): adapter và quản lý schema/migration.
- [Payload deployment](https://payloadcms.com/docs/production/deployment): môi trường DB, storage và cấu hình production.
- [Next.js installation](https://nextjs.org/docs/app/getting-started/installation): nền framework và thiết lập công cụ.
- [Vercel Blob](https://vercel.com/docs/vercel-blob): ứng viên storage, không phải provider đã được thuê.

Các link mô tả khả năng công cụ, chưa chứng minh Son's Space đã cấu hình đúng hoặc một gói hosting cụ thể đáp ứng miễn phí.

## Quyết định nhập nội dung ngày 22/11/2026

Nguồn C đầu tiên đã chọn là Notion API block qua internal connection chỉ đọc; Word .docx dùng Mammoth cho phép thử cùng bước làm sạch; nguồn A và các converter ánh xạ về cùng editor. Chi tiết và phạm vi tại [ADR 0004](adr/0004-content-import.md), căn cứ ở [nghiên cứu](../02-research/content-input-research.md).

Không đổi stack đích thành Accepted chỉ nhờ chọn nguồn. Bảng đơn giản cần block dữ liệu/renderer phù hợp; không dùng EXPERIMENTAL_TableFeature làm phụ thuộc bắt buộc. HTML-to-Lexical có đường chuyển được tài liệu mô tả nhưng không tự nhập/lưu ảnh thay cho adapter media. Kiểm hai điểm này trong PW-15 trước khi khóa editor/phiên bản.

Notion-Version được chọn làm mốc thử là 2026-03-11; package SDK/converter/sanitizer còn khóa sau phép thử. Không có dependency mới đã được cài hoặc API người dùng đã được kết nối trong đợt quyết định thiết kế này.

## Quyền quyết định cập nhật 23/11/2026

Theo chỉ dẫn mới, Sơn quyết định công nghệ trước tích hợp. Xem [hồ sơ so sánh, chi phí và quyền](technology-decision-brief.md). Sơn đã chọn Next.js/Payload/PostgreSQL, Supabase PostgreSQL cho DB thử và GitHub Actions cho CI; không lấy ủy quyền thiết kế cũ thay quyết định công nghệ. Prototype chỉ dùng Node/CSS/JavaScript và Vercel đã có.

[PW-15: metadata phiên bản, runtime và phép thử](pw-15-experiment.md). Thực hiện trong bộ công nghệ đã chọn không cần hỏi lại stack; lựa chọn media/sanitizer/test runner mới vẫn trình trước tích hợp.
