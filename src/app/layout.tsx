import type { Metadata } from "next";
import "@fontsource-variable/dm-sans";
import "./globals.css";
import SiteHeader from "./site-header";

export const metadata: Metadata = {
  title: "NoUploadPDF | Free PDF tools",
  description: "A free PDF toolbox built for your browser. Your files never leave your computer.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body>
        <SiteHeader />
        {children}
      </body>
    </html>
  );
}
