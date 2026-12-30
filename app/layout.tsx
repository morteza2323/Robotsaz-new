import type { Metadata } from "next";
import "./globals.css";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { Providers } from "@/components/providers";

export const metadata: Metadata = {
  metadataBase:new URL('https://www.robotsaz.com'),
  title: {
    default: "ROBOTSAZ | Mechanism Design & Functional 3D Printing",
    template: "%s | ROBOTSAZ",
  },
  description:
    "Custom mechanism design, CAD modelling, functional 3D printing and rapid prototyping, backed by ROBOTSAZ robotics and industrial automation experience.",
  icons: { icon: "/site-logo.PNG" },
  openGraph: {
    title: "ROBOTSAZ | Mechanism Design & Functional 3D Printing",
    description:
      "Custom mechanism design, motion systems, functional 3D printing and rapid prototyping from CAD concept to working assembly.",

    url: "https://www.robotsaz.com",
    siteName: "ROBOTSAZ",

    images: [
      {
        url: "/og-image.PNG",
        width: 1200,
        height: 630,
        alt: "Robotsaz - Robotics and Engineering",
      },
    ],

    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <Providers>
          <SiteHeader />
          <main>{children}</main>
          <SiteFooter />
        </Providers>
      </body>
    </html>
  );
}
