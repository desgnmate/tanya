export type Category = 'Editorial' | 'Campaign' | 'Creative Direction' | 'Ecommerce' | 'Runway' | 'Event Dressing';

export interface ProjectImage {
  url: string;
  alt: string;
}

export interface Project {
  id: string;
  title: string;
  category: Category;
  year: string;
  description: string;
  thumbnail: string;
  images: ProjectImage[];
  featured: boolean;
  gridSpan?: 'large' | 'medium' | 'small';
}

export const categories: Category[] = [
  'Creative Direction',
  'Ecommerce',
  'Campaign',
  'Editorial',
  'Runway',
  'Event Dressing'
];

export const projects: Project[] = [
  {
    id: 'vogue-ph',
    title: 'VOGUE PH',
    category: 'Creative Direction',
    year: '2025',
    description: 'A dream come true - fashion assistant for @voguephilippines. Exploring the interaction of Americana (the suit) with Filipiniana. Utmost gratitude to the Vogue team for the cross-continental coordination.',
    thumbnail: '/projects/vogue-ph/1.jpg',
    images: [
      { url: '/projects/vogue-ph/1.jpg', alt: 'VOGUE PH 1' },
      { url: '/projects/vogue-ph/2.jpg', alt: 'VOGUE PH 2' },
      { url: '/projects/vogue-ph/3.jpg', alt: 'VOGUE PH 3' },
      { url: '/projects/vogue-ph/4.jpg', alt: 'VOGUE PH 4' },
      { url: '/projects/vogue-ph/5.jpg', alt: 'VOGUE PH 5' },
      { url: '/projects/vogue-ph/6.jpg', alt: 'VOGUE PH 6' },
      { url: '/projects/vogue-ph/7.jpg', alt: 'VOGUE PH 7' },
      { url: '/projects/vogue-ph/8.jpg', alt: 'VOGUE PH 8' },
    ],
    featured: true,
    gridSpan: 'large',
  },
  {
    id: 'grief-suffocation',
    title: 'GRIEF | SUFFOCATION',
    category: 'Editorial',
    year: '2025',
    description: 'A conceptual editorial exploring the themes of grief and suffocation. Shot at Coco\'s Garden Manila, this series features avant-garde styling with pieces from Amihan Aquilizan, Carl Jan Cruz, and more.',
    thumbnail: '/projects/grief-suffocation/1.jpg',
    images: [
      { url: '/projects/grief-suffocation/1.jpg', alt: 'GRIEF | SUFFOCATION 1' },
      { url: '/projects/grief-suffocation/2.jpg', alt: 'GRIEF | SUFFOCATION 2' },
      { url: '/projects/grief-suffocation/3.jpg', alt: 'GRIEF | SUFFOCATION 3' },
      { url: '/projects/grief-suffocation/4.jpg', alt: 'GRIEF | SUFFOCATION 4' },
      { url: '/projects/grief-suffocation/5.jpg', alt: 'GRIEF | SUFFOCATION 5' },
      { url: '/projects/grief-suffocation/6.jpg', alt: 'GRIEF | SUFFOCATION 6' },
    ],
    featured: true,
    gridSpan: 'large',
  },
  {
    id: 'archetype',
    title: 'ARCHETYPE',
    category: 'Runway',
    year: '2025',
    description: 'In threads of stories, archetypes weave, A rebel’s edge, a dreamer’s sleeve. Bold and soft, they dance and play, Fashion whispers, night and day. Identity in every seam.',
    thumbnail: '/projects/archetype/1.jpg',
    images: [
      { url: '/projects/archetype/1.jpg', alt: 'ARCHETYPE 1' },
      { url: '/projects/archetype/2.jpg', alt: 'ARCHETYPE 2' },
      { url: '/projects/archetype/3.jpg', alt: 'ARCHETYPE 3' },
      { url: '/projects/archetype/4.jpg', alt: 'ARCHETYPE 4' },
      { url: '/projects/archetype/5.jpg', alt: 'ARCHETYPE 5' },
      { url: '/projects/archetype/6.jpg', alt: 'ARCHETYPE 6' },
    ],
    featured: true,
    gridSpan: 'large',
  },
  {
    id: 'nova',
    title: 'NOVA',
    category: 'Ecommerce',
    year: '2025',
    description: 'A deep-dive into the heydays of Studio 54. Personal work exploring look inspirations from the iconic disco era, featuring @endemannmenswear and Purple 22 vintage.',
    thumbnail: '/projects/nova/1.jpg',
    images: [
      { url: '/projects/nova/1.jpg', alt: 'NOVA 1' },
      { url: '/projects/nova/2.jpg', alt: 'NOVA 2' },
      { url: '/projects/nova/3.jpg', alt: 'NOVA 3' },
    ],
    featured: true,
    gridSpan: 'large',
  },
  {
    id: 'boys-draft',
    title: 'BOYS | DRAFT MAGAZINE',
    category: 'Event Dressing',
    year: '2026',
    description: 'A joyful exploration of wonder, "teenage dreams", and growing up. Creative Direction and Photography @boyshootsworld. Styling @the.stylistgenesis for Draft Magazine.',
    thumbnail: '/projects/boys/1.jpg',
    images: [
      { url: '/projects/boys/1.jpg', alt: 'BOYS | DRAFT MAGAZINE 1' },
      { url: '/projects/boys/2.jpg', alt: 'BOYS | DRAFT MAGAZINE 2' },
      { url: '/projects/boys/3.jpg', alt: 'BOYS | DRAFT MAGAZINE 3' },
      { url: '/projects/boys/4.jpg', alt: 'BOYS | DRAFT MAGAZINE 4' },
      { url: '/projects/boys/5.jpg', alt: 'BOYS | DRAFT MAGAZINE 5' },
      { url: '/projects/boys/6.jpg', alt: 'BOYS | DRAFT MAGAZINE 6' },
      { url: '/projects/boys/7.jpg', alt: 'BOYS | DRAFT MAGAZINE 7' },
    ],
    featured: true,
    gridSpan: 'large',
  },
  {
    id: 'boys-editorial',
    title: 'BOYS | EDITORIAL',
    category: 'Editorial',
    year: '2026',
    description: 'Further explorations of "BOYS". An editorial series focusing on youthful energy and avant-garde styling.',
    thumbnail: '/projects/project6/1.jpg',
    images: [
      { url: '/projects/project6/1.jpg', alt: 'BOYS | EDITORIAL 1' },
      { url: '/projects/project6/2.jpg', alt: 'BOYS | EDITORIAL 2' },
      { url: '/projects/project6/3.jpg', alt: 'BOYS | EDITORIAL 3' },
      { url: '/projects/project6/4.jpg', alt: 'BOYS | EDITORIAL 4' },
    ],
    featured: true,
    gridSpan: 'medium',
  },
  {
    id: 'grief-outtakes',
    title: 'OUTTAKES FROM "GRIEF"',
    category: 'Editorial',
    year: '2026',
    description: 'Shot on location at Coco\'s Garden, Manila. Raw outtakes and behind-the-scenes moments from the "GRIEF" editorial series.',
    thumbnail: '/projects/project7/1.jpg',
    images: [
      { url: '/projects/project7/1.jpg', alt: 'GRIEF OUTTAKES 1' },
      { url: '/projects/project7/2.jpg', alt: 'GRIEF OUTTAKES 2' },
      { url: '/projects/project7/3.jpg', alt: 'GRIEF OUTTAKES 3' },
      { url: '/projects/project7/4.jpg', alt: 'GRIEF OUTTAKES 4' },
      { url: '/projects/project7/5.jpg', alt: 'GRIEF OUTTAKES 5' },
    ],
    featured: false,
    gridSpan: 'medium',
  },
  {
    id: 'archetype-outtakes',
    title: 'OUTTAKES FOR "ARCHETYPE"',
    category: 'Editorial',
    year: '2026',
    description: 'Outtakes for "archetype" @mindly.journal. Exploring characters and storytelling through fashion.',
    thumbnail: '/projects/project8/1.jpg',
    images: [
      { url: '/projects/project8/1.jpg', alt: 'ARCHETYPE OUTTAKES 1' },
      { url: '/projects/project8/2.jpg', alt: 'ARCHETYPE OUTTAKES 2' },
      { url: '/projects/project8/3.jpg', alt: 'ARCHETYPE OUTTAKES 3' },
    ],
    featured: false,
    gridSpan: 'small',
  },
  {
    id: 'grief-acceptance',
    title: 'GRIEF | ACCEPTANCE',
    category: 'Editorial',
    year: '2025',
    description: 'Blurred memories yet so familiar, every presence stitched by thread, layers of garments, a part of me now. Shot on location at Coco\'s Garden, Manila.',
    thumbnail: '/projects/project9/1.jpg',
    images: [
      { url: '/projects/project9/1.jpg', alt: 'GRIEF ACCEPTANCE 1' },
      { url: '/projects/project9/2.jpg', alt: 'GRIEF ACCEPTANCE 2' },
      { url: '/projects/project9/3.jpg', alt: 'GRIEF ACCEPTANCE 3' },
      { url: '/projects/project9/4.jpg', alt: 'GRIEF ACCEPTANCE 4' },
      { url: '/projects/project9/5.jpg', alt: 'GRIEF ACCEPTANCE 5' },
      { url: '/projects/project9/6.jpg', alt: 'GRIEF ACCEPTANCE 6' },
    ],
    featured: true,
    gridSpan: 'large',
  },
  {
    id: 'grief-longing',
    title: 'GRIEF | LONGING',
    category: 'Editorial',
    year: '2025',
    description: 'A profound look into the state of longing within the "GRIEF" narrative. Shot at Coco\'s Garden Manila, featuring experimental silhouettes such as the Carl Jan Cruz Kurtina Gown, L\'Eblemoria Modular Basahan Dress, and pieces from Amihan Aquilizan.',
    thumbnail: '/projects/project10/1.jpg',
    images: [
      { url: '/projects/project10/1.jpg', alt: 'GRIEF | LONGING 1' },
      { url: '/projects/project10/2.jpg', alt: 'GRIEF | LONGING 2' },
      { url: '/projects/project10/3.jpg', alt: 'GRIEF | LONGING 3' },
      { url: '/projects/project10/4.jpg', alt: 'GRIEF | LONGING 4' },
      { url: '/projects/project10/5.jpg', alt: 'GRIEF | LONGING 5' },
    ],
    featured: false,
    gridSpan: 'medium',
  },
  {
    id: 'disorder-red',
    title: 'DISORDER ~ PT.1 ~ RED',
    category: 'Campaign',
    year: '2025',
    description: '"Ecstasy meets agony meets ecstasy again." A vivid, red-drenched exploration of identity and the self-discarded. Dreaming of shapes, colours, and textures to marry minds and freely explore unwoven paths together. Is an identity born, formed, found, cherrypicked, discarded, loved, loathed? Which one; who knows.',
    thumbnail: '/projects/project11/1.jpg',
    images: [
      { url: '/projects/project11/1.jpg', alt: 'DISORDER ~ PT.1 ~ RED 1' },
      { url: '/projects/project11/2.jpg', alt: 'DISORDER ~ PT.1 ~ RED 2' },
      { url: '/projects/project11/3.jpg', alt: 'DISORDER ~ PT.1 ~ RED 3' },
      { url: '/projects/project11/4.jpg', alt: 'DISORDER ~ PT.1 ~ RED 4' },
    ],
    featured: true,
    gridSpan: 'medium',
  },
  {
    id: 'mindly-archetype',
    title: 'MINDLY JOURNAL | ARCHETYPE',
    category: 'Creative Direction',
    year: '2025',
    description: 'In threads of stories, archetypes weave, a rebel\'s edge, a dreamer\'s sleeve. Bold and soft, they dance and play. Creative direction and styling for Mindly Journal, featuring archival wardrobe from Celine, Dior, and Chrome Hearts.',
    thumbnail: '/projects/project12/1.jpg',
    images: [
      { url: '/projects/project12/1.jpg', alt: 'MINDLY JOURNAL | ARCHETYPE 1' },
      { url: '/projects/project12/2.jpg', alt: 'MINDLY JOURNAL | ARCHETYPE 2' },
      { url: '/projects/project12/3.jpg', alt: 'MINDLY JOURNAL | ARCHETYPE 3' },
      { url: '/projects/project12/4.jpg', alt: 'MINDLY JOURNAL | ARCHETYPE 4' },
      { url: '/projects/project12/5.jpg', alt: 'MINDLY JOURNAL | ARCHETYPE 5' },
    ],
    featured: true,
    gridSpan: 'large',
  },
  {
    id: 'in-the-red',
    title: 'IN THE RED',
    category: 'Editorial',
    year: '2025',
    description: '"in the red" for @rollupmagazineok. Photography by @renatadotjpg. Styling by @the.stylistgenesis. Featuring Jeremy wearing COS, Calvin Klein, Tommy Hilfiger, and The Glade. Shot at @kapcollective studio.',
    thumbnail: '/projects/project13/1.jpg',
    images: [
      { url: '/projects/project13/1.jpg', alt: 'IN THE RED 1' },
      { url: '/projects/project13/2.jpg', alt: 'IN THE RED 2' },
      { url: '/projects/project13/3.jpg', alt: 'IN THE RED 3' },
      { url: '/projects/project13/4.jpg', alt: 'IN THE RED 4' },
      { url: '/projects/project13/5.jpg', alt: 'IN THE RED 5' },
      { url: '/projects/project13/6.jpg', alt: 'IN THE RED 6' },
      { url: '/projects/project13/7.jpg', alt: 'IN THE RED 7' },
      { url: '/projects/project13/8.jpg', alt: 'IN THE RED 8' },
    ],
    featured: false,
    gridSpan: 'medium',
  },
  {
    id: 'texture-play',
    title: 'TEXTURE PLAY',
    category: 'Creative Direction',
    year: '2025',
    description: 'Texture play with Amanda (@mandapanda.chan) from Chadwick Models. Photography by @kirkrinon, Styling by @the.stylistgenesis, HMUA by @tritran_makeup. Amanda wears @suzaanstander, vintage Celine, and archival Louis Vuitton. Shot at @kapcollective studio.',
    thumbnail: '/projects/project14/1.jpg',
    images: [
      { url: '/projects/project14/1.jpg', alt: 'TEXTURE PLAY 1' },
      { url: '/projects/project14/2.jpg', alt: 'TEXTURE PLAY 2' },
      { url: '/projects/project14/3.jpg', alt: 'TEXTURE PLAY 3' },
      { url: '/projects/project14/4.jpg', alt: 'TEXTURE PLAY 4' },
      { url: '/projects/project14/5.jpg', alt: 'TEXTURE PLAY 5' },
      { url: '/projects/project14/6.jpg', alt: 'TEXTURE PLAY 6' },
    ],
    featured: true,
    gridSpan: 'large',
  },
  {
    id: 'fresh-clean',
    title: 'FRESH & CLEAN',
    category: 'Editorial',
    year: '2025',
    description: 'Fresh & Clean featuring Noah Connor (@noahcnr) from IMG Models SYD / CMA Models Milano. Fine portraiture photography captured by @patsupsiri. Styled by @the.stylistgenesis. Shot at @kapcollective.',
    thumbnail: '/projects/project15/1.jpg',
    images: [
      { url: '/projects/project15/1.jpg', alt: 'FRESH & CLEAN 1' },
      { url: '/projects/project15/2.jpg', alt: 'FRESH & CLEAN 2' },
      { url: '/projects/project15/3.jpg', alt: 'FRESH & CLEAN 3' },
      { url: '/projects/project15/4.jpg', alt: 'FRESH & CLEAN 4' },
      { url: '/projects/project15/5.jpg', alt: 'FRESH & CLEAN 5' },
      { url: '/projects/project15/6.jpg', alt: 'FRESH & CLEAN 6' },
      { url: '/projects/project15/7.jpg', alt: 'FRESH & CLEAN 7' },
      { url: '/projects/project15/8.jpg', alt: 'FRESH & CLEAN 8' },
      { url: '/projects/project15/9.jpg', alt: 'FRESH & CLEAN 9' },
      { url: '/projects/project15/10.jpg', alt: 'FRESH & CLEAN 10' },
      { url: '/projects/project15/11.jpg', alt: 'FRESH & CLEAN 11' },
      { url: '/projects/project15/12.jpg', alt: 'FRESH & CLEAN 12' },
      { url: '/projects/project15/13.jpg', alt: 'FRESH & CLEAN 13' },
      { url: '/projects/project15/14.jpg', alt: 'FRESH & CLEAN 14' },
    ],
    featured: false,
    gridSpan: 'small',
  },
  {
    id: 'asha',
    title: 'ASHA',
    category: 'Editorial',
    year: '2025',
    description: 'ASHA 🦢 ❄️. A collaborative editorial series highlighting ethereal and delicate aesthetics featuring model Asha. Captured by photographer @justfilm_ with styling curated by @the.stylistgenesis.',
    thumbnail: '/projects/project16/1.jpg',
    images: [
      { url: '/projects/project16/1.jpg', alt: 'ASHA 1' },
      { url: '/projects/project16/2.jpg', alt: 'ASHA 2' },
      { url: '/projects/project16/3.jpg', alt: 'ASHA 3' },
      { url: '/projects/project16/4.jpg', alt: 'ASHA 4' },
      { url: '/projects/project16/5.jpg', alt: 'ASHA 5' },
      { url: '/projects/project16/6.jpg', alt: 'ASHA 6' },
    ],
    featured: true,
    gridSpan: 'medium',
  },
  {
    id: 'mmscene-exclusive',
    title: 'MMSCENE EXCLUSIVE',
    category: 'Editorial',
    year: '2025',
    description: '#MMSCENE Exclusive Interview with @maalik.moston. A powerful editorial shoot captured by renowned photographer Pat Supsiri (@patsupsiri). Featuring Maalik Moston from IMG Models Sydney. Styling by Genesis Mansilongan (@the.stylistgenesis).',
    thumbnail: '/projects/project17/1.jpg',
    images: [
      { url: '/projects/project17/1.jpg', alt: 'MMSCENE EXCLUSIVE 1' },
      { url: '/projects/project17/2.jpg', alt: 'MMSCENE EXCLUSIVE 2' },
      { url: '/projects/project17/3.jpg', alt: 'MMSCENE EXCLUSIVE 3' },
      { url: '/projects/project17/4.jpg', alt: 'MMSCENE EXCLUSIVE 4' },
      { url: '/projects/project17/5.jpg', alt: 'MMSCENE EXCLUSIVE 5' },
    ],
    featured: true,
    gridSpan: 'large',
  },
];

