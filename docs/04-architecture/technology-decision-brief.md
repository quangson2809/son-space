# Hồ sơ để Sơn chọn công nghệ

Khảo sát 23/11, cập nhật provider ngày 24/11/2026. **Sơn đã chọn A, GitHub Actions ngày 23/11 và Supabase PostgreSQL cho DB thử ngày 24/11/2026; chưa tích hợp CMS/DB.** Chỉ dẫn mới yêu cầu hỏi Sơn về công nghệ trước tích hợp; ủy quyền trước đó của ADR 0004 giữ giá trị làm chất liệu thiết kế, không được dùng thay quyết định stack của lần này.

## Kết quả cần phục vụ

Nhà tuyển dụng hiểu năng lực và đóng góp; người đọc xem bài/video/dự án; Sơn tự viết, dán Word/Notion/CMS, nhập .docx hoặc lấy nội dung Notion rồi biên tập. Bài có chữ, ảnh, code, bảng, sơ đồ/video theo bộ hỗ trợ. Nháp và tài nguyên riêng tư không bị public; sửa nháp không làm đổi bài đang công khai.

Thiết kế giao diện riêng không buộc phải tự xây CMS/auth. WordPress headless cũng có thể phục vụ frontend riêng; WordPress PHP/MySQL không chạy nguyên backend trên Vercel, cần hosting riêng.

## Ba phương án có thể thực hiện

| Tiêu chí | A — Next.js + Payload + PostgreSQL, khuyến nghị | B — Next.js + Sanity | C — Next.js + WordPress headless |
|---|---|---|---|
| Cơ chế | Web và CMS cùng codebase; DB do chủ dự án quản lý qua provider | Web riêng; Studio và nội dung do Sanity phục vụ | Web trên Vercel; CMS WordPress có hosting riêng |
| Biên tập | Lexical/CMS; draft, version và access do Payload cấu hình | Studio/Portable Text; schema block tùy chỉnh | Block editor; hệ sinh thái biên tập phổ biến |
| Giao diện | Tự thiết kế theo ba phong cách tham khảo | Tự thiết kế tương tự A | Tự thiết kế frontend; không phải dùng theme có sẵn |
| A/B/C nhập liệu | Dùng converter vào cùng mô hình; phải xây và thử, không có sẵn toàn bộ | Cần mapper sang Portable Text và integration | Cần chuyển về WordPress blocks/API; plugin là phụ thuộc phải đánh giá |
| Quyền/draft | Chủ động access CMS/server/DB; sai cấu hình vẫn có thể lộ nháp | Quyền dataset/query/draft, token và tài nguyên phải kiểm riêng | Quyền WordPress/API/preview; quản lý hai runtime |
| Vận hành | Theo dõi Next/Payload/DB/media, migration và restore | Ít vận hành DB hơn; phụ thuộc quota, giá và nền tảng Sanity | Cập nhật PHP/WordPress/plugin + Next, backup CMS/media |
| Rời nền tảng | DB/schema và mã trong kiểm soát; rich text vẫn cần chuyển đổi | Export được dữ liệu; mapper/query và media cần kế hoạch chuyển | Export nội dung phổ biến; blocks/plugin có thể cần chuyển đổi |
| Phù hợp nhất | Muốn phát triển phần mềm có kiến trúc rõ và tự chủ nội dung | Ưu tiên giảm công vận hành CMS/DB | Ưu tiên trải nghiệm WordPress/hệ sinh thái plugin |

Đây là đánh giá kỹ thuật từ yêu cầu, không phải kết quả benchmark hoặc UAT. Không chọn Java/Spring chỉ để trưng công nghệ: hiện chưa có nghiệp vụ buộc cần backend thứ hai; nếu Sơn muốn hướng đó sẽ đánh giá lại chi phí/phạm vi.

## Phương án A đã chọn: công nghệ ở đâu, vì sao và đánh đổi

