import type { Metadata } from "next";
import { Geist, Geist_Mono, Inter } from "next/font/google";
import "../styles/globals.css"
import { LightToDarkProviders } from "@/providers/light-to-dark-provider";
import { Footer, MainNav } from "@/components";


const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "EduPlatform - Master New Skills",
  description: "The best platform to learn new skills and advance your career.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${ inter.className } min-h-screen flex flex-col bg-background text-foreground`}
      >
        <LightToDarkProviders>
          <MainNav />
          <main className="flex-1">{children}</main>
          <Footer />
        </LightToDarkProviders>
      </body>
    </html>
  );
}
