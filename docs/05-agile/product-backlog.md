# Product Backlog — SDLC 3.0

Nguồn duy nhất của thứ tự và trạng thái story/enabler. Các ID cũ PW-01–PW-30 được giữ để truy lịch sử; không tự coi một chức năng Later là yêu cầu đã được duyệt.

Product Goal tại [Agile plan](agile-plan.md). Now/Next/Later là thứ tự đề xuất theo giá trị/phụ thuộc, chưa phải commitment Sprint. Chưa ước lượng bằng giờ/point khi không có capacity và spike; người làm ước lượng toàn lát tại Planning.

## Công việc được sắp thứ tự

| ID | Kết quả | Loại | Nhóm | Trạng thái | Phụ thuộc |
|---|---|---|---|---|---|
| PW-02A | Nguồn chuẩn/prototype phục hồi trong Git | Enabler | Nền có | Done | Bằng chứng lịch sử E-BASE-01/02 |
| PW-33 | Audit, khả thi, yêu cầu và kịch bản có truy vết | Enabler | Now | Review | PW-02A; hồ sơ mới chờ review |
| PW-34 | IA, màn hình, wireframe, UI/motion cho lát gần | Enabler | Now | Review | PW-33; chưa có UAT |
| PW-35 | Kiến trúc, stack đề xuất, data/API và ADR | Enabler | Now | Review | PW-33; quyết định tích hợp qua PW-15 |
| PW-36 | Test intent, deploy/backup/maintenance và cổng chất lượng | Enabler | Now | Review | PW-35; chưa diễn tập vận hành |
| PW-15 | Spike cơ chế soạn/lưu/preview/publish/quyền và chốt giải pháp | Enabler | Now | Review | PW-02A; thiết kế đề xuất PW-34/35 là đầu vào thử |
| PW-02B | Có check tự động, preview từ Git và thử rollback code | Enabler | Now | Review | PW-02A; quyền môi trường, stack sau spike |
| PW-16A | Tạo và định dạng bài qua cơ chế đã chọn | Story | Now | Review | PW-15 |
| PW-16B | Lưu bền và mở lại bản nháp | Story | Now | Review | PW-16A |
| PW-32 | Quyền ghi và bảo vệ nháp trên mọi bề mặt | Story | Now | Review | PW-15; đi cùng lát đọc/ghi |
| PW-07 | Preview/trang đọc dùng mẫu chung từ dữ liệu đã lưu | Story | Now | Review | PW-16B, PW-32; chia phần private/public khi chọn lát |
| PW-16C | Xuất bản/cập nhật bản public có chủ đích | Story | Next | Review | PW-07, PW-32 |
| PW-11 | List/search phản ánh nội dung công khai | Story | Next | Review | PW-16C |
| PW-37 | Dán nội dung Word/Notion/CMS và tiếp tục biên tập theo cấu trúc hỗ trợ | Story | Chưa xếp | Refinement | PW-16A; baseline/chuyển đổi theo ADR 0004 |
| PW-38 | Nhập file Word .docx vào luồng biên tập chung | Story | Chưa xếp | Refinement | PW-16B, PW-32; ADR 0004; D-21 tài nguyên media |
| PW-39 | Nhập Notion API block qua kết nối nội bộ chỉ đọc, rà soát và lưu nháp mới | Story | Chưa xếp | Refinement | PW-16B, PW-32; ADR 0004; cần workspace/trang thử có quyền khi test live |
| PW-01 | Chọn phạm vi, capacity và lịch kỳ gần | Enabler | Now | Refinement | Sơn/người làm; không chặn task chuẩn bị độc lập |
| PW-13 | Hồ sơ/giới thiệu đúng vai trò và thông tin cho phép | Story | Next | Review | D-04; template dùng fixture |
| PW-04 | Dự án đã làm/đang làm có đóng góp và bằng chứng | Story | Next | Review | D-04; dữ liệu/credit thật |
| PW-40 | Ba không gian dùng chung CMS; phân loại nhiều không gian, giới thiệu riêng, lọc và điều hướng đúng ngữ cảnh | Story | Now theo chỉ dẫn26/11 | Review | PW-07, PW-11, PW-13, PW-04; REQ-09/FR-15 |
| PW-41 | Tái cấu trúc kiến trúc toàn dự án, giảm ròng tối thiểu 30% LOC và bảo toàn UI/API contracts | Enabler | Now | In Progress | PW-35, PW-36, PW-02B |
| PW-03 | Trang chủ/điều hướng dẫn đến nội dung và năng lực | Story | Next | Review | PW-07, PW-13, PW-04 |
| PW-31 | Video có nguồn, ngữ cảnh và fallback dùng được | Story | Next | Refinement | D-19/D-21 khi cần media |
| PW-05 | Kênh kết nối được chọn hoạt động đúng mô tả | Story | Next | Review | D-05/D-04 |
| PW-09 | Có đường đọc tiếp đúng ngữ cảnh | Story | Next | Refinement | PW-07, PW-04; cần quan hệ nội dung thật |
| PW-18 | Theme/reduced motion nhất quán ở phần UI ảnh hưởng | Story | Next | Review | Thiết kế UI; thực hiện theo từng lát |
| PW-19 | Chạm/bàn phím/focus dùng được ở luồng chính | Story | Next | Refinement | UI của lát tương ứng; không đợi cuối dự án |
| PW-20 | Có đo hiệu năng và xử lý cản trở được phát hiện | Enabler | Next | Refinement | PW-02B và bản tích hợp để đo |
| PW-21 | Diễn tập rollback code và restore DB/media | Enabler | Next | Refinement | PW-02B, PW-15; D-08/21/23 |
| PW-22 | URL/metadata/chia sẻ đúng bản công khai | Story | Next | Review | PW-16C |
| PW-23 | Thử hành trình với người phù hợp, ghi phản hồi thật | Enabler | Next | Refinement | PW-02B và lát có thể dùng |
| PW-06 | R1 ra mắt qua cổng nội dung/sản phẩm/vận hành | Enabler | Next | Verify | PW-03, PW-05, PW-11, PW-31, PW-19, PW-20, PW-21, PW-22, PW-23; D-07 |
| PW-26 | Review kết quả và chọn Product Goal tiếp | Enabler | Next | Refinement | PW-06 |
| PW-08 | Công cụ đọc bài dài theo nội dung thật | Story | Later | Inbox | PW-07; mục lục/code/bảng theo nhu cầu |
| PW-10 | Chủ đề/series có hành trình biên tập | Story | Later | Inbox | Có đủ chất liệu; không fix taxonomy |
| PW-12 | Form máy chủ khi kênh liên hệ cần đến | Story | Later | Inbox | D-05; không bắt buộc R1 |
| PW-14 | Cập nhật/góc cá nhân có chuyện và thời điểm thật | Story | Later | Inbox | Nội dung Sơn muốn chia sẻ |
| PW-16D | Lịch sử biên tập/khôi phục nâng cao | Story | Later | Inbox | Nhu cầu sau dùng; backup cơ bản thuộc PW-21 |
| PW-17 | Tương tác đặc trưng giúp hiểu con người/công việc | Story | Later | Inbox | Prototype có mục đích, không chặn luồng chính |
| PW-24 | RSS nếu có nhu cầu theo dõi | Story | Later | Inbox | Luồng nội dung ổn định |
| PW-25 | Đo lường theo câu hỏi cần học | Enabler | Later | Inbox | Mục tiêu/sự kiện và cách xử lý dữ liệu |
| PW-27 | Newsletter có đăng ký/hủy/vận hành | Epic | Later | Inbox | Nhu cầu, ngân sách và khả năng biên tập |
| PW-28 | Bình luận/sổ lưu bút có kiểm duyệt | Epic | Later | Inbox | Người duy trì và nhu cầu thật |
| PW-29 | Bán tài nguyên/đặt lịch/thanh toán nếu có yêu cầu | Epic | Later | Inbox | Nghiệp vụ chưa xác nhận |
| PW-30 | Ngôn ngữ thứ hai nếu có nhóm đọc cần | Epic | Later | Inbox | Khả năng duy trì nội dung |
| PW-02 | Nguồn và release; gồm PW-02A/PW-02B | Epic | Nền | Epic | Epic chưa Done |
| PW-16 | Biên tập; gồm PW-16A/B/C/D | Epic | Nội dung | Epic | Không kéo nguyên epic vào Sprint |

