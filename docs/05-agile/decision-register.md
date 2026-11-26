# Quyết định, rủi ro và phụ thuộc

Điểm chưa rõ chỉ chặn phần phụ thuộc. Tài liệu/thiết kế được phép đề xuất phương án; không coi đề xuất, sự im lặng hoặc khả năng của công cụ là quyết định đã chốt.

## Quyết định cần xử lý

| ID | Cần quyết định | Căn cứ/đầu mối | Hạn theo công việc | Có thể tiếp tục trước đó |
|---|---|---|---|---|
| D-06 | Cơ chế editor/CMS/lưu/preview/publish | Sơn đã chọn A/Supabase PostgreSQL/GitHub Actions; kiểm chứng PW-15 và thao tác editor còn mở | Trước tích hợp nền PW-16 | Audit, thiết kế, so sánh và spike cô lập |
| D-02 | Capacity, nhịp và ngày Sprint thực tế | Sơn/người làm ở Planning; hai tuần chỉ là đề xuất | Trước Active | Chuẩn bị tài liệu và task độc lập |
| D-04 | Nội dung cá nhân/dự án được công khai | Sơn; vai trò, nguồn/credit và quyền sử dụng | Hồ sơ/FIDO/ảnh đã được xác nhận; ảnh đã tích hợp ở candidate26/11, còn review nội dung V1 cuối cùng | [Phạm vi đã duyệt](../01-product/confirmed-profile.md) |
| D-05 | Kênh kết nối, có cần form máy chủ | Sơn chọn kênh, người phát triển thử kết quả | Facebook đã cung cấp; LinkedIn tạm trống; ngày26/11 Sơn chọn form lưu vào hộp thư CMS | Form lưu thật, hộp thư owner-only; không tự gửi email hoặc dựng success giả |
| D-08 | Chi phí tối đa, provider, tài nguyên và cách backup | Sơn dựa trên báo giá/giới hạn có ngày | Trước tạo dịch vụ phát sinh phí và production | Kiến trúc, local/test và mô hình chi phí |
| D-19 | Link hoặc nhúng video, nguồn và quyền nội dung | Sơn xác nhận nguồn; người phát triển đánh giá fallback/privacy | Trước PW-31 | Bài chữ và vùng video mô tả |
| D-21 | Provider/kho media, export và cấu hình quyền vận hành; thiết kế media nháp riêng tư đã chọn ở ADR 0004 | Sơn/người vận hành chọn tài nguyên/chi phí; người phát triển thử cấu hình | Trước upload media thực | Converter văn bản/bảng/code và fixture không tải media thật |
| D-22 | Ẩn/xóa bài, đổi URL, thời gian giữ phiên bản | Sơn chọn hành vi; người phát triển đánh giá mất dữ liệu/redirect | Trước chức năng phá hủy hoặc retention | Tạo/lưu/preview/publish và giữ slug |
| D-23 | Khôi phục tài khoản, owner vận hành, backup/RPO/RTO | Sơn/người vận hành, căn cứ thử restore và cơ chế auth chọn | Trước public launch | Test recovery với tài khoản/dữ liệu thử |
| D-07 | Ra mắt, index và chuyển production | Sơn sau release gate | Trước PW-06 | Preview noindex có quyền phù hợp |

Cấp độ/chuyên hướng tuyển dụng chưa rõ nhưng không chặn spike editor. Chưa có quyết định trả phí không chặn việc viết contract hoặc thử local bằng dữ liệu thử.

Nhu cầu A/B/C ở REQ-08/D-26. Sau ủy quyền nghiên cứu, nguồn đầu tiên và baseline chuyển đổi được chọn ở ADR 0004; sync hai chiều nằm ngoài lát đầu, R1/S01 chưa tự khóa. Không ghi các kết quả kỹ thuật chưa thử là Verified.

## Quyết định đã chọn, còn phải triển khai/kiểm chứng

| ID | Quyết định thiết kế | Căn cứ/trạng thái | Việc tiếp theo |
|---|---|---|---|
| D-27 | Notion API block trước; internal connection chỉ đọc trang được cấp quyền; page ID ổn định, thao tác nhập chủ động; thứ tự kỹ thuật A → B → C | Sơn giao nghiên cứu/quyết định ngày 22/11/2026; [ADR 0004](../04-architecture/adr/0004-content-import.md), nghiên cứu nguồn chính thức | Chuẩn bị mapper/fixture và quyền live khi tích hợp; không cần hỏi lại tên CMS |
| D-28 | Nhập/nhập lại thành nháp mới sau rà soát; không ghi đè/public tự động; baseline định dạng, file tạm và media theo ADR 0004 | Accepted cho thiết kế theo ủy quyền, chưa có importer/UAT | Khóa mapping/phiên bản trong phép thử và kiểm UI/lưu/quyền; phản hồi có thể điều chỉnh về sau |

