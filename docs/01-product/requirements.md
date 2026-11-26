# Đặc tả yêu cầu sản phẩm

Baseline SDLC 3.0 — 21/11/2026. **REQ** là nhu cầu Sơn đã nêu; **FR/NFR** là đặc tả thực thi được đề xuất từ nhu cầu đó, cần kiểm chứng trên lát đầu trước khi coi là thiết kế đã chốt. Không chuyển một chức năng của CMS thành yêu cầu chỉ vì công cụ hỗ trợ.

## Nhu cầu được xác nhận

| ID | Nhu cầu | Giới hạn thông tin |
|---|---|---|
| REQ-01 | Nhà tuyển dụng IT biết và đọc về Sơn, hướng phát triển phần mềm | Chưa chốt cấp độ/chuyên hướng |
| REQ-02 | Chia sẻ kiến thức và trải nghiệm qua bài viết | Chủ đề đa dạng; chưa cố định danh mục |
| REQ-03 | Chia sẻ video | Chưa chọn nguồn lưu/nhúng |
| REQ-04 | Trình bày dự án đã làm và đang làm | Vai trò, kết quả và quyền công khai cần đối chiếu |
| REQ-05 | Chia sẻ bản thân/góc nhìn; tâm lý học, bán hàng, hoạch định tài chính–bảo hiểm | Không suy ra chứng nhận hoặc dịch vụ |
| REQ-06 | Có cơ chế tạo và định dạng bài, không sửa HTML/CSS mỗi bài | Editor trực quan/Markdown chưa được Sơn chọn |
| REQ-07 | Phát triển dài hạn, không cố định hạn hoàn thành | Sức chứa và ngày Sprint chưa biết |
| REQ-09 | Ba không gian phần mềm, quản trị rủi ro tài chính, phát triển con người; một bài thuộc nhiều không gian | Sơn yêu cầu và giao triển khai ngày26/11; giữ một website/CMS |
| REQ-08 | Hỗ trợ cả viết trực tiếp/sao chép-dán, nhập file Word .docx và nhập từ liên kết/kết nối Notion hoặc CMS khác | Sơn chọn cả A/B/C ngày 22/11/2026; sau đó ủy quyền nghiên cứu/quyết định. Nguồn đầu tiên và baseline chuyển đổi theo ADR 0004; phạm vi R1/S01 chưa khóa |

## Actor và ranh giới

Người vãng lai đọc nội dung công khai. Sơn là chủ nội dung; thiết kế R1 khuyến nghị một quyền quản trị được cấp riêng. Chưa có yêu cầu nhiều tác giả, kiểm duyệt nhiều cấp, tài khoản người đọc, tài chính cá nhân hoặc tư vấn trực tuyến.

## Yêu cầu chức năng đề xuất

| ID | Hành vi có thể nghiệm thu | Căn cứ |
|---|---|---|
| FR-01 | Trang chủ/giới thiệu dẫn đến vai trò, dự án, nội dung và kênh kết nối đã duyệt | REQ-01/05 |
| FR-02 | Danh sách và chi tiết dự án thể hiện trạng thái, bối cảnh, đóng góp, bằng chứng và giới hạn đúng nguồn | REQ-01/04 |
| FR-03 | Chủ nội dung viết trực tiếp hoặc dán nội dung vào editor, tiếp tục sửa theo cấu trúc được hỗ trợ; dùng template chung, không sửa HTML | REQ-02/06/08 |
| FR-04 | Lưu nháp ở kho nội dung, rời phiên và mở lại giữ nội dung/định dạng; lỗi lưu không báo thành công | REQ-06 |
| FR-05 | Chủ nội dung xem trước bản đã lưu; người ngoài không xem được nháp | REQ-06 và nhu cầu bảo vệ nội dung chưa công khai |
| FR-06 | Thao tác xuất bản/cập nhật có chủ đích; trang đọc và danh sách hiển thị phiên bản đã công khai | REQ-02/06 |
| FR-07 | Người đọc mở URL bài trực tiếp, đọc cấu trúc được hỗ trợ và tìm nội dung liên quan | REQ-02 |
| FR-08 | Tìm/lọc nội dung công khai; nháp không lọt qua tìm kiếm, metadata hoặc API | REQ-02, prototype tìm kiếm hiện có |
| FR-09 | Trình bày video bằng phương án đã chọn, có tiêu đề/ngữ cảnh và đường dự phòng | REQ-03 |
| FR-10 | Người quan tâm mở kênh được công khai hoặc gửi yêu cầu qua form vào hộp thư CMS riêng theo lựa chọn26/11; chỉ báo thành công khi đã lưu | Tầm nhìn kết nối, REQ-01/05 |
| FR-11 | Chỉ chủ thể được cấp quyền tạo/sửa/xuất bản; không có đăng ký quản trị công khai | FR-03/04/05/06 cần ranh giới ghi |
| FR-12 | Nội dung/media có cách sao lưu và phục hồi kiểm chứng được | Khả năng duy trì REQ-02/06 |
| FR-13 | Chủ nội dung nhập .docx, rà soát kết quả/cảnh báo và lưu nháp mới; tiếp tục sửa/preview/publish bằng luồng chung | REQ-08; thiết kế chuyển đổi theo ADR 0004, chưa triển khai |
| FR-15 | Chủ nội dung gán một/nhiều không gian; người đọc mở trang không gian và lọc bài/dự án, tìm kiếm/phân trang giữ ngữ cảnh; mỗi nội dung có một URL chuẩn | REQ-09 |
| FR-14 | Chủ nội dung nhập một trang Notion được cấp quyền qua kết nối chỉ đọc, rà soát và lưu nháp mới để biên tập tiếp | REQ-08; Notion là nguồn C đầu tiên theo ADR 0004, không phải hỗ trợ mọi CMS |