Bằng chứng lịch sử và thay đổi mới ở [delivery register](delivery-register.md). Review nghĩa là có đầu ra để xem, không phải đã được Sơn duyệt. Theo chỉ dẫn triển khai bước 1–5 ngày 25/11/2026, các đầu ra source/CMS/template có thể review đã chuyển Review. Bằng chứng hiện hành ở E-V1-IMPLEMENT-05; PW-15 còn thiếu browser/editor và đánh giá thao tác; PW-02B còn thiếu diễn tập rollback code. Hồ sơ/dự án/liên hệ cần nội dung thật được phép công khai; theme cần kiểm browser. Không hàng nào được tự ghi Done thay UAT; S01 chưa Active. Phần còn lại được giữ tại [điểm dừng bước 6](v1-launch-handoff.md).

## Làm rõ ngày 22/11/2026 — Nguồn nhập nội dung

Sơn chọn cả A/B/C, ghi REQ-08. PW-37/38/39 ở Refinement, chưa chọn vào R1/S01 hoặc ước lượng cam kết; nhóm “Chưa xếp” thể hiện thứ tự chưa được quyết định. PW-16A vẫn là viết trực tiếp, PW-37 tách công việc dán/chuẩn hóa từ nguồn ngoài.

PW-15 cần xem tính phù hợp của mô hình nội dung và khả năng tích hợp chuyển đổi; không phải hoàn thành mọi importer production trước S01. Sau ủy quyền nghiên cứu/quyết định, D-27/D-28 đã có lựa chọn thiết kế tại [ADR 0004](../04-architecture/adr/0004-content-import.md): Notion trước, nhập chủ động thành nháp mới, baseline định dạng và thứ tự kỹ thuật A → B → C. Phần tích hợp vẫn cần nền editor/DB và quyền tài khoản thật cho live test; không tự xếp cả ba vào S01/R1.

