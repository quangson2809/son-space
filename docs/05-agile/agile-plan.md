# KẾ HOẠCH PHÁT TRIỂN AGILE — WEBSITE CÁ NHÂN SƠN

**Phiên bản:** 1.2 — lập ngày 20/11/2026, cập nhật mục tiêu và yêu cầu biên tập ngày 21/11/2026  
**Sản phẩm:** https://son-personal-web.vercel.app/  
**Phạm vi:** từ phác thảo 01 đến website cá nhân có thể sử dụng, xuất bản và vận hành lâu dài.  
**Chân trời:** Sơn không cố định thời gian phát triển. Khung 12 sprint hai tuần trong bản đầu chỉ dùng làm minh họa; chưa xác nhận lịch, sức chứa hoặc hạn hoàn thành.  
**Tính chất:** đề xuất kế hoạch, chưa phải cam kết ngày giao. Chưa có xác nhận quỹ giờ, ngân sách dịch vụ hoặc người cộng tác. Chỉ chi tiết hóa công việc gần; dự báo phải được cập nhật theo năng lực và phản hồi.

> **Cập nhật 21/11/2026:** Sơn nêu bốn mục tiêu: nhà tuyển dụng IT tìm hiểu mình; chia sẻ kiến thức/trải nghiệm bằng bài viết và video; trình bày dự án đã làm/đang làm; chia sẻ bản thân. Chủ đề ngoài lập trình có xã hội, cuộc sống, bảo hiểm và tài chính. Nhóm khách hàng/đối tác trước đây là giả định, không phải trọng tâm đã được chọn. [Product brief](../01-product/product-brief.md) và [decision log](../06-decisions/decision-log.md) ghi phần đã xác nhận và điều còn mở. Chưa khởi động sprint; các mốc thời gian và sprint ứng viên bên dưới cần refinement theo thông tin này.

---

## 1. Kết luận và nguyên tắc điều hành

Sản phẩm hiện tại là một prototype giao diện đang hoạt động trên Vercel. Mục tiêu gần nhất là tạo một phiên bản nhỏ đáng tin, có nội dung thật và một đường liên hệ hoạt động được. Sau đó mới đầu tư thêm vào xuất bản, khả năng khám phá và những trải nghiệm đặc trưng.

Kế hoạch dùng cách làm Agile gọn cho một người phát triển chính, có AI hỗ trợ:

1. Mỗi sprint theo đuổi một kết quả người dùng có thể trải nghiệm.
2. Thiết kế, nội dung, triển khai và kiểm chứng đi cùng từng lát chức năng.
3. Một backlog duy nhất; thứ tự thay đổi theo bằng chứng.
4. Demo kết quả, thu phản hồi và điều chỉnh sau mỗi sprint.
5. Giữ chi phí vận hành và khối lượng công việc ở mức duy trì được.
6. Không viết lại công nghệ hoặc thêm chức năng chỉ để làm dự án trông lớn hơn.

Đây là cách vận dụng nguyên tắc Agile và một số cấu trúc của Scrum; không tuyên bố là Scrum đầy đủ khi chưa có tổ chức và các trách nhiệm tương ứng. Sprint 2 tuần, giới hạn việc đang làm và các checklist trong tài liệu là lựa chọn đề xuất cho dự án, không phải tất cả đều là quy định của Scrum.

## 2. Đường cơ sở đã đối chiếu

Ngày lập kế hoạch, đã đọc trực tiếp KE_HOACH.md, VERIFICATION.md, SOURCE.json và trạng thái triển khai Vercel.

| Thành phần | Bằng chứng hiện có | Cách hiểu khi lập kế hoạch |
|---|---|---|
| Triển khai | Dự án son-personal-web, production, READY | Có bản để xem; chưa đồng nghĩa đạt chất lượng ra mắt |
| Mã nguồn được xuất | HTML/CSS/JavaScript tĩnh, 13 trang HTML tính cả 404, không có package.json trong gói xuất | Chưa có bằng chứng cần chuyển framework; cần khôi phục quy trình phát triển có thể lặp lại |
| Nội dung dự án | Có trang FIDO và trang website cá nhân | Cần biên tập vai trò, phạm vi, ảnh và bằng chứng |
| Bài viết | Ba nội dung được ghi nhãn mẫu | Chưa tính là nội dung thật đã được chủ sở hữu duyệt |
| Tìm kiếm và bộ lọc | Có mã xử lý và chỉ mục tìm kiếm | Cần kiểm thử thao tác, trạng thái rỗng và tiếng Việt |
| Góc cá nhân | Bàn làm việc tương tác, một thử nghiệm nhỏ | Đã có điểm xuất phát về cá tính; cần kiểm tra khả năng dùng |
| Liên hệ | Soạn, sao chép hoặc tải lời nhắn | Chưa có luồng nhận email qua máy chủ |
| Khả năng tìm thấy | Có noindex trong HTML, HTTP header và robots.txt chặn thu thập | Cấu hình phù hợp bản phác thảo; phải đánh giá đồng bộ trước public launch |
| Kiểm chứng trước đây | Báo cáo có kiểm tra cú pháp, 194 liên kết và HTTP | Không thay thế kiểm tra giao diện, trình duyệt, bàn phím hoặc thiết bị thật |
| Kiểm chứng còn thiếu | Báo cáo ghi chưa kiểm tra trực tiếp UI/mobile và Web Vitals thực tế | Ưu tiên giải quyết ngay trong các sprint đầu |
| Quy trình nguồn | Gói SOURCE.json tải được; workspace hiện tại chưa có checkout | Tạo nguồn chuẩn trong Git và quy trình khôi phục; không kết luận không tồn tại repository ở nơi khác |

Những số liệu về liên kết và trang là thông tin trong báo cáo bản đầu, không phải chỉ số hiệu quả sản phẩm. Không dùng chúng để tuyên bố người dùng hài lòng hoặc website đủ tin cậy để ra mắt.

## 3. Product Vision và Product Goal đầu tiên

### 3.1. Tầm nhìn

Một địa chỉ riêng giúp người khác hiểu Sơn là ai, đánh giá công việc có cơ sở, đọc những chia sẻ hữu ích và bắt đầu kết nối.

Bốn nguồn cảm hứng giữ các vai trò riêng:
- Wecommit: cách trình bày bằng chứng và xây dựng niềm tin.
- Dennis Snellenberg: công việc và khả năng hợp tác được trình bày rõ.
- Lynn Fisher: cá tính, sự tò mò và thử nghiệm có câu chuyện.
- Tôi đi code dạo: giọng viết tiếng Việt gần gũi, nội dung có chiều sâu.

