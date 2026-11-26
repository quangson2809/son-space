# Trang Kết nối và chuyển cảnh chậm hơn — 26/11/2026

Sơn yêu cầu học bố cục/hiệu ứng/chức năng ở [Contact của Dennis](https://www.dennissnellenberg.com/contact), chuyển trang và sidebar chậm/mượt hơn. Sơn đã chọn **lưu yêu cầu vào hộp thư quản trị CMS** trong câu hỏi làm rõ26/11; không chọn gửi email hoặc chỉ sao chép sang Facebook. Nền source4881c7f98ca181261f3c42026fe7f0bf28addd1d trên feature/pw15-payload-spike.

## Quan sát và áp dụng

Trang tham khảo hiện có tiêu đề lớn, form theo hàng đánh số, các trường tên/email/tổ chức/dịch vụ/lời nhắn, cột thông tin bên cạnh. Video Contact đã cung cấp cho thấy nền tối, ảnh tròn nhỏ, đường phân cách, nút tròn và menu mép cong. Video không chứng minh kết quả gửi form. [Nghiên cứu motion trước](contact-video-motion-20261125.md) giữ các mốc quan sát.

| Phần | Cách áp dụng |
|---|---|
| Bố cục | StudioContact nền xanh tối, headline hai dòng, form01–05 bên trái và ảnh/kênh/dịch vụ bên phải. Sidebar sticky ở desktop, xuống dưới form trên khung hẹp. |
| Dữ kiện | Tên/kênh từ SiteProfile published; ảnh thật hiện có; chỉ hiển thị lĩnh vực và Facebook Sơn cho phép. Không sao chép số điện thoại, địa chỉ, doanh nghiệp hoặc thời gian phản hồi của đối thủ. |
| Form | Tên, email, tổ chức tùy chọn, chủ đề theo ba hướng liên hệ đã duyệt, lời nhắn. Label/focus/required/error rõ; pending chặn gửi lặp; lỗi giữ dữ liệu controlled; success chỉ sau native Payload create hoặc xác nhận lượt đã lưu. |
| Hover | Hàng đổi đường phân cách khi focus, link gạch hiện theo hướng, submit tròn dùng magnetic/fill hiện có. Không thêm trang trí chuyển động liên tục vào form. |
| Chuyển mục |900→1400ms, sceneEase cubic-bezier(.77,0,.175,1); giữ nhãn đích và đổi snapshot ở50% trong khoảng che kín36–58%. Không trì hoãn tải tài liệu hoặc thay router/anchor/history. |
| Sidebar | Mở420→720ms, đóng280→560ms, stagger45→70ms; mép cong rộng hơn. Khi đóng giữa lúc đang mở, đọc transform hiện tại trước hủy tween, tránh nhảy về vị trí đã mở hết. Cleanup khi đóng/chuyển trang/unmount và khi đổi reduced-motion. |

Thời lượng/biên độ là lựa chọn cho Studio theo yêu cầu chậm hơn, không phải số đo chính xác từ Dennis. Hover/focus vẫn nhanh để nhập liệu; reduced-motion không chạy chuyển động panel/curtain.

## Hợp đồng gửi và hộp thư

ContactForm dùng trực tiếp server action với useActionState và permalink /lien-he để giữ luồng POST native. Lỗi trả lại đúng input của người gửi để form có thể hiện lại sau phản hồi máy chủ. Next server action nhận FormData; parse trên server kiểm required/độ dài/email/chủ đề và honeypot. Mã lượt gửi UUID do trang server cấp, unique trong DB, giúp retry cùng nội dung không tạo trùng. Nội dung không khớp một mã đã dùng bị từ chối. Không trả ID/bản ghi hộp thư ra public.

ContactMessages là collection riêng không có draft/version; native Admin có danh sách người gửi/email/chủ đề/ngày và checkbox Đã xử lý. Chỉ authenticated owner đọc/cập nhật/xóa. REST công khai không được create/read/update/delete; server action dùng context nội bộ để cho phép đúng thao tác create. Không lấy địa chỉ admin làm email liên hệ, không bật email provider hoặc thông báo thư tự động.

Giới hạn3 lượt/email trong10 phút dùng count DB, có honeypot và unique lượt gửi. Đây là giảm gửi lặp/lạm dụng cơ bản; không phải rate limit phân tán nguyên tử, chống bot hoàn chỉnh hoặc cổng ra mắt đã đạt. Tình huống nhiều request đồng thời vẫn cần kiểm/giải tiếp trước public launch.

## Schema và vận hành

Native Payload sinh migration20261126_044140_contact_inbox và snapshot: thêm enum/table contact_messages, index/unique và quan hệ nullable trong payload_locked_documents_rels. Không đổi dữ liệu hồ sơ/bài/dự án/tài khoản. Bổ sung RLS + revoke direct anon/authenticated trên bảng/sequence; app role sở hữu bảng giữ mô hình chỉ server truy cập.

Job riêng contact-inbox-job.ts có require-preview kiểm đúng DB/role và cờ gọi tường minh. vercel.contact-inbox.json chỉ dùng cho job; vercel.json web chính vẫn đọc DB, không auto migrate/fixture. Job dùng native migrate, kiểm fixture riêng và form POST HTTP qua Next server thật, dọn đúng email/ID sinh ngẫu nhiên và so fingerprint nội dung/tài khoản trước/sau. Migration là additive, bản web cũ vẫn đọc được; rollback code giữ bảng/hộp thư. Không chạy down để xóa lời nhắn; full backup/restore vẫn là cổng vận hành còn mở.

## Kiểm chứng

Local typecheck, check:contact, check:motion, snapshot no-diff và actual-component static export đã PASS. Bản export chỉ kiểm markup/style/form mặc định với action QA không gửi dữ liệu, không là bằng chứng gửi form thật. Kiểm tích hợp DB, quyền, replay, trạng thái xử lý, dọn fixture và HTTP được ghi ở delivery register sau khi job/deployment có kết quả.

Browser trực tiếp vẫn BLOCKED theo chính sách truy cập đã ghi từ E-FULL-HERO-15; không dùng browser/server khác đi vòng. Chưa nhận keyboard/focus/validation trên UI, submit qua browser, mobile thật, menu interruption hoặc cảm giác chuyển cảnh đã nghiệm thu. Không đổi protection/Production/provider hoặc tự kích hoạt Sprint.