FR-05/06/11/12 là yêu cầu an toàn và khả năng sử dụng của giải pháp được đề xuất, không phải tuyên bố Sơn đã mô tả đầy đủ quy trình nháp/duyệt.

## Làm rõ đầu vào ngày 22/11/2026

Sơn xác nhận cả ba cách A/B/C trong câu hỏi về nguồn nhập: viết trực tiếp hoặc sao chép/dán; nhập file Word .docx; nhập từ liên kết/kết nối Notion hoặc CMS khác. Đây là nhu cầu chức năng, chưa phải xác nhận cả ba thuộc S01 hoặc khóa phạm vi R1.

Bài đại diện: **Tổng quan thị trường IT**. Danh sách văn bản/ảnh/code/bảng/sơ đồ/video chưa được Sơn chọn cụ thể; không diễn giải câu trả lời “cả 3” thành chọn toàn bộ thành phần. “Kết nối” chưa đồng nghĩa đồng bộ hai chiều, chạy nền hoặc hỗ trợ mọi CMS.

Sau đó Sơn giao nghiên cứu và quyết định. D-27/D-28 đã có lựa chọn thiết kế ở [ADR 0004](../04-architecture/adr/0004-content-import.md): Notion trước, nhập chủ động thành nháp mới, baseline định dạng và thứ tự A → B → C. Đây là lựa chọn theo ủy quyền, không phải tuyên bố Sơn đã chọn từng thành phần trước đó hoặc importer đã chạy. Chi tiết ở [content authoring](content-authoring.md).

## Bộ định dạng để thử ở PW-15

Baseline kỹ thuật để kiểm chứng đã chọn ở ADR 0004: đoạn văn, H2/H3, đậm/nghiêng, link, danh sách, trích dẫn, code, bảng đơn giản, ảnh có media bền; sơ đồ dạng ảnh và video dạng link. Media provider, UI và bộ phiên bản còn phải thử; không tự hứa giữ toàn bộ layout/định dạng nguồn.

Bảng phức tạp, HTML tùy ý, đổi font/màu từng đoạn, autosave, hẹn giờ và lịch sử khôi phục nâng cao chưa được chọn. [ADR 0003](../04-architecture/adr/0003-content-authoring.md) quy định cách chốt sau thao tác thử.

## Yêu cầu phi chức năng đề xuất

| ID | Yêu cầu/điều kiện kiểm chứng | Cách xác minh |
|---|---|---|
| NFR-01 | Luồng chính dùng được ở 360 px, 768 px và desktop; không mất thao tác vì hover | Kiểm tra trực tiếp bàn phím/chạm, không tràn ngang ngoài khối code có chủ đích |
| NFR-02 | Nhãn, focus, thứ tự đọc, thông báo lỗi rõ; giảm chuyển động được tôn trọng | Kiểm tra manual + công cụ hỗ trợ; không tự công bố chứng nhận WCAG |
| NFR-03 | Quyền được kiểm ở server; đầu vào không thực thi script; nháp không lộ qua public | Test API/renderer/preview và dữ liệu đáp ứng |
| NFR-04 | Không báo lưu trước khi kho nội dung xác nhận; dữ liệu còn sau restart; thử phục hồi | Tích hợp lưu/đọc và restore; localStorage đơn lẻ không đáp ứng |
| NFR-05 | Trang đọc ưu tiên HTML có nội dung, media đúng kích thước và tải theo nhu cầu | Build/preview + đo trước/sau; chưa áp một điểm Lighthouse làm KPI sản phẩm |
| NFR-06 | URL trực tiếp, metadata và chia sẻ tương ứng với bản công khai; preview noindex | HTTP/HTML và kiểm tra không lộ nháp; noindex không thay auth |
| NFR-07 | Code/nội dung/tài nguyên phân định nơi lưu; tạo lại môi trường và export được | Lockfile/migration khi triển khai, hướng dẫn setup và thử trên môi trường sạch |
| NFR-08 | Có log lỗi có ngữ cảnh nhưng không ghi secret/body nháp không cần thiết | Thử lỗi, kiểm tra log và thông tin người dùng nhìn thấy |

Thông số về tải đồng thời, SLA, RPO/RTO và chi tiêu chưa có căn cứ. Chốt trước public launch bằng nhu cầu và phép đo, không tự hứa con số.

## Ngoài phạm vi R1 đề xuất

Tài khoản người đọc, cộng đồng/bình luận, newsletter, thương mại, thanh toán, đặt lịch, streaming tự xây, nhiều cấp phê duyệt, đa ngôn ngữ, 3D/WebGL và mọi hiệu ứng từ website tham khảo.

## Quản lý thay đổi

[Use cases](use-cases.md) mô tả hành vi/lỗi; [data/API](../04-architecture/api-and-data.md) là hợp đồng thiết kế dự kiến, chưa là API đang chạy. [Traceability](../05-agile/traceability.json) nối yêu cầu → luồng → màn hình → story → test. Thay đổi material được xử lý tại [decision register](../05-agile/decision-register.md); không chặn các task độc lập.
