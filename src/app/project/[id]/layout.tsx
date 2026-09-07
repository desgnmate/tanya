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
            title: 'Project Not Found',
        };
    }

    return {
        title: `${project.title} — ${project.category}`,
        description: project.description,
        openGraph: {
            title: `${project.title} | Tanya Ewen Photographe`,
            description: project.description,
            url: `https://tanyaewen.com/project/${project.id}`,
            images: [
                {
                    url: project.thumbnail,
                    alt: project.title,
                },
            ],
        },
    };
}

export default async function ProjectDetailLayout({ children }: Props) {
    return <>{children}</>;
}
