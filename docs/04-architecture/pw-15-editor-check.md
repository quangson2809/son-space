# PW-15 — Thử thao tác biên tập trên Preview

Hướng dẫn thực hiện phần browser còn mở của [phép thử PW-15](pw-15-experiment.md), theo T-01/02/03/04/06/07/14 trong [test strategy](../05-agile/test-strategy.md). Đây là kịch bản thử, không phải kết quả đã chạy hoặc tiêu chí mới. Kết quả thực tế ghi tại [delivery register](../05-agile/delivery-register.md).

Bước 6 đã được Sơn yêu cầu bắt đầu; checklist này đang mở để kiểm thực tế, chưa phải kết quả PASS. [Readiness hiện hành](../05-agile/v1-launch-readiness.md) ghi các giới hạn và đầu vào còn thiếu. Dùng tài khoản Vercel đã có để xem Preview; chưa tạo link chia sẻ mới.

## Mở đúng môi trường

Mở [CMS Preview](https://son-personal-4ak0ns9w0-quangson2809s-projects.vercel.app/admin). Nếu Vercel yêu cầu đăng nhập, dùng tài khoản Vercel có quyền xem deployment; sau đó đăng nhập CMS bằng email và mật khẩu đã thiết lập riêng. Hai lớp đăng nhập này độc lập. Không gửi mật khẩu, cookie hoặc đường dẫn có token vào báo cáo.

Deployment thử: dpl_7s9j7EAXActQPhCkZciQAVHw3PCN, runtime e72448f5300f1f826e51a65e8a68c2cf86d798ec. Chỉ dùng son-space-dev và Preview. Không chạy lại bootstrap để xử lý lỗi đăng nhập; email khôi phục chưa được cấu hình.

## Chuẩn bị một bài mẫu

Preview đã có [bộ mẫu nội dung](../01-product/sample-content-frame.md) để xem bố cục. Không dùng các bài/dự án đó hoặc bài thật để thử lỗi; tạo fixture riêng theo các bước dưới, ghi ID để dọn đúng phạm vi.

Trong Posts, tạo bài có nhãn rõ là dữ liệu thử. Gợi ý title: `Fixture PW-15 — Tổng quan thị trường IT`; slug: `pw15-editor-` nối mã riêng của lượt thử; excerpt ghi `Dữ liệu kiểm chứng editor, không phải nội dung đã duyệt.` Không dùng bài thật để thử lỗi.

Trong body, tự nhập một heading, đoạn văn có chữ đậm/nghiêng và inline code, một liên kết HTTPS, danh sách đánh số, danh sách gạch đầu dòng và quote bằng các điều khiển editor hiện có. Đây là bộ định dạng đã có kiểm tra server; chưa giả định bảng, code block, ảnh hoặc video đã được hỗ trợ. Ghi lại slug và ID sau lần lưu đầu tiên.

## Thứ tự thử

| Bước | Thao tác | Kết quả cần đối chiếu |
|---|---|---|
| 1. Đăng nhập | Đăng nhập CMS, mở Posts và tạo bài mẫu | Vào được editor; trường title/slug/excerpt/body thao tác được; ghi riêng lỗi Vercel hoặc lỗi CMS nếu có |
| 2. Lưu nháp | Nhập bài mẫu, lưu nháp; rời về danh sách rồi mở lại và tải lại trang sau khi đã lưu | Nội dung và từng định dạng giữ nguyên; không chỉ nhìn thông báo lưu thành công |
| 3. Xem trước | Dùng Preview của bài đã lưu, đối chiếu từng phần với editor | Mở đúng `/xem-truoc/ID`; title/excerpt/body và định dạng tương ứng với bản nháp |
| 4. Quyền khách | Mở cửa sổ trình duyệt khác chưa đăng nhập CMS; vượt lớp Vercel bằng quyền xem sẵn có nếu cần; thử URL preview riêng và `/bai-viet/slug` khi bài còn nháp | Không đọc được nháp. Không lấy trang chặn của Vercel làm bằng chứng quyền CMS đã đạt |
| 5. Publish và nháp sửa | Publish bài mẫu, mở URL bài ở phiên khách; quay lại editor, đổi một câu dễ nhận biết rồi chỉ lưu nháp | Lần publish đầu cho khách đọc bản đầu; sau lần lưu nháp sửa, khách vẫn đọc bản đã publish, owner Preview thấy bản sửa |
| 6. Publish cập nhật | Publish lại bài mẫu; tải lại URL bài ở phiên khách | Khách thấy bản sửa vừa publish; không cần đăng nhập CMS |
| 7. Dán và sửa | Dán một đoạn có heading/list/link từ nguồn đang có; sửa, lưu nháp, mở lại và Preview | Đối chiếu định dạng thực sự giữ được; ghi rõ nguồn và phần bị mất. Không suy ra importer Word/Notion đã hoạt động |
| 8. Lỗi lưu | Trên bài mẫu, nhập một thay đổi; dùng chế độ Offline của trình duyệt rồi bấm lưu; bật mạng lại và thử lưu lại | Không báo thành công cho lần lưu lỗi; không đổi bản public; nội dung nhập còn trên trang để thử lại. Không tải lại/rời trang khi chưa lưu |
| 9. Hết phiên | Sau khi đã lưu dữ liệu, mở cùng CMS ở tab khác và đăng xuất; ở tab editor cũ nhập một thay đổi mẫu rồi thử lưu | Không báo lưu thành công khi phiên đã mất; ghi cách thông báo và việc giữ nội dung. Sao chép phần chưa lưu trước khi đăng nhập lại hoặc rời trang |
| 10. Kích thước và bàn phím | Thử editor/preview tại 360px, 768px và desktop; dùng Tab và bàn phím để đến trường/nút chính | Ghi phần tràn/cắt, focus khó thấy hoặc toolbar che vùng nhập; kiểm thao tác thật thay vì chỉ thu nhỏ ảnh |

Chỉ publish fixture trên deployment Preview này. Collection hiện chặn delete; không hứa xóa bài từ Admin hoặc đổi quyền xóa để dọn dữ liệu. Giữ nhãn fixture và ID; việc dọn đúng fixture được xử lý riêng, không chạy reset/down migration hoặc xóa dữ liệu khác.

## Ghi phản hồi

Với mỗi bước đã thử, ghi PASS/FAIL và kết quả thực tế; bước chưa thử ghi NOT_RUN. Ghi trình duyệt, thiết bị/kích thước, thời gian, slug/ID bài mẫu và bước tái hiện nếu có lỗi. Ảnh minh họa chỉ cần phần lỗi, che email/thông tin riêng và thanh địa chỉ nếu chứa token.

Phản hồi ngắn để bắt đầu: có đăng nhập được không; đã đến bước nào; kết quả khác mong đợi ở đâu. Đánh giá thao tác của Sơn và kiểm tra kỹ thuật là hai bằng chứng riêng. Full restore DB/versions/media vẫn thuộc phần vận hành còn mở; hướng dẫn này không xác nhận phục hồi đã đạt.
