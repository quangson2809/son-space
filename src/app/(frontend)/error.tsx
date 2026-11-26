'use client';
export default function ContentError({ reset }: { reset: () => void }) {
  return <main id="main-content" className="page"><section className="empty-state" role="alert"><p className="eyebrow">MỘT CHÚT GIÁN ĐOẠN</p>
    <h1>Chưa thể tải nội dung.</h1><p>Bạn có thể thử lại sau ít phút.</p><button onClick={reset}>Thử lại</button> <a href="/">Về trang chủ</a></section></main>;
}
