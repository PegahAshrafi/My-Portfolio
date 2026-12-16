import { ThemeProvider } from "next-themes";
import type { Metadata } from "next";
import { Tajawal, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { LanguageProvider } from "@/provider/LanguageProvider";

// (body / sans)
const tajawal = Tajawal({
  subsets: ["arabic", "latin"], 
  weight: ["300", "400", "500", "700"], 
  variable: "--font-tajawal", 
  display: "swap",
});

const space_Grote = Space_Grotesk({
  subsets: ["latin"],
  weight: ["400","500", "600", "700"],
  variable: "--font-space-grotesk",
  display: "swap",
});

export const metadata: Metadata = {
  title: "portfolio",
  description: "My portfolio",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" dir="ltr" suppressHydrationWarning>
      <body
        className={`${tajawal.variable} ${space_Grote.variable} font-sans antialiased`}
      >
        <LanguageProvider>
          <ThemeProvider
            attribute="class"
            defaultTheme="light"
            enableSystem={false}
          >
            {children}
          </ThemeProvider>
        </LanguageProvider>
      </body>
    </html>
  );
}
