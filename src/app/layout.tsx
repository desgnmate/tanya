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
    weight: ["300", "400", "500", "600"],
    display: "swap",
});

const playfair = Playfair_Display({ 
    subsets: ["latin"], 
    variable: "--font-playfair",
    weight: ["400", "500", "600", "700"],
    display: "swap",
});

const jetbrainsMono = JetBrains_Mono({ 
    subsets: ["latin"], 
    variable: "--font-mono",
    display: "swap",
});

export const metadata: Metadata = {
    metadataBase: new URL('https://tanyaewen.com'),
    title: {
        default: "Tanya Ewen Photographe | Portrait and Branding Photography",
        template: "%s | Tanya Ewen Photographe",
    },
    description: "Honest portrait, personal branding, family and lifestyle photography by Tanya Ewen across the Limestone Coast and beyond. View the portfolio and enquire about a shoot.",
    icons: {
        icon: '/favicon.png',
        apple: '/favicon.png',
    },
    openGraph: {
        title: "Tanya Ewen Photographe | Portrait and Branding Photography",
        description: "Photographs with feeling, made for real life and real work. Portrait, personal branding, family and lifestyle photography by Tanya Ewen.",
        url: 'https://tanyaewen.com',
        siteName: 'Tanya Ewen Photographe',
        images: [
            {
                url: '/projects/personal-branding/branding-8/0T0A6896-2-2.jpg',
                width: 1200,
                height: 800,
                alt: 'Tanya Ewen Photography Portfolio',
            },
        ],
        locale: 'en_AU',
        type: 'website',
    },
    twitter: {
        card: 'summary_large_image',
        title: "Tanya Ewen Photographe | Portrait and Branding Photography",
        description: "Photographs with feeling, made for real life and real work. Guided portrait, branding, and lifestyle photography.",
        images: ['/projects/personal-branding/branding-8/0T0A6896-2-2.jpg'],
    },
    robots: {
        index: true,
        follow: true,
        googleBot: {
            index: true,
            follow: true,
            'max-video-preview': -1,
            'max-image-preview': 'large',
            'max-snippet': -1,
        },
    },
};

const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    name: 'Tanya Ewen Photographe',
    description: 'Portrait, personal branding, family, and lifestyle photography.',
    image: 'https://tanyaewen.com/profile/tanya-portrait.jpg',
    '@id': 'https://tanyaewen.com',
    url: 'https://tanyaewen.com',
    priceRange: '$$',
    address: {
        '@type': 'PostalAddress',
        addressRegion: 'Limestone Coast',
        addressCountry: 'AU',
    },
    sameAs: [
        'https://www.instagram.com/tanyaewenphotographe',
        'https://www.facebook.com/tanyaewenphotographe',
    ],
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en" suppressHydrationWarning>
            <head>
                <title>Tanya Ewen Photographe | Portrait and Branding Photography</title>
                <meta name="description" content="Honest portrait, personal branding, family and lifestyle photography by Tanya Ewen across the Limestone Coast and beyond." />
                <meta property="og:title" content="Tanya Ewen Photographe" />
                <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
                />
            </head>

            <body className={`${outfit.variable} ${playfair.variable} ${jetbrainsMono.variable} font-sans`} suppressHydrationWarning>
                <LoadingScreen />
                <Providers>
                    <SmoothScroll>
                        <div className="min-h-screen bg-background text-foreground">
                            <a 
                                href="#main-content" 
                                className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:bg-background focus:text-foreground focus:border focus:border-border focus:shadow-lg focus:rounded-md transition-all"
                            >
                                Skip to main content
                            </a>
                            <Navbar />
                            <main id="main-content">{children}</main>
                            <Footer />
                        </div>
                    </SmoothScroll>
                </Providers>
            </body>
        </html>
    );
}
