import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Project 1788027284110',
  description: 'A clean, minimalist single-page website with essential sections for a modern digital presence.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-white text-gray-900" style={{ backgroundColor: '#FAFAFA' }}>
        {children}
      </body>
    </html>
  );
}
