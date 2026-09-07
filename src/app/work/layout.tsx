import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Selected Work & Photography Portfolio',
    description: 'Explore the photography portfolio of Tanya Ewen featuring personal branding, lifestyle, editorial, and intimate portrait collections.',
    openGraph: {
        title: 'Selected Work | Tanya Ewen Photographe',
        description: 'Explore personal branding, lifestyle, and portrait sessions by Tanya Ewen.',
        url: 'https://tanyaewen.com/work',
    },
};

export default function WorkLayout({ children }: { children: React.ReactNode }) {
    return <>{children}</>;
}