## AC cho enabler chuẩn bị

PW-33: audit dẫn đến source/mốc Git; feasibility phân biệt kỹ thuật/thị trường/chi phí; REQ xác nhận tách FR/NFR đề xuất; use case có success/error/quyền; không tự thêm chuyên môn/thành tích.

PW-34: màn hình đầu vào/đầu ra và trạng thái đúng use case; wireframe đọc được; có responsive/phím; editor không chỉ là toolbar trang trí. Chưa có thử người dùng thì ghi chưa UAT.

PW-35: công nghệ chỉ rõ phần dùng và lý do/đánh đổi; kiến trúc/data/API nhất quán với luồng; phân biệt hiện trạng và đích; ADR chưa thử không ghi Accepted.

PW-36: test nối FR/NFR; release/backup/rollback/maintenance có bước và trách nhiệm; phân biệt hướng dẫn với diễn tập đã chạy.

## AC của lát gần

### PW-15 — Spike và quyết định có bằng chứng

- Chọn bài thử có nhãn và bộ định dạng dự kiến trong requirements.
- Thử tạo→lưu→rời phiên→mở lại→preview→publish→lưu nháp mới→publish cập nhật; public và nháp tách đúng.
- Thử lỗi lưu, quyền UI/API/Local API, bootstrap chủ ban đầu và export/restore một bài.
- Ghi bộ phiên bản/lockfile, môi trường, giới hạn vận hành và chi phí có ngày.
- Sơn đánh giá thao tác; quyết định material còn mở chỉ chặn tích hợp liên quan.
- Cập nhật ADR 0003 bằng kết quả, lựa chọn, đánh đổi và lý do loại phương án. Spike không đánh Done thay PW-16.

### PW-02B — Build, kiểm tra, preview và quay lại

Từ commit xác định tạo lại được bản chạy; check tự động có run/log thật; preview giữ ranh giới dữ liệu/noindex; smoke URL/asset liên quan; thử rollback code trong môi trường phù hợp và ghi bản trước/sau. Không nhận một file workflow chưa chạy là CI đã xanh.

### PW-16A / PW-16B — Tạo, định dạng và lưu

Given chủ nội dung có quyền, When tạo/định dạng/lưu theo bộ đã chốt, Then dữ liệu và renderer giữ cấu trúc, không sửa HTML từng bài. Rời phiên/mở lại giữ dữ liệu; lỗi mạng/DB/hết phiên không báo lưu thành công và giữ bản đang soạn khi phiên trang còn.

