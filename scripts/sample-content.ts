export const SAMPLE_CONTENT_VERSION = 'preview-samples-v1';

export const sampleProjects = [
  {
    title: 'Mẫu — Không gian ghi chép',
    slug: 'mau-khong-gian-ghi-chep',
    summary: 'Một case study minh họa về việc biến các ghi chú rời rạc thành một nơi đọc và khám phá có chủ đích.',
    projectState: 'Dự án mẫu · Minh họa bố cục',
    contribution: 'Vai trò mẫu: làm rõ hành trình đọc, tổ chức nội dung và phát triển giao diện web.',
    html: '<p><strong>Dự án hư cấu để xem bố cục, không phải thành tích của Sơn.</strong></p>' +
      '<h2>Bối cảnh</h2><p>Một người thích ghi chép có nhiều ý tưởng nhưng chưa có một nơi thống nhất để chia sẻ. Người mới cần hiểu nên đọc gì trước; người quay lại cần tìm được điều mình quan tâm.</p>' +
      '<h2>Bài toán cần giải quyết</h2><p>Thiết kế một lối vào ngắn gọn cho bài mới, ghi chú nổi bật và những chủ đề đang khám phá. Trang đọc cần yên tĩnh hơn trang trưng bày.</p>' +
      '<h2>Cách tiếp cận mẫu</h2><ul><li>Chia nội dung thành bản xem nhanh và phần đọc sâu.</li><li>Đặt tiêu đề, tóm tắt và đường đọc tiếp rõ ràng.</li><li>Kiểm tra bố cục với bài ngắn, bài dài và màn hình hẹp.</li></ul>' +
      '<h2>Đầu ra và giới hạn</h2><p>Khung case study dùng để đặt ảnh, quyết định thiết kế và bằng chứng thật về sau. Chưa có người dùng, khách hàng hoặc số đo kết quả được xác nhận.</p>',
  },
  {
    title: 'Mẫu — Bảng điều hành công việc',
    slug: 'mau-bang-dieu-hanh-cong-viec',
    summary: 'Tình huống giả định về một bảng điều hành giúp người dùng nhận ra việc quan trọng và hiểu trạng thái xử lý.',
    projectState: 'Dự án mẫu · Tình huống giả định',
    contribution: 'Vai trò mẫu: mô tả luồng công việc, xác định trạng thái và dựng trải nghiệm danh sách–chi tiết.',
    html: '<p><strong>Case study mẫu; các tình huống dưới đây là giả định.</strong></p>' +
      '<h2>Bối cảnh</h2><p>Một nhóm nhỏ theo dõi công việc ở nhiều nơi. Danh sách dài khiến người dùng khó phân biệt việc cần làm ngay với việc đang chờ người khác.</p>' +
      '<h2>Quyết định cần trình bày</h2><p>Ưu tiên thông tin quyết định hành động tiếp theo: tên việc, trạng thái, người liên quan và nguyên nhân đang chờ. Mỗi trạng thái phải có lời giải thích dễ hiểu.</p>' +
      '<h2>Luồng mẫu</h2><ol><li>Nhìn tổng quan và chọn nhóm công việc.</li><li>Mở một mục để đọc bối cảnh, tiến trình và ghi chú.</li><li>Thực hiện hành động rồi nhận phản hồi đúng trạng thái.</li></ol>' +
      '<h2>Điều cần kiểm chứng</h2><p>Trong dự án thật, phần này sẽ chứa phản hồi người dùng, lỗi quan sát được và thay đổi sau thử nghiệm. Không dùng số liệu giả để kết luận thiết kế hiệu quả.</p>',
  },
  {
    title: 'Mẫu — Danh mục sản phẩm',
    slug: 'mau-danh-muc-san-pham',
    summary: 'Ví dụ nội dung cho một case study thiên về dữ liệu: tổ chức sản phẩm, lựa chọn thuộc tính và giải thích quyết định.',
    projectState: 'Dự án mẫu · Khung kể chuyện kỹ thuật',
    contribution: 'Vai trò mẫu: phân tích dữ liệu, làm rõ lựa chọn hợp lệ và kết nối luồng giao diện với xử lý phía server.',
    html: '<p><strong>Nội dung minh họa, không phải mô tả một dự án đã được nghiệm thu.</strong></p>' +
      '<h2>Bối cảnh</h2><p>Một danh mục có nhiều biến thể cần giúp người dùng chọn đúng tổ hợp và hiểu thông tin mình đang xem. Bản ghi dữ liệu và cách hiển thị phải thống nhất.</p>' +
      '<h2>Phần đóng góp cần làm rõ</h2><p>Khung này dành cho việc ghi phần mình thực hiện, phần cộng tác và các giới hạn. Khi thay bằng dự án thật, mỗi tuyên bố nên có mã nguồn, demo hoặc tài liệu có thể đối chiếu.</p>' +
      '<h2>Cách trình bày quyết định</h2><ul><li>Nêu vấn đề và điều kiện đầu vào.</li><li>Giải thích phương án đã chọn cùng đánh đổi.</li><li>Minh họa hành trình người dùng bằng dữ liệu có nhãn.</li></ul>' +
      '<h2>Nhìn lại</h2><p>Thay đoạn này bằng điều học được, phần chưa giải quyết và bước tiếp theo. Chưa có số lượng đơn hàng, doanh thu hoặc tỷ lệ cải thiện thật trong dữ liệu mẫu.</p>',
  },
];

