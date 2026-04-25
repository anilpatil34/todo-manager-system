import './globals.css';

export const metadata = {
  title: 'Todo Manager — Stay Organized',
  description: 'A modern, full-stack todo management application built with Next.js and Django.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <div className="animated-bg" />
        <main style={{ position: 'relative', zIndex: 1 }}>
          {children}
        </main>
      </body>
    </html>
  );
}
