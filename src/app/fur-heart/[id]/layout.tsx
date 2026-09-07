import type { Metadata } from 'next';
import { getProjectById } from '@/data/projects';

type Props = {
    params: Promise<{ id: string }>;
    children: React.ReactNode;
};

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
    const { id } = await params;
    const project = getProjectById(id);

    if (!project) {
        return {
            title: 'Story Not Found',
        };
    }

    return {
        title: `${project.title} — Fur Heart Collection`,
        description: project.description,
        openGraph: {
            title: `${project.title} | Fur Heart Project`,
            description: project.description,
            url: `https://tanyaewen.com/fur-heart/${project.id}`,
            images: [
                {
                    url: project.thumbnail,
                    alt: project.title,
                },
            ],
        },
    };
}

export default async function FurHeartDetailLayout({ children }: Props) {
    return <>{children}</>;
}
