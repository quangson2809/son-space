# Phân tích tác động: ba không gian nội dung — 26/11/2026

Trạng thái: **Proposed design, chưa triển khai hoặc được Sơn chốt thiết kế.** Yêu cầu lần này là đánh giá phạm vi sửa, chưa phải giao thay schema/giao diện. Phân tích dựa trên source chuẩn quangson2809/son-space, nhánh feature/pw15-payload-spike, head **920ff8ca80a221dc975510576cbf5ef7c7eb1362**, runtime **daf9887060051629964ab61dca838e513d6e551c**. Các tệp CMS/reader/route và shell đọc trong workspace đã đối chiếu blob SHA với GitHub; StudioHome đọc trực tiếp đúng head. Không suy hiện trạng từ prototype hoặc tên commit.

## Outcome Sơn vừa nêu

Khách có thể tiếp cận Sơn qua ba không gian: phát triển phần mềm; quản trị rủi ro tài chính; phát triển con người. Mỗi không gian có giới thiệu phù hợp, dự án và bài viết liên quan. Giữ chất lượng tổng thể của bản giao diện hiện tại. Không tự suy thêm thành tích, chứng chỉ, dịch vụ hoặc dự án cho những lĩnh vực chưa có nội dung được phép công khai.

## Kết luận từ source hiện tại

- [Posts](../../src/collections/Posts.ts) có title/slug/excerpt/body và trường publication; [Projects](../../src/collections/Projects.ts) có title/slug/summary/projectState/contribution/body/evidence. Cả hai chưa có trường phân loại không gian/lĩnh vực.
- [SiteProfile](../../src/globals/SiteProfile.ts) có một introduction/body, danh sách interests chỉ có label và selectedProjects chung. Interests hiện là nội dung giới thiệu, chưa là phân loại gắn với bài/dự án.
- [Home](../../src/app/%28frontend%29/page.tsx) đọc ba bài mới nhất và tối đa ba dự án theo lựa chọn chung. [Reader bài](../../src/content/read-post.ts) chỉ lọc từ khóa; [reader dự án](../../src/content/read-site.ts) chỉ lọc ID khi có, chưa lọc lĩnh vực. Quyền published/draft đang được xử lý ở server.
- [Danh sách bài](../../src/app/%28frontend%29/bai-viet/page.tsx), [dự án](../../src/app/%28frontend%29/du-an/page.tsx), component liên kết/phân trang, header/sidebar và nhãn curtain đều dùng đường chung. Không thể tạo luồng tách biệt bền vững chỉ bằng đổi màu hoặc thêm ba nút.
- Hộp thư đã có topic software/financial-risk/connection. Connection là trò chuyện/kết nối; không mặc định đồng nghĩa với phát triển con người.

Với mục tiêu Sơn tự biên tập lâu dài, cần sửa **CMS + dữ liệu + truy vấn server + giao diện**. Mức thay đổi **vừa**, là mở rộng cấu trúc nội dung và điều hướng; không cần thay framework, CMS, DB provider hoặc tách ba ứng dụng.

## Phương án đề xuất

Trang chủ vẫn là hồ sơ chung, có ba lối vào rõ ràng sau hero. Mỗi không gian có URL truy cập trực tiếp, phần giới thiệu riêng, dự án, bài viết và lối kết nối. Người đọc đổi không gian chủ động; không cần ép chọn ở một màn chặn trước website.

Dùng chung layout/renderer/card/font và hệ chuyển động. Từng không gian thay nội dung, phần nhấn và thứ tự nội dung; không nhân bản ba bộ source. Một bài hoặc dự án vẫn chỉ có một bản ghi và URL chi tiết chuẩn; danh sách của nhiều không gian có thể dẫn tới cùng bản ghi nếu quan hệ nhiều không gian được chốt.

CMS giữ Posts/Projects hiện có, bổ sung chọn Không gian và bộ lọc/cột quản trị để Sơn dễ kiểm. Đề xuất thêm một mục quản lý Không gian gồm ba bản ghi: tên, mã URL ổn định, giới thiệu ngắn và nội dung giới thiệu. Đây là đề xuất phục vụ tự biên tập; không tự làm page builder, taxonomy nhiều tầng hoặc ba kho bài độc lập. Nếu chỉ cần phân loại và phần giới thiệu cố định trong code, có thể bỏ mục quản lý Không gian; vẫn cần trường phân loại trên Posts/Projects.

## Phạm vi sửa và mức tác động

| Phần | Sửa cần thiết | Mức |
|---|---|---|
| Trang chủ | Ba lối vào và mô tả đúng đối tượng; giữ hero và hệ visual đang dùng | Vừa |
| Trang không gian | Template dùng chung, dữ liệu giới thiệu và hai danh sách liên quan; trạng thái chưa có nội dung | Vừa |
| CMS bài/dự án | Trường Không gian, nhãn/bộ lọc quản trị, kiểm dữ liệu theo draft/publish | Nhỏ–vừa |
| Nội dung từng không gian | Mục quản lý giới thiệu riêng nếu chọn tự biên tập trong CMS | Vừa, tùy chọn thiết kế |
| Dữ liệu/kiểu sinh | Native migration additive cho schema và versions/quan hệ tương ứng; cập nhật payload-types | Vừa |
| Truy vấn server | Kết hợp lọc không gian với published, từ khóa, lựa chọn nổi bật và phân trang trước khi lấy dữ liệu; tổng số đúng bộ lọc | Vừa |
| Điều hướng | Header/sidebar, link trong card, tìm kiếm, phân trang, đường quay lại và nhãn curtain giữ đúng ngữ cảnh | Vừa |
| Chi tiết/metadata | Tái sử dụng trang chi tiết; thể hiện thuộc không gian nào; canonical nhất quán, không tạo ba bản nội dung trùng | Nhỏ–vừa |
| Liên hệ | Có thể chọn trước chủ đề phù hợp, người gửi vẫn đổi được; đổi taxonomy hộp thư chỉ nếu chốt thêm yêu cầu | Tùy chọn |
| Nội dung cũ | Rà soát gán lĩnh vực và chọn nội dung công khai; không phân loại bằng tiêu đề một cách tự động | Cần Sơn review |

