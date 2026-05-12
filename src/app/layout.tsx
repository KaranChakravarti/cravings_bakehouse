
import type { Metadata } from 'next';
import './globals.css';
import { Navbar } from '@/components/layout/navbar';
import { Footer } from '@/components/layout/footer';
import { WhatsappButton } from '@/components/shared/whatsapp-button';
import { Toaster } from '@/components/ui/toaster';
import { ClerkProvider } from '@clerk/nextjs';

export const metadata: Metadata = {
  title: 'Cravings Bake House | Freshly Baked Happiness',
  description: 'Gourmet cakes, pastries, cupcakes and brownies in Hyderabad. Order custom cakes for weddings and birthdays.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <ClerkProvider>
      <html lang="en">
        <head>
          <link rel="preconnect" href="https://fonts.googleapis.com" />
          <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
          <link href="https://fonts.googleapis.com/css2?family=Belleza&display=swap" rel="stylesheet" />
          <link href="https://fonts.googleapis.com/css2?family=Alegreya:wght@400;500;700&display=swap" rel="stylesheet" />
        </head>
        <body className="font-body antialiased flex flex-col min-h-screen">
          <Navbar />
          <main className="flex-grow">{children}</main>
          <Footer />
          <WhatsappButton />
          <Toaster />
        </body>
      </html>
    </ClerkProvider>
  );
}