### 3.2. Mục tiêu sản phẩm đang theo đuổi

**Đề xuất mục tiêu gần sau khi làm rõ định hướng: tạo một phiên bản mà nhà tuyển dụng IT có thể hiểu Sơn, xem công việc có bằng chứng và tìm được thông tin tiếp theo phù hợp.**

Sơn đã nêu nhu cầu chia sẻ qua bài viết/video, dự án và bản thân. Vị trí tuyển dụng, thứ tự triển khai và tiêu chí cụ thể cho nội dung/video còn cần khai thác; chưa lấy đề xuất trên làm Sprint Goal đã duyệt.

Chưa lấy số người truy cập hoặc số khách hàng có được làm cam kết vì chưa có baseline và nguồn phân phối xác nhận.

Bằng chứng đạt mục tiêu đầu tiên:
- Có lời giới thiệu và ít nhất một case study thật đã được Sơn duyệt.
- Có ít nhất một bài viết thật hoàn chỉnh để kiểm chứng trải nghiệm đọc; số lượng là ngưỡng đề xuất cho bản nhỏ, không phải quy tắc thị trường.
- Có kênh liên hệ được Sơn xác nhận, người thử thực hiện được và đầu nhận kiểm chứng được.
- Hoàn thành một vòng kiểm tra với người thuộc nhóm mục tiêu; các lỗi cản trở đã được xử lý hoặc có quyết định hoãn ra mắt.
- Quy trình phát hành và khôi phục đã thử thành công.

Sau khi đạt hoặc quyết định thay mục tiêu này, chọn mục tiêu tiếp theo: xuất bản đều, tăng khả năng khám phá hoặc cải thiện chất lượng cơ hội hợp tác. Không chạy đồng thời mọi mục tiêu dài hạn.

## 4. Các nhóm người dùng và hành trình ưu tiên

| Nhóm | Nhu cầu chính | Hành trình cần kiểm chứng | Bằng chứng kết quả |
|---|---|---|---|
| Nhà tuyển dụng IT | Tìm hiểu hồ sơ, vai trò và năng lực qua nội dung thật | Giới thiệu → dự án đã làm/đang làm → bài viết/video liên quan → thông tin liên hệ nếu cần | Hiểu đúng vai trò và điểm còn muốn tìm hiểu |
| Khách hàng tiềm năng | Hiểu năng lực và mức độ phù hợp | Trang chủ/nguồn giới thiệu → dự án → liên hệ | Hiểu đúng vai trò; gửi được yêu cầu qua kênh thật |
| Đối tác | Hiểu cách suy nghĩ và phạm vi cộng tác | Dự án → bài học → giới thiệu → kết nối | Nêu được điểm có thể hợp tác |
| Người đọc mới | Tìm câu trả lời hoặc góc nhìn hữu ích | Bài viết → chủ đề/bài liên quan → quay lại | Đọc tiếp hoặc tìm được nội dung phù hợp |
| Bạn bè/người quen | Biết Sơn đang làm và quan tâm gì | Góc riêng → cập nhật → câu chuyện | Tìm được cập nhật thật và đường kết nối |
| Chủ website | Xuất bản và duy trì thuận tiện | Viết nháp → xem trước → duyệt → xuất bản → sửa | Tự hoàn thành một lần xuất bản bằng quy trình đã chọn |

Nhà tuyển dụng IT, người đọc/người xem và chia sẻ cá nhân đã được Sơn nêu. Giả định cũ ưu tiên khách hàng/đối tác chưa được xác nhận. Thứ tự triển khai cần được làm rõ theo vị trí tuyển dụng, chất liệu và khả năng duy trì; không suy ra từ thứ tự liệt kê.

## 5. Mô hình làm việc và quyền quyết định

### 5.1. Trách nhiệm

| Vai trò thực tế | Trách nhiệm |
|---|---|
| Sơn — chủ sản phẩm | Chọn kết quả ưu tiên, xác nhận nội dung cá nhân, ngân sách, thông tin công khai và phản hồi nghiệm thu |
| Người phát triển chính | Ước lượng, triển khai, kiểm chứng, tài liệu tối thiểu, release và vận hành |
| AI hỗ trợ | Phân tích, đề xuất, soạn nháp, viết/sửa mã và kiểm tra trong phạm vi được giao; ghi rõ giới hạn |
| Người thử/mentor | Quan sát sản phẩm, thực hiện tình huống và góp ý; không mặc định có sẵn người tham gia |

Một người có thể kiêm nhiều trách nhiệm trong dự án nhỏ. AI không đại diện người dùng thật và không tự xác nhận thông tin riêng tư hoặc thành tích.

### 5.2. Sức chứa sprint

Trước mỗi sprint ghi rõ quỹ giờ thực tế, ngày vắng và các công việc đã biết. Không lấy thời gian rảnh ở dự án khác làm năng lực mặc định cho dự án này.

- Sprint đầu chỉ chọn 1–3 story nhỏ, đủ bao trọn thiết kế–nội dung–code–kiểm chứng.
- Dành dự phòng khoảng 20–30% sức chứa cho phản hồi và bất định; đây là mức khởi đầu đề xuất.
- Review và kiểm chứng thuộc công việc của story; không chỉ ước lượng thời gian viết code.
- Sau hai sprint dùng số story hoàn thành và cycle time thực tế để điều chỉnh.
- Chỉ so sánh năng lực của chính dự án qua thời gian. Không quy đổi story point cố định thành giờ, không dùng điểm làm KPI.
- Khi thiếu thời gian, giảm phạm vi trước; giữ tiêu chuẩn chất lượng và nhịp đánh giá.

### 5.3. Nhịp một sprint hai tuần

| Hoạt động | Nhịp đề xuất | Đầu ra |
|---|---|---|
| Planning | Đầu sprint, 45–60 phút | Một Sprint Goal; story được chọn; sức chứa và phụ thuộc |
| Kiểm tra tiến độ | Mỗi ngày làm việc, 5–10 phút tự rà soát nếu làm một mình | Việc tiếp theo, chướng ngại và thay đổi kế hoạch |
| Refinement | Một lần giữa sprint, khoảng 30 phút | Story gần nhất đủ rõ và được chia nhỏ |
| Demo sớm | Khi một lát chức năng đủ dùng | URL preview và điều cần góp ý |
| Review | Cuối sprint, 30–45 phút | Kết quả dùng được, bằng chứng và backlog thay đổi |
| Retrospective | Sau review, khoảng 20 phút | Chọn một cải tiến cách làm cho sprint sau |

