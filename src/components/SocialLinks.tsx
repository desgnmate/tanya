import { Facebook, Instagram, Mail } from 'lucide-react';
import { cn } from '@/lib/utils';
import { siteLinks } from '@/lib/site';

interface SocialLinksProps {
  className?: string;
  showLabels?: boolean;
  inverse?: boolean;
}

const socials = [
  { label: 'Instagram', href: siteLinks.instagram, icon: Instagram, external: true },
  { label: 'Facebook', href: siteLinks.facebook, icon: Facebook, external: true },
  { label: 'Email', href: siteLinks.email, icon: Mail, external: false },
];

export default function SocialLinks({
  className,
  showLabels = false,
  inverse = false,
}: SocialLinksProps) {
  return (
    <div className={cn('flex flex-wrap items-center gap-2', className)} role="group" aria-label="Social and contact links">
      {socials.map(({ label, href, icon: Icon, external }) => (
        <a
          key={label}
          href={href}
          target={external ? '_blank' : undefined}
          rel={external ? 'noopener noreferrer' : undefined}
          aria-label={label}
          className={cn(
            'group inline-flex min-h-11 items-center justify-center gap-2 rounded-full border px-3 transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 active:scale-[0.98]',
            inverse
              ? 'border-white/35 text-white hover:border-white hover:bg-white hover:text-[#2a2a2a] focus-visible:ring-white focus-visible:ring-offset-[#2a2a2a]'
              : 'border-[#2a2a2a]/25 text-[#2a2a2a] hover:border-[#2a2a2a] hover:bg-[#2a2a2a] hover:text-[#fafafa] focus-visible:ring-[#2a2a2a] focus-visible:ring-offset-[#f0f0f0]',
            showLabels ? 'pr-4' : 'w-11 px-0'
          )}
        >
          <Icon size={17} strokeWidth={1.6} aria-hidden="true" />
          {showLabels && (
            <span className="text-[11px] font-medium uppercase tracking-[0.14em]">
              {label}
            </span>
          )}
        </a>
      ))}
    </div>
  );
}
