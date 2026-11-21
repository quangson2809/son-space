# Bằng chứng giao hàng

## Bằng chứng nền đã có

| ID | Sự việc có bằng chứng | Nguồn | Giới hạn |
|---|---|---|---|
| E-BASE-01 | Nguồn và tài liệu đã nhập vào repository private | [Commit nhập nguồn](https://github.com/quangson2809/son-space/commit/6c299e45da145b93041fe77b2440c1bf6d85215a) | Hoàn thành phần quản lý nguồn, chưa phải release phần mềm mới |
| E-BASE-02 | Có hướng dẫn chạy local và báo cáo kiểm tra tĩnh/HTTP lần nhập | [Báo cáo nhập nguồn](../04-architecture/verification.md) | Chỉ là kết quả lịch sử của baseline; chưa kiểm tra các chức năng biên tập chưa triển khai |

PW-02A chỉ bao gồm phần đã nêu ở trên. PW-02B/PW-21 và các luồng biên tập chưa được đánh dấu Done.

## Mốc kế hoạch

Bộ kế hoạch 2.0 thay thế kế hoạch 1.x theo yêu cầu tái lập của Sơn. Đây là bàn giao kế hoạch, không phải Increment chức năng. Kiểm tra bộ tài liệu gồm liên kết, tham chiếu ID, phụ thuộc và phạm vi diff trước khi lưu.

## Bằng chứng sản phẩm cần bổ sung khi làm

| Mốc | Chưa có bằng chứng |
|---|---|
| Preview từ Git/CI | URL, run kiểm tra và thử quay phiên bản |
| Soạn/lưu/mở lại | Kịch bản và dữ liệu thật từ cơ chế nội dung |
| Xuất bản/đọc | URL và nội dung theo trạng thái đã chọn |
| Quyền/nháp | Thử đường ghi và dữ liệu không công khai |
| UI và hiệu năng | Môi trường, thao tác và số đo thực tế |
| Backup/restore | Phiên bản dữ liệu, thao tác, kết quả phục hồi |

## Mẫu bản ghi khi thực hiện

- Evidence ID / story / task:
- Commit và môi trường:
- Người thực hiện / thời điểm:
- Đầu vào và các bước:
- Kết quả mong đợi theo tiêu chí:
- Kết quả thực tế:
- Log/ảnh/video/URL:
- PASS/FAIL/BLOCKED và lý do:
- Giới hạn chưa kiểm tra:
- Quyết định tiếp theo:

Không tự ghi người dùng đã duyệt, CI xanh, dữ liệu lưu bền hoặc video hoạt động trước khi có kiểm chứng tương ứng.

## E-PLAN-01 Kiểm tra bộ kế hoạch 2.0

Ngày 21/11/2026: đã kiểm tra bộ thay đổi gồm 25 tệp tài liệu/hướng dẫn, 105 liên kết tương đối trỏ tới tài liệu có trong bộ thay đổi hoặc đã đối chiếu trên repository; 38 backlog item không trùng ID, giữ đủ 30 ID gốc và không có chu trình trong phụ thuộc được liệt kê. Không sửa mã ứng dụng. Đây là kiểm chứng bộ kế hoạch, không phải kết quả chạy lại ứng dụng hoặc CI.
