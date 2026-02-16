import type { Metadata } from "next";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Zamek.ai — The AI Operating System for Service Businesses",
    template: "%s | Zamek.ai",
  },
  description:
    "Automate intake, scheduling, dispatch, CRM sync, and customer communication with AI-powered workflow orchestration built for service businesses.",
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_APP_URL || "https://zamek.ai"
  ),
  openGraph: {
    type: "website",
    siteName: "Zamek.ai",
    title: "Zamek.ai — The AI Operating System for Service Businesses",
    description:
      "Automate intake, scheduling, dispatch, CRM sync, and customer communication with AI-powered workflow orchestration.",
  },
  twitter: {
    card: "summary_large_image",
  },
  icons: { icon: "/favicon.ico" },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="flex min-h-screen flex-col">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
