# Hồ sơ phát triển SDLC 3.0

Ngày lập lại: 21/11/2026. Hồ sơ này liên kết từ nhu cầu đến thiết kế, công việc, kiểm chứng và vận hành. Thiết kế đích là đề xuất kỹ thuật, chưa phải source đã triển khai hoặc quyết định dịch vụ trả phí.

## Nơi quản lý chính thức

| Câu hỏi | Nguồn chuẩn |
|---|---|
| Làm việc theo những quy tắc nào, kiểm chứng và xử lý xung đột ra sao? | [Project rules](06-decisions/project-rules.md), [AGENTS](../AGENTS.md) |
| Sản phẩm cho ai, giá trị và giới hạn? | [Product brief](01-product/product-brief.md), [khả thi](01-product/feasibility.md) |
| Yêu cầu nào đã được Sơn nêu? Giải pháp nào đang đề xuất? | [Requirements](01-product/requirements.md) |
| Luồng, lỗi và quyền ra sao? | [Use cases](01-product/use-cases.md), [cơ chế nội dung](01-product/content-authoring.md) |
| Nội dung thật và hướng visual? | [Hồ sơ Quang Sơn](01-product/confirmed-profile.md), [khung mẫu lịch sử](01-product/sample-content-frame.md), [đối chiếu visual 25/11](02-research/visual-reference-review-20261125.md), [VIS-01 Forecast](05-agile/sprints/VIS-01.md), [hai phương án lịch sử](03-design/visual-proposals-20261125.md), [Studio/motion đã chọn](03-design/studio-motion-20261125.md) |
| Chất liệu cũ nào được giữ? | [Audit](02-research/baseline-audit.md), [nghiên cứu](02-research/reference-study.md), [catalog](02-research/pattern-catalog.md) |
| Bố cục, trạng thái và tương tác? | [Màn hình](03-design/screen-specifications.md), [wireframe](03-design/wireframes.svg), [UX](03-design/ux.md), [UI](03-design/ui-and-design-system.md), [motion](03-design/motion.md) |
| Thành phần nào dùng công nghệ nào? | [Architecture](04-architecture/architecture.md), [technology stack](04-architecture/technology-stack.md) |
| Kế hoạch refactor kiến trúc và tiến độ phase? | [Refactor program](04-architecture/refactor-program.md), [baseline](04-architecture/refactor-baseline-20261130.md) |
| Dữ liệu và giao tiếp giữa các phần? | [Data/API](04-architecture/api-and-data.md), [ADR](04-architecture/adr/README.md) |
| Phát triển theo quy trình gì? | [SDLC](05-agile/sdlc-plan.md), [Agile](05-agile/agile-plan.md), [working agreement](05-agile/working-agreement.md) |
| Làm việc gì, trạng thái nào? | [Product Backlog](05-agile/product-backlog.md) — nguồn duy nhất của trạng thái story |
| Kỳ gần làm gì? | [Task hiện hành](05-agile/current-iteration.md), [triển khai V1](05-agile/v1-execution.md), [chuẩn bị bước 6](05-agile/v1-launch-readiness.md); [S01](05-agile/sprints/S01.md)/[S02](05-agile/sprints/S02.md) chưa Active |
| Thử gì, đạt bằng cách nào? | [Test strategy](05-agile/test-strategy.md), [traceability](05-agile/traceability.json), [DoD](05-agile/definition-of-done.md) |
| Đã chạy và kiểm chứng gì? | [Delivery register](05-agile/delivery-register.md); báo cáo lịch sử giữ nguyên ngày/phạm vi |
| Deploy, backup, rollback, bảo trì? | [Runbook](04-architecture/deployment-and-operations.md), [release gate](05-agile/quality-and-release.md) |
| Điều gì chưa chốt? | [Decision register](05-agile/decision-register.md); lựa chọn đã có trong [decision log](06-decisions/decision-log.md) |
| Thông tin mới cập nhật thế nào? | [Change control](05-agile/change-control.md), [documentation policy](06-decisions/documentation-policy.md) |

## Cách dùng

Bắt đầu một thay đổi bằng yêu cầu/story → luồng và thiết kế liên quan → source → kiểm tra → bằng chứng. Không coi một hàng backlog là đặc tả đầy đủ, hoặc coi có tài liệu là tính năng Done.

Nghiên cứu ngày 20/11 và báo cáo phục hồi nguồn là chất liệu có thời điểm. SDLC 3.0 thay thế phần điều hành cũ; không sửa lại lịch sử để trông như đã hoàn thành kế hoạch mới.

## Đợt chuẩn bị 23/11/2026

[Luồng Git/review](../CONTRIBUTING.md), [task hiện tại](05-agile/current-iteration.md) và [hồ sơ lựa chọn công nghệ/quyền](04-architecture/technology-decision-brief.md). Sơn đã chọn stack/provider; bước 6 đang chuẩn bị, chưa ra mắt. Ưu tiên hiện hành là hồ sơ Quang Sơn/FIDO, gỡ mẫu và hoàn tất hai ảnh đã nhận; giữ Studio và kế hoạch VIS-01; S01/S02/VIS-01 chưa Active.
