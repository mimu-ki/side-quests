import Link from 'next/link';
import styles from './Header.module.css';

export default function Header({ siteTitle }) {
  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <Link href="/" className={styles.logo}>
          {siteTitle}
        </Link>
        <nav className={styles.nav}>
          <Link href="/">ホーム</Link>
        </nav>
      </div>
    </header>
  );
}
