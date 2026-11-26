# Ưu tiên hiện hành — ba không gian và review V1, 26/11/2026

Sơn muốn phân luồng phần mềm, quản trị rủi ro tài chính và phát triển con người; đã xác nhận một bài thuộc nhiều không gian và giao triển khai. REQ-09/FR-15, UC-11/UI-08, PW-40/T-17 giữ scope/truy vết. Trạng thái story chỉ ở [backlog](product-backlog.md), không tự kích hoạt Sprint.

## Đầu ra có thể review

Một website/CMS: Home có ba lối vào, mỗi không gian có URL/giới thiệu và hai danh sách riêng. Native Không gian cho owner sửa/lưu/preview/publish; Posts/Projects chọn nhiều Không gian. Truy vấn search/filter/pagination ở server, nháp không đổi public trước publish; chi tiết giữ context và một canonical. Nội dung chưa phân loại vẫn ở danh sách chung.

Native migration additive/job riêng đã kiểm quan hệ, phiên bản, quyền và fingerprint; fixture được dọn. FIDO22 thuộc phần mềm, bài9 sau đọc nội dung thuộc phần mềm + con người; tài chính có empty state thật. Hero/intro/hover/scroll và hộp thư trước đó được giữ, web build vẫn chỉ đọc DB.

E-CONTENT-SPACES-20 trong [delivery register](delivery-register.md) và [receipt](../04-architecture/evidence/content-spaces-verification.json) giữ source/job/Preview/CI/native/HTTP, các lỗi đã sửa và giới hạn. Browser/Admin UI/mobile/phím/UAT chưa có bằng chứng trực tiếp do URL policy hiện có; không đi vòng hoặc coi HTTP là UI. Các đợt Contact/copy trước ở E-CONTACT-INBOX-17/E-COPY-19.

## Tiếp theo — theo trình tự ra mắt

[Readiness](v1-launch-readiness.md) giữ bảng sáu bước duy nhất. Hiện Sơn review phần trình bày/nội dung ba không gian để chốt V1; các dữ kiện đã duyệt không cần hỏi lại. Tiếp tục các kiểm website/CMS desktop/mobile, hiệu năng và vận hành tại bước tương ứng khi có đầu vào/quyền phù hợp. DB Production/full restore/recovery/domain và D-07 chưa được tự chốt; không promote, đổi protection hoặc tạo provider.