export const samplePosts = [
  {
    title: 'Mẫu — Từ một ý tưởng đến bản chạy đầu tiên',
    slug: 'mau-tu-y-tuong-den-ban-chay-dau-tien',
    excerpt: 'Bài mẫu để thử nhịp đọc: bắt đầu bằng vấn đề, giới hạn phạm vi và làm một luồng nhỏ có thể kiểm chứng.',
    html: '<p><strong>Bài viết mẫu do AI soạn để thử giao diện; chưa phải bài viết của Sơn.</strong></p>' +
      '<h2>Bắt đầu từ điều cần giải quyết</h2><p>Một ý tưởng dễ hấp dẫn ở phần giao diện nhưng khó hơn ở câu hỏi: ai dùng, dùng vào lúc nào và sau thao tác họ nhận được gì? Viết rõ một tình huống thường giúp phạm vi bớt mơ hồ.</p>' +
      '<h2>Chọn một lát nhỏ có thể dùng</h2><p>Thay vì dựng toàn bộ màn hình cùng lúc, hãy chọn một hành trình có đầu vào, xử lý và kết quả. Một biểu mẫu lưu được dữ liệu thật giúp nhìn ra nhiều vấn đề hơn một bộ nút chỉ dùng để trình diễn.</p>' +
      '<ul><li>Mô tả thao tác và kết quả mong đợi.</li><li>Kiểm tra dữ liệu được lưu ở đâu.</li><li>Thử trường hợp thiếu dữ liệu và thao tác không có quyền.</li></ul>' +
      '<blockquote><p>Một bản chạy đầu tiên có ích khi nó giúp trả lời một câu hỏi cụ thể.</p></blockquote>' +
      '<h2>Giữ lại điều đã học</h2><p>Ghi ngắn lý do chọn phương án, điều chưa biết và phản hồi sau khi thử. Phần này có thể trở thành chất liệu cho một case study thật, thay vì chỉ lưu kết quả cuối cùng.</p>',
  },
  {
    title: 'Mẫu — Ghi lại một quyết định thiết kế',
    slug: 'mau-ghi-lai-mot-quyet-dinh-thiet-ke',
    excerpt: 'Một khung ghi chép mẫu gồm bối cảnh, các lựa chọn, đánh đổi và cách kiểm tra quyết định sau khi triển khai.',
    html: '<p><strong>Nội dung mẫu để kiểm trang đọc, không phải kinh nghiệm đã xác nhận của tác giả.</strong></p>' +
      '<h2>Bối cảnh trước khi chọn</h2><p>Một quyết định chỉ có ý nghĩa khi biết điều kiện lúc nó được đưa ra. Hãy ghi vấn đề, giới hạn và thông tin còn thiếu trước khi viết tên một công nghệ hoặc kiểu giao diện.</p>' +
      '<h2>Các lựa chọn</h2><p>Mô tả ngắn những phương án thực sự đã cân nhắc. Với mỗi phương án, chỉ ra phần được lợi và phần phải đánh đổi. Không cần một bảng chấm điểm nếu chưa có dữ liệu để chấm.</p>' +
      '<h2>Cách kiểm tra sau đó</h2><ol><li>Xác định hành vi cần quan sát.</li><li>Thử trên một bản chạy và dữ liệu có nhãn.</li><li>Ghi kết quả cùng giới hạn của phép thử.</li></ol>' +
      '<h2>Khi nào xem lại?</h2><p>Quyết định có thể cần đổi khi xuất hiện dữ liệu mới, nhu cầu khác hoặc một giới hạn đã trở thành vấn đề thực tế. Ghi điều kiện xem lại giúp tài liệu tiếp tục hữu ích.</p>',
  },
];