Chỉ lưu memory/localStorage không đáp ứng kho nội dung. Không hứa autosave hoặc phục hồi toàn bộ phần chưa lưu qua crash nếu chưa triển khai.

### PW-32 / PW-07 — Quyền và preview/đọc

Khách không tạo/sửa/publish hoặc đọc nháp qua URL/REST/server-render/version/media thuộc scope. Preview kiểm phiên/quyền, không cache public, cùng renderer. Trang public chỉ dữ liệu đã công khai, lỗi/404 rõ; script/link nguy hiểm không thực thi. Kiểm desktop/mobile/phím cho phần UI ảnh hưởng.

### PW-16C / PW-11 / PW-22 — Công khai và tìm thấy

Publish hợp lệ cho ra URL public; list/search/metadata đúng bản công khai. Lưu nháp mới không đổi public cho đến publish cập nhật. Slug trùng/thiếu dữ liệu bị từ chối; lỗi lưu không làm nháp tự public. Kiểm tìm tiếng Việt có/không dấu; không lộ nháp trong index/body/metadata. Giữ slug hoặc có quyết định redirect.

## AC cho nhóm Next trước khi chọn Sprint

PW-13/04/03 cần nội dung đúng nguồn, trạng thái dự án/vai trò và điều hướng kiểm được theo UC-01; fixture không tự public. PW-31 cần D-19, có tiêu đề/ngữ cảnh, mở/xem được trên thiết bị chính và có fallback; không tự mở rộng thành streaming.

PW-05 cần thử kênh đã chọn và thông báo đúng copy/mở/gửi/nhận. PW-19/20 gắn phép kiểm với UI/bản build cụ thể. PW-21 phải diễn tập code rollback và DB/media restore riêng. PW-23 cần người thử/phản hồi thật. PW-06 phải qua toàn bộ release gate và D-07.

Các hàng Next/Later cần refinement thành story nhỏ và AC cụ thể trước chọn; một hàng không đủ để tự code hành vi chưa rõ. Mọi phần thực hiện áp dụng [DoD](definition-of-done.md), [test strategy](test-strategy.md), [traceability](traceability.json).

## AC theo thiết kế nguồn nhập đã chọn, chưa kiểm chứng

### PW-37 — Dán nội dung và biên tập tiếp

- Dùng mẫu Word/Notion/CMS đại diện, đối chiếu bộ định dạng được chọn và nội dung sau dán.
- Sửa, lưu, mở lại và preview từ cùng mô hình nội dung như bài viết trực tiếp.
- Nội dung dán không thực thi script; phần không hỗ trợ được xử lý theo chính sách D-28, không tuyên bố bảo toàn toàn bộ định dạng.
- T-14 là test intent, chưa chạy.

### PW-38 — Nhập .docx

- Người có quyền chọn file, nhận kết quả chuyển đổi/cảnh báo rồi tiếp tục sửa/lưu/preview theo UC-09.
- File sai/hỏng hoặc lỗi chuyển đổi/lưu có phản hồi thật; không tự ghi đè bài hay public file/nội dung ngoài ý định.
- Bộ trường/định dạng/media được hỗ trợ, giới hạn kỹ thuật và cách xử lý phần thiếu được xác định trước code; không mặc định mọi sơ đồ/ảnh/video trong Word đều nhập được.
- Theo ADR 0004, nhập và nhập lại đều lưu thành nháp mới sau rà soát, không ghi đè; raw .docx dùng tạm, không giữ kho nguồn lâu dài mặc định. Mammoth cùng bước làm sạch là hướng thử converter.
- T-15, T-03 kiểm chuyển đổi/persistence/quyền sau khi có bản tích hợp, chưa phải đã đạt.

### PW-39 — Nhập từ nguồn ngoài được chọn

