# Kế hoạch vòng đời phát triển Son's Space

Baseline 3.0, 21/11/2026. Thay thế bộ điều hành 1.x/2.0; căn cứ [audit](../02-research/baseline-audit.md) và [nguồn phương pháp](../02-research/sdlc-sources.md).

## Mục tiêu và cách vận hành

Xây một phần mềm có thể duy trì: người ngoài hiểu Sơn qua hồ sơ/dự án/nội dung; Sơn có cơ chế biên tập thực sự. SDLC bao quát toàn bộ vòng đời. Agile/Scrum tổ chức việc phân tích, thiết kế, xây, thử và học theo lát chức năng.

Không chia thành nhiều tháng chỉ viết tài liệu rồi mới code. Cũng không chọn Sprint/công nghệ trước khi hiểu hành vi và ranh giới dữ liệu. Chuẩn bị đủ nền cho lát gần nhất; các phần xa được refinement khi có bằng chứng.

## Bảy giai đoạn và đầu ra kiểm được

| Giai đoạn | Công việc cụ thể của dự án | Đầu ra chuẩn | Điều kiện qua bước / trách nhiệm |
|---|---|---|---|
| 1. Kế hoạch/khả thi | Xác định giá trị, người dùng, phạm vi, phương án, chi phí, nguồn lực, rủi ro | Product brief, feasibility, audit, roadmap, decision register | Có mục tiêu và phương án kiểm chứng; Sơn giữ quyết định giá trị/chi phí, người phát triển phân tích khả thi |
| 2. Phân tích yêu cầu | Phân biệt nhu cầu và giải pháp, viết FR/NFR, actor, use case/lỗi/quyền, test intent | Requirements, use cases, traceability | Lát sắp làm có hành vi/test rõ và unknown được phân loại; người phát triển phân tích, Sơn xác nhận phần ảnh hưởng nhu cầu |
| 3. Thiết kế | IA/flow/màn hình, UI/motion, component/server boundary, data/API, stack, migration | UX/screen/wireframe, architecture, technology stack, data/API, ADR | Thiết kế phù hợp use case, phương án material được chốt trước phụ thuộc; PW-15 thử nền kỹ thuật |
| 4. Xây dựng | Tạo skeleton từ stack đã chốt, tích hợp theo lát; code/schema/config trong một thay đổi có thể review | Source, migration, lockfile, env example, test liên quan, preview | Diff review được; không ghép UI giả/API giả rồi coi là hoàn thành |
| 5. Kiểm thử/nghiệm thu | Test chức năng, dữ liệu, quyền, responsive, lỗi, hiệu năng theo rủi ro; demo cho Sơn | Test result theo commit, lỗi, UAT/phản hồi thật | Đạt AC và DoD; người phát triển không tự thay Sơn nghiệm thu thao tác hoặc tiểu sử |
| 6. Triển khai | CI/build, preview, cấu hình DB/media, migration, nội dung được duyệt, smoke/rollback | Release record, deployment, config/runbook và kết quả diễn tập | Qua gate release; có quyền/tài nguyên, dữ liệu bền và phương án quay lại; không tự mở index |
| 7. Vận hành/bảo trì | Theo dõi lỗi, backup/restore, tài khoản, bản vá, link/nội dung, phản hồi và cải tiến | Log/sự cố, kết quả restore, backlog được cập nhật | Có người duy trì và cách nhận lỗi; Review chọn thứ tự tiếp theo từ bằng chứng |

Tài liệu được dẫn trực tiếp từ [mục lục](../README.md). Mỗi giai đoạn có thể được lặp cho một thay đổi, không phải bảy Sprint nối tiếp.

## Các cổng kiểm soát