export const sampleProfile = {
  name: 'Sơn',
  headline: 'Hồ sơ mẫu · Xây dựng sản phẩm web và chia sẻ cách làm',
  introduction: 'Mẫu giới thiệu — Mình thích biến những ý tưởng còn rời rạc thành trải nghiệm web dễ hiểu, dễ dùng và có thể tiếp tục phát triển.',
  interests: [{ label: 'Thiết kế trải nghiệm' }, { label: 'Lập trình web' }, { label: 'Dữ liệu và hệ thống' }, { label: 'Ghi chép học tập' }],
  approvedLinks: [
    { label: 'Email mẫu — chưa phải kênh liên hệ thật', url: 'mailto:son@example.invalid' },
    { label: 'Hồ sơ mã nguồn mẫu — example.com', url: 'https://example.com/profile' },
    { label: 'Trang kết nối mẫu — example.com', url: 'https://example.com/contact' },
  ],
  html: '<p><strong>Đây là khung giới thiệu mẫu do AI soạn theo yêu cầu để xem bố cục. Nội dung cần được Sơn thay hoặc duyệt trước khi dùng như hồ sơ thật.</strong></p>' +
    '<h2>Một chút về mình</h2><p>Mình quan tâm đến cách một ý tưởng trở thành sản phẩm mà người khác hiểu và sử dụng được. Trong khung giới thiệu này, phần công việc và phần ghi chép được đặt cạnh nhau để thể hiện cả kết quả lẫn cách suy nghĩ.</p>' +
    '<h2>Mình đang tập trung vào đâu?</h2><p>Mình muốn kết nối giao diện, luồng dữ liệu và những thao tác thực tế thành một trải nghiệm nhất quán. Thay đoạn này bằng lĩnh vực, dạng công việc và mục tiêu hiện tại mà Sơn muốn công khai.</p>' +
    '<h2>Cách mình tiếp cận một vấn đề</h2><ol><li>Làm rõ người dùng, bối cảnh và kết quả cần đạt.</li><li>Chọn một luồng nhỏ để xây dựng và kiểm chứng.</li><li>Ghi lại quyết định, đánh đổi và phần còn mở.</li><li>Nhận phản hồi rồi chỉnh sửa có căn cứ.</li></ol>' +
    '<h2>Ngoài công việc</h2><p>Đây là chỗ dành cho sở thích, câu chuyện hoặc điều đang học thật sự của Sơn. Chưa có dữ kiện cá nhân nào được tự đưa vào phần này.</p>' +
    '<h2>Cùng trao đổi</h2><p>Thay các liên kết minh họa bằng kênh Sơn cho phép công khai. Các địa chỉ example.invalid và example.com hiện chỉ phục vụ xem giao diện, không phải kênh nhận liên hệ thật.</p>',
};
