import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: {
    default: "Harvest Group Ltd. | Building Sustainable Businesses in West Africa",
    template: "%s | Harvest Group Ltd.",
  },
  description:
    "Harvest Group Ltd. is a diversified Ghanaian holding company in agriculture, food processing, bakery, electrical solutions, and retail distribution.",
  keywords: ["Harvest Group", "Ghana", "West Africa", "holding company", "agriculture", "food", "energy"],
  authors: [{ name: "Harvest Group Ltd." }],
  openGraph: {
    type: "website",
    locale: "en_GH",
    siteName: "Harvest Group Ltd.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
