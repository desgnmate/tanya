import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import CinematicHero from '@/components/CinematicHero';
import Reveal from '@/components/Reveal';
import SocialLinks from '@/components/SocialLinks';
import { projects } from '@/data/projects';

const featuredIds = [
  'personal-branding-branding-file-1',
  'lifestyle-lifestyle-1',
  'personal-branding-branding-8',
  'lifestyle-abby-cupcakes',
];

const featuredProjects = featuredIds
  .map((id) => projects.find((project) => project.id === id))
  .filter((project): project is NonNullable<typeof project> => Boolean(project));

const services = [
  {
    title: 'Personal branding and headshots',
    description: 'Intentional portraits that help people recognise you and trust the work you do.',
  },
  {
    title: 'Portraits and womanhood',
    description: 'Warm, guided sessions made to feel relaxed, personal and honest.',
  },
  {
    title: 'Lifestyle and families',
    description: 'Natural photographs of the people, relationships and details that matter to you.',
  },
  {
    title: 'Content and food',
    description: 'Story-led photography for makers, hospitality, products and everyday brand moments.',
  },
];

const process = [
  {
    title: 'Tell me what you are planning',
    description: 'Share the kind of session you need, your preferred timing and what you want the images to achieve.',
  },
  {
    title: 'We shape the shoot together',
    description: 'We talk through location, clothing, mood and the small details so you arrive feeling prepared.',
  },
  {
    title: 'You are guided throughout',
    description: 'There is no pressure to know how to pose. Tanya keeps the experience calm, clear and natural.',
  },
];

