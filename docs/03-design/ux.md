# UX, hành trình và cấu trúc thông tin

Thiết kế 3.0 ưu tiên hai hành trình: người ngoài đánh giá/đọc và Sơn biên tập. Các kịch bản J01–J06 trong nghiên cứu cũ vẫn là chất liệu, không ghi đè bằng giả định rằng website đã có khách trả phí.

## Cấu trúc R1 đề xuất

| Khu vực | Nhiệm vụ | Đường vào/ra |
|---|---|---|
| Trang chủ | Hiểu Sơn và chọn hướng khám phá | Dự án, bài/video, giới thiệu, kết nối |
| Dự án / chi tiết | Đánh giá công việc và tư duy | Vai trò, quyết định, bằng chứng, nội dung liên quan |
| Bài viết / trang đọc | Tìm câu trả lời và đọc tiếp | Tìm/lọc, bài/dự án liên quan, video theo phương án chọn |
| Giới thiệu | Hiểu hướng nghề nghiệp và góc nhìn cá nhân | Dự án, nội dung, kênh kết nối |
| Kết nối | Đến đúng kênh được công khai | Trở về nội dung; không ép tạo tài khoản |
| Quản trị riêng | Tạo, định dạng, lưu, preview, publish | Danh sách nháp/công khai, editor và đăng xuất |

Không cần một mục menu cho mỗi sở thích. Tâm lý học, bán hàng, tài chính–bảo hiểm là chất liệu bài và hồ sơ, không tự thành dịch vụ hoặc các subsite.

## Hành trình và điểm giữ chân

| Luồng | Chất liệu | Điều giúp tiếp tục | Điều cần tránh |
|---|---|---|---|
| UC-01 Đánh giá hồ sơ | Dennis + Wecommit | Vai trò thật, case study có bằng chứng, lối đọc sâu | Chỉ có hình đẹp, logo/số liệu không nguồn |
| UC-02 Tìm và đọc | Code Dạo | Tiêu đề rõ, nội dung hữu ích, nhóm bài và liên kết phù hợp | Popup che bài, bài mẫu giả nội dung thật |
| UC-03/04 Biên tập | Nhu cầu của Sơn | Ít thao tác, trạng thái lưu đúng, preview dùng cùng mẫu | Editor hoạt động nhưng mất bài hoặc phải cập nhật HTML thủ công |
| UC-05 Xuất bản | Hành trình nội dung | Chủ động công khai, xem được kết quả như người ngoài | Tự publish khi chỉ muốn lưu nháp |
| Khám phá cá nhân | Lynn | Một tương tác có chuyện và nội dung phía sau | Trò chơi bắt buộc để tìm thông tin nghề nghiệp |
| UC-07 Kết nối | Wecommit đã chuyển hóa | Kênh rõ và phản hồi đúng thao tác | Nút copy nhưng nói đã gửi |

## Luồng quản trị

Đăng nhập → danh sách nội dung → tạo/mở bài → soạn → lưu → preview → publish có chủ đích → kiểm tra trang public. Các nút lưu và publish có nhãn khác nhau. Trạng thái đang lưu/đã lưu/lỗi/phiên hết hạn phải nhìn thấy, không chỉ đổi màu icon.

Bản nháp mới của bài đã công khai không thay bản public cho đến khi publish cập nhật. Quy tắc này là thiết kế được đề xuất và là phép thử quan trọng ở PW-15.

## Luồng di động và bàn phím

Menu có nút mở/đóng và focus hợp lý; link nội dung không phụ thuộc hover. Trang đọc một cột; mục lục dài thu gọn có nhãn. Editor không để thanh công cụ hoặc bàn phím che toàn bộ vùng nhập. Thông báo lỗi gần trường và vùng trạng thái dễ nhận biết.

Có empty/loading/error/forbidden/404 rõ. Empty là chưa có dữ liệu, không dùng spinner vô hạn. Nháp không hiện “không có kết quả” giả khi người dùng cần đăng nhập; phản hồi quyền phù hợp với bề mặt được gọi.

## Đường dẫn và khả năng tìm thấy

Giữ các nhóm URL prototype: /, /du-an, /du-an/:slug, /bai-viet, /bai-viet/:slug, /ve-son, /lien-he. Thiết kế đích bổ sung quản trị /admin và preview riêng tư. Nếu thay URL cũ, lập mapping/redirect trước migration; không xóa link chỉ để đổi framework.

Bố cục và trạng thái từng màn hình ở [screen specifications](screen-specifications.md). Nguồn chuẩn hành vi ở [use cases](../01-product/use-cases.md).
