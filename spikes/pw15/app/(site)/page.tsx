import { publicPosts } from '../../src/queries';
export const dynamic = 'force-dynamic';
export default async function Page() {
  const posts = await publicPosts();
  return <main><p className="eyebrow">PW-15 · Môi trường thử độc lập</p><h1>Bài viết mẫu</h1>
    <p>Dữ liệu có nhãn thử. Đây là lát kiểm chứng kỹ thuật.</p>
    <p><a href="/admin">Mở quản trị</a></p>
    {posts.docs.length ? <ul>{posts.docs.map(post => <li key={post.id}><a href={'/bai-viet/' + post.slug}>{post.title}</a></li>)}</ul> : <p>Chưa có bài thử công khai.</p>}
  </main>;
}
