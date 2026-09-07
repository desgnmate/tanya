import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Book a Shoot & Enquiry',
    description: 'Start your photography enquiry with Tanya Ewen. Get in touch for personal branding, portraiture, family sessions, or creative editorial collaborations.',
    openGraph: {
        title: 'Book a Shoot | Tanya Ewen Photographe',
        description: 'Start your photography enquiry with Tanya Ewen across the Limestone Coast and beyond.',
        url: 'https://tanyaewen.com/contact',
    },
};

export default function ContactLayout({ children }: { children: React.ReactNode }) {
    return <>{children}</>;
}
