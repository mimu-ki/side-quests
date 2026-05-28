import { Geist } from 'next/font/google';
import Header from '@/components/Header';
import './globals.css';

const geist = Geist({ subsets: ['latin'], variable: '--font-geist' });

const SITE_TITLE = 'My Blog';

export const metadata = {
  title: {
    default: SITE_TITLE,
    template: `%s | ${SITE_TITLE}`,
  },
  description: '日々の出来事や旅行記を綴るブログです。',
};

export default function RootLayout({ children }) {
  return (
    <html lang="ja" className={geist.variable}>
      <body>
        <Header siteTitle={SITE_TITLE} />
        <main className="container">{children}</main>
        <footer className="footer">
          <p>© 2026 {SITE_TITLE}</p>
        </footer>
      </body>
    </html>
  );
}
