import { Crimson_Pro } from "next/font/google";
import "./globals.css";

const crimsonPro = Crimson_Pro({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--font-crimson-pro",
});

export const metadata = {
  title: "AHB Weekly Planner",
  description: "Weekly planner for Autism Home Base programs",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={crimsonPro.variable}>
      <body>{children}</body>
    </html>
  );
}