Không có căn cứ để quy ra phần trăm viết lại hoặc cam kết số ngày ở bước đánh giá này. Hai yếu tố ảnh hưởng phạm vi lớn nhất là quan hệ một/nhiều không gian và độ riêng của nội dung/bố cục mỗi không gian.

## Chuyển dữ liệu và thực hiện

1. Chốt quan hệ bài/dự án thuộc một hay nhiều không gian, tên/URL và phần nào Sơn muốn tự biên tập. Đề xuất cho phép chọn nhiều không gian để nội dung giao thoa không phải sao chép. Đây là đề xuất chưa chốt.
2. Tạo migration bổ sung theo schema CMS đã review và phương án sao lưu/phục hồi phù hợp. Đối chiếu cả bảng phiên bản/quan hệ và RLS/revoke theo mô hình đang dùng. Không reset, không bootstrap owner hoặc chạy lại seeder.
3. Giai đoạn chuyển tiếp để nội dung chưa phân loại tiếp tục tồn tại trong danh sách chung, chưa tự đưa vào không gian cụ thể. Giữ ID/slug/body và trạng thái công khai/nháp; không tự publish working copy để gán lĩnh vực. FIDO là ứng viên rõ cho phần mềm từ hồ sơ đã xác nhận; bài “Sinh viên ” cần đọc/review trước gán, không suy chỉ từ tiêu đề.
4. Tích hợp một không gian trước qua CMS → lưu/mở lại → preview/publish → danh sách/tìm kiếm/chi tiết. Sau đó dùng cùng template cho hai không gian còn lại, thay nội dung và điểm nhấn có chủ đích.
5. Cập nhật yêu cầu/thiết kế/contract và kiểm phần ảnh hưởng trong đợt triển khai; không tự kích hoạt Sprint hoặc công nhận các cổng ra mắt đã đạt.

## Phần phải kiểm khi triển khai

- Lưu/mở lại lựa chọn trong CMS, draft/preview/publish giữ phân loại của đúng phiên bản; sửa nháp không làm bản public chuyển không gian trước publish.
- Lọc ngay tại server; kết hợp tìm kiếm và phân trang giữ đúng không gian, không tải cả kho về client để lọc. Không gian chưa có bài/dự án có trạng thái rỗng thật, mã không hợp lệ trả kết quả đúng hợp đồng đã chốt.
- Link trực tiếp, chuyển không gian, Back/Forward và đường về từ chi tiết không đưa người đọc sang danh sách sai. Một nội dung xuất hiện ở nhiều không gian vẫn có một URL chuẩn.
- Guest không đọc được nháp/versions; migration và dữ liệu cũ giữ nguyên quyền. Kiểm header/sidebar/curtain ở route mới, mobile/bàn phím/reduced-motion và tốc độ trang chủ theo candidate.

Lượt này chỉ đọc/đối chiếu source và lập phân tích. **Không sửa code runtime, CMS/schema, dữ liệu hoặc deployment; không chạy test ứng dụng hay nhận đã có browser/UAT.** Nội dung V1 của ba không gian, quan hệ một/nhiều và URL còn cần chốt trước phần triển khai phụ thuộc.

## Cập nhật sau quyết định Sơn —26/11

Phần phân tích phía trên là snapshot trước triển khai. Sơn đã xác nhận một bài có thể thuộc nhiều không gian và giao “Tiến hành đi”; REQ-09/FR-15, UC-11/UI-08, PW-40/T-17 ghi phạm vi mới. Triển khai dùng Spaces native collection và relationship hasMany chung trên Posts/Projects; ba URL /khong-gian/phat-trien-phan-mem, /khong-gian/quan-tri-rui-ro-tai-chinh, /khong-gian/phat-trien-con-nguoi. Giới thiệu tự biên tập; danh sách chung vẫn có nội dung chưa phân loại; một nội dung giữ một canonical. Public query thiếu context đọc chung, context sai/lặp/chưa public trả404; chi tiết chỉ nhận context thuộc quan hệ published. Không đổi chủ đề hộp thư hoặc tự nhận phát triển con người là dịch vụ tư vấn.

Migration native additive đã được sinh/review tại source, chưa nhận đã chạy DB khi chưa có receipt. Chọn giữ trường cũ, chỉ backfill quan hệ với nội dung đã đọc, không tự publish nháp. Job schema/fixture tách khỏi web build. Delivery register sẽ giữ source/Preview/CI/native/HTTP và giới hạn trực tiếp; quyết định triển khai không thay duyệt nội dung V1 hoặc ra mắt Production.

## Bằng chứng triển khai

E-CONTENT-SPACES-20 trong [delivery register](../05-agile/delivery-register.md) và [receipt](../04-architecture/evidence/content-spaces-verification.json) giữ bản đã tích hợp: native migration và quan hệ nhiều không gian đã kiểm, web Preview READY/CI/HTTP PASS. Ghi chú “chưa triển khai/chưa chạy DB” phía trên thuộc snapshot trước kiểm chứng. Browser/UAT vẫn chưa được nhận đạt; quyết định nội dung V1 và ra mắt còn mở.
