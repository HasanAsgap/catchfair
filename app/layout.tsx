import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "CatchFair — Today's catch, fairly priced",
  description:
    "A daily-catch marketplace and transparent price reference for small-scale fishers. Fishers list today's catch, buyers reserve it, and everyone sees a fair price.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <header className="site">
          <div className="wrap">
            <Link className="brand" href="/">
              🎣 CatchFair
            </Link>
            <nav>
              <Link href="/">Today&apos;s catch</Link>
              <Link href="/prices">Price reference</Link>
              <Link href="/post">Post a catch</Link>
              <Link href="/about">How it works</Link>
            </nav>
          </div>
        </header>
        <main>{children}</main>
        <footer className="site">
          CatchFair — today&apos;s catch, fairly priced. Built for small-scale
          fishers in Lekok, Pasuruan, Indonesia. Demo data is fictional; real
          fishers replace it at launch.
        </footer>
      </body>
    </html>
  );
}