Các thời lượng này là cách tổ chức gọn được đề xuất; không phải timebox Scrum bắt buộc. Một nhóm chỉ họp nếu việc trao đổi có ích.

## 6. Bảng công việc và quy tắc thay đổi

Luồng: **Inbox → Ready → Doing → Review → Verify → Done**.

- Inbox: ý tưởng hoặc lỗi mới, chưa hứa triển khai.
- Ready: mục tiêu, tiêu chí và phụ thuộc đã đủ rõ để chọn.
- Doing: đang thực hiện.
- Review: đã có kết quả để xem xét mã/nội dung/thiết kế.
- Verify: đang đối chiếu tiêu chí trên bản có thể dùng.
- Done: đạt Definition of Done và có bằng chứng.

Quy tắc vận hành:
1. Một người giữ tối đa một story đang phát triển; có thể có một story chờ người review. Hạn chế mở việc mới khi Verify còn nghẽn.
2. Blocked là nhãn có nguyên nhân, người gỡ và ngày xem lại; không được biến thành Done.
3. Lỗi hỏng production hoặc nguy cơ mất dữ liệu được xử lý khẩn; hoán đổi phạm vi và ghi lại ảnh hưởng Sprint Goal.
4. Ý tưởng mới thông thường vào backlog, không tự chèn thêm vào sprint.
5. Story chưa đạt Done quay về backlog, chia nhỏ hoặc sắp xếp lại; không ghi hoàn thành theo phần trăm để hợp thức hóa.
6. Nếu mục tiêu sprint mất ý nghĩa, chủ sản phẩm quyết định đổi hướng công khai; không âm thầm đổi tiêu chí.
7. Sau review, có quyền bỏ một ý tưởng chưa chứng minh giá trị.

## 7. Roadmap theo kết quả và điểm quyết định

Mỗi mốc là một mức trưởng thành của sản phẩm. Thời điểm là dự báo. Không chờ đến cuối một giai đoạn mới kiểm thử hoặc đưa cho người dùng xem.

| Chặng dự báo | Kết quả mong muốn | Ví dụ phạm vi | Cổng đánh giá |
|---|---|---|---|
| Sprint 1–2 / khoảng tháng 1 | Bản nhỏ có thể hiểu và liên hệ | Nguồn chuẩn, kiểm tra UI thật, giới thiệu, case study đầu, kênh liên hệ xác nhận | Có thể khôi phục bản chạy; người thử hoàn thành luồng chính; nội dung và kênh thật |
| Sprint 3–4 / khoảng tháng 2 | Phiên bản đủ điều kiện ra mắt | Bài thật, luồng đọc hoàn chỉnh, khắc phục phản hồi, SEO và vận hành cơ bản | Chủ sở hữu duyệt thông tin; không còn lỗi cản trở; kiểm tra nhận liên hệ và rollback |
| Sprint 5–6 / khoảng tháng 3 | Người đọc khám phá dễ hơn | Chủ đề/series, nội dung liên quan, điều chỉnh tìm kiếm dựa trên kho thật | Người thử tìm được thứ cần; không thêm taxonomy hoặc bộ lọc vô ích |
| Sprint 7–8 / khoảng tháng 4 | Sơn có thể tự xuất bản và sửa nội dung bền vững | Quy trình nội dung, xem trước, ảnh và khôi phục; CMS nếu thực sự cần | Sơn tự xuất bản một nội dung và khôi phục một chỉnh sửa |
| Sprint 9–10 / khoảng tháng 5 | Có một điểm đặc trưng và một lý do quay lại | Demo gắn dự án hoặc Góc riêng; thử RSS/cập nhật có chủ đích | Tính năng tạo giá trị quan sát được; không cản trở luồng nghề nghiệp và đọc |
| Sprint 11–12 / khoảng tháng 6 | Sản phẩm ổn định, có căn cứ chọn hướng tiếp | Cải tiến từ dữ liệu, chi phí, nợ kỹ thuật có tác động và runbook | Có quyết định tiếp tục, thu hẹp hoặc dừng từng ý tưởng; backlog chu kỳ sau |

Bất kỳ sprint nào cũng có thể chứa nội dung, giao diện, code, kiểm tra và release. Roadmap không phải chuỗi phân tích xong → thiết kế xong → code xong → cuối cùng mới test.

## 8. Các sprint ứng viên

**Refinement mới 21/11:** cơ chế tạo/định dạng bài đã được Sơn yêu cầu. Cần kiểm chứng phần này cùng bài thật đầu tiên, trước khi mở rộng kho bài; không coi S7 là thời điểm sớm nhất được làm xuất bản. Cách soạn và lưu còn mở, các sprint chưa được khởi động.

Chỉ Sprint 1–2 được chuẩn bị chi tiết ở giai đoạn này. Các hàng sau là ứng viên để dễ hình dung hướng đi; chủ đề và thứ tự có thể đổi sau review.

