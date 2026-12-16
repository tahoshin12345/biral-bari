import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Biral Bari | Loving cat boarding in Dhaka",
  description:
    "Find verified cat sitters in Dhaka. Loving home stays, daily photo updates, and trusted care while you travel.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
