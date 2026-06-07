import type { Metadata } from "next";
import { Halant } from "next/font/google";
import { Inter } from "next/font/google";
import "./globals.css";
import "@/lib/gsap-setup";
import { ServiceWrapper } from "@/components/ServiceWrapper";
import Tag from "@/tag/Tag";
import { getVisualEditScript } from "@/utils/visual-edit-script";
import { Raleway } from "next/font/google";



export const metadata: Metadata = {
  title: 'YOUNG MOS-TECH SERVICES LTD | Premium Engineering & Tech Solutions',
  description: 'Nigeria\'s leading provider of engineering, industrial equipment, solar, automation, and technology solutions. Expertise, reliability, and innovation for a smarter future.',
  keywords: ["engineering Nigeria, industrial equipment, electrical solutions, solar power Nigeria, automation systems, smart technology, bakery equipment, CCTV, real estate brokerage, Young Mos-Tech Services, industrial services, technical solutions"],
  openGraph: {
    "title": "YOUNG MOS-TECH SERVICES LTD | Premium Engineering & Tech Solutions",
    "description": "Nigeria's leading provider of engineering, industrial equipment, solar, automation, and technology solutions. Expertise, reliability, and innovation for a smarter future.",
    "url": "https://www.youngmostech.com",
    "siteName": "YOUNG MOS-TECH SERVICES LTD",
    "images": [
      {
        "url": "http://img.b2bpic.net/free-photo/solar-panel-plant-manager-checking-progress-done-by-programmer-close-up_482257-117879.jpg",
        "alt": "Industrial machinery and solar installations"
      }
    ],
    "type": "website"
  },
  twitter: {
    "card": "summary_large_image",
    "title": "YOUNG MOS-TECH SERVICES LTD | Premium Engineering & Tech Solutions",
    "description": "Nigeria's leading provider of engineering, industrial equipment, solar, automation, and technology solutions. Expertise, reliability, and innovation for a smarter future.",
    "images": [
      "http://img.b2bpic.net/free-photo/solar-panel-plant-manager-checking-progress-done-by-programmer-close-up_482257-117879.jpg"
    ]
  },
  robots: {
    "index": true,
    "follow": true
  },
};

const raleway = Raleway({
  variable: "--font-raleway",
  subsets: ["latin"],
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <ServiceWrapper>
        <body className={`${raleway.variable} antialiased`}>
          <Tag />
          {children}
          <script
              dangerouslySetInnerHTML={{
                  __html: `${getVisualEditScript()}`
              }}
          />
        </body>
      </ServiceWrapper>
    </html>
  );
}