| Sprint | Mục tiêu ứng viên | Increment có thể demo | Điều cần học để quyết định tiếp |
|---|---|---|---|
| S1 | Một người mới hiểu và duyệt được website trên thiết bị thật | Trang chủ cùng một luồng dự án/đọc đã sửa lỗi, có nguồn tái tạo và preview | Vướng mắc lớn nhất nằm ở nội dung, điều hướng hay hiển thị? |
| S2 | Người quan tâm xem được công việc thật và kết nối được | Case study đầu + kênh liên hệ được xác nhận + kiểm tra end-to-end | Người xem hiểu đúng năng lực và biết cần gửi gì chưa? |
| S3 | Sơn tạo/định dạng được bài qua cơ chế đã chọn và người đọc xem được nội dung | Một lát soạn → lưu/xuất bản → trang đọc bằng nội dung thật; chia nhỏ sau khi chọn cách soạn | Cách viết có phù hợp và trang đọc có thể hiện đúng nội dung không? |
| S4 | Ra mắt một phạm vi nhỏ đã được kiểm chứng | Sửa các trở ngại ưu tiên, SEO/preview cơ bản, hướng dẫn xử lý sự cố | Đủ điều kiện mở index và phân phối chưa? |
| S5 | Người đọc theo được một chủ đề | Một cụm nội dung hoặc series có đủ chất liệu thật | Series có ích hơn danh sách theo ngày không? |
| S6 | Tìm đúng nội dung với ít nỗ lực hơn | Cải tiến tìm kiếm hoặc nội dung liên quan theo vấn đề đã quan sát | Cần search nâng cao hay chỉ cần đặt tên và liên kết tốt hơn? |
| S7 | Giảm vướng mắc trong quá trình xuất bản đã có | Cải tiến từ một lần Sơn biên tập/xuất bản thực tế | Bước nào còn mất công hoặc dễ sai? |
| S8 | Chỉnh sửa và phục hồi nội dung đáng tin | Xem trước, media và khôi phục một thay đổi trong luồng xuất bản | Phần vận hành nào tốn thời gian hoặc dễ sai? |
| S9 | Một tương tác thể hiện rõ năng lực/cá tính | Một demo hữu ích gắn dự án hoặc Góc riêng | Có giúp hiểu và khám phá thêm không? |
| S10 | Kiểm chứng một lý do quay lại | Một thử nghiệm RSS, cập nhật hoặc cách theo dõi đã chọn | Có người sử dụng thật và có duy trì được không? |
| S11 | Giải quyết trở ngại có tác động lớn nhất | Một cải tiến đo được về hành trình, hiệu năng hoặc vận hành | Sau thay đổi, trở ngại có giảm không? |
| S12 | Củng cố sản phẩm và chọn Product Goal tiếp | Cải tiến ưu tiên cuối chu kỳ + báo cáo kết quả và backlog mới | Tiếp tục hướng nào, giảm đầu tư vào đâu? |

Nếu CMS, tìm kiếm nâng cao hoặc một thử nghiệm không có nhu cầu, thay sprint tương ứng bằng vấn đề có giá trị hơn. Không xây chỉ để hoàn thành lịch.

## 9. Product Backlog ban đầu

**P0:** cần cho mục tiêu và điều kiện ra mắt đầu tiên.  
**P1:** giá trị tiếp theo, chưa mặc định nằm trong sprint.  
**P2:** chỉ làm khi có bằng chứng và đủ khả năng vận hành.  
**S/M/L:** kích thước tương đối ban đầu; L phải tách trước khi vào sprint. Đây không phải số giờ.

Trạng thái toàn bộ bảng: **Đề xuất — chưa kéo vào sprint, chưa ước lượng bằng dữ liệu thực tế**.

| ID | Nhóm | Kết quả/story | Ưu tiên | Cỡ | Phụ thuộc chính |
|---|---|---|---|---|---|
| PW-01 | Sản phẩm | Chốt nhóm ưu tiên, phạm vi nhận việc và sức chứa sprint | P0 | S | Sơn xác nhận |
| PW-02 | Nguồn & release | Khôi phục nguồn chuẩn, quản lý bằng Git và tạo lại được bản triển khai | P0 | M | SOURCE.json hiện tại, chọn repository |
| PW-03 | UX | Người mới duyệt được trang chủ và một đường đến dự án trên mobile/desktop | P0 | M | PW-02; quan sát UI trực tiếp |
| PW-04 | Dự án | Xem một case study thật có vai trò, hình và bằng chứng | P0 | M | Sơn cung cấp/duyệt chất liệu |
| PW-05 | Liên hệ | Liên hệ được qua kênh Sơn cho phép công khai và kiểm chứng đầu nhận | P0 | M | Chọn kênh; API chỉ khi cần |
| PW-06 | Ra mắt | Public launch có nội dung được duyệt và cấu hình index nhất quán | P0 | M | PW-03,04,05,07,19,20,21 |
| PW-07 | Nội dung | Đọc một bài thật, hiểu chủ đề và biết tác giả | P0 | M | Bản thảo đã duyệt |
| PW-08 | Đọc | Dùng mục lục, liên kết đề mục, mã và ảnh trên bài dài | P1 | M | Kho nội dung có trường hợp dùng |
| PW-09 | Đọc tiếp | Đi từ bài viết đến dự án hoặc nội dung liên quan phù hợp | P1 | S | Có quan hệ nội dung thật |
| PW-10 | Chủ đề | Theo một chủ đề/series được biên tập rõ | P1 | M | Đủ bài thật; không dựng mục trống |
| PW-11 | Tìm kiếm | Tìm có/không dấu, lọc và xử lý không có kết quả đáng tin | P1 | M | PW-07; phản hồi/tập truy vấn |
| PW-12 | Liên hệ | Nếu dùng form gửi: thấy lỗi, giữ nội dung và không nhận thông báo gửi giả | P0 có điều kiện | M | Quyết định dùng form máy chủ, PW-05 |
| PW-13 | Giới thiệu | Phân biệt rõ công việc, vai trò và con người của Sơn | P0 | S | Tiểu sử và liên kết đã duyệt |
| PW-14 | Góc riêng | Xem cập nhật hiện tại có thời điểm và đường đọc tiếp | P1 | S | Nội dung Sơn muốn công khai |
| PW-15 | Xuất bản | Chọn cách tạo/định dạng bài không sửa HTML/CSS bằng một thử nghiệm và ghi quyết định | P0 phần cơ chế tối thiểu | S | Sơn chọn cách soạn; quan sát một lần biên tập |
| PW-16 | Xuất bản | Chủ website tạo/định dạng bài qua cơ chế riêng; chọn phạm vi xem trước/sửa/khôi phục khi refinement | P0 phần tạo/định dạng; phần còn lại cần chọn | L | PW-15; tách story trước khi làm |
| PW-17 | Điểm riêng | Dùng một demo hoặc tương tác giúp hiểu công việc/cá tính | P1 | M | Có mục đích và nội dung gắn kèm |
| PW-18 | Trải nghiệm | Dùng sáng/tối và giảm chuyển động ổn định trên trang liên quan | P0 phần cốt lõi | M | PW-03; kiểm tra thiết bị |
| PW-19 | Khả năng dùng | Hoàn thành luồng chính bằng bàn phím/chạm, không mắc kẹt | P0 | M | Preview PW-02 |
| PW-20 | Hiệu năng | Có baseline; khắc phục vấn đề cản trở tải và phản hồi thực tế | P0 baseline; P1 cải tiến | M | Có môi trường đo và kịch bản |
| PW-21 | Vận hành | Triển khai lại/rollback/khôi phục và kiểm tra luồng sau release | P0 | M | PW-02 |
| PW-22 | Chia sẻ | URL, metadata và ảnh preview của nội dung thật hoạt động | P0 phần ra mắt | M | Nội dung duyệt; kiểm tra nơi chia sẻ |
| PW-23 | Nhu cầu | Vòng thử nhỏ tạo ra danh sách vấn đề và ưu tiên có bằng chứng | P0 | S | Có người thử, kịch bản, bản preview |
| PW-24 | Theo dõi | Người đọc theo dõi bài mới qua RSS nếu chọn hướng này | P1 | S | Quy trình nội dung ổn định |
| PW-25 | Đo lường | Ghi nhận tối thiểu việc xem dự án và liên hệ thành công phù hợp kênh | P1 | M | Định nghĩa sự kiện; cách xử lý dữ liệu |
| PW-26 | Học hỏi | Review kết quả, loại việc ít giá trị và chọn Product Goal tiếp | P1 | S | Bằng chứng định tính/định lượng sẵn có |
| PW-27 | Nhận tin | Nhận bản tin có đăng ký/hủy và lịch xuất bản duy trì được | P2 | L | Có độc giả quan tâm, ngân sách và vận hành |
| PW-28 | Tương tác cộng đồng | Gửi/báo cáo/kiểm duyệt bình luận hoặc sổ lưu bút | P2 | L | Nhu cầu thật; người kiểm duyệt |
| PW-29 | Thương mại | Đánh giá nhu cầu bán tài nguyên/đặt lịch/thanh toán | P2 | L | Có nhu cầu và nghiệp vụ đã làm rõ |
| PW-30 | Ngôn ngữ | Đọc và duy trì phiên bản ngôn ngữ thứ hai | P2 | L | Nhóm khách cần; khả năng biên tập |