| Thành phần đề nghị | Vai trò | Lý do / chi phí kỹ thuật |
|---|---|---|
| Next.js App Router + React + TypeScript | Trang public, render, metadata và route server | Hỗ trợ web riêng và tích hợp Payload; phải khóa bộ phiên bản tương thích |
| Payload CMS | Admin, collections, auth/access, draft/version | Tận dụng CMS thay tự làm auth/editor; vẫn cần kiểm quyền REST/Local API/media |
| Lexical qua Payload | Soạn và render nội dung có cấu trúc | Code/bảng/ảnh cần cấu hình và thử; không dựa bắt buộc vào feature bảng experimental |
| PostgreSQL + adapter Payload | Nội dung, phiên bản, hồ sơ/dự án/tài khoản | Migration và backup riêng; không thêm ORM thứ hai |
| Supabase PostgreSQL — đã chọn cho DB thử | DB managed cho Vercel | Project son-space-dev đã tạo và query được qua connector; app chưa kết nối, vẫn cần tách dữ liệu và thử restore |
| Media provider — chưa chọn | Ảnh/file bền và private draft | Chọn khi đến lát media; Vercel Blob private/S3-compatible cần kiểm adapter + đường đọc có auth, không suy ra private chỉ từ URL khó đoán |
| CSS/token hiện có, CSS transitions | UI, responsive, theme, motion | Tái sử dụng nền hiện có; chưa cần Tailwind/UI kit/GSAP/3D |
| Mammoth + sanitizer được đánh giá riêng | Chuyển .docx/HTML an toàn | Không giữ mọi kiểu Word; lựa chọn sanitizer/phiên bản cần nêu trước tích hợp |
| Notion API block, kết nối chỉ đọc | Nguồn C sau nền editor | Không đồng bộ hai chiều; cần trang thử được cấp quyền; SDK mới cần ghi rõ lựa chọn |
| GitHub Actions — đã chọn | Chạy kiểm tra theo PR/main | Workflow chuẩn bị trong .github/workflows/check.yml; kiểm quyền và run thực tế trước nhận CI đã chạy |
| Vitest / Playwright — ứng viên | Test logic/quyền và hành trình browser | Chỉ thêm khi stack/chức năng cần; phạm vi test theo rủi ro, không full mặc định |
| npm + Node runtime phù hợp | Cài/build tái tạo | Prototype đã dùng; lockfile và runtime đích chốt ở PW-15 |
| Vercel | Preview và hosting web | Sơn đã yêu cầu; không tự đổi gói, thêm dịch vụ tính phí hoặc mở production có dữ liệu chưa duyệt |

Chốt A không đồng nghĩa chấp nhận mọi provider/package chưa chọn. Nếu thay framework/CMS/DB/hosting, thêm UI/motion/test/email/analytics hoặc thư viện nhập mới, trình lý do, phương án và tác động trước dùng. Bản vá tương thích không thay hướng kiến trúc phải ghi trong dependency review và kiểm lại phần liên quan.

## Chi phí và giới hạn có căn cứ

USD, trước thuế; mức công bố tại ngày khảo sát, không phải tổng hóa đơn hay cam kết miễn phí lâu dài. Không đăng ký trả phí trong đợt này.

| Khoản | Giá/giới hạn khảo sát | Ảnh hưởng quyết định |
|---|---|---|
| Vercel hiện tại | Team đang ở Hobby; giá $0. Pro công bố $20/tháng cộng cơ chế usage/quota theo gói | Hobby dành cho cá nhân phi thương mại; bản sản phẩm tiếp thị/bán dịch vụ phải đối chiếu mục đích và gói trước launch; không mặc định preview miễn phí đồng nghĩa mọi cách dùng production miễn phí |
| Payload self-host | Mã nguồn mở; DB/media/hosting vẫn là tài nguyên riêng | Không có một giá all-in bảo đảm cho A |
| Supabase Free | $0, DB 500 MB; tối đa 2 project active; có thể pause sau một tuần không hoạt động; không có automatic backups/PITR trong bảng giá Free | Project thử đã có, không coi gói miễn phí là backup production |
| Sanity | Free $0; Growth $15/seat/tháng. Free có public datasets, Growth cho private datasets | Public dataset không có nghĩa draft luôn public: phải kiểm auth/query; media nhạy cảm cần phương án riêng, không suy từ nhãn private dataset |
| WordPress.com tham khảo | Personal $9 khi trả tháng hoặc $4/tháng quy đổi khi trả năm, theo trang hosting hiện tại | Trả năm là cam kết trả theo chu kỳ; gói đó không tự chứng minh đủ nhu cầu headless/backup; cần kiểm plan cụ thể trước thuê |
| Media/domain/email/backup | Chưa có provider, dung lượng và retention được chọn | Chưa báo tổng TCO chính xác; không tự gắn dịch vụ phát sinh phí |

