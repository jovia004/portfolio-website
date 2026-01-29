import type { Metadata } from 'next';
import localFont from 'next/font/local';
import './globals.css';

const fredoka = localFont({
  src: '../../public/fonts/FredokaOne.ttf',
  variable: '--font-fredoka',
  display: 'swap',
});

const fira = localFont({
  src: '../../public/fonts/FiraCode.ttf',
  variable: '--font-fira',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'John Vianny - QA Lead Portfolio',
  description: 'QA Lead / QA Automation Engineer with 9+ years of hands-on experience in Software Testing and Quality Assurance.',
  keywords: ['QA Lead', 'QA Automation', 'Software Testing', 'Selenium', 'Playwright', 'Test Automation'],
  authors: [{ name: 'John Vianny' }],
  openGraph: {
    title: 'John Vianny - QA Lead Portfolio',
    description: 'QA Lead / QA Automation Engineer with 9+ years of experience',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${fredoka.variable} ${fira.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}