Các hạng mục chất lượng không được hoãn theo nhãn “P1 cải tiến” nếu lỗi hiện tại làm luồng chính không dùng được. Khi đó tạo bug P0 với phạm vi cụ thể.

## 10. Sprint 1 — kế hoạch thực hiện đề xuất

**Sprint Goal:** từ nguồn chuẩn có thể tái tạo, người mới xem được trang chủ và đi tới một dự án trên mobile/desktop, không gặp lỗi cản trở.

Sức chứa chưa được xác nhận; sau planning chỉ kéo các story có thể đạt trọn Definition of Done. Các công việc kỹ thuật phục vụ trực tiếp kết quả này.

### 10.1. Story S1-A — tái tạo được website

Liên quan: PW-02.

Tiêu chí chấp nhận:
- Xác định bản nguồn đang chạy và lưu trong repository được chọn.
- Có hướng dẫn tối thiểu để một môi trường sạch khởi chạy/tạo bản triển khai.
- Không ghi secret vào nguồn.
- Từ commit xác định tạo được preview có thể mở.
- Xác định được bản production trước khi thay đổi và cách quay về.
- Có kiểm tra tự động tối thiểu phù hợp, ví dụ cú pháp/cấu hình và liên kết nội bộ; không tạo pipeline nặng chỉ để đủ checklist.

Nhiệm vụ: khôi phục → kiểm tra cấu trúc → xác nhận nguồn chuẩn → thiết lập kiểm tra tối thiểu → preview → thử khôi phục.

### 10.2. Story S1-B — duyệt luồng đầu tiên trên thiết bị thật

Liên quan: PW-03, PW-18, PW-19.

Tiêu chí chấp nhận:
- Trên kích thước desktop và một thiết bị/kích thước mobile được ghi rõ, người thử thấy định vị và mở được dự án.
- Menu mở/đóng đúng, focus nhìn thấy được và thao tác bàn phím không mắc kẹt.
- Chuyển theme không làm thao tác khác đổi theme ngoài ý muốn; màu chữ và nút chính đọc được.
- Chuyển động không che nội dung; tùy chọn giảm chuyển động hoạt động.
- Back từ dự án đưa người dùng về đường đi hợp lý.
- Không có lỗi JavaScript cản trở kịch bản.
- Ghi bằng chứng đúng môi trường đã kiểm tra; chưa kiểm tra không được ghi PASS.

### 10.3. Story S1-C — kiểm chứng định vị ban đầu

Liên quan: PW-01, PW-13, PW-23.

Tiêu chí chấp nhận:
- Sơn duyệt lời giới thiệu, phạm vi công việc ưu tiên và thông tin công khai.
- Có một kịch bản ngắn yêu cầu người thử giải thích Sơn làm gì và tìm công việc liên quan.
- Đã quan sát ít nhất một người ngoài người xây dựng nếu có thể tuyển trong sprint.
- Ghi nhận điều hiểu sai và sửa ít nhất một trở ngại có tác động, nếu phát hiện.
- Nếu chưa tuyển được người, giữ hạng mục quan sát ở trạng thái Blocked; có thể release phần khác đã Done, không tuyên bố đã nghiên cứu người dùng.

**Review S1:** mở preview từ nguồn chuẩn, thực hiện luồng thật và xem lại danh sách lỗi. Chọn một thay đổi cách làm cho S2.

## 11. Sprint 2 — kế hoạch thực hiện đề xuất

**Sprint Goal:** người quan tâm có thể hiểu một công việc thật và bắt đầu liên hệ qua kênh đã xác nhận.

### 11.1. Story S2-A — case study đầu tiên

Liên quan: PW-04.

Tiêu chí chấp nhận:
- Nêu bối cảnh, mục tiêu và vai trò của Sơn; phân biệt phần của người khác.
- Có ảnh/demo/mã nguồn cho phép công khai; ghi rõ hình minh họa nếu chưa có ảnh thật.
- Có ít nhất một quyết định được giải thích và một giới hạn/bài học.
- Chỉ dùng kết quả có bằng chứng; chưa có số đo thì không tự tạo số.
- Trang có thể đọc trên mobile và có đường tiếp theo phù hợp.
- Chủ nội dung duyệt trước khi công bố là case study chính thức.

### 11.2. Story S2-B — một đường liên hệ đáng tin

Liên quan: PW-05, PW-12 nếu chọn form máy chủ.

Chọn mức tối thiểu đáp ứng nhu cầu:
- Có thể là email/liên kết liên hệ công khai đã duyệt, kiểm tra việc mở kênh và người nhận.
- Nếu cần form máy chủ, triển khai lát nhỏ UI → validation máy chủ → dịch vụ gửi → đầu nhận, kèm lỗi và chống lạm dụng phù hợp.
- Không tự chọn nhà cung cấp trả phí hoặc công khai email riêng khi chưa xác nhận.