export const instagramPosts = [
  {
    image: '/projects/vogue-ph/1.jpg',
    link: 'https://www.instagram.com/p/DSPEO36iXUt/?img_index=1'
  },
  {
    image: '/projects/grief-suffocation/1.jpg',
    link: 'https://www.instagram.com/p/DRWyILKidwb/?img_index=1'
  },
  {
    image: '/projects/archetype/1.jpg',
    link: 'https://www.instagram.com/p/DQBFBWhk1Qa/?img_index=1'
  },
  {
    image: '/projects/nova/1.jpg',
    link: 'https://www.instagram.com/p/DVsdsNaCfIH/?img_index=1'
  },
  {
    image: '/projects/boys/1.jpg',
    link: 'https://www.instagram.com/p/DUpX8O2iYIh/?img_index=1'
  },
  {
    image: '/projects/project6/1.jpg',
    link: 'https://www.instagram.com/p/DUhzY0ECUJd/?img_index=1'
  }
];

export const stylistPortrait = '/profile/profile.jpg';

export function getProjectById(id: string): Project | undefined {
  return projects.find(p => p.id === id);
}

export function getProjectsByCategory(category: Category): Project[] {
  return projects.filter(p => p.category === category);
}

export function getFeaturedProjects(): Project[] {
  return projects.filter(p => p.featured);
}

export function getAdjacentProjects(id: string): { prev: Project | null; next: Project | null } {
  const index = projects.findIndex(p => p.id === id);
  return {
    prev: index > 0 ? projects[index - 1] : null,
    next: index < projects.length - 1 ? projects[index + 1] : null,
  };
}
