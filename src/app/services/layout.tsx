import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Services & Creative Direction',
    description: 'Photography services by Tanya Ewen including personal branding, headshots, family & lifestyle photography, and editorial campaigns.',
    openGraph: {
        title: 'Services & Creative Direction | Tanya Ewen Photographe',
        description: 'Personal branding, lifestyle, and portrait photography services by Tanya Ewen.',
        url: 'https://tanyaewen.com/services',
    },
};

export default function ServicesLayout({ children }: { children: React.ReactNode }) {
    return <>{children}</>;
}