Tiêu chí chấp nhận:
- Người thử tìm được kênh và chuẩn bị được yêu cầu liên hệ.
- Kiểm chứng bằng một lần nhận thật qua kênh được chọn, có thể dùng nội dung kiểm tra.
- Với form: phản hồi thành công chỉ khi có kết quả hợp lệ; dữ liệu sai bị từ chối; lỗi không làm mất lời nhắn; giảm nguy cơ gửi trùng; không lộ secret ở frontend.
- Với email/link: nhãn nói đúng hành động mở kênh, không tuyên bố “đã gửi”.
- Có phương án thay thế rõ khi kênh chính không dùng được.

### 11.3. Story S2-C — học từ một vòng thử nhỏ

Liên quan: PW-23.

Đề xuất mời 3–5 người phù hợp nếu Sơn có thể tuyển; đây là kiểm thử định tính, không phải mẫu thống kê thị trường. Không gửi lời mời tự động trong phạm vi kế hoạch.

Kịch bản: giải thích nghề nghiệp → tìm dự án → hiểu vai trò → liên hệ. Ghi thời điểm, thiết bị, vướng mắc và mức độ ảnh hưởng. Từ đó chọn 1–3 vấn đề ưu tiên cho S3.

**Review S2:** đối chiếu mục tiêu sản phẩm, năng lực đã hoàn thành và điều còn thiếu trước beta. Giảm hoặc tăng dự báo các sprint sau theo dữ liệu.

## 12. Definition of Ready — quy ước dự án

Một story đủ điều kiện được chọn khi:
- Có người dùng/bối cảnh và lợi ích rõ.
- Có tiêu chí chấp nhận quan sát hoặc kiểm chứng được.
- Đủ nhỏ để hoàn thành cả kiểm chứng trong sprint.
- Biết các phụ thuộc, dữ liệu, quyền truy cập và nội dung còn thiếu.
- Quyết định vật chất ảnh hưởng hành vi/kiến trúc đã rõ hoặc tách thành spike.
- Không dùng placeholder để lách thiếu dữ liệu cần thiết.

Đây là quy ước giúp chọn việc, không phải một artifact bắt buộc của Scrum. Không biến nó thành hồ sơ phê duyệt dài.

## 13. Definition of Done — cho increment sản phẩm

Tùy phần thay đổi, giữ những kiểm tra áp dụng được và ghi phần không áp dụng có lý do:

1. Đạt tiêu chí chấp nhận và vẫn đi được luồng chính liên quan.
2. Đã review mã, nội dung và thiết kế theo phạm vi ảnh hưởng.
3. Có kiểm tra phù hợp cho logic/rủi ro; không thêm test chỉ lặp lại implementation.
4. Đã kiểm tra giao diện trực tiếp trên môi trường ghi rõ khi thay đổi UI; bao gồm mobile/bàn phím/reduced motion nếu bị ảnh hưởng.
5. Trạng thái lỗi, rỗng, chờ và thành công trung thực; có cách phục hồi.
6. Nội dung thật được duyệt; nội dung thử được phân biệt rõ.
7. Không lộ secret hoặc thông tin chưa được cho phép công khai.
8. Nguồn và cấu hình liên quan được đồng bộ, có thể tạo lại.
9. Có increment tích hợp trên preview hoặc production phù hợp, với kiểm tra sau deploy.
10. Có ghi chú ngắn về thay đổi, bằng chứng và hạn chế.

Task nghiên cứu/spike có đầu ra riêng: câu hỏi, bằng chứng, phương án và quyết định; không đánh dấu tính năng người dùng là Done chỉ nhờ đã nghiên cứu.

## 14. Chiến lược kiến trúc và lựa chọn công nghệ

### 14.1. Điểm xuất phát

Bản static hiện có là đường cơ sở để kiểm chứng giao diện. Sơn đã yêu cầu tạo và định dạng bài mà không sửa HTML/CSS từng bài. Vì vậy cần có cơ chế biên tập và nội dung tách khỏi mẫu hiển thị trước khi mở rộng kho bài. Xem [yêu cầu biên tập](../01-product/content-authoring.md) và [ADR 0003](../04-architecture/adr/0003-content-authoring.md).

Hướng tổ chức cần đạt:
- Nội dung tách khỏi hành vi giao diện.
- Layout/header/footer có một nguồn định nghĩa để giảm lệch giữa các trang.
- URL và metadata được tạo nhất quán.
- Logic tìm kiếm, theme, menu và form có trách nhiệm rõ.
- Chỉ thêm API cho nhu cầu cần máy chủ.
- Không cần tài khoản khách, database nghiệp vụ hoặc microservice để có portfolio/blog tốt.

### 14.2. Các quyết định chỉ chốt khi có căn cứ

| Quyết định | Cách kiểm chứng | Thời điểm hợp lý |
|---|---|---|
| Cách soạn và quản lý nội dung | Sơn chọn trải nghiệm soạn; thử tạo/định dạng/hiển thị một bài | Trước khi mở rộng kho bài; PW-15/16 |
| Có cần static generator/framework | Thử tạo bài mới mà không sửa lặp nhiều trang; xem nhu cầu URL/metadata/server | Sau khi có vấn đề quy trình cụ thể |
| Có cần API gửi liên hệ | Xác định kênh thật và nhu cầu người gửi | Trước PW-05/12 |
| Có cần database | Chỉ rõ dữ liệu bền vững, thao tác và ai quản lý | Trước tính năng thực sự cần lưu |
| Có cần tài khoản người đọc | Chứng minh luồng cần định danh không thể giải quyết đơn giản hơn | Chưa nằm trong MVP |
| Có cần 3D/hoạt cảnh nặng | Prototype nhỏ, kiểm tra ý nghĩa và tác động trên mobile | Trước PW-17, nếu chọn |

Mỗi spike giới hạn ở một câu hỏi và một phần nhỏ sức chứa đã thống nhất. Nếu không tìm được lợi ích đủ rõ, giữ phương án đơn giản. Không thay cả stack trong khi đang sửa một lỗi UI.

## 15. Chất lượng, bảo mật và phát hành

### 15.1. Kiểm tra theo rủi ro

