import { getSortedPostsData } from '@/lib/posts';
import PostCard from '@/components/PostCard';

export const metadata = {
  title: 'ホーム',
};

export default function Home() {
  const posts = getSortedPostsData();

  return (
    <>
      <h1 className="pageTitle">最新の記事</h1>
      <div className="grid">
        {posts.map((post) => (
          <PostCard key={post.slug} {...post} />
        ))}
      </div>
    </>
  );
}