export default function HomePage() {
  return (
    <div className="bg-[#f0f0f0] text-[#2a2a2a]">
      <CinematicHero />

      <section className="mx-auto max-w-[1800px] px-6 py-24 md:px-10 md:py-32 lg:px-16">
        <Reveal className="max-w-5xl">
          <h2 className="text-balance font-sans text-[clamp(2.8rem,6vw,6.8rem)] font-light leading-[0.88] tracking-[-0.055em]">
            Photographs with feeling, made for real life and real work.
          </h2>
        </Reveal>

        <div className="mt-20 grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-8">
          <Reveal className="lg:col-span-4">
            <p className="max-w-sm text-base leading-[1.45]">
              Tanya brings more than 22 years behind the camera to sessions that feel thoughtful, easy and true to the person in front of her.
            </p>
            <Link
              href="/services"
              className="mt-7 inline-flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.15em] transition-opacity hover:opacity-55 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2a2a2a]"
            >
              Explore services
              <ArrowRight size={15} strokeWidth={1.7} aria-hidden="true" />
            </Link>
          </Reveal>

          <div className="lg:col-span-7 lg:col-start-6">
            {services.map((service, index) => (
              <Reveal key={service.title} delay={index * 0.06}>
                <div className="grid grid-cols-1 gap-3 border-b border-[#2a2a2a]/35 py-7 md:grid-cols-[minmax(0,1fr)_minmax(16rem,0.8fr)] md:gap-8">
                  <h3 className="text-balance text-xl font-normal leading-[1.05] tracking-[-0.025em] md:text-2xl">
                    {service.title}
                  </h3>
                  <p className="max-w-md text-sm leading-[1.45] text-[#2a2a2a]/80">
                    {service.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1800px] px-6 py-24 md:px-10 md:py-32 lg:px-16">
        <Reveal>
          <div className="flex flex-col items-start gap-6 md:flex-row md:items-end md:justify-between">
            <h2 className="text-balance font-sans text-[clamp(2.8rem,5.2vw,6rem)] font-light leading-[0.9] tracking-[-0.05em]">
              Selected work
            </h2>
            <Link
              href="/work"
              className="inline-flex min-h-11 items-center gap-3 rounded-full bg-[#2a2a2a] px-5 text-[11px] font-medium uppercase tracking-[0.15em] text-[#fafafa] transition-colors duration-300 hover:bg-black focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2a2a2a] focus-visible:ring-offset-2 focus-visible:ring-offset-[#f0f0f0] active:scale-[0.98]"
            >
              View all work
              <ArrowRight size={15} strokeWidth={1.7} aria-hidden="true" />
            </Link>
          </div>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-x-7 gap-y-14 md:grid-cols-2">
          {featuredProjects.map((project, index) => (
            <Reveal key={project.id} delay={(index % 2) * 0.08}>
              <Link href="/work" className="group block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2a2a2a]">
                <div className={`relative overflow-hidden bg-[#d6d6d6] ${index % 3 === 1 ? 'aspect-[4/5]' : 'aspect-[5/6]'}`}>
                  <Image
                    src={project.thumbnail}
                    alt={`${project.title}, photographed by Tanya Ewen`}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.025] motion-reduce:transition-none"
                  />
                </div>
                <div className="mt-4 flex items-start justify-between gap-6">
                  <div>
                    <h3 className="text-xl font-normal tracking-[-0.025em] md:text-2xl">{project.title}</h3>
                    <p className="mt-1 text-xs uppercase tracking-[0.12em] text-[#2a2a2a]/65">{project.category}</p>
                  </div>
                  <ArrowRight className="mt-1 shrink-0 transition-transform duration-300 group-hover:translate-x-1" size={18} strokeWidth={1.5} aria-hidden="true" />
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-[1800px] px-6 py-24 md:px-10 md:py-36 lg:px-16">
        <Reveal className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-end">
          <blockquote className="lg:col-span-8">
            <p className="text-balance font-sans text-[clamp(2.35rem,4.8vw,5.6rem)] font-light leading-[0.95] tracking-[-0.045em]">
              “The shoot was relaxed and great fun. The photos Tanya took were beautiful.”
            </p>
            <footer className="mt-7 text-sm font-medium uppercase tracking-[0.14em]">Fiona</footer>
          </blockquote>
          <div className="lg:col-span-3 lg:col-start-10">
            <p className="max-w-sm text-sm leading-[1.45] text-[#2a2a2a]/80">
              You do not need to feel camera-ready before you arrive. The session is designed to help you settle in and feel like yourself.
            </p>
          </div>
        </Reveal>
      </section>

      <section className="mx-auto max-w-[1800px] px-6 py-24 md:px-10 md:py-32 lg:px-16">
        <Reveal className="max-w-4xl">
          <h2 className="text-balance font-sans text-[clamp(2.8rem,5.2vw,6rem)] font-light leading-[0.9] tracking-[-0.05em]">
            A simple way to begin.
          </h2>
        </Reveal>
        <div className="mt-14 max-w-5xl">
          {process.map((item, index) => (
            <Reveal key={item.title} delay={index * 0.07}>
              <div className="grid grid-cols-1 gap-3 border-b border-[#2a2a2a]/35 py-8 md:grid-cols-[minmax(0,0.8fr)_minmax(18rem,1fr)] md:gap-12">
                <h3 className="text-2xl font-normal leading-[1.05] tracking-[-0.025em] md:text-3xl">{item.title}</h3>
                <p className="max-w-xl text-base leading-[1.45] text-[#2a2a2a]/80">{item.description}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-[1800px] px-6 pb-28 pt-20 md:px-10 md:pb-36 md:pt-28 lg:px-16">
        <Reveal>
          <div className="border-t border-[#2a2a2a] pt-12 md:pt-16">
            <h2 className="max-w-[10ch] text-balance font-sans text-[clamp(3.2rem,7vw,8rem)] font-light leading-[0.85] tracking-[-0.06em]">
              Tell me what you are planning.
            </h2>
            <div className="mt-10 flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
              <Link
                href="/contact"
                className="inline-flex min-h-12 items-center gap-3 rounded-full bg-[#2a2a2a] px-6 text-[11px] font-medium uppercase tracking-[0.15em] text-[#fafafa] transition-colors duration-300 hover:bg-black focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2a2a2a] focus-visible:ring-offset-2 focus-visible:ring-offset-[#f0f0f0] active:scale-[0.98]"
              >
                Book a shoot
                <ArrowRight size={15} strokeWidth={1.7} aria-hidden="true" />
              </Link>
              <SocialLinks showLabels />
            </div>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
