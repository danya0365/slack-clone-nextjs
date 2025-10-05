import type { Metadata } from "next";
import { Kanit } from "next/font/google";
import "../public/styles/index.css";

const kanit = Kanit({
  weight: ["300", "400", "500", "600", "700"],
  subsets: ["latin", "thai"],
  variable: "--font-kanit",
});

export const metadata: Metadata = {
  title: "Slack",
  description: "Slack App - แชทกับเพื่อน",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="th">
      <body className={`${kanit.variable} font-kanit antialiased`}>{children}</body>
    </html>
  );
}
