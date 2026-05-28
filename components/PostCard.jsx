import Link from 'next/link';
import Image from 'next/image';
import styles from './PostCard.module.css';

export default function PostCard({ slug, title, date, excerpt, coverImage }) {
  return (
    <article className={styles.card}>
      {coverImage && (
        <Link href={`/posts/${slug}`} className={styles.imageLink}>
          <div className={styles.imageWrapper}>
            <Image
              src={coverImage}
              alt={title}
              fill
              style={{ objectFit: 'cover' }}
              sizes="(max-width: 800px) 100vw, 800px"
            />
          </div>
        </Link>
      )}
      <div className={styles.body}>
        <time className={styles.date}>{date}</time>
        <h2 className={styles.title}>
          <Link href={`/posts/${slug}`}>{title}</Link>
        </h2>
        {excerpt && <p className={styles.excerpt}>{excerpt}</p>}
        <Link href={`/posts/${slug}`} className={styles.readMore}>
          続きを読む →
        </Link>
      </div>
    </article>
  );
}
