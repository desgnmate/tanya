import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'The Edit — Journal & Stories',
    description: 'The Edit by Tanya Ewen: An invitation-only editorial series celebrating the creative spirit, artists, makers, and innovators of the Limestone Coast.',
    openGraph: {
        title: 'The Edit — Journal | Tanya Ewen Photographe',
        description: 'Portraits and stories celebrating the creative spirit of the Limestone Coast and beyond.',
        url: 'https://tanyaewen.com/blog',
    },
};

export default function BlogLayout({ children }: { children: React.ReactNode }) {
    return <>{children}</>;
}
