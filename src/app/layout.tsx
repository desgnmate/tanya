import type { Metadata } from "next";
import "./globals.css";
import { Inter, JetBrains_Mono } from "next/font/google";
import localFont from "next/font/local";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Providers } from "@/components/providers";
import { SmoothScroll } from "@/components/SmoothScroll";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const jetbrainsMono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-mono" });

const cormorantGaramond = localFont({
    src: "../../font/Cormorant_Garamond/CormorantGaramond-SemiBold.ttf",
    variable: "--font-cormorant",
});

export const metadata: Metadata = {
    title: "Genesis Mansilongan",
    description: "Creative styling portfolio.",
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en" suppressHydrationWarning>
            <body className={`${inter.variable} ${cormorantGaramond.variable} ${jetbrainsMono.variable} font-sans`} suppressHydrationWarning>
                <Providers>
                    <SmoothScroll>
                        <div className="min-h-screen bg-[#0b0b0b] text-[#eaeaea] selection:bg-white/20">
                            <Navbar />
                            <main>{children}</main>
                            <Footer />
                        </div>
                    </SmoothScroll>
                </Providers>
            </body>
        </html>
    );
}
