# Khả thi, chi phí và lý do đầu tư

Đánh giá sơ bộ ngày 21/11/2026 từ mục tiêu, source và tài liệu đã có; chưa phải nghiên cứu thị trường định lượng.

## Kết luận có điều kiện

Khả thi về kỹ thuật: các nhu cầu hồ sơ, dự án, bài/video và biên tập có thể được giải quyết bằng framework/CMS hiện có. Source prototype chứng minh đã có chất liệu giao diện, chưa chứng minh khả năng vận hành CMS. Rủi ro chính là chọn cơ chế biên tập không hợp Sơn, dữ liệu không bền, scope trải rộng và không duy trì được nội dung.

Khả thi về thời gian/ngân sách chưa được xác nhận: không có hạn giao nhưng vẫn cần sức chứa cho từng kỳ và chi phí vận hành thực tế. Chưa có căn cứ kết luận product–market fit hay doanh thu. Website là tài sản hỗ trợ hồ sơ và phân phối nội dung; không mặc định là sản phẩm bán thuê bao.

## Các phương án

| Phương án | Giá trị | Chi phí duy trì/đánh đổi | Kết luận sơ bộ |
|---|---|---|---|
| Chỉ GitHub + mạng xã hội/video | Tận dụng kênh có sẵn | Ít kiểm soát trải nghiệm và cấu trúc tổng thể | Kênh bổ sung và phương án đối chiếu |
| Tiếp tục thêm HTML từng bài | Giữ prototype đơn giản | Sửa tay nhiều nơi, trái nhu cầu biên tập đã xác nhận | Không phù hợp làm nền nội dung |
| Trình tạo web/CMS quản lý sẵn | Có thể xuất bản nhanh | Phụ thuộc gói, tùy biến, export và quyền | Ứng viên so sánh ở PW-15 |
| Framework + CMS tích hợp | Kiểm soát UX/source, tái dùng auth/editor | Cần vận hành database, media và cập nhật | Phương án kiến trúc được khuyến nghị để thử |
| Backend/editor/auth tự xây | Kiểm soát cao | Khối lượng lớn, thêm trách nhiệm bảo mật | Chưa có nghiệp vụ biện minh cho R1 |

## Mô hình chi phí cần điền trước khi thuê dịch vụ

Chi phí tháng = hosting + database/backup + storage/băng thông media + email nếu cần + công cụ đo lường nếu chọn + domain quy đổi theo tháng. Thời gian duy trì nội dung và cập nhật kỹ thuật là chi phí riêng, không quy đổi thành tiền khi chưa có căn cứ.

| Khoản | Cách ước lượng | Hiện trạng |
|---|---|---|
| Hosting Vercel | Kế hoạch sử dụng, traffic, build/runtime, điều khoản gói | Chưa chọn gói; không cam kết miễn phí lâu dài |
| Database | Dung lượng, kết nối, backup, môi trường preview | Chưa chọn provider/tài nguyên |
| Media | Ảnh/video, dung lượng, lượt đọc, thời gian giữ | Ưu tiên video ở nguồn có sẵn; chưa chọn nền tảng |
| Domain/email | Tên miền và kênh liên hệ được Sơn chọn | Chưa xác nhận |
| Công sức | Buổi/giờ thực tế ở Planning và một lần xuất bản mẫu | Chưa đo |
| Giới hạn chi tiêu | Mức tối đa và cách cảnh báo/đình chỉ khi vượt | D-08 chưa chốt |

Không tạo tài khoản trả phí để hoàn tất một bảng ước lượng. PW-15 ghi báo giá/giới hạn có ngày và điều kiện; Sơn chọn trước khi kích hoạt tài nguyên.

## Thử nhu cầu và marketing

Giữ bài/case study đầy đủ trên website; chia sẻ liên kết theo ngữ cảnh tuyển dụng, GitHub và kênh bài/video Sơn thực sự dùng. Chưa tự tạo chiến dịch, gửi tin hoặc thu thập email.

| Giả thuyết | Phép thử đề xuất | Tín hiệu cần ghi | Quyết định sau thử |
|---|---|---|---|
| Hồ sơ giúp nhà tuyển dụng đánh giá | Người phù hợp mở link và tìm vai trò/dự án | Họ tìm gì, thiếu bằng chứng nào, hiểu sai ở đâu | Sửa cấu trúc nội dung trước hiệu ứng |
| Bài/video tạo lý do quay lại | Đọc một bài và chọn nội dung tiếp | Liên kết nào hữu ích, lý do muốn theo dõi | Chọn nội dung liên quan/RSS khi có nhu cầu |
| Editor giảm công sức duy trì | Sơn thử một bài đại diện | Bước vướng, thời gian thao tác và lỗi | Chấp nhận hoặc đổi editor |
| Website hỗ trợ kết nối | Thử kênh liên hệ được chọn | Có đến đúng kênh và được nhận hay không | Chọn liên kết trực tiếp hay form máy chủ |

Đây là thử định tính để học, không suy thành phần trăm thị trường. Nếu thuê dịch vụ hoặc xây CMS không đem lại giá trị tương xứng, thu hẹp scope hoặc đổi phương án trước khi nhập nhiều nội dung.

Rủi ro/đầu mối tại [decision register](../05-agile/decision-register.md). Nguồn và khoảng trống thị trường tại [market questions](../02-research/market-questions.md).
