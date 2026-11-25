# Hai phương án visual VIS-01 — 25/11/2026

Bản thử composition T03 theo yêu cầu “tiếp tục” của Sơn. Cả hai chạy bằng cùng Native CMS published readers; Sơn đã chọn A — Studio; B giữ để tham khảo. Bảng dưới mô tả hai prototype ban đầu, chưa được nhận UAT. [Bản Studio sửa theo phản hồi về cảm xúc/motion](studio-motion-20261125.md) là hiện hành. Browser baseline T01, tương tác nguồn T02 và review thiết kế T03 vẫn cần đủ bằng chứng.

[Xem A — Editorial studio](https://son-personal-ml9bentz0-quangson2809s-projects.vercel.app/thu-nghiem/studio) · [Xem B — Notebook](https://son-personal-ml9bentz0-quangson2809s-projects.vercel.app/thu-nghiem/notebook) · [Giao diện hiện tại](https://son-personal-ml9bentz0-quangson2809s-projects.vercel.app/).

## So sánh trên bản cụ thể

| Hạng mục | A — Editorial studio | B — Notebook/workspace |
|---|---|---|
| Trọng tâm | Con người và dự án được tuyển chọn | Góc ghi chép cá nhân và câu chuyện |
| Màn hình đầu | Tên lớn bằng system sans; intro lệch cột; CTA xuống dự án | Serif, dấu chương; hình sổ tay SVG; intro dưới nhịp mở đầu |
| Trưng bày dự án | Dự án đầu toàn hàng, hai dự án sau thành cặp trên desktop | Dòng cover–nội dung, đọc lần lượt như các mục trong sách |
| Chất liệu | Khoảng thở lớn, đường mảnh, giấy/mực/nhấn đất | Khung giấy rộng vừa phải, chấm hạt nhẹ, dấu chương |
| Nhịp bài viết | Hàng title/excerpt/date, serif yên tĩnh sau phần work | Tách chương ghi chép, ngày nằm trên tiêu đề |
| Mobile thiết kế | Đưa hero và dự án về một cột, giữ link/nhãn sẵn | Bỏ bố cục cover–nội dung ngang; sổ tay co theo container, không ép cột cố định |
| Motion | Dịch hình minh họa 5px khi hover/focus, 180ms; tắt bằng reduced motion | Cùng nguyên tắc, không bóp/méo chữ hoặc khóa cuộn |

**Đề xuất để Sơn cân nhắc:** A phù hợp ưu tiên cho khách/đối tác nhìn thấy dự án và phần đóng góp. B phù hợp nếu muốn nhấn góc cá nhân và ghi chép. Đây là nhận định về cấu trúc đề xuất; chưa có thử người dùng hoặc bằng chứng A tăng chuyển đổi hơn B.

## Hệ nền dùng chung

Giữ token hiện có: giấy/mực, chữ phụ, nhấn đất; Georgia/system sans là stack đã dùng. Không tải hoặc sao chép Dennis Sans/Hubano/Sydonia. A dùng vùng 1120px, B có khung trong 920px; tại ≤768px các vùng đổi về một cột. Typography dùng clamp và nội dung có thể wrap; chưa có browser pass để kết luận không tràn.

| Cặp token | Tương phản tính từ mã màu |
|---|---:|
| light ink: #292922 / #f7f5ef | 13.43:1 |
| light muted: #626457 / #f7f5ef | 5.54:1 |
| light accent: #b43b25 / #f7f5ef | 5.36:1 |
| dark ink: #eeeee3 / #1d211e | 13.95:1 |
| dark muted: #b1b8aa / #1d211e | 8:1 |
| dark accent: #f0a18c / #1d211e | 7.9:1 |

Đây là phép tính trên cặp màu đặc, không chứng nhận toàn bộ trang/texture/hover/focus đã đạt accessibility.

## Dữ liệu và hình minh họa

- Cùng SiteProfile.name/headline/introduction/interests và selectedProjects; giữ thứ tự tuyển chọn, chỉ đọc Projects/Posts public với overrideAccess=false/draft=false.
- Giữ cả nhãn Mẫu trong title/headline/body và thông báo Preview. Cover có nhãn “Minh họa bố cục”, chưa phải ảnh sản phẩm/kết quả thật.
- Ba cover và hình sổ tay do Codex viết SVG nguyên gốc, decorative để không lặp tên dự án cho trình đọc màn hình. Không dùng ảnh/logo/font/code/khách hàng của nguồn.
- CTA/link mở các route thật đang có. Trang detail vẫn là template hiện hành; các bản này mới thử home composition, chưa nhận toàn site đã redesign.
- Không ghi seed, schema, auth hoặc owner; chưa thêm model cover/media/upload/provider.

## Dùng bản thử

Chuyển A/B bằng menu so sánh ở đầu trang. Link “Giao diện hiện tại” quay về baseline source đang giữ; đây là đối chiếu cấu trúc, chưa phải bộ screenshot baseline T01. Xem lần lượt hero → dự án → ghi chép → giới thiệu/kết nối; thử cùng thiết bị/theme để đánh giá khác biệt.

Các route /thu-nghiem/studio và /thu-nghiem/notebook được giới hạn bằng server VERCEL_ENV=preview; giá trị khác hoặc direction không hỗ trợ phải 404. Chúng dùng quyền xem deployment Vercel hiện có, không tạo share token hoặc thay protection. Không có nút kích hoạt thiết kế/ghi cấu hình giả.

## Căn cứ nghiên cứu và điều còn mở

[Đối chiếu nguồn](../02-research/visual-reference-review-20261125.md) giữ nguồn công khai/CSS/case và giới hạn. Lát thử chỉ dùng hero/work/nhịp đọc/chi tiết giấy; không đưa resize squash, custom cursor, magnetic button, chuyển cảnh toàn site hoặc thư viện mới vào nền.

Môi trường local mất kết nối khi bắt đầu kiểm browser; tiếp tục source/CI/build Preview. Không có screenshot/hover/touch/keyboard/zoom/reduced-motion thực, không nhận T01/T02/T03 hoàn tất hoặc visual tốt hơn qua HTTP. Phần source read-only và Production-child 404 được kiểm riêng theo [delivery register](../05-agile/delivery-register.md).

Sơn đã chọn Studio và phản hồi bản ban đầu quá lạnh/tĩnh. Homepage đã chuyển sang [Studio có artwork và motion](studio-motion-20261125.md); không hỏi lại A/B. Vẫn cần kiểm trực tiếp mobile/phím/performance và cổng ra mắt.
