import type { Metadata, Viewport } from "next";
import "./globals.css";
import TopBanner from "@/components/layout/top-banner";
import Navbar from "@/components/layout/navbar";
import Footer from "@/components/layout/footer";
import WhatsAppButton from "@/components/ui/whatsapp-button";
import StructuredData from "@/components/seo/structured-data";
import { SITE_NAME, SITE_URL, defaultOgImage } from "@/lib/seo";

const googleSiteVerification =
  process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION?.trim();

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "M Design Studio | Ar. Mahesh Kumar Choudhary - Architecture & Interior Design Bihar",
    template: "%s | M Design Studio",
  },
  description:
    "Official Empaneled Architect of Patna & Madhubani Municipal Corporation. Award-winning Architectural Design, Interior Design, Structural Engineering, 3D Elevation & Walkthroughs, Cost Estimation, and Vastu Consulting in Patna, Madhubani, Darbhanga, Khajauli, Rajnagar, Bihar.",
  keywords: [
    "M Design Studio",
    "Ar. Mahesh Kumar Choudhary Architect",
    "Best Architect in Patna",
    "Best Architect in Madhubani",
    "Best Architect in Darbhanga",
    "Empaneled Architect Patna Municipal Corporation",
    "Empaneled Architect Madhubani Municipal Corporation",
    "Interior Design Bihar",
    "3D Visualisation Architecture Patna",
    "Vastu Consultant Bihar",
    "House Map Approval Patna",
    "Structural Engineer Bihar",
    "Rajnagar Architect",
    "Khajauli Architect",
  ],
  authors: [{ name: "Ar. Mahesh Kumar Choudhary", url: SITE_URL }],
  creator: SITE_NAME,
  publisher: SITE_NAME,
  formatDetection: {
    email: true,
    address: true,
    telephone: true,
  },
  // No site-wide canonical: each page sets its own self-referencing canonical.
  // A canonical of "/" here would tell Google every subpage duplicates the homepage.
  category: "Architecture & Interior Design",
  openGraph: {
    title: "M Design Studio | Ar. Mahesh Kumar Choudhary - Architecture & Interior Design",
    description:
      "Empaneled Architect of Patna & Madhubani Municipal Corporation. Premier Architectural, Interior & Structural Design Services in Bihar.",
    url: SITE_URL,
    siteName: SITE_NAME,
    images: [defaultOgImage],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "M Design Studio | Ar. Mahesh Kumar Choudhary - Architecture & Interior Design",
    description:
      "Empaneled Architect of Patna & Madhubani Municipal Corporation. Premium Architectural & Interior Design in Bihar.",
    images: [defaultOgImage.url],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  ...(googleSiteVerification
    ? { verification: { google: googleSiteVerification } }
    : {}),
  other: {
    "geo.region": "IN-BR",
    "geo.placename": "Madhubani, Patna, Bihar, India",
    "geo.position": "26.3534;86.0722",
    "ICBM": "26.3534, 86.0722",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#061224",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className="h-full antialiased"
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col bg-white text-[#0B192C] font-sans" suppressHydrationWarning>
        <StructuredData />
        <TopBanner />
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
        <WhatsAppButton />
      </body>
    </html>
  );
}
