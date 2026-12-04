# Kiến trúc và kỹ thuật

[Hiện trạng/kiến trúc đích](architecture.md) → [công nghệ và so sánh](technology-stack.md) → [dữ liệu/API](api-and-data.md) → [ADR](adr/README.md) → [deploy/vận hành](deployment-and-operations.md).

Thiết kế đích chưa triển khai. [Source provenance](source-provenance.md) và [verification lịch sử](verification.md) chỉ chứng minh phần phục hồi prototype. Kết quả của thay đổi mới nằm trong delivery register.

[Hồ sơ lựa chọn công nghệ và quyền, 23/11/2026](technology-decision-brief.md): đối chiếu A/B/C, giá có ngày và quyết định cần Sơn trả lời trước tích hợp.

[Supabase PostgreSQL đã chọn](supabase-postgres.md) và [PW-15](pw-15-experiment.md): DB thử đã healthy/query được; app integration còn phải kiểm.

[Refactor program](refactor-program.md) giữ baseline, mục tiêu LOC, bất biến UI/API, hotspot, phase gates và tiêu chuẩn nghiệm thu.
[Tiến độ refactor 04/12/2026](refactor-progress-20261204.md) ghi nhận HEAD, lát runtime đầu tiên, CI mới nhất, các gate chưa xác minh và kế hoạch tiếp theo.
