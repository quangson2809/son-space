# Kho ảnh CMS — kiểm lại ngày30/11/2026

Sơn đã thêm hai biến S3 và giao tiếp tục. Metadata Vercel xác nhận cả hai là sensitive, chỉ Preview; không đọc hoặc ghi log giá trị. [Receipt](evidence/cms-images-20261130.json) giữ kết quả. **Upload vẫn bị chặn bởi xác thực S3; chưa nhận đã sửa xong.**

## Bằng chứng hiện tại

Bản web được dựng lại để nhận env mới: **400e2cb6d733b0698a5e0f239a3b95e4f105fa3f**, deployment dpl_B4P5E9Mb61igV1E2LFpK3S8pTZqF READY, region sin1. [Website](https://son-personal-dkpusfnqk-quangson2809s-projects.vercel.app/) · [CMS](https://son-personal-dkpusfnqk-quangson2809s-projects.vercel.app/admin). Typecheck, guard DB Preview, schema snapshot, Next build và HTTP chỉ đọc qua11 trang200/8 URL mẫu hoặc private404. Không có thay đổi schema hoặc migration trong lượt này.

Job riêng **461af37d8be27e42bd245b2e02bdf9a3e46aa1f9**, dpl_7SnHSLB8jUFMFV3CbPxx19JKFAwh, qua typecheck/guard/schema snapshot và kiểm RLS Media nhưng dừng tại **S3 HeadBucket403**. Log Supabase Storage cùng khung09:45–09:51 UTC ghi **SignatureDoesNotMatch** ở HEAD /s3/son-space-media-preview/. Chỉ đọc method/path/status/error code; không lấy header xác thực hoặc giá trị khóa.

Endpoint/region/forcePathStyle theo [hướng dẫn S3 chính thức](https://supabase.com/docs/guides/storage/s3/authentication); SDK dùng direct storage hostname và checksum WHEN_REQUIRED. Supabase từ chối chữ ký xác thực. Mã403 chưa tự chứng minh nguyên nhân cụ thể; không nới RLS hoặc làm public bucket để xử lý chữ ký. Phép kiểm chỉ đọc tiếp theo bên dưới đã loại trừ một số lỗi định dạng và hostname.

Truy vấn độc lập xác nhận0 bucket,0 object,0 Media và0 post fixture. Lỗi xảy ra trước tạo bucket, lookup owner và mở transaction; không có ảnh hoặc bài thử được ghi bởi job. RLS vẫn bật, anon/authenticated không có direct SELECT. Health advisor không có lint.

## Phép kiểm tiếp theo đã chuẩn bị

scripts/media-preview-job.ts dùng native Payload create với PNG thật, kiểm metadata/kích thước/S3 bytes, ảnh nháp private, lưu/mở lại body + cover, publish hook và nháp sửa sau publish. Mọi thao tác DB nằm trong một transaction rồi rollback; connection độc lập phải không thấy bài thử. S3 không transactional nên chỉ xóa file có tên duy nhất của đúng lần chạy. Không đăng nhập bằng mật khẩu hoặc tạo bài public đã commit để thử. Đây là harness chưa chạy qua bước kết nối; không nhận các kiểm phụ thuộc là PASS.

Build web thường lệ vẫn chỉ đọc DB. Job dùng cấu hình tạm riêng; không đổi root vercel.json của nhánh, Production, protection, bucket public hoặc quyền tài khoản.

## Điểm còn chặn

Tại [S3 Configuration son-space-dev](https://supabase.com/dashboard/project/uozuwvafdlpdupuzgtnb/storage/s3), tạo một cặp Access Key ID/Secret Access Key mới. Thay cả SUPABASE_S3_ACCESS_KEY_ID và SUPABASE_S3_SECRET_ACCESS_KEY trong [Vercel Preview](https://vercel.com/quangson2809s-projects/son-personal-web/settings/environment-variables), cùng một cặp, không dấu nháy/xuống dòng; không dùng anon/service_role và không gửi key vào chat. Khi đã thay, redeploy nhận env và chạy lại job riêng.

Toolbar chính thức/UploadFeature và renderer ảnh đã có source theo [đợt28/11](cms-images-20261128.md). Browser/editor/mobile, REST file delivery, ảnh thật trên bài website và tốc độ browser sau chuyển sin1 còn NOT_RUN/BLOCKED. Không tạo share link hoặc đổi protection; không lấy HTTP200 làm nghiệm thu thao tác CMS. Các số SSR Home trước đó là phép đo máy build, không là số đo browser hiện hành.


Sau khi Sơn báo đã thay cả hai khóa, job mới dpl_4QvMuSYvn7nDKcQJAadJBVu5kjzn vẫn dừng tại HeadBucket403. Metadata updatedAt của cả hai biến Preview chưa đổi so với lần đọc trước; Sơn xác nhận đã lưu cả hai trong Vercel Preview và gửi ảnh metadata đúng tên/phạm vi. Đang kiểm định dạng bằng boolean và ListBuckets chỉ đọc qua hai hostname chính thức; không ghi log giá trị khóa.


## Chẩn đoán chỉ đọc sau xác nhận Save

Sơn xác nhận cả hai đã Save ở Vercel Preview. Job **0836155e152bf8ecb98f670c49f0eb3a1ed907be / dpl_72iyWiqHmVjvR34nqY74pL5tknM8** chỉ gọi ListBuckets. Boolean trong server xác nhận cả hai có giá trị, không có khoảng trắng bao quanh/dấu nháy/cả dòng khai báo/ký tự ngoài ASCII, không giống mẫu app key phổ biến và hai giá trị khác nhau. Không ghi log giá trị, độ dài, hash hoặc header xác thực.

Cả direct storage hostname và API hostname chính thức đều trả403 SignatureDoesNotMatch. Không sửa endpoint/SDK/provider chỉ từ phỏng đoán. Receipt triển khai được không đồng nghĩa xác thực Storage thành công. Không có DB/bucket/file write trong chẩn đoán này. Cần đối chiếu cặp S3 gốc thuộc đúng son-space-dev với giá trị đã lưu; hiện chưa thể kiểm upload hoặc kết luận nguyên nhân riêng ở khóa/SDK chỉ từ mã lỗi. Không tiếp tục lặp job không đổi cấu hình.
