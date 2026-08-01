import type { Metadata, Viewport } from "next";
import "./globals.css";
import VisualEditsMessenger from "../visual-edits/VisualEditsMessenger";
import ErrorReporter from "@/components/ErrorReporter";
import Script from "next/script";

const title = "Umar Emergency Clinic & Diagnostic Centre, Gopalganj";
const description =
  "Umar Emergency Clinic & Diagnostic Centre, Gopalganj — 24×7 emergency care with ICU, NICU, ventilator, ambulance, general surgery and maternity services. Call +91 90068 84451.";

export const metadata: Metadata = {
  title,
  description,
  keywords: [
    "Umar Emergency Clinic",
    "Gopalganj hospital",
    "24x7 emergency Gopalganj",
    "ICU NICU Gopalganj",
    "ambulance Gopalganj",
    "Dr. R. Alam",
    "Dr. R. N. Mishra",
  ],
  icons: {
    icon: "/favicon.ico",
  },
  metadataBase: new URL("https://umaremergencyclinic.com"),
  openGraph: {
    title,
    description,
    type: "website",
    locale: "en_IN",
    siteName: "Umar Emergency Clinic",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#2f56b5",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        <ErrorReporter />
        <Script
          src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/scripts//route-messenger.js"
          strategy="afterInteractive"
          data-target-origin="*"
          data-message-type="ROUTE_CHANGE"
          data-include-search-params="true"
          data-only-in-iframe="true"
          data-debug="true"
          data-custom-data='{"appName": "UmarEmergencyClinic", "version": "1.0.0", "greeting": "hi"}'
        />
        {children}
        <VisualEditsMessenger />
      </body>
    </html>
  );
}
