export const contactSettings = {
  limits: { name: 120, email: 254, organization: 160, message: 5000 },
  topics: [
    { value: 'software', label: 'Phát triển phần mềm' },
    { value: 'financial-risk', label: 'Quản trị rủi ro tài chính' },
    { value: 'connection', label: 'Trò chuyện và kết nối' },
  ],
  rate: { maximum: 3, windowMs: 10 * 60 * 1000 },
  form: {
    name: { label: 'Bạn tên là gì?', placeholder: 'Tên của bạn', required: 'Bạn cho mình biết tên nhé.' },
    email: { label: 'Mình có thể liên hệ qua email nào?', placeholder: 'ban@example.com', required: 'Bạn nhập một địa chỉ email hợp lệ nhé.' },
    organization: { label: 'Bạn đến từ đâu?', placeholder: 'Công ty, nhóm hoặc để trống' },
    topic: { label: 'Bạn muốn trao đổi điều gì?', placeholder: 'Chọn chủ đề', required: 'Bạn chọn một chủ đề nhé.' },
    message: { label: 'Kể mình nghe thêm một chút.', placeholder: 'Ý tưởng, bối cảnh hoặc điều bạn muốn chia sẻ…', required: 'Bạn viết thêm nội dung muốn trao đổi nhé.' },
    submit: 'Gửi lời nhắn', pending: 'Đang gửi…', note: 'Để lại email để mình có thể liên hệ lại với bạn.',
    successTitle: 'Mình đã nhận được lời nhắn.', success: 'Lời nhắn đã được lưu. Cảm ơn bạn đã bắt đầu cuộc trò chuyện này.',
    invalid: 'Bạn kiểm tra lại các mục được đánh dấu nhé.', failure: 'Chưa gửi được lời nhắn. Nội dung vẫn ở đây, bạn thử lại sau nhé.',
    rateLimited: 'Bạn đã gửi vài lời nhắn gần đây. Bạn chờ một chút rồi thử lại nhé.',
    expired: 'Phiên gửi này đã được sử dụng. Bạn tải lại trang trước khi gửi nội dung mới nhé.',
    tooLong: 'Nội dung hơi dài. Bạn rút gọn lại giúp mình nhé.',
  },
} as const;