| Phần thay đổi | Kiểm tra phù hợp |
|---|---|
| Chữ, hình, layout | Review nội dung, giao diện responsive, khả năng đọc và liên kết |
| Tìm kiếm/bộ lọc | Truy vấn tiếng Việt, phối hợp lọc, rỗng và quay lại danh sách |
| Menu/theme/dialog | Bàn phím, focus, chạm, lựa chọn theme và giảm chuyển động |
| Form máy chủ | Validation, nhận thành công, lỗi provider, trùng thao tác và chống lạm dụng |
| Nội dung/generated routes | URL trực tiếp, metadata, ảnh, liên kết cũ/chuyển hướng |
| Release | Build/kiểm tra hiện có, smoke luồng liên quan và xác định bản rollback |

Kiểm tra rộng hơn chỉ khi thay đổi nền tảng chung, phát hiện lỗi mới hoặc rủi ro chưa được giải quyết. Không lấy “chạy tất cả test” thay cho hiểu phạm vi ảnh hưởng.

### 15.2. Quy trình release

Nguồn đã review → kiểm tra cần thiết → preview → nghiệm thu lát chức năng → deploy → smoke → theo dõi lỗi. Có thể release nhiều lần trong sprint khi đạt Done; không chờ buổi review mới được release.

Phân biệt:
- **Preview/beta:** dùng để học, có thể giữ noindex và giới hạn truy cập.
- **Public launch:** chỉ sau cổng ra mắt; thông tin cá nhân và kênh liên hệ đã duyệt.
- **Bản cải tiến:** phạm vi nhỏ, có ghi chú và có thể quay về bản trước.

Không mua domain hoặc kích hoạt dịch vụ trả phí chỉ vì có trong roadmap.

### 15.3. Cổng public launch

- [ ] Lời giới thiệu, case study và nội dung xuất bản được chủ sở hữu duyệt.
- [ ] Người thử hoàn thành luồng nghề nghiệp và một luồng đọc, không có lỗi cản trở.
- [ ] Kênh liên hệ đã kiểm chứng đầu nhận.
- [ ] Kiểm tra mobile, desktop, bàn phím và các chế độ giao diện liên quan.
- [ ] Không có thông tin/secret ngoài phạm vi công khai.
- [ ] Có baseline hiệu năng và không có vấn đề nghiêm trọng chưa xử lý.
- [ ] URL, metadata và ảnh chia sẻ được kiểm tra; ảnh preview tương thích nơi định chia sẻ.
- [ ] noindex HTML, X-Robots-Tag và robots.txt được xử lý nhất quán theo quyết định ra mắt.
- [ ] Có nguồn có thể tái tạo, backup và thao tác rollback đã thử.
- [ ] Biết ai xử lý khi form hỏng, link hỏng hoặc nội dung cần sửa.

Cổng này phục vụ quyết định ra mắt, không trì hoãn việc đưa preview nhỏ cho người dùng thử.

## 16. Đo lường và nghiên cứu người dùng

### 16.1. Định nghĩa kết quả trước khi gắn analytics

| Mục tiêu | Dữ liệu có ích | Cách diễn giải |
|---|---|---|
| Hiểu đúng Sơn | Người thử nói lại chuyên môn và vai trò | Định tính; ghi nguyên nhân hiểu sai |
| Đánh giá năng lực | Xem dự án, tìm bằng chứng, câu hỏi còn thiếu | Không coi mọi lượt xem là quan tâm thật |
| Kết nối được | Yêu cầu hợp lệ đã nhận qua kênh thật | Nhấp mailto/nhấp GitHub chỉ là mở kênh, chưa phải gửi thành công |
| Đọc tiếp | Đi đến bài liên quan/chủ đề, phản hồi về giá trị | Không suy ra chỉ từ thời gian mở tab |
| Quay lại | Lượt quay lại đo được theo cách đã công bố, RSS/đăng ký nếu có | Tránh suy luận mạnh khi traffic nhỏ |
| Duy trì được | Thời gian xuất bản, số lỗi, sự cố và chi phí | Giúp chọn cải tiến quy trình |
| Giao hàng ổn định | Cycle time, số story Done và blocked | So với chính dự án; không dùng số commit làm kết quả |

Đầu tiên thiết lập baseline. Sau đó mới đặt mục tiêu cải thiện có số đo phù hợp. Không hứa lượt truy cập, hợp đồng hoặc doanh thu khi chưa có nguồn phân phối và dữ liệu.

### 16.2. Vòng phản hồi

1. Chọn một câu hỏi học hỏi cho sprint.
2. Quan sát tình huống thật trên preview/production phù hợp.
3. Ghi vấn đề, bằng chứng, thiết bị, mức độ và tần suất nếu biết.
4. Chọn cải tiến nhỏ có tác động nhất.
5. Kiểm tra lại tình huống sau thay đổi.
6. Cập nhật backlog và dự báo.

Một vòng 3–5 người có thể phát hiện vấn đề trải nghiệm, nhưng không đại diện thị trường và không tạo tỷ lệ chuyển đổi đáng tin. Khi chưa đủ dữ liệu, dùng quan sát và trao đổi trực tiếp thay vì A/B test thiếu mẫu.

## 17. Rủi ro và phương án xử lý

| Rủi ro | Dấu hiệu | Hành động |
|---|---|---|
| Mở rộng phạm vi quá sớm | Thêm CMS, login, newsletter cùng lúc | Một Product Goal đang theo đuổi; đưa ý tưởng vào Later |
| Không đủ nội dung thật | Trang mẫu tồn tại qua nhiều sprint | Đưa biên tập vào backlog có chủ sở hữu; giảm số trang nếu cần |
| Chỉ đẹp trên desktop | Hover là cách duy nhất mở thông tin | Kiểm tra chạm/bàn phím ngay trong story |
| Hiệu ứng cản trở đọc | Chuyển trang chậm, mất focus, khó cuộn | Giảm chuyển động và kiểm chứng lại |
| Chọn công nghệ quá sớm | Viết lại toàn bộ trước khi có phản hồi | Spike nhỏ có tiêu chí; giữ static nếu vẫn phù hợp |
| Không có người thử | Review chỉ có AI/người xây | Sơn tuyển người phù hợp; giữ minh bạch phần nghiên cứu chưa làm |
| Kênh liên hệ hỏng | Báo thành công nhưng không nhận được | Kiểm chứng đầu nhận và kiểm tra lỗi |
| Đo lường sai | Đếm nhấp nút thành khách hàng | Tách sự kiện hành vi và kết quả thực |
| Khó duy trì nội dung | Một bài cần sửa nhiều trang thủ công | Cải tiến nguồn nội dung và generator/CMS theo bằng chứng |
| Mất nguồn hoặc không khôi phục được | Chỉ có bản trên hosting | Nguồn chuẩn, backup và thử khôi phục |
| Không đủ quỹ thời gian | Story chuyển tiếp liên tục | Chia nhỏ, giảm phạm vi, hiệu chỉnh dự báo |
| Chi phí vượt lợi ích | Tích hợp nhiều dịch vụ ít dùng | Rà soát chi phí và hủy bỏ lựa chọn chưa có giá trị |

