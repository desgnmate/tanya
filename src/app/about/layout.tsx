import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'About Tanya Ewen',
    description: 'Learn about Tanya Ewen, an Australian photographer with over 22 years of experience capturing honest, artful portraits across the Limestone Coast.',
    openGraph: {
        title: 'About Tanya Ewen | Portrait & Branding Photographer',
        description: 'Over 22 years of storytelling through natural light, portraiture, and honest human connection.',
        url: 'https://tanyaewen.com/about',
        images: ['/profile/tanya-portrait.jpg'],
    },
};

export default function AboutLayout({ children }: { children: React.ReactNode }) {
    return <>{children}</>;
}
