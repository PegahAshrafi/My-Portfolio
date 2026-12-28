import { ThemeProvider } from "next-themes";
import type { Metadata, Viewport } from "next";
import { Tajawal, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { LanguageProvider } from "@/provider/LanguageProvider";
import SWRegister from "@/components/SWRegister";
import InstallPwa from "@/common/installPwa";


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
export const viewport: Viewport = {
  themeColor: "#5b0f18",
  width: "device-width",
  initialScale: 1,
};
export const metadata: Metadata = {
  title: "Pegah Ashrafi — Portfolio",
  description: "پورتفولیوی شخصی پگاه اشرفی",
  manifest: "/manifest.json",
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "Pegah",
  },
  verification: {
    google: "Xge1ipH37LmjwMA_DYDEuMyIiP7cdQk3JoBP3z25hi0",
  },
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
        <SWRegister />
        <LanguageProvider>
          <ThemeProvider
            attribute="class"
            defaultTheme="system"
            enableSystem
            disableTransitionOnChange
          >
            {children}
            <InstallPwa />
          </ThemeProvider>
        </LanguageProvider>
      </body>
    </html>
  );
}
