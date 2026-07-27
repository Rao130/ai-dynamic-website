import type { Metadata } from "next";
import "./globals.css";
import { IndustryProvider } from "@/context/IndustryContext";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { WhatsAppButton } from "@/components/chrome/WhatsAppButton";
import { Chatbot } from "@/components/chrome/Chatbot";
import { CursorGlow } from "@/components/chrome/CursorGlow";
import { ScrollProgress } from "@/components/chrome/ScrollProgress";
import { SITE_URL, AGENCY_NAME } from "@/lib/seo";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${AGENCY_NAME} — One Website Platform, Every Industry`,
    template: `%s | ${AGENCY_NAME}`,
  },
  description:
    "Shapeshift Studio's dynamic multi-industry demo: pick any business type and watch the entire website transform instantly — logo, copy, colors, and layout, all driven by one platform.",
  robots: { index: true, follow: true },
  openGraph: {
    type: "website",
    siteName: AGENCY_NAME,
    title: `${AGENCY_NAME} — One Website Platform, Every Industry`,
    description:
      "Pick any business type and watch the entire website transform instantly.",
    url: SITE_URL,
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="min-h-screen antialiased">
        <IndustryProvider>
          <CursorGlow />
          <ScrollProgress />
          <Header />
          <main>{children}</main>
          <Footer />
          <WhatsAppButton />
          <Chatbot />
        </IndustryProvider>
      </body>
    </html>
  );
}
