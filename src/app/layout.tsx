import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import Providers from "@/components/layout/Providers";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Banaras Hindu University | BHU",
    template: "%s | Banaras Hindu University",
  },
  description: "Official portal of Banaras Hindu University (BHU), Varanasi. Established in 1916 by Pandit Madan Mohan Malaviya. One of the largest residential universities in Asia.",
  keywords: ["BHU", "Banaras Hindu University", "Varanasi", "University", "Education", "IIT-BHU", "IMS-BHU", "Admissions", "Research"],
  metadataBase: new URL("https://bhu.ac.in"),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Banaras Hindu University | BHU",
    description: "Official portal of Banaras Hindu University, Varanasi.",
    url: "https://bhu.ac.in",
    siteName: "Banaras Hindu University",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Banaras Hindu University | BHU",
    description: "Official portal of Banaras Hindu University, Varanasi.",
    creator: "@bhupro",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} ${playfair.variable} font-sans antialiased min-h-screen flex flex-col`}>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
