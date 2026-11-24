# Đợt chuẩn bị triển khai — 23/11/2026

Đầu vào: main b19491009e91a6074495291bec37a2404344ae40; đủ 86 tệp được đối chiếu SHA blob với GitHub. Sơn giao chủ động nghiên cứu, phát triển, thiết kế và deploy Vercel; công nghệ mới và nhu cầu cấp quyền phải được đưa ra để Sơn quyết định.

## Mục tiêu và giới hạn

Chuẩn bị nền giao hàng có thể review, bản preview đúng nguồn và hồ sơ chọn công nghệ để bắt đầu PW-15. Đây là task chuẩn bị được giao trực tiếp, chưa là Sprint S01 Active và chưa là R1 ra mắt. Không đặt giờ làm, velocity hoặc lịch của Sơn.

Người thực hiện task chuẩn bị: Codex trong phiên hiện tại. Sơn quyết định công nghệ và cấp tài nguyên khi cần. Không coi quá trình này chạy tiếp ngầm khi phiên đã kết thúc.

| Task | Đầu vào | Đầu ra và phép kiểm |
|---|---|---|
| PREP-01 | Snapshot Git, AGENTS/rules, backlog | Workspace đúng baseline; bảo toàn bản cũ; nhánh/PR theo mục tiêu |
| PREP-02 | D-06, ADR 0003/0004, nguồn chính thức | So sánh stack, vai trò từng công nghệ, giá có ngày, quyền cần thiết; hỏi Sơn trước phần phụ thuộc |
| PREP-03 | Prototype, Vercel đã chọn | Build runtime riêng, nhãn thử nghiệm, noindex và smoke/browser phần ảnh hưởng |
| PREP-04 | Diff, kết nối GitHub/Vercel | PR và preview gắn phiên bản; ghi đúng kết quả/blocker, không báo CI/UAT chưa chạy |

Backlog PW-02B vẫn chưa Done nếu chưa có CI/rollback; PW-15 chưa Done nếu chưa thử editor/lưu/quyền. Không đổi điều kiện nghiệm thu để nhận phần chuẩn bị là hoàn thành story.

## Trình tự phát triển sau khi Sơn chọn công nghệ

1. PW-15: khóa bộ phiên bản/lockfile tương thích; dùng dữ liệu thử kiểm viết → lưu → mở lại → preview → publish → sửa nháp; thử truy cập khách, lỗi lưu và export/restore một bài.
2. Review kết quả kỹ thuật và thao tác: ghi PASS/FAIL/NOT_RUN theo phép thử; ADR 0003 chỉ Accepted ở phạm vi có bằng chứng và quyết định.
3. Planning S01: chọn lát nháp riêng tư dựa trên sức chứa của người thực hiện, không tự cam kết lịch cho Sơn. Triển khai auth/access, dữ liệu, editor và preview thành một lát tích hợp.
4. Lát kế tiếp: publish/đọc/list/search, hồ sơ/dự án/kênh kết nối đúng nguồn; nhập A → B → C theo ADR 0004. Không kéo mọi importer vào lát đầu.
5. Candidate R1: kiểm nội dung thật, quyền, thiết bị, hiệu năng và phục hồi; phát hành qua release gate. Preview hiện tại không thay điều kiện ra mắt.

[Hồ sơ công nghệ và quyền](../04-architecture/technology-decision-brief.md). [Bằng chứng](delivery-register.md). [Backlog](product-backlog.md) là nguồn duy nhất của trạng thái story.

## Điểm tiếp tục

PR [#2](https://github.com/quangson2809/son-space/pull/2) có bộ chuẩn bị và preview READY. Bằng chứng phiên bản/kết quả ở E-DELIVERY-PREP-01 và E-VERCEL-PREVIEW-01 trong [delivery register](delivery-register.md). Stack A, Supabase PostgreSQL và GitHub Actions đã được Sơn chọn; phần tiếp theo là cấu hình kết nối server Supabase và kiểm chứng PW-15; không cần xin lại quyền đọc GitHub hoặc deploy preview đang hoạt động.

## Chuẩn bị PW-15 sau lựa chọn

Đã xác định Node 24.22.3 tương thích và có runtime portable kiểm checksum; metadata ứng viên ghi tại [PW-15](../04-architecture/pw-15-experiment.md). Chuẩn bị CI kiểm prototype/plan/build bằng quyền tối thiểu; không dùng secret production. Supabase đã có project thử riêng; cần kết nối app qua server env trước kiểm persistence. Chưa có CMS, lockfile hoặc test tích hợp; chưa Active S01 và chưa đổi trạng thái story sang Done.

## Tiếp tục ngày 24/11/2026

Chuyển provider sang Supabase theo D-33; đã tạo DB thử riêng và kiểm query, không có schema ứng dụng. Workflow CI đã được đẩy ở commit cd9f98007c4797c6526e58cfc26081be313cdbeb; kết quả run được kiểm riêng. Không mở lại câu hỏi chọn stack/provider/CI đã có đáp án. Phần cần tiếp theo là app connection và PW-15 thực tế.

## Task tiếp tục PW-15 — 24/11/2026

Đã có mã thử và lockfile trong spikes/pw15; Preview PAYLOAD_SECRET đã cấu hình. Nền source/plan hiện có kiểm qua; mã CMS cần clean-install/typecheck trên CI, DB connection và trọn phép thử PW-15. Blocker cụ thể: thiếu shared-pooler hostname/connection metadata của son-space-dev, công cụ hiện có không đọc được. Không có database mới, paid plan hoặc thay đổi Production trong đợt này.
