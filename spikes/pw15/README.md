# PW-15: Payload trên Supabase PostgreSQL

Thử nghiệm cô lập, chưa thay prototype hoặc là R1. Dùng route Admin/REST chuẩn từ template chính thức Payload 3.94.1, collections Users/Posts, Lexical và adapter PostgreSQL. Source không chứa mật khẩu hoặc tài khoản mặc định.

Node 24.22.3. Chạy npm ci và npm run typecheck trong thư mục này. Trước generate:importmap, build hoặc dev phải đặt DATABASE_URL/PAYLOAD_SECRET ở server environment. Không dùng fallback DB hoặc secret mặc định.

push=false: chạy dev không tự tạo schema. Trước tích hợp cần migration được review, quyền DB/Data API, bootstrap owner riêng, renderer/preview và kiểm trọn phép thử tại [PW-15](../../docs/04-architecture/pw-15-experiment.md). Access trong config cần được kiểm qua DB/API thật; typecheck không chứng minh chống lộ nháp.

Không đưa thư mục này lên production khi chưa hoàn thành các phép thử. Import map được sinh lại sau khi editor/config thay đổi.
