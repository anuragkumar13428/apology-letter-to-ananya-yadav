import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "A Little Apology for Ananya Yadav ❤️",
  description: "A heartfelt little apology dedicated to Ananya Yadav. Sometimes words fail, but a sincere apology can say what the heart feels.",
  openGraph: {
    title: "A Little Apology for Ananya Yadav ❤️",
    description: "A heartfelt little apology dedicated to Ananya Yadav.",
    type: "website",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
