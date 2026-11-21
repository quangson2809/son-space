# ADR 0003 — Cơ chế nội dung và công nghệ đích

Cập nhật 21/11/2026. **Proposed — đã có kiểm chứng kỹ thuật local, chờ Sơn thử thao tác và quyết định tích hợp.** Kết quả ở [E-PW15-01](../../05-agile/delivery-register.md). Không coi stack production hoặc D-06 đã Accepted.

## Bối cảnh

REQ-06 cần soạn/định dạng không sửa HTML/CSS. Prototype hardcode bài/list/search. Lát đầu cần lưu DB thật, mở lại, preview riêng tư, publish có chủ đích và xuất dữ liệu. [Rà soát R1](../../01-product/r1-review.md) và [đặc tả thao tác](../../01-product/content-authoring.md) phân biệt nhu cầu xác nhận với thiết kế được thử.

## Phương án đã thử

Spike riêng ở [spikes/pw15](../../../spikes/pw15/README.md): Next.js 16.4.6, React 19.3.1, Payload/Next adapter/PostgreSQL adapter/Lexical package 3.94.1, Node 24.22.3, PostgreSQL native 18.7. Lockfile có phiên bản đầy đủ. PostgreSQL chạy bằng wrapper embedded-postgres 18.7.0-beta.19 cho local/test; không chọn wrapper beta làm hạ tầng production.

Dùng Admin/auth/REST/drafts/versions của CMS, renderer chung và query server áp access rõ. Không tự xây CMS/auth/backend bọc lại. Giữ prototype/root deployment.

## Kết quả làm căn cứ

- Tích hợp DB: lưu/mở lại rich text, draft chưa đầy đủ và publish có validation; giữ bản V1 khi lưu V2, chỉ đổi public khi republish.
- Quyền: anonymous Local API/REST/version/preview/ghi bị chặn; draft flag không cấp quyền; bootstrap có hàng rào cả trước khi owner đầu được tạo.
- Browser: nhập/định dạng thật trong Admin, phiên mới, preview, publish/sửa; lỗi PATCH không ghi bản đang nhập và UI giữ nhập. Public renderer thử heading/marks/list/link/quote/code và 360/768/1280 px.
- Restart DB/CMS vẫn có public và working copy; export hai bản này và restore qua CMS vào DB khác, giữ nội dung/cấu trúc và quyền.
- Type/build local chạy; đây không phải CI, preview deploy hoặc UAT.

Phạm vi và lệnh/bằng chứng cụ thể chỉ ở delivery register; không sao chép bảng trạng thái story vào ADR.

## Phát hiện làm thay đổi đánh giá

Richtext-lexical 3.94.1 cập nhật state form qua requestIdleCallback. Kịch bản gõ rồi lưu ngay tái hiện body null dù lưu thành công. Spike thêm patch-package nhỏ, cập nhật prevValueRef và field state đồng bộ. Regression giữ thao tác nhanh, không chờ để che lỗi; sau patch luồng browser đã qua.

Đánh đổi: duy trì patch theo đúng phiên bản và đo với bài dài trước tích hợp. Không nói rằng bản upstream nguyên gốc đã qua mọi test. Nếu không chấp nhận chi phí patch, phải thử phiên bản đã sửa hoặc đối chiếu CMS khác. Overrides dependency được khóa và kiểm lại, không dùng audit fix downgrade CMS hàng loạt.

## Kết luận kỹ thuật và quyết định còn mở

**Giữ Next.js + Payload + Lexical + PostgreSQL là ứng viên có căn cứ cho lát S01**, với patch/lockfile và ranh giới đã thử. Chưa có benchmark hay thử nghiệm tương đương WordPress/CMS SaaS/Astro để tuyên bố ứng viên này tốt nhất.

D-06 cần Sơn thử luồng và chọn liệu thao tác cùng chi phí bảo trì có phù hợp. D-08/21/23 chặn provider/media/production tương ứng; không chặn demo bài chữ. Nếu chấp nhận thử S01, dùng một nhánh tích hợp sau đó; không coi source spike là đã thay nền sản phẩm.

## Điều kiện trước production hoặc mở rộng

Migration và cài sạch phải lặp lại được; chọn provider/backup/recovery; giải quyết advisory công cụ còn lại; thử DB lỗi/hết phiên/xung đột và bài dài; media/video theo D-21/19; chính sách xóa/retention theo D-22. Export hiện tại chưa khôi phục ID/ngày/lịch sử/auth/media, nên PW-21 vẫn cần diễn tập riêng.

Xem lại quyết định khi upstream sửa, thao tác không phù hợp, patch ảnh hưởng hiệu năng, chi phí/provider không đáp ứng, hoặc yêu cầu biên tập thay đổi.
