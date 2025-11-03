import Link from "next/link";

import "./app.css";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <nav>
          <Link href="/">Home</Link>
          <Link href="/search">Search</Link>
        </nav>

        {children}
      </body>
    </html>
  );
}
