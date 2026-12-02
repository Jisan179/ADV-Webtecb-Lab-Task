import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = {
  title: "AIUB Course Registration",
  description: "Course registration lab task",
};
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
