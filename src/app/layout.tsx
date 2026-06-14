import type { Metadata } from "next";
import "./globals.css";
import { Outfit, Playfair_Display, JetBrains_Mono } from "next/font/google";
import { Providers } from "@/components/providers";
import { SmoothScroll } from "@/components/SmoothScroll";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import LoadingScreen from "@/components/LoadingScreen";

const outfit = Outfit({ 
    subsets: ["latin"], 
    variable: "--font-outfit",
    weight: ["300", "400", "500", "600"]
});

const playfair = Playfair_Display({ 
    subsets: ["latin"], 
    variable: "--font-playfair",
    weight: ["400", "500", "600", "700"]
});

const jetbrainsMono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-mono" });

export const metadata: Metadata = {
    title: "Tanya Ewen",
    description: "Photography and visual storytelling portfolio.",
    icons: {
        icon: '/favicon.png',
    },
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en" suppressHydrationWarning>
            <body className={`${outfit.variable} ${playfair.variable} ${jetbrainsMono.variable} font-sans`} suppressHydrationWarning>
                <LoadingScreen />
                <Providers>
                    <SmoothScroll>
                        <div className="min-h-screen bg-background text-foreground">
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
