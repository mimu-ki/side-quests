import Image from 'next/image';
import Link from 'next/link';
import { getPostData, getAllPostSlugs } from '@/lib/posts';
import { notFound } from 'next/navigation';

export async function generateStaticParams() {
  return getAllPostSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  try {
    const post = await getPostData(slug);
    return { title: post.title, description: post.excerpt };
  } catch {
    return { title: '記事が見つかりません' };
  }
}

export default async function PostPage({ params }) {
  const { slug } = await params;
  let post;
  try {
    post = await getPostData(slug);
  } catch {
    notFound();
  }

  return (
    <article>
      <header className="postHeader">
        <p className="postMeta">{post.date}</p>
        <h1 className="postTitle">{post.title}</h1>
      </header>

      {post.coverImage && (
        <div className="coverImage">
          <Image
            src={post.coverImage}
            alt={post.title}
            fill
            style={{ objectFit: 'cover' }}
            priority
          />
        </div>
      )}

      <div
        className="postContent"
        dangerouslySetInnerHTML={{ __html: post.contentHtml }}
      />

      <Link href="/" className="backLink">
        ← 記事一覧に戻る
      </Link>
    </article>
  );
}
