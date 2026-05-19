import type { Metadata } from "next";
import "./globals.css";
import { Footer } from "../components/Footer";
import { Navbar } from "../components/Navbar";
import { WhatsAppButton } from "../components/WhatsAppButton";

export const metadata: Metadata = {
  title: {
    default: "WiseOffice | Gestão inteligente para equipas B2B",
    template: "%s | WiseOffice",
  },
  description:
    "WiseOffice é a plataforma SaaS que centraliza processos, documentos e indicadores para equipas B2B exigentes.",
  icons: {
    icon: "/favicon.ico",
    apple: "/apple-touch-icon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt">
      <body
        suppressHydrationWarning
        className="min-h-screen bg-background text-dark antialiased"
      >
        <div className="flex min-h-screen flex-col">
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
        </div>
        <WhatsAppButton />
      </body>
    </html>
  );
}
