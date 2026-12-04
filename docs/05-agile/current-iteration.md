# Ưu tiên hiện hành — refactor kiến trúc toàn dự án, 04/12/2026

**Story đang thực hiện:** [PW-41](product-backlog.md) — refactor kiến trúc, mục tiêu giảm tối thiểu 30% LOC và bảo toàn tuyệt đối UI/API contracts.

- Repository: `quangson2809/son-space`
- Branch: `refactor/project-architecture`
- Baseline: `c456b6fdbe2c7de1efca4b1389407a1c6a58e6c2`
- Kế hoạch và phase gates: [Refactor program](../04-architecture/refactor-program.md)
- Bằng chứng hiện tại: [E-REF-01](delivery-register.md)

Baseline và các giới hạn khóa hành vi được ghi trong [refactor program](../04-architecture/refactor-program.md). Phase 2 đã bắt đầu: commit [873e0bb](https://github.com/quangson2809/son-space/commit/873e0bb053be9025e11195446814691aea332f8c) tách logic xác thực/đọc nháp dùng chung cho posts, projects và spaces; commit `93455a2` chuyển config sang static import. CI cho runtime snapshot `93455a2` là [#47291814969](https://github.com/quangson2809/son-space/actions/runs/47291814969), cả hai job PASS; các commit tài liệu tiếp theo có CI riêng đang được theo dõi; Next runtime build, Preview integration và browser visual regression của HEAD chưa được xác minh. [Báo cáo tiến độ 04/12](../04-architecture/refactor-progress-20261204.md) là bản ghi chi tiết. Không tự kích hoạt Sprint, merge PR, thay Production hoặc thay deployment protection.

---

## Bối cảnh V1 còn mở — ghi nhận đến 30/11/2026

Sơn đã thêm hai khóa Preview và giao tiếp tục sửa ảnh. [Kiểm lại30/11](../04-architecture/cms-images-20261130.md) xác nhận web redeploy READY nhưng S3 HeadBucket403; log Storage ghi SignatureDoesNotMatch. Cần đối chiếu cặp S3 gốc; chưa có upload/chèn ảnh thật PASS. E-CMS-IMAGES-30 giữ bằng chứng; không đổi story status hoặc tự kích hoạt Sprint.


Sơn giao bước3: đo hiệu năng, kiểm phụ thuộc và xử lý có căn cứ, ưu tiên Home. [Báo cáo 28/11](../04-architecture/home-performance-20261128.md) giữ SSR trước/sau, hai lượt tối ưu, audit và giới hạn browser. Chỉ sửa depth profile Home và khởi chạy truy vấn dự án sớm; giữ CMS/quyền/nháp, intro/motion và nội dung. E-HOME-PERF-28 trong delivery register nối runtime/CI/Preview; không tự đóng các cổng nội dung/browser/ra mắt hoặc kích hoạt Sprint.


Sơn muốn phân luồng phần mềm, quản trị rủi ro tài chính và phát triển con người; đã xác nhận một bài thuộc nhiều không gian và giao triển khai. REQ-09/FR-15, UC-11/UI-08, PW-40/T-17 giữ scope/truy vết. Trạng thái story chỉ ở [backlog](product-backlog.md), không tự kích hoạt Sprint.

## Đầu ra có thể review

Một website/CMS: Home có ba lối vào, mỗi không gian có URL/giới thiệu và hai danh sách riêng. Native Không gian cho owner sửa/lưu/preview/publish; Posts/Projects chọn nhiều Không gian. Truy vấn search/filter/pagination ở server, nháp không đổi public trước publish; chi tiết giữ context và một canonical. Nội dung chưa phân loại vẫn ở danh sách chung.

Native migration additive/job riêng đã kiểm quan hệ, phiên bản, quyền và fingerprint; fixture được dọn. FIDO22 thuộc phần mềm, bài9 sau đọc nội dung thuộc phần mềm + con người; tài chính có empty state thật. Hero/intro/hover/scroll và hộp thư trước đó được giữ, web build vẫn chỉ đọc DB.

E-CONTENT-SPACES-20 trong [delivery register](delivery-register.md) và [receipt](../04-architecture/evidence/content-spaces-verification.json) giữ source/job/Preview/CI/native/HTTP, các lỗi đã sửa và giới hạn. Browser/Admin UI/mobile/phím/UAT chưa có bằng chứng trực tiếp do URL policy hiện có; không đi vòng hoặc coi HTTP là UI. Các đợt Contact/copy trước ở E-CONTACT-INBOX-17/E-COPY-19.

## Màu và hover theo góp ý Sơn

Sơn giao cải thiện sau khi thấy bảng màu hơi hoài cổ. Palette hiện hành dùng nền trung tính, chữ xám than và điểm nhấn vàng/teal/cam đất; Contact/sidebar charcoal, hero/bóng ảnh phủ trung tính. Giá trị chỉ ở tokens.css, sáng/tối/theo hệ thống dùng chung alias; context không gian truyền màu vào link/hover/focus/nút. Đợt vàng trước giữ CMS/schema/dữ liệu, font/ảnh/bố cục và timing chuyển động. E-GOLD-22 và [receipt](../04-architecture/evidence/gold-verification.json) giữ kiểm số/CI/build/HTTP; Sơn đã yêu cầu thay cobalt bằng vàng hơi đậm. accent dùng cho chữ/focus, accent-fill dùng cho nền nút/badge/selection có chữ than, các không gian khác giữ cặp on-space-accent; E-PALETTE-21 là lịch sử; chưa có visual/browser/mobile UAT.

Theo yêu cầu mới, hover CTA dùng lò xo tắt dần trên nền/chữ con; menu/icon/link điều hướng dùng biên nhỏ hơn, vùng bấm vẫn cố định. Tetradic theo hai họ màu bù RYB vàng–tím và cam đỏ–xanh ngọc; vàng chủ đạo, tím chỉ là chi tiết decor/Ghi chép. E-TETRADIC-HOVER-23 và [receipt](../04-architecture/evidence/tetradic-hover-verification.json) giữ candidate/kiểm mới; E-GOLD-22 là lịch sử. Không sửa CMS/schema/dữ liệu, provider hoặc release gate; UI/browser feel vẫn chưa được kiểm.

## Tiếp theo — theo trình tự ra mắt

[Readiness](v1-launch-readiness.md) giữ bảng sáu bước duy nhất. Hiện Sơn review phần trình bày/nội dung ba không gian để chốt V1; các dữ kiện đã duyệt không cần hỏi lại. Tiếp tục các kiểm website/CMS desktop/mobile, hiệu năng và vận hành tại bước tương ứng khi có đầu vào/quyền phù hợp. DB Production/full restore/recovery/domain và D-07 chưa được tự chốt; không promote, đổi protection hoặc tạo provider.
