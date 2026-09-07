import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Fur Heart — Regional Animal Portrait Project',
    description: 'Fur Heart is a curated regional portrait project by Tanya Ewen honouring the bond between people and their animals across the Limestone Coast.',
    openGraph: {
        title: 'Fur Heart | Tanya Ewen Photographe',
        description: 'A curated regional portrait project celebrating the bond between people and their animals.',
        url: 'https://tanyaewen.com/fur-heart',
    },
};

export default function FurHeartLayout({ children }: { children: React.ReactNode }) {
    return <>{children}</>;
}
