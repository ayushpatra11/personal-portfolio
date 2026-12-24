import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Ayush Patra | Software Engineer',
  description:
    'Ayush Patra is a Software Engineer at Canonical working on SDN, with a special focus on Kubernetes.',
  keywords: ['Ayush Patra', 'software engineer', 'networking', 'portfolio', 'Canonical', 'Kubernetes', 'SDN'],
  authors: [{ name: 'Ayush Patra' }],
  openGraph: {
    title: 'Ayush Patra | Software Engineer',
    description: 'Software Engineer working on SDN at Canonical.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    creator: '@ayushpatra11',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className="antialiased">{children}</body>
    </html>
  );
}