## 18. Định hướng tháng 7–12

Không gán cứng chức năng cho sáu tháng tiếp theo. Chọn một nhánh sau chu kỳ đầu:

| Tình huống quan sát được | Hướng đầu tư | Điều không mặc định làm |
|---|---|---|
| Có cơ hội hợp tác phù hợp | Case study, dịch vụ, thông tin đầu vào và chất lượng liên hệ | Tự động thêm CRM/phễu bán hàng phức tạp |
| Có nhóm độc giả quay lại | Series, thư viện nội dung, RSS hoặc newsletter có vận hành | Ép đăng ký tài khoản |
| Góc thử nghiệm tạo quan tâm chuyên môn | Một số demo sâu, bài giải thích và liên kết dự án | Biến mọi trang thành game |
| Chủ website khó duy trì | Giảm thao tác xuất bản, media và khôi phục | Viết CMS riêng nếu công cụ sẵn đáp ứng |
| Ít tương tác dù đã phân phối phù hợp | Rà lại định vị, nội dung và nhóm mục tiêu | Tiếp tục thêm hiệu ứng để tăng số lượng tính năng |
| Sản phẩm đã đủ dùng nhưng nguồn lực hạn chế | Bảo trì, cập nhật nội dung, xử lý lỗi | Cố duy trì chu kỳ phát triển tính năng mới liên tục |

Nhịp sau ra mắt có thể chuyển sang Kanban bảo trì nếu công việc rời rạc; duy trì kiểm tra kết quả hàng tháng theo khả năng thực tế. Đây là cách vận hành đề xuất, không phải lịch tự động đã được tạo.

## 19. Quyết định cần chốt và mẫu bàn giao

### 19.1. Decision log ban đầu

| ID | Quyết định | Trạng thái | Khi nào cần chốt |
|---|---|---|---|
| D-01 | Ưu tiên khách hàng/đối tác hay độc giả | Giả định tạm: luồng nghề nghiệp trước | Planning S1 |
| D-02 | Quỹ giờ, người thực hiện và ngày bắt đầu | Chưa xác nhận | Trước chọn scope S1 |
| D-03 | Repository nguồn chuẩn và cách review | Chưa xác nhận | PW-02 |
| D-04 | Tiểu sử, ảnh, vai trò và kênh muốn công khai | Chưa xác nhận | Trước xuất bản nội dung thật |
| D-05 | Email/link hay form máy chủ; ngân sách provider | Chưa xác nhận | PW-05 |
| D-06 | Tệp nội dung, generator hay CMS | Để mở; giữ cách đơn giản trước | PW-15 |
| D-07 | Thời điểm public launch và mở index | Chưa quyết định | Sau cổng ra mắt |
| D-08 | Ngân sách domain, email, analytics, CMS | Chưa xác nhận | Trước phát sinh chi phí |

Không cần chốt toàn bộ để bắt đầu nghiên cứu, khôi phục nguồn và kiểm tra UI. Chỉ chặn phần phụ thuộc đúng quyết định đó.

### 19.2. Mẫu một backlog item

- ID / tiêu đề:
- Người dùng và bối cảnh:
- Lợi ích / vấn đề cần giải:
- Tiêu chí chấp nhận:
- Ngoài phạm vi:
- Phụ thuộc / điều chưa rõ:
- Kích thước sau refinement:
- Cách kiểm chứng:
- Bằng chứng / URL preview:
- Trạng thái / người chịu trách nhiệm:

### 19.3. Mẫu Sprint Review

- Sprint Goal:
- Increment đã Done và URL:
- Chưa Done / lý do:
- Bằng chứng kiểm tra:
- Phản hồi người dùng:
- Điều học được:
- Quyết định giữ/đổi/bỏ:
- Backlog được sắp lại:
- Dự báo được cập nhật:

### 19.4. Mẫu quyết định kỹ thuật

- Bối cảnh và câu hỏi:
- Các phương án:
- Chi phí/rủi ro:
- Thử nghiệm và bằng chứng:
- Quyết định:
- Khi nào xem lại:

## 20. Cách bắt đầu ngay sau kế hoạch

1. Sơn xác nhận mục tiêu ưu tiên và quỹ thời gian, chọn repository nguồn chuẩn.
2. Đưa PW-01/02/03 vào refinement; kéo vừa sức vào S1.
3. Khôi phục và kiểm tra bản hiện tại trực tiếp trước khi mở rộng.
4. Hoàn thành một increment nhỏ, demo và thu phản hồi.
5. Sau S1 cập nhật backlog; sau S2 hiệu chỉnh dự báo 6 tháng.
6. Không coi việc viết xong kế hoạch là đã hoàn thành các story.

Trong lần lập kế hoạch này chỉ đối chiếu hiện trạng và tạo tài liệu; chưa sửa nguồn, chưa redeploy website và chưa tạo sprint/issue/lịch tự động ở dịch vụ bên ngoài.

## Nguồn và căn cứ

### Hiện trạng sản phẩm
- https://son-personal-web.vercel.app/KE_HOACH.md
- https://son-personal-web.vercel.app/VERIFICATION.md
- https://son-personal-web.vercel.app/SOURCE.json
- Trạng thái Vercel: deployment dpl_2dTgD4NE9YR3c5m8FCDrqFwGDHSo, project son-personal-web, READY tại lúc đối chiếu.

### Nền tảng phương pháp
- Agile Manifesto — Principles: https://agilemanifesto.org/principles.html
- Scrum Guide 2020: https://scrumguides.org/scrum-guide.html

Các backlog, tiêu chí, thứ tự ưu tiên, timebox gọn và roadmap là đề xuất riêng cho website Sơn dựa trên hiện trạng. Chúng không phải yêu cầu kinh doanh đã được xác nhận hoặc cam kết thời hạn.

