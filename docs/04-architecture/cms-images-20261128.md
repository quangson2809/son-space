# Kho ảnh, chèn ảnh và CMS — 28/11/2026

Sơn báo không lưu ảnh, không chèn ảnh vào bài và CMS chậm. [Receipt chẩn đoán](evidence/cms-images-20261128.json) giữ kết quả thực tế; chưa nhận upload đã sửa xong khi thiếu kết nối.

## Kết quả xác minh

Vercel Preview chưa có SUPABASE_S3_ACCESS_KEY_ID hoặc SUPABASE_S3_SECRET_ACCESS_KEY. Supabase son-space-dev healthy nhưng có 0 bucket, 0 object và 0 bản ghi Media. Job Next production đăng nhập native bằng tài khoản owner hiện có, không reset mật khẩu; POST multipart PNG thật tới /api/media trả503 sau721.9ms với thông báo kho ảnh chưa kết nối. Truy vấn độc lập sau job vẫn xác nhận 0 ảnh/file/bucket. Không có bằng chứng ảnh đã được lưu rồi thất lạc.

Job dpl_3smbWe1Jeuy3cLJXjwPV5bYkw4BH, source 7ea5613c3a2c9128ab0ba89ead810c43bbc1ab17: trang login200 khoảng2406ms, native login200 khoảng2002ms, kho ảnh200 khoảng1646–1923ms, tạo bài200 khoảng978–1074ms; API media GET200 khoảng704ms. Đây là HTTP loopback trên máy build, không là thời gian browser/mạng thật. Job gọi logout phiên kiểm tra, không reset owner hoặc đăng xuất mọi phiên; không tạo/sửa/xuất bản bài.

## Sửa đã thực hiện

UploadFeature đã có trong defaults nhưng editor chưa có toolbar cố định; thêm FixedToolbarFeature chính thức, giữ toàn bộ defaultFeatures và tái sinh import map. Nút + có mục Upload để chọn ảnh; ảnh vẫn cần được lưu thành công trong Media. Thư viện ảnh hiển thị trạng thái kho chưa sẵn sàng khi thiếu khóa, thay vì để người biên tập nghĩ việc upload đã hoạt động.

Bản Preview cũ ở iad1, DB ở ap-southeast-1. Cấu hình Vercel của candidate chuyển một region sang sin1 (Singapore), gần DB; không nâng gói, tạo DB hoặc đổi Production/project settings. [Vercel regions](https://vercel.com/docs/functions/configuring-functions/region) hỗ trợ một region trên Hobby. Không lấy số đo máy build cũ làm số sau chuyển region hoặc cam kết tỷ lệ tăng tốc.

Không thêm adapter/provider/dependency, mở bucket public, bỏ auth, đổi RLS hoặc chỉnh schema. Giữ file tối đa4MiB, kiểu ảnh đã chọn, ảnh nháp private, publish chỉ mở ảnh được tham chiếu và không ghi đè file đã public.

## Bước cấu hình còn thiếu

1. Mở [Supabase Storage S3 của son-space-dev](https://supabase.com/dashboard/project/uozuwvafdlpdupuzgtnb/storage/s3), tạo cặp S3 Access Key ID/Secret Access Key dành cho server Preview.
2. Mở [biến môi trường son-personal-web](https://vercel.com/quangson2809s-projects/son-personal-web/settings/environment-variables), thêm SUPABASE_S3_ACCESS_KEY_ID và SUPABASE_S3_SECRET_ACCESS_KEY, chỉ chọn Preview. Không dùng NEXT_PUBLIC_, không nhập giá trị vào chat/Git.
3. Báo đã cấu hình; agent đọc metadata xác nhận, triển khai lại để nhận env mới và chạy job Media riêng. Job đã có kiểm/tạo bucket riêng tư qua S3 API, upload PNG bằng native Payload, đọc lại so bytes và dọn đúng fixture. Không INSERT trực tiếp storage.objects/buckets hoặc nhận upload thành công từ kiểm source.
4. Kiểm chèn ảnh body/cover → lưu nháp → mở lại → publish → ảnh website, cùng quyền guest/private. Browser/editor thực tế vẫn cần kiểm riêng; native metadata hoặc source không thay thao tác đó.

[S3 authentication](https://supabase.com/docs/guides/storage/s3/authentication), [Payload toolbar](https://payloadcms.com/docs/rich-text/official-features), [storage adapter](https://payloadcms.com/docs/upload/storage-adapters). Changelog Supabase đã kiểm; không có thay đổi liên quan bắt buộc đổi endpoint/adapter hiện tại. Khóa S3 chỉ ở server và bucket private; quyền đọc ảnh do Payload quyết định.


## Cập nhật30/11

Hai khóa Preview đã được thêm và web đã redeploy. Phép kiểm thật vẫn bị chặn ở S3 HeadBucket403; log Supabase ghi SignatureDoesNotMatch. [Kết quả30/11](cms-images-20261130.md) là trạng thái hiện hành; giữ chẩn đoán thiếu khóa28/11 bên trên làm lịch sử.
