# Quyết định, rủi ro và phụ thuộc

Điểm chưa rõ chỉ chặn phần phụ thuộc. Tài liệu/thiết kế được phép đề xuất phương án; không coi đề xuất, sự im lặng hoặc khả năng của công cụ là quyết định đã chốt.

## Quyết định cần xử lý

| ID | Cần quyết định | Căn cứ/đầu mối | Hạn theo công việc | Có thể tiếp tục trước đó |
|---|---|---|---|---|
| D-06 | Cơ chế editor/CMS/lưu/preview/publish | Người phát triển thử PW-15; Sơn đánh giá thao tác; ADR 0003 Proposed | Trước tích hợp nền PW-16 | Audit, thiết kế, so sánh và spike cô lập |
| D-02 | Capacity, nhịp và ngày Sprint thực tế | Sơn/người làm ở Planning; hai tuần chỉ là đề xuất | Trước Active | Chuẩn bị tài liệu và task độc lập |
| D-04 | Nội dung cá nhân/dự án được công khai | Sơn; vai trò, nguồn/credit và quyền sử dụng | Trước công khai dữ liệu thật | Template/fixture có nhãn |
| D-05 | Kênh kết nối, có cần form máy chủ | Sơn chọn kênh, người phát triển thử kết quả | Trước PW-05/12 | Các luồng bài và hồ sơ mẫu |
| D-08 | Chi phí tối đa, provider, tài nguyên và cách backup | Sơn dựa trên báo giá/giới hạn có ngày | Trước tạo dịch vụ phát sinh phí và production | Kiến trúc, local/test và mô hình chi phí |
| D-19 | Link hoặc nhúng video, nguồn và quyền nội dung | Sơn xác nhận nguồn; người phát triển đánh giá fallback/privacy | Trước PW-31 | Bài chữ và vùng video mô tả |
| D-21 | Chính sách file: nháp riêng tư, public khi nào, kho/export | Người phát triển đưa phương án; Sơn chọn mức riêng tư/chi phí | Trước upload media thực | Lát bài chữ, media public được phép dùng |
| D-22 | Ẩn/xóa bài, đổi URL, thời gian giữ phiên bản | Sơn chọn hành vi; người phát triển đánh giá mất dữ liệu/redirect | Trước chức năng phá hủy hoặc retention | Tạo/lưu/preview/publish và giữ slug |
| D-23 | Khôi phục tài khoản, owner vận hành, backup/RPO/RTO | Sơn/người vận hành, căn cứ thử restore và cơ chế auth chọn | Trước public launch | Test recovery với tài khoản/dữ liệu thử |
| D-27 | Nguồn nhập Notion/CMS đầu tiên, link/kết nối, quyền đọc và thứ tự triển khai A/B/C | Sơn xác nhận nguồn/phạm vi; người phát triển phân tích cách tích hợp | Trước tích hợp PW-39 và chọn các importer vào kỳ | Viết/dán, phân tích .docx và mô hình nội dung chung |
| D-28 | Bộ định dạng cần giữ; phần không hỗ trợ; tạo mới/nhập lại/ghi đè; giữ file nguồn | Sơn chọn hành vi; người phát triển thử chuyển đổi và đánh giá mất dữ liệu | Trước code các thao tác nhập chịu ảnh hưởng | Dùng fixture có nhãn, thiết kế và thử nghiệm cô lập |
| D-07 | Ra mắt, index và chuyển production | Sơn sau release gate | Trước PW-06 | Preview noindex có quyền phù hợp |

Cấp độ/chuyên hướng tuyển dụng chưa rõ nhưng không chặn spike editor. Chưa có quyết định trả phí không chặn việc viết contract hoặc thử local bằng dữ liệu thử.

Nhu cầu A/B/C đã được ghi nhận ở REQ-08/D-26; chưa tự chốt nguồn cụ thể, sync hai chiều, toàn bộ thành phần hoặc phạm vi R1/S01. Chi tiết ở [content authoring](../01-product/content-authoring.md).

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