Free tier có thể đủ thử nghiệm ban đầu, nhưng sản phẩm public cần kiểm tổng: hosting + compute/DB + storage/bandwidth + backup + domain/email nếu chọn. Công duy trì và nâng phiên bản là chi phí của A/C, dù hóa đơn dịch vụ thấp.

## Phiên bản, khả năng đảo ngược và phép thử

Không tự chọn major từ trí nhớ. Tài liệu Payload tại ngày khảo sát yêu cầu bộ Node/Next tương thích; môi trường local Node 24.22.3 không chứng minh runtime Vercel hoặc cả bộ dependency đã chạy. Sau Sơn chọn hướng, ghi chính xác Next/React/Payload/@payloadcms/adapter/Node và lockfile trong PW-15, build sạch rồi test.

PW-15 phải đo: tạo/lưu/mở lại; public/nháp tách biệt; paste, bảng/code; lỗi lưu; API/server quyền khách; export/restore. Fail thì ghi lý do và trình thay phương án. Spike không tự thành R1 hoặc chức năng đã Done.

Chuyển A sang B/C sau tích hợp sẽ đổi model rich text, importer, query/access và migration; vì vậy lựa chọn này cần Sơn quyết định trước code phụ thuộc.

## Quyền/kết nối cần theo đúng thời điểm

| Kết nối | Hiện trạng / khi cần | Phạm vi cần |
|---|---|---|
| GitHub | Connector đọc được repo chuẩn; dùng branch/PR để review | Đọc/ghi source và PR đúng repo; không cần admin toàn tài khoản |
| Vercel | Connector đọc được team/project; preview chuẩn bị dùng repo hiện hành | Tạo/liên kết project và deploy đúng repo; GitHub App phải đọc được private repo nếu deploy từ Git |
| CI | Chưa có workflow/run được xác minh | GitHub Actions theo repo khi Sơn chọn; workflow chỉ contents: read, không secret production trong PR test |
| Database | Project Supabase thử đã có; chưa cấu hình connection string cho CMS | Tiếp theo: connection lưu server env; production tách riêng; không gửi password/token trong chat |
| Media | Chưa cần để preview tĩnh hiện có | Sau chọn provider: bucket/store thử private và credential giới hạn ở server env |
| Notion | Chưa có live connection của ứng dụng | Khi làm nguồn C: internal connection Read content, chỉ trang thử được share; token cấu hình trực tiếp ở server environment |
| Thông tin cá nhân | Chưa có xác nhận mọi nội dung mẫu | Trước release thật: tiểu sử/CV/vai trò/ảnh/kênh liên hệ được phép; không cần để thử UI có nhãn |

Nếu công cụ trả thiếu quyền, ghi chính xác thao tác/resource thiếu; không xin token rộng hoặc bắt Sơn kết nối lại công cụ đang hoạt động.

## Quyết định đang chờ Sơn

1. Đã chọn A — Next.js/Payload/PostgreSQL, theo trả lời trực tiếp của Sơn.
2. GitHub Actions được chọn ngày 23/11; Supabase PostgreSQL thay Neon theo yêu cầu ngày 24/11. Không gồm quyền mua gói trả phí.
3. Supabase connector đã kết nối, project thử đã tạo; còn cần server connection string để tích hợp Payload; media/sanitizer/test runner mới vẫn trình trước tích hợp.

Trong lúc chuẩn bị server connection string Supabase, tiếp tục Git/review, CI, runtime tương thích và thiết kế phép thử. Stack A được phép triển khai; chưa dựng ứng dụng thay thế bằng mock/localStorage và chưa nhận PW-15 đã Done. [Chi tiết PW-15](pw-15-experiment.md).

## Nguồn chính thức

- [Payload installation](https://payloadcms.com/docs/getting-started/installation), [deployment](https://payloadcms.com/docs/production/deployment), [storage adapters](https://payloadcms.com/docs/upload/storage-adapters).
- [Supabase pricing](https://supabase.com/pricing).
- [Sanity pricing](https://www.sanity.io/pricing), [datasets](https://www.sanity.io/docs/content-lake/datasets).
- [Vercel pricing](https://vercel.com/pricing), [Hobby](https://vercel.com/docs/plans/hobby), [Blob private storage](https://vercel.com/docs/vercel-blob/private-storage).
- [WordPress.com hosting/plans](https://wordpress.com/hosting/), [developers](https://wordpress.com/support/developers/).

Nguồn mô tả khả năng/giá, chưa phải bằng chứng triển khai của Son's Space.