| Gate | Khi nào | Bằng chứng tối thiểu | Nếu chưa đạt |
|---|---|---|---|
| G0 — Đủ cơ sở đầu tư lát đầu | Sau chuẩn bị baseline | Mục tiêu/người dùng/phạm vi, feasibility/audit, phương án/nguồn lực/rủi ro, quyết định còn mở và tác động được nêu đúng | Bổ sung phần thiếu, vẫn làm task độc lập |
| G1 — Sẵn sàng triển khai lát | Trước chọn/tích hợp story | Use case/AC, UI/data liên quan, test intent, phụ thuộc và lựa chọn kỹ thuật của lát đã rõ | Không code giả theo phỏng đoán; spike/refine đúng điểm chưa rõ |
| G2 — Increment dùng được | Cuối lát/Sprint | Source tích hợp + AC/DoD + kết quả theo commit; preview/demo hoạt động | Chưa Done; ghi việc còn thiếu và không nâng chất lượng xuống |
| G3 — Có thể phát hành | Trước public launch | Nội dung/quyền, luồng chính, DB/media/backup/rollback, cấu hình và chủ vận hành đạt release gate | Giữ preview và noindex |
| G4 — Duy trì được sau phát hành | Trong vận hành/Review | Dấu hiệu lỗi, chi phí, restore và phản hồi thực tế | Ưu tiên sửa/vận hành trước mở scope |

Đợt tái lập ban đầu tạo hồ sơ G0/G1 dạng đề xuất. Cập nhật 22/11/2026: [Review G0/R1](../01-product/r1-review.md) đối chiếu mục tiêu, phạm vi, giá trị, nguồn lực/rủi ro và quyết định mở; đã có kiểm kỹ thuật local E-PW15-01, chưa có UAT của Sơn hoặc nghiệm thu R1. Không tự ghi các gate đã Passed. Quyết định ngân sách production chỉ chặn phần phụ thuộc, không chặn review/nghiên cứu/thử local.

## Trình tự công việc từ hiện trạng

1. Review G0: đối chiếu Product brief/feasibility với mục tiêu, người dùng, phạm vi R1, phương án, nguồn lực và rủi ro. Bàn giao bản rà soát R1; Sơn quyết định ưu tiên giá trị/phạm vi/chi phí ở đúng công việc phụ thuộc.
2. Phân tích yêu cầu gần: thao tác, dữ liệu, kết quả, lỗi/quyền và AC đủ để thiết kế; dùng lại requirements/use cases đã có, bổ sung khoảng trống cần thiết.
3. Review thiết kế/kiểm kỹ thuật: UX/UI, data/API đối chiếu hành vi; dùng kết quả PW-15 đã có, bổ sung phép thử còn thiếu khi ảnh hưởng lựa chọn. Sơn đánh giá editor trước tích hợp; không chạy lại spike chỉ để làm lại thứ tự trên giấy.
4. Planning S01: chọn lát đủ nhỏ, người thực hiện, capacity/ngày, Goal/task và cách kiểm chứng. Thiếu lịch/nguồn lực thì giữ Forecast và tiếp tục việc chuẩn bị độc lập.
5. S01 chứng minh nháp riêng tư; S02 đưa nội dung đến public; sau đó hoàn thiện hồ sơ/dự án/video và vận hành theo roadmap. R1 không đồng nghĩa một Sprint.
6. Mỗi lát cập nhật thiết kế/source/test cùng nhau; mỗi Review điều chỉnh phần sau theo bằng chứng. Các PW-33/34/35/36 giữ phần baseline tương ứng, không tự được nghiệm thu bằng việc viết thêm tài liệu.

## Trách nhiệm và giới hạn thực tế

Sơn giữ Product Goal, thứ tự giá trị, thông tin công khai, thao tác chấp nhận và ngân sách. Người phát triển/AI hỗ trợ phân tích, đề xuất, thực hiện và kiểm chứng trong phạm vi được giao. Người review/test chỉ được ghi tên khi có tham gia thật.

Dự án hiện chưa có Scrum Team đầy đủ hoặc capacity được xác nhận. Dùng kỷ luật Scrum theo [agile plan](agile-plan.md), không tự gán AI thành đầy đủ các vai trò hay công bố velocity tưởng tượng.

## Định nghĩa “kế hoạch dùng được”

Một story gần phải dẫn được đến nhu cầu → hành vi → UI/data/API → lựa chọn kỹ thuật → task → phép thử → bằng chứng. [Traceability](traceability.json) và npm run check:plan kiểm liên kết/ID/phụ thuộc, không chứng minh thiết kế đúng với người dùng.

Không lấy lịch dài hạn làm cam kết khi không biết nguồn lực. Mốc giá trị thay thế ngày giao toàn dự án; timebox chỉ được kích hoạt khi có lịch/người làm thực tế.