- Nguồn đầu tiên đã chọn là Notion API block, internal connection Read content và trang được cấp quyền; dùng page ID ổn định, đọc đủ pagination/block con cần thiết; không quét workspace.
- Lấy nội dung trong quyền cho phép, ánh xạ cấu trúc, báo phần không hỗ trợ, cho rà soát và đi vào luồng lưu/preview chung.
- Lỗi nguồn/quyền/credential/định dạng không được báo thành công; không để lộ secret hoặc đọc tùy ý tài nguyên ngoài phạm vi nguồn.
- Không suy ra sync nền/hai chiều, ghi ngược hoặc nhập mọi CMS từ yêu cầu nhập.
- T-16, T-03 là test intent; D-27/D-28 có quyết định thiết kế nhưng chưa có importer/endpoint ứng dụng hoặc live connection đã chạy. Nhập lại không đổi bản public, xử lý 429/quyền/unknown block/ảnh tạm theo ADR 0004.

## Bắt đầu bước 6 — 25/11/2026

Sơn đã yêu cầu tiếp tục chuẩn bị ra mắt. PW-06 ở Verify vì đang đối chiếu candidate với release gate, chưa là release được duyệt; PW-22 có metadata/canonical trên source để review. Browser, nội dung được phép public, performance/recovery và môi trường Production vẫn còn cổng chưa đạt. Không tự đổi các story thành Done. [Readiness](v1-launch-readiness.md) giữ giới hạn và quyết định cần giải, delivery register giữ bằng chứng theo source.

## Ưu tiên mới — mẫu nội dung và Forecast visual, 25/11/2026

Theo yêu cầu mới của Sơn, [khung giới thiệu mẫu](../01-product/sample-content-frame.md) đã được seed có nhãn trên Preview trước khi lập [VIS-01](sprints/VIS-01.md). [Đối chiếu visual cập nhật](../02-research/visual-reference-review-20261125.md) là đầu vào, chưa là kiểm hover/mobile hoặc cải thiện giao diện đã nghiệm thu.

VIS-01 đề xuất các lát PW-03/04/13/34 và PW-07/11/18/19/20; PW-05 polish là Should, PW-17 vẫn Later/Could. Chưa chọn toàn bộ các story vào commitment, chưa Active S01/S02/VIS-01 và không đổi story status/AC trong bảng chỉ vì có seed/kế hoạch. Nội dung thật, UI/browser/performance và release gates vẫn cần bằng chứng; D-04/D-05 chưa được coi đã đóng bằng dữ liệu mẫu. Bằng chứng mới tại E-SAMPLE-VIS-07 trong [delivery register](delivery-register.md).

## AC PW-40 — Không gian nội dung

Sơn yêu cầu và giao thực hiện26/11. Home có ba lối vào; từng không gian lấy giới thiệu và nội dung published từ CMS. Bài/dự án chọn nhiều không gian; chưa phân loại vẫn ở danh sách chung. Lọc/tìm/phân trang ở server, count và link giữ context; chi tiết dùng một canonical. Save/reopen/preview/publish theo native CMS, nháp không chuyển nội dung public trước publish, guest không đọc/ghi riêng tư. Giữ ID/slug/body/versions/owner/inbox cũ qua native migration additive và cleanup fixture. T-17/T-03/T-06 giữ kiểm kỹ thuật/UI; chưa có UAT thì không Done hoặc kích hoạt Sprint.


### PW-41 — Tái cấu trúc kiến trúc toàn dự án

- Baseline LOC được khóa tại commit \`c456b6fdbe2c7de1efca4b1389407a1c6a58e6c2\`; phép đo trước/sau dùng cùng script, phạm vi và phân loại file.
- Giảm ròng ít nhất 30% LOC mà không xóa test, migration, generated code hoặc prototype cần thiết để làm đẹp KPI.
- UI/UX không đổi về bố cục, màu, CSS/computed styles, route, responsive, nội dung, state, timing, motion, keyboard/focus.
- API request/response, status/error, query, pagination, projection, auth, draft/publish và metadata giữ nguyên.
- Chỉ abstract mẫu có ít nhất ba caller cùng ngữ nghĩa; ưu tiên xóa code chết/lớp thừa; không thêm generic wrapper hoặc dependency không cần thiết.
- Build, typecheck, checks và test suite liên quan phải PASS; không có warning mới. UI phải có browser comparison; API phải có integration/contract evidence.
- Từng lát có commit riêng và có báo cáo trước/sau về LOC, duplication, test và giới hạn.
- Công việc được Sơn giao trực tiếp; không tự kích hoạt Sprint, merge PR hoặc thay đổi Production.