ADR 0003 vẫn Proposed và PW-15 chưa Done. Quyết định thiết kế không thay nguồn lực/tài nguyên/giấy phép và không khẳng định live Notion đã được cấp quyền.

## Rủi ro và biện pháp

| ID | Rủi ro/ảnh hưởng | Giảm thiểu gắn công việc | Người xử lý |
|---|---|---|---|
| RISK-01 | Chat làm scope đổi liên tục | Change control, một Product Goal/Sprint Goal, cập nhật theo đợt | Sơn/người điều hành |
| RISK-02 | Đẹp nhưng không viết/lưu được | PW-15 thử trọn lát; S01 kiểm mất dữ liệu/lỗi lưu | Người phát triển |
| RISK-03 | Lộ nháp qua REST, server query, bundle hoặc URL file | PW-32, T-03/05/08; D-21 trước upload | Người phát triển |
| RISK-04 | Rollback code không cứu được nội dung | PW-21, T-10, DB/media restore tách khỏi deployment | Người vận hành |
| RISK-05 | Phí/provider hoặc cập nhật stack không duy trì được | So sánh/export/lockfile, chốt D-08 trước thuê, review dependency | Sơn/người phát triển |
| RISK-06 | Sprint quá tải hoặc chờ duyệt mọi việc | Capacity thật, chia lát; unknown chỉ chặn phụ thuộc | Sơn/người làm |
| RISK-07 | Nội dung mẫu/thành tích sai được public | Fixture có nhãn, D-04, kiểm candidate trước launch | Sơn |
| RISK-08 | HTTP xanh nhưng thao tác lỗi | Browser/mobile/phím theo test strategy, ghi giới hạn thật | Người thực hiện |
| RISK-09 | Thất lạc môi trường/tài liệu | Git source chuẩn, checkpoint và bàn giao có commit | Người thực hiện |

Không duy trì cảnh báo chung không có công việc xử lý. Tại Review, ghi rủi ro nào đã được thử hoặc còn thực tế; chưa có bằng chứng thì không đóng.

## Chỉ dẫn thực hiện ngày 23/11/2026

Sơn giao chủ động nghiên cứu/thiết kế/phát triển/deploy Vercel và tổ chức Git để review; công nghệ mới phải hỏi Sơn trước tích hợp. [Hồ sơ lựa chọn](../04-architecture/technology-decision-brief.md) giữ phương án/giá/quyền; [đợt chuẩn bị](current-iteration.md) giữ task. Chưa tự quyết framework/CMS/DB/CI hoặc thuê dịch vụ trả phí.

## D-31/D-32 — Stack và CI đã chọn; provider hiện hành theo D-33

Sơn chọn A và GitHub Actions ngày 23/11; provider thử hiện hành là Supabase PostgreSQL theo D-33 ngày 24/11. Không hỏi lại lựa chọn; chưa suy ra production provider/budget/media hoặc PW-15 đã đạt. Supabase đã có project thử son-space-dev và query thành công; app còn cần server connection string theo [PW-15](../04-architecture/pw-15-experiment.md). CI có thể chuẩn bị độc lập, chỉ ghi run đã PASS khi có kết quả.

## D-33 — Provider hiện hành là Supabase

24/11/2026: Supabase PostgreSQL thay lựa chọn Neon trước đó. Project thử đã có; không cần cài Neon. Còn cấu hình app connection, thử quyền/persistence và backup theo [Supabase PostgreSQL](../04-architecture/supabase-postgres.md). Production/media/chi phí trả phí chưa được chốt.

## Cập nhật khi bắt đầu bước 6 — 25/11/2026

Sơn đã giao tiếp tục chuẩn bị sau mốc dừng bước 1–5. Stack/DB dev/CI đã tích hợp và có bằng chứng tại E-V1-IMPLEMENT-05; những dòng lịch sử còn ghi “cần cấu hình app connection” không mở lại lựa chọn đã hoàn tất. Quyết định Production chưa tự được suy ra từ kết nối dev.

D-04/D-05 đã có nội dung/kênh được phép theo [hồ sơ 25/11](../01-product/confirmed-profile.md), ảnh đã tích hợp, còn review candidate V1; D-08/D-23 cần môi trường dữ liệu, phục hồi và vận hành; D-07 chỉ được chốt sau cổng candidate. SITE_URL là biến server cho canonical, Preview dùng hostname tự cấp, chưa chọn domain Production. [Readiness](v1-launch-readiness.md) ghi cấu hình thực tế và phương án chuyển để review.

Tạo share link xem deployment bị automatic approval review từ chối vì có thể chia sẻ nội dung được bảo vệ. Chưa có link mới/quyền mới; không coi việc giao chuẩn bị bước 6 là chấp thuận riêng cho thao tác chia sẻ này. Tiếp tục phần độc lập và xin quyền cụ thể nếu cần thực hiện lại.
