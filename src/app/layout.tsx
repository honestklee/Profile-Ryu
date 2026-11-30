import type { Metadata } from "next";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";
import ContactBubble from "@/components/ContactBubble";

export const metadata: Metadata = {
  metadataBase: new URL("https://honestklee.github.io"),
  title: {
    default: "Rizky Ryu Aditya Putra | RRAP",
    template: "%s | RRAP",
  },
  description:
    "Portfolio of Rizky Ryu Aditya Putra (RRAP), an Information Technology student and software engineer specializing in Artificial Intelligence.",
  keywords: [
    "Rizky Ryu Aditya Putra",
    "RRAP",
    "Portfolio",
    "Software Engineer",
    "Artificial Intelligence",
  ],
  authors: [{ name: "Rizky Ryu Aditya Putra" }],
  creator: "Rizky Ryu Aditya Putra",
  openGraph: {
    title: "Rizky Ryu Aditya Putra | RRAP",
    description:
      "Software engineer, AI enthusiast, and creative designer.",
    type: "website",
  },
  icons: {
    icon: "/favicon.png",
    shortcut: "/favicon.png",
    apple: "/favicon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="min-h-screen" suppressHydrationWarning>
        <ThemeProvider>
          {children}
          <ContactBubble />
        </ThemeProvider>
      </body>
    </html>
  );
}
