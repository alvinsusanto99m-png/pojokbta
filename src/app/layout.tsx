
import type {Metadata} from 'next';
import './globals.css';
import {Navbar} from '@/components/layout/Navbar';
import {Toaster} from '@/components/ui/toaster';

export const metadata: Metadata = {
  title: 'Pojok BTA | Berita Terkini & Akurat',
  description: 'Portal berita modern dengan informasi terkini seputar politik, olahraga, teknologi, dan hiburan.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap" rel="stylesheet" />
      </head>
      <body className="font-body antialiased bg-background text-foreground min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-1">
          {children}
        </main>
        <footer className="border-t bg-card py-12 mt-12">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
              <div className="col-span-1 md:col-span-2">
                <h2 className="text-2xl font-bold text-primary mb-4">Pojok BTA</h2>
                <p className="text-muted-foreground max-w-sm">
                  Menyajikan berita pilihan dengan sudut pandang yang segar dan mendalam. 
                  Kepercayaan Anda adalah prioritas kami.
                </p>
              </div>
              <div>
                <h3 className="font-semibold mb-4">Kategori</h3>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>Politik</li>
                  <li>Olahraga</li>
                  <li>Teknologi</li>
                  <li>Ekonomi</li>
                </ul>
              </div>
              <div>
                <h3 className="font-semibold mb-4">Informasi</h3>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>Tentang Kami</li>
                  <li>Kontak</li>
                  <li>Kebijakan Privasi</li>
                  <li>Redaksi</li>
                </ul>
              </div>
            </div>
            <div className="border-t mt-12 pt-8 text-center text-sm text-muted-foreground">
              © {new Date().getFullYear()} Pojok BTA. All rights reserved.
            </div>
          </div>
        </footer>
        <Toaster />
      </body>
    </html>
  );
}
