# Definition of Done

Chuẩn hoàn thành của dự án, phiên bản 2.0. Áp dụng các mục liên quan đến phạm vi thay đổi; phần không áp dụng phải có lý do.

## Với một chức năng phần mềm

1. Đạt tiêu chí chấp nhận của story trên bản tích hợp có thể mở/chạy.
2. Diff, trách nhiệm module và ảnh hưởng tới luồng hiện có đã được review.
3. Đã chạy kiểm tra phù hợp rủi ro; ghi lệnh, kết quả và phiên bản. Không lấy kết quả cũ thay cho kiểm tra thay đổi mới.
4. UI thay đổi được thao tác trực tiếp ở desktop và kích thước mobile phù hợp; kiểm tra bàn phím/focus và reduced motion khi bị ảnh hưởng.
5. Đã kiểm tra trạng thái lỗi/rỗng/chờ/thành công và cách phục hồi của luồng có liên quan.
6. Nội dung đã lưu không bị coi là thành công chỉ từ phản hồi frontend; luồng tạo/sửa có kiểm chứng đầu nhận hoặc nơi lưu.
7. Quyền ghi, dữ liệu chưa công khai và nội dung hiển thị được xử lý phù hợp giải pháp; secret không nằm trong frontend/source công khai.
8. Nguồn/cấu hình/tài liệu liên quan khớp nhau và có cách tái tạo.
9. Có preview hoặc môi trường tích hợp phù hợp để nghiệm thu; có cách khôi phục nếu thay đổi ảnh hưởng dữ liệu hoặc triển khai.
10. Bằng chứng, giới hạn và trạng thái được cập nhật trong cùng lần bàn giao. Không còn lỗi cản trở tiêu chí được giấu dưới nhãn hoàn thành.

## Với nội dung công khai

Vai trò, thành tích, hình và thông tin cá nhân đúng nguồn và được Sơn duyệt. Nội dung thử không được công bố như trải nghiệm thật. Quyền sử dụng tài nguyên được làm rõ.

Duyệt nội dung không thay kiểm tra chức năng, và kiểm tra chức năng không tự duyệt nội dung.

## Với spike hoặc tài liệu kỹ thuật

Có câu hỏi, phạm vi khảo sát, bằng chứng, lựa chọn/đánh đổi, quyết định hoặc điểm còn chặn và bước thực hiện tiếp. Chỉ hoàn thành spike/tài liệu; chưa tính chức năng tương ứng là Done.

## Với một release

Đạt các story nằm trong phạm vi release, kiểm tra [release gate](quality-and-release.md), có phiên bản nguồn và thao tác khôi phục. Deploy thành công đơn thuần không đủ nghiệm thu chức năng.

## Cách ghi

Dùng [delivery register](delivery-register.md): phiên bản, môi trường, kịch bản, kết quả thật, người thực hiện, liên kết bằng chứng và giới hạn.

Công việc chưa đạt chuẩn không được tính vào Increment hoàn thành. Không dùng phần trăm code xong, số file, số commit hoặc số trang tài liệu thay cho tiêu chí.
