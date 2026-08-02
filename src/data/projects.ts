export type Category = 'Personal Branding/ Headshots' | 'Lifestyle' | 'Content Creating' | 'Families' | 'Food' | 'Fur project';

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
  'Personal Branding/ Headshots',
  'Lifestyle',
  'Content Creating',
  'Families',
  'Food',
  'Fur project'
];

export const projects: Project[] = [
  {
    "id": "personal-branding-branding-4",
    "title": "Branding 4",
    "category": "Personal Branding/ Headshots",
    "year": "2024",
    "description": "A professional personal branding and headshot session: Branding 4.",
    "thumbnail": "/projects/personal-branding/branding-4/0T0A0349EDIT.jpg",
    "images": [
      {
        "url": "/projects/personal-branding/branding-4/0T0A0349EDIT.jpg",
        "alt": "0T0A0349Edit"
      },
      {
        "url": "/projects/personal-branding/branding-4/0T0A0419EDIT.jpg",
        "alt": "0T0A0419Edit"
      },
      {
        "url": "/projects/personal-branding/branding-4/0T0A0555-3.jpg",
        "alt": "0T0A0555 3"
      },
      {
        "url": "/projects/personal-branding/branding-4/0T0A0582EDIT-3.jpg",
        "alt": "0T0A0582Edit 3"
      },
      {
        "url": "/projects/personal-branding/branding-4/0T0A2228-3.jpg",
        "alt": "0T0A2228 3"
      },
      {
        "url": "/projects/personal-branding/branding-4/0T0A9540-3.jpg",
        "alt": "0T0A9540 3"
      }
    ],
    "featured": true
  },
  {
    "id": "personal-branding-branding-5",
    "title": "Lili Fulwood",
    "category": "Personal Branding/ Headshots",
    "year": "2024",
    "description": "A professional personal branding and headshot session: Branding 5.",
    "thumbnail": "/projects/personal-branding/branding-5/DSCF3752-2.jpg",
    "images": [
      {
        "url": "/projects/personal-branding/branding-5/DSCF3752-2.jpg",
        "alt": "Dscf3752 2"
      },
      {
        "url": "/projects/personal-branding/branding-5/DSCF3772-2.jpg",
        "alt": "Dscf3772 2"
      },
      {
        "url": "/projects/personal-branding/branding-5/DSCF3773-2.jpg",
        "alt": "Dscf3773 2"
      },
      {
        "url": "/projects/personal-branding/branding-5/DSCF3776-2.jpg",
        "alt": "Dscf3776 2"
      },
      {
        "url": "/projects/personal-branding/branding-5/DSCF3797-2.jpg",
        "alt": "Dscf3797 2"
      },
      {
        "url": "/projects/personal-branding/branding-5/DSCF3814-2.jpg",
        "alt": "Dscf3814 2"
      },
      {
        "url": "/projects/personal-branding/branding-5/DSCF3824-2.jpg",
        "alt": "Dscf3824 2"
      },
      {
        "url": "/projects/personal-branding/branding-5/DSCF3830-2.jpg",
        "alt": "Dscf3830 2"
      },
      {
        "url": "/projects/personal-branding/branding-5/DSCF3835-2.jpg",
        "alt": "Dscf3835 2"
      },
      {
        "url": "/projects/personal-branding/branding-5/DSCF3853-2.jpg",
        "alt": "Dscf3853 2"
      },
      {
        "url": "/projects/personal-branding/branding-5/DSCF3867-2.jpg",
        "alt": "Dscf3867 2"
      },
      {
        "url": "/projects/personal-branding/branding-5/DSCF3872-2.jpg",
        "alt": "Dscf3872 2"
      },
      {
        "url": "/projects/personal-branding/branding-5/DSCF3890-2.jpg",
        "alt": "Dscf3890 2"
      },
      {
        "url": "/projects/personal-branding/branding-5/DSCF3898-2.jpg",
        "alt": "Dscf3898 2"
      }
    ],
    "featured": true
  },
  {
    "id": "personal-branding-branding-6",
    "title": "Branding 6",
    "category": "Personal Branding/ Headshots",
    "year": "2024",
    "description": "A professional personal branding and headshot session: Branding 6.",
    "thumbnail": "/projects/personal-branding/branding-6/0T0A4438.jpg",
    "images": [
      {
        "url": "/projects/personal-branding/branding-6/0T0A4438.jpg",
        "alt": "0T0A4438"
      },
      {
        "url": "/projects/personal-branding/branding-6/0T0A4440.jpg",
        "alt": "0T0A4440"
      },
      {
        "url": "/projects/personal-branding/branding-6/0T0A4452t.jpg",
        "alt": "0T0A4452T"
      },
      {
        "url": "/projects/personal-branding/branding-6/0T0A4489.jpg",
        "alt": "0T0A4489"
      },
      {
        "url": "/projects/personal-branding/branding-6/0T0A5123.jpg",
        "alt": "0T0A5123"
      },
      {
        "url": "/projects/personal-branding/branding-6/0T0A5124.jpg",
        "alt": "0T0A5124"
      },
      {
        "url": "/projects/personal-branding/branding-6/0T0A5138.jpg",
        "alt": "0T0A5138"
      },
      {
        "url": "/projects/personal-branding/branding-6/0T0A5148.jpg",
        "alt": "0T0A5148"
      },
      {
        "url": "/projects/personal-branding/branding-6/0T0A5155.jpg",
        "alt": "0T0A5155"
      }
    ],
    "featured": true
  },
  {
    "id": "personal-branding-branding-7",
    "title": "Toni Duka",
    "category": "Personal Branding/ Headshots",
    "year": "2024",
    "description": "A professional personal branding and headshot session: Branding 7.",
    "thumbnail": "/projects/personal-branding/branding-7/0T0A6002-2.jpg",
    "images": [
      {
        "url": "/projects/personal-branding/branding-7/0T0A6002-2.jpg",
        "alt": "0T0A6002 2"
      },
      {
        "url": "/projects/personal-branding/branding-7/0T0A6556-2.jpg",
        "alt": "0T0A6556 2"
      },
      {
        "url": "/projects/personal-branding/branding-7/0T0A6557-2.jpg",
        "alt": "0T0A6557 2"
      },
      {
        "url": "/projects/personal-branding/branding-7/0T0A6672_2-2.jpg",
        "alt": "0T0A6672 2 2"
      },
      {
        "url": "/projects/personal-branding/branding-7/0T0A6728-2.jpg",
        "alt": "0T0A6728 2"
      },
      {
        "url": "/projects/personal-branding/branding-7/0T0A6785-2.jpg",
        "alt": "0T0A6785 2"
      },
      {
        "url": "/projects/personal-branding/branding-7/0T0A6809-2.jpg",
        "alt": "0T0A6809 2"
      },
      {
        "url": "/projects/personal-branding/branding-7/0T0A6810-2.jpg",
        "alt": "0T0A6810 2"
      },
      {
        "url": "/projects/personal-branding/branding-7/0T0A6835-2.jpg",
        "alt": "0T0A6835 2"
      },
      {
        "url": "/projects/personal-branding/branding-7/0T0A6853-2.jpg",
        "alt": "0T0A6853 2"
      }
    ],
    "featured": true
  },
  {
    "id": "personal-branding-branding-8",
    "title": "Ashley Jade Weddings",
    "category": "Personal Branding/ Headshots",
    "year": "2024",
    "description": "A professional personal branding and headshot session: Branding 8.",
    "thumbnail": "/projects/personal-branding/branding-8/0T0A6896-2-2.jpg",
    "images": [
      {
        "url": "/projects/personal-branding/branding-8/0T0A6896-2-2.jpg",
        "alt": "0T0A6896 2 2"
      },
      {
        "url": "/projects/personal-branding/branding-8/0T0A6933-2-2.jpg",
        "alt": "0T0A6933 2 2"
      },
      {
        "url": "/projects/personal-branding/branding-8/0T0A6936-3-2.jpg",
        "alt": "0T0A6936 3 2"
      },
      {
        "url": "/projects/personal-branding/branding-8/0T0A6994-2-2.jpg",
        "alt": "0T0A6994 2 2"
      },
      {
        "url": "/projects/personal-branding/branding-8/0T0A7080-3-2.jpg",
        "alt": "0T0A7080 3 2"
      },
      {
        "url": "/projects/personal-branding/branding-8/0T0A7098-3-2.jpg",
        "alt": "0T0A7098 3 2"
      },
      {
        "url": "/projects/personal-branding/branding-8/0T0A7233_2-2.jpg",
        "alt": "0T0A7233 2 2"
      },
      {
        "url": "/projects/personal-branding/branding-8/0T0A7257-3-2.jpg",
        "alt": "0T0A7257 3 2"
      },
      {
        "url": "/projects/personal-branding/branding-8/0T0A7286-3-2.jpg",
        "alt": "0T0A7286 3 2"
      }
    ],
    "featured": true
  },
  {
    "id": "personal-branding-branding-9",
    "title": "Branding 9",
    "category": "Personal Branding/ Headshots",
    "year": "2024",
    "description": "A professional personal branding and headshot session: Branding 9.",
    "thumbnail": "/projects/personal-branding/branding-9/0T0A8917-2.jpg",
    "images": [
      {
        "url": "/projects/personal-branding/branding-9/0T0A8917-2.jpg",
        "alt": "0T0A8917 2"
      },
      {
        "url": "/projects/personal-branding/branding-9/0T0A8961-2.jpg",
        "alt": "0T0A8961 2"
      },
      {
        "url": "/projects/personal-branding/branding-9/0T0A9138-2.jpg",
        "alt": "0T0A9138 2"
      },
      {
        "url": "/projects/personal-branding/branding-9/0T0A9241-2.jpg",
        "alt": "0T0A9241 2"
      },
      {
        "url": "/projects/personal-branding/branding-9/DSCF6113-2.jpg",
        "alt": "Dscf6113 2"
      },
      {
        "url": "/projects/personal-branding/branding-9/DSCF6206-2.jpg",
        "alt": "Dscf6206 2"
      },
      {
        "url": "/projects/personal-branding/branding-9/DSCF6221-2.jpg",
        "alt": "Dscf6221 2"
      },
      {
        "url": "/projects/personal-branding/branding-9/DSCF6314-2.jpg",
        "alt": "Dscf6314 2"
      },
      {
        "url": "/projects/personal-branding/branding-9/DSCF6338-2.jpg",
        "alt": "Dscf6338 2"
      }
    ],
    "featured": true
  },
  {
    "id": "personal-branding-branding-file-1",
    "title": "Sally Stower",
    "category": "Personal Branding/ Headshots",
    "year": "2024",
    "description": "A professional personal branding and headshot session: Branding File 1.",
    "thumbnail": "/projects/personal-branding/branding-file-1/0T0A3610-2-2-2.jpg",
    "images": [
      {
        "url": "/projects/personal-branding/branding-file-1/0T0A3610-2-2-2.jpg",
        "alt": "0T0A3610 2 2 2"
      },
      {
        "url": "/projects/personal-branding/branding-file-1/0T0A3879-2-2-2.jpg",
        "alt": "0T0A3879 2 2 2"
      },
      {
        "url": "/projects/personal-branding/branding-file-1/0T0A4060-2-2-2.jpg",
        "alt": "0T0A4060 2 2 2"
      },
      {
        "url": "/projects/personal-branding/branding-file-1/0T0A4244-2-2-2.jpg",
        "alt": "0T0A4244 2 2 2"
      },
      {
        "url": "/projects/personal-branding/branding-file-1/0T0A4327-3-2-2-2.jpg",
        "alt": "0T0A4327 3 2 2 2"
      },
      {
        "url": "/projects/personal-branding/branding-file-1/0T0A4715-3.jpg",
        "alt": "0T0A4715 3"
      }
    ],
    "featured": true
  },
  {
    "id": "personal-branding-branding-file-2",
    "title": "Dan Haberfield",
    "category": "Personal Branding/ Headshots",
    "year": "2024",
    "description": "A professional personal branding and headshot session: Branding File 2.",
    "thumbnail": "/projects/personal-branding/branding-file-2/0T0A3265-2.jpg",
    "images": [
      {
        "url": "/projects/personal-branding/branding-file-2/0T0A3265-2.jpg",
        "alt": "0T0A3265 2"
      },
      {
        "url": "/projects/personal-branding/branding-file-2/0T0A3340-3.jpg",
        "alt": "0T0A3340 3"
      },
      {
        "url": "/projects/personal-branding/branding-file-2/0T0A3647-3.jpg",
        "alt": "0T0A3647 3"
      },
      {
        "url": "/projects/personal-branding/branding-file-2/0T0A3706-4.jpg",
        "alt": "0T0A3706 4"
      },
      {
        "url": "/projects/personal-branding/branding-file-2/0T0A3743-4.jpg",
        "alt": "0T0A3743 4"
      }
    ],
    "featured": true
  },
  {
    "id": "personal-branding-branding-file-3",
    "title": "Branding File 3",
    "category": "Personal Branding/ Headshots",
    "year": "2024",
    "description": "A professional personal branding and headshot session: Branding File 3.",
    "thumbnail": "/projects/personal-branding/branding-file-3/0T0A9082-2-2.jpg",
    "images": [
      {
        "url": "/projects/personal-branding/branding-file-3/0T0A9082-2-2.jpg",
        "alt": "0T0A9082 2 2"
      },
      {
        "url": "/projects/personal-branding/branding-file-3/0T0A9169-4.jpg",
        "alt": "0T0A9169 4"
      },
      {
        "url": "/projects/personal-branding/branding-file-3/0T0A9216-3-2.jpg",
        "alt": "0T0A9216 3 2"
      },
      {
        "url": "/projects/personal-branding/branding-file-3/0T0A9644-2-2.jpg",
        "alt": "0T0A9644 2 2"
      },
      {
        "url": "/projects/personal-branding/branding-file-3/0T0A9845-2-4.jpg",
        "alt": "0T0A9845 2 4"
      }
    ],
    "featured": true
  },
  {
    "id": "personal-branding-branding-10",
    "title": "Branding 10",
    "category": "Personal Branding/ Headshots",
    "year": "2025",
    "description": "A professional personal branding and headshot session: Branding 10.",
    "thumbnail": "/projects/personal-branding/branding addition.jpeg",
    "images": [
      {
        "url": "/projects/personal-branding/branding addition.jpeg",
        "alt": "Branding 10"
      }
    ],
    "featured": true
  },
  {
    "id": "lifestyle-1950_s-shoot",
    "title": "1950s Shoot",
    "category": "Lifestyle",
    "year": "2024",
    "description": "Lifestyle photography collection: 1950s Shoot.",
    "thumbnail": "/projects/lifestyle/1950_s-shoot/_TO19155.jpg",
    "images": [
      {
        "url": "/projects/lifestyle/1950_s-shoot/_TO19155.jpg",
        "alt": " To19155"
      },
      {
        "url": "/projects/lifestyle/1950_s-shoot/_TO19181.jpg",
        "alt": " To19181"
      },
      {
        "url": "/projects/lifestyle/1950_s-shoot/_TO19193.jpg",
        "alt": " To19193"
      },
      {
        "url": "/projects/lifestyle/1950_s-shoot/_TO19200.jpg",
        "alt": " To19200"
      },
      {
        "url": "/projects/lifestyle/1950_s-shoot/_TO19231.jpg",
        "alt": " To19231"
      },
      {
        "url": "/projects/lifestyle/1950_s-shoot/_TO19274.jpg",
        "alt": " To19274"
      },
      {
        "url": "/projects/lifestyle/1950_s-shoot/_TO19281.jpg",
        "alt": " To19281"
      },
      {
        "url": "/projects/lifestyle/1950_s-shoot/_TO19329.jpg",
        "alt": " To19329"
      },
      {
        "url": "/projects/lifestyle/1950_s-shoot/_TO19572.jpg",
        "alt": " To19572"
      },
      {
        "url": "/projects/lifestyle/1950_s-shoot/_TO19629.jpg",
        "alt": " To19629"
      },
      {
        "url": "/projects/lifestyle/1950_s-shoot/_TO19639.jpg",
        "alt": " To19639"
      },
      {
        "url": "/projects/lifestyle/1950_s-shoot/_TO19762.jpg",
        "alt": " To19762"
      }
    ],
    "featured": true
  },
  {
    "id": "lifestyle-lifestyle-1",
    "title": "Shoot for Lanamara",
    "category": "Lifestyle",
    "year": "2024",
    "description": "Lifestyle photography collection: Lifestyle 1.",
    "thumbnail": "/projects/lifestyle/lifestyle-1/0T0A2581.jpg",
    "images": [
      {
        "url": "/projects/lifestyle/lifestyle-1/0T0A2581.jpg",
        "alt": "0T0A2581"
      },
      {
        "url": "/projects/lifestyle/lifestyle-1/0T0A2626.jpg",
        "alt": "0T0A2626"
      },
      {
        "url": "/projects/lifestyle/lifestyle-1/0T0A2723.jpg",
        "alt": "0T0A2723"
      },
      {
        "url": "/projects/lifestyle/lifestyle-1/0T0A2748.jpg",
        "alt": "0T0A2748"
      },
      {
        "url": "/projects/lifestyle/lifestyle-1/0T0A2758-2.jpg",
        "alt": "0T0A2758 2"
      },
      {
        "url": "/projects/lifestyle/lifestyle-1/0T0A2808_2026-05-02-21-45-39-460_aigc.png",
        "alt": "0T0A2808 2026 05 02 21 45 39 460 Aigc"
      },
      {
        "url": "/projects/lifestyle/lifestyle-1/0T0A2816_2026-05-02-21-52-40-398_aigc_copy.jpg",
        "alt": "0T0A2816 2026 05 02 21 52 40 398 Aigc Copy"
      },
      {
        "url": "/projects/lifestyle/lifestyle-1/0T0A2880.jpg",
        "alt": "0T0A2880"
      },
      {
        "url": "/projects/lifestyle/lifestyle-1/0T0A2987.jpg",
        "alt": "0T0A2987"
      },
      {
        "url": "/projects/lifestyle/lifestyle-1/0T0A3060.jpg",
        "alt": "0T0A3060"
      },
      {
        "url": "/projects/lifestyle/lifestyle-1/0T0A3102.jpg",
        "alt": "0T0A3102"
      }
    ],
    "featured": true
  },
  {
    "id": "lifestyle-lifestyle-2",
    "title": "Lifestyle 2",
    "category": "Lifestyle",
    "year": "2024",
    "description": "Lifestyle photography collection: Lifestyle 2.",
    "thumbnail": "/projects/lifestyle/lifestyle-2/0T0A5660-2-3-2.jpg",
    "images": [
      {
        "url": "/projects/lifestyle/lifestyle-2/0T0A5660-2-3-2.jpg",
        "alt": "0T0A5660 2 3 2"
      },
      {
        "url": "/projects/lifestyle/lifestyle-2/0T0A5929-2-2.jpg",
        "alt": "0T0A5929 2 2"
      },
      {
        "url": "/projects/lifestyle/lifestyle-2/0T0A6028_2-2-2.jpg",
        "alt": "0T0A6028 2 2 2"
      },
      {
        "url": "/projects/lifestyle/lifestyle-2/0T0A6037-2-2.jpg",
        "alt": "0T0A6037 2 2"
      },
      {
        "url": "/projects/lifestyle/lifestyle-2/0T0A6040-2-2.jpg",
        "alt": "0T0A6040 2 2"
      }
    ],
    "featured": true
  },
  {
    "id": "lifestyle-lifestyle-3",
    "title": "Lifestyle 3",
    "category": "Lifestyle",
    "year": "2024",
    "description": "Lifestyle photography collection: Lifestyle 3.",
    "thumbnail": "/projects/lifestyle/lifestyle-3/0T0A6733.jpg",
    "images": [
      {
        "url": "/projects/lifestyle/lifestyle-3/0T0A6733.jpg",
        "alt": "0T0A6733"
      },
      {
        "url": "/projects/lifestyle/lifestyle-3/0T0A6786.jpg",
        "alt": "0T0A6786"
      },
      {
        "url": "/projects/lifestyle/lifestyle-3/0T0A6789.jpg",
        "alt": "0T0A6789"
      },
      {
        "url": "/projects/lifestyle/lifestyle-3/0T0A6831.jpg",
        "alt": "0T0A6831"
      },
      {
        "url": "/projects/lifestyle/lifestyle-3/0T0A6884.jpg",
        "alt": "0T0A6884"
      },
      {
        "url": "/projects/lifestyle/lifestyle-3/0T0A7009.jpg",
        "alt": "0T0A7009"
      },
      {
        "url": "/projects/lifestyle/lifestyle-3/0T0A7133.jpg",
        "alt": "0T0A7133"
      },
      {
        "url": "/projects/lifestyle/lifestyle-3/0T0A7178.jpg",
        "alt": "0T0A7178"
      },
      {
        "url": "/projects/lifestyle/lifestyle-3/0T0A7230.jpg",
        "alt": "0T0A7230"
      },
      {
        "url": "/projects/lifestyle/lifestyle-3/0T0A7304_copyflip.jpg",
        "alt": "0T0A7304 Copyflip"
      },
      {
        "url": "/projects/lifestyle/lifestyle-3/0T0A7314.jpg",
        "alt": "0T0A7314"
      }
    ],
    "featured": true
  },
  {
    "id": "lifestyle-lifestyle-mixture",
    "title": "Lifestyle Mixture",
    "category": "Lifestyle",
    "year": "2024",
    "description": "Lifestyle photography collection: Lifestyle Mixture.",
    "thumbnail": "/projects/lifestyle/lifestyle-mixture/0T0A2352.jpg",
    "images": [
      {
        "url": "/projects/lifestyle/lifestyle-mixture/0T0A2352.jpg",
        "alt": "0T0A2352"
      },
      {
        "url": "/projects/lifestyle/lifestyle-mixture/0T0A2367-Enhanced-NR.jpg",
        "alt": "0T0A2367 Enhanced Nr"
      },
      {
        "url": "/projects/lifestyle/lifestyle-mixture/0T0A2392.jpg",
        "alt": "0T0A2392"
      },
      {
        "url": "/projects/lifestyle/lifestyle-mixture/0T0A2430.jpg",
        "alt": "0T0A2430"
      },
      {
        "url": "/projects/lifestyle/lifestyle-mixture/0T0A2453.jpg",
        "alt": "0T0A2453"
      },
      {
        "url": "/projects/lifestyle/lifestyle-mixture/0T0A2456.jpg",
        "alt": "0T0A2456"
      },
      {
        "url": "/projects/lifestyle/lifestyle-mixture/0T0A2477.jpg",
        "alt": "0T0A2477"
      },
      {
        "url": "/projects/lifestyle/lifestyle-mixture/0T0A2561.jpg",
        "alt": "0T0A2561"
      },
      {
        "url": "/projects/lifestyle/lifestyle-mixture/0T0A2575.jpg",
        "alt": "0T0A2575"
      },
      {
        "url": "/projects/lifestyle/lifestyle-mixture/0T0A2592.jpg",
        "alt": "0T0A2592"
      },
      {
        "url": "/projects/lifestyle/lifestyle-mixture/0T0A2646.jpg",
        "alt": "0T0A2646"
      },
      {
        "url": "/projects/lifestyle/lifestyle-mixture/0T0A2674.jpg",
        "alt": "0T0A2674"
      },
      {
        "url": "/projects/lifestyle/lifestyle-mixture/0T0A2698.jpg",
        "alt": "0T0A2698"
      },
      {
        "url": "/projects/lifestyle/lifestyle-mixture/0T0A2750.jpg",
        "alt": "0T0A2750"
      },
      {
        "url": "/projects/lifestyle/lifestyle-mixture/0T0A2763.jpg",
        "alt": "0T0A2763"
      },
      {
        "url": "/projects/lifestyle/lifestyle-mixture/0T0A2777.jpg",
        "alt": "0T0A2777"
      },
      {
        "url": "/projects/lifestyle/lifestyle-mixture/0T0A2780-Enhanced-NR.jpg",
        "alt": "0T0A2780 Enhanced Nr"
      },
      {
        "url": "/projects/lifestyle/lifestyle-mixture/0T0A2791.jpg",
        "alt": "0T0A2791"
      },
      {
        "url": "/projects/lifestyle/lifestyle-mixture/0T0A2800.jpg",
        "alt": "0T0A2800"
      },
      {
        "url": "/projects/lifestyle/lifestyle-mixture/0T0A2810.jpg",
        "alt": "0T0A2810"
      },
      {
        "url": "/projects/lifestyle/lifestyle-mixture/0T0A2842.jpg",
        "alt": "0T0A2842"
      },
      {
        "url": "/projects/lifestyle/lifestyle-mixture/0T0A2887.jpg",
        "alt": "0T0A2887"
      },
      {
        "url": "/projects/lifestyle/lifestyle-mixture/0T0A2937.jpg",
        "alt": "0T0A2937"
      },
      {
        "url": "/projects/lifestyle/lifestyle-mixture/0T0A2952.jpg",
        "alt": "0T0A2952"
      },
      {
        "url": "/projects/lifestyle/lifestyle-mixture/0T0A2983.jpg",
        "alt": "0T0A2983"
      },
      {
        "url": "/projects/lifestyle/lifestyle-mixture/0T0A2991.jpg",
        "alt": "0T0A2991"
      },
      {
        "url": "/projects/lifestyle/lifestyle-mixture/0T0A3001.jpg",
        "alt": "0T0A3001"
      },
      {
        "url": "/projects/lifestyle/lifestyle-mixture/0T0A3005.jpg",
        "alt": "0T0A3005"
      },
      {
        "url": "/projects/lifestyle/lifestyle-mixture/0T0A3012.jpg",
        "alt": "0T0A3012"
      },
      {
        "url": "/projects/lifestyle/lifestyle-mixture/0T0A3027.jpg",
        "alt": "0T0A3027"
      },
      {
        "url": "/projects/lifestyle/lifestyle-mixture/0T0A3037.jpg",
        "alt": "0T0A3037"
      },
      {
        "url": "/projects/lifestyle/lifestyle-mixture/0T0A3052.jpg",
        "alt": "0T0A3052"
      },
      {
        "url": "/projects/lifestyle/lifestyle-mixture/0T0A3055.jpg",
        "alt": "0T0A3055"
      },
      {
        "url": "/projects/lifestyle/lifestyle-mixture/0T0A3066.jpg",
        "alt": "0T0A3066"
      },
      {
        "url": "/projects/lifestyle/lifestyle-mixture/0T0A3090.jpg",
        "alt": "0T0A3090"
      },
      {
        "url": "/projects/lifestyle/lifestyle-mixture/0T0A3100.jpg",
        "alt": "0T0A3100"
      },
      {
        "url": "/projects/lifestyle/lifestyle-mixture/0T0A3128.jpg",
        "alt": "0T0A3128"
      },
      {
        "url": "/projects/lifestyle/lifestyle-mixture/0T0A3129.jpg",
        "alt": "0T0A3129"
      },
      {
        "url": "/projects/lifestyle/lifestyle-mixture/0T0A3138.jpg",
        "alt": "0T0A3138"
      },
      {
        "url": "/projects/lifestyle/lifestyle-mixture/0T0A3252.jpg",
        "alt": "0T0A3252"
      },
      {
        "url": "/projects/lifestyle/lifestyle-mixture/0T0A3264.jpg",
        "alt": "0T0A3264"
      },
      {
        "url": "/projects/lifestyle/lifestyle-mixture/0T0A3300.jpg",
        "alt": "0T0A3300"
      },
      {
        "url": "/projects/lifestyle/lifestyle-mixture/0T0A3302.jpg",
        "alt": "0T0A3302"
      },
      {
        "url": "/projects/lifestyle/lifestyle-mixture/0T0A3366.jpg",
        "alt": "0T0A3366"
      },
      {
        "url": "/projects/lifestyle/lifestyle-mixture/0T0A3387.jpg",
        "alt": "0T0A3387"
      },
      {
        "url": "/projects/lifestyle/lifestyle-mixture/0T0A3392.jpg",
        "alt": "0T0A3392"
      },
      {
        "url": "/projects/lifestyle/lifestyle-mixture/0T0A3396.jpg",
        "alt": "0T0A3396"
      },
      {
        "url": "/projects/lifestyle/lifestyle-mixture/0T0A3413.jpg",
        "alt": "0T0A3413"
      },
      {
        "url": "/projects/lifestyle/lifestyle-mixture/0T0A3476.jpg",
        "alt": "0T0A3476"
      },
      {
        "url": "/projects/lifestyle/lifestyle-mixture/0T0A3495.jpg",
        "alt": "0T0A3495"
      },
      {
        "url": "/projects/lifestyle/lifestyle-mixture/0T0A3496.jpg",
        "alt": "0T0A3496"
      },
      {
        "url": "/projects/lifestyle/lifestyle-mixture/DSCF0162.jpg",
        "alt": "Dscf0162"
      },
      {
        "url": "/projects/lifestyle/lifestyle-mixture/DSCF0164.jpg",
        "alt": "Dscf0164"
      },
      {
        "url": "/projects/lifestyle/lifestyle-mixture/DSCF0171.jpg",
        "alt": "Dscf0171"
      }
    ],
    "featured": true
  },
  {
    "id": "lifestyle-mixture-of-images",
    "title": "Mixture Of Images",
    "category": "Lifestyle",
    "year": "2024",
    "description": "Lifestyle photography collection: Mixture Of Images.",
    "thumbnail": "/projects/lifestyle/mixture-of-images/0T0A0755-2.jpg",
    "images": [
      {
        "url": "/projects/lifestyle/mixture-of-images/0T0A0755-2.jpg",
        "alt": "0T0A0755 2"
      },
      {
        "url": "/projects/lifestyle/mixture-of-images/0T0A0772.jpg",
        "alt": "0T0A0772"
      },
      {
        "url": "/projects/lifestyle/mixture-of-images/0T0A0779-2_copyedit.jpg",
        "alt": "0T0A0779 2 Copyedit"
      },
      {
        "url": "/projects/lifestyle/mixture-of-images/0T0A0910_4x6.jpg",
        "alt": "0T0A0910 4X6"
      },
      {
        "url": "/projects/lifestyle/mixture-of-images/0T0A1673_copyedit20x30.jpg",
        "alt": "0T0A1673 Copyedit20X30"
      },
      {
        "url": "/projects/lifestyle/mixture-of-images/0T0A2780_copyttweb.jpg",
        "alt": "0T0A2780 Copyttweb"
      },
      {
        "url": "/projects/lifestyle/mixture-of-images/0T0A6758.jpg",
        "alt": "0T0A6758"
      },
      {
        "url": "/projects/lifestyle/mixture-of-images/0T0A7117edit.jpg",
        "alt": "0T0A7117Edit"
      },
      {
        "url": "/projects/lifestyle/mixture-of-images/0T0A7356_40x60_Print.jpg",
        "alt": "0T0A7356 40X60 Print"
      },
      {
        "url": "/projects/lifestyle/mixture-of-images/0T0A8943web.jpg",
        "alt": "0T0A8943Web"
      },
      {
        "url": "/projects/lifestyle/mixture-of-images/0T0A9206-2.jpg",
        "alt": "0T0A9206 2"
      },
      {
        "url": "/projects/lifestyle/mixture-of-images/0T0A9494_copy.jpg",
        "alt": "0T0A9494 Copy"
      },
      {
        "url": "/projects/lifestyle/mixture-of-images/DSCF2580-2.jpg",
        "alt": "Dscf2580 2"
      },
      {
        "url": "/projects/lifestyle/mixture-of-images/DSCF2633-2.jpg",
        "alt": "Dscf2633 2"
      },
      {
        "url": "/projects/lifestyle/mixture-of-images/DSCF2679-2.jpg",
        "alt": "Dscf2679 2"
      },
      {
        "url": "/projects/lifestyle/mixture-of-images/DSCF2687-2.jpg",
        "alt": "Dscf2687 2"
      },
      {
        "url": "/projects/lifestyle/mixture-of-images/DSCF2705_copy20x30crop.jpg",
        "alt": "Dscf2705 Copy20X30Crop"
      },
      {
        "url": "/projects/lifestyle/mixture-of-images/DSCF8295_copy-2.jpg",
        "alt": "Dscf8295 Copy 2"
      },
      {
        "url": "/projects/lifestyle/mixture-of-images/DSCF8352-2.jpg",
        "alt": "Dscf8352 2"
      },
      {
        "url": "/projects/lifestyle/mixture-of-images/DSCF8361-2.jpg",
        "alt": "Dscf8361 2"
      },
      {
        "url": "/projects/lifestyle/mixture-of-images/DSCF8515-2.jpg",
        "alt": "Dscf8515 2"
      },
      {
        "url": "/projects/lifestyle/mixture-of-images/DSCF8534-2.jpg",
        "alt": "Dscf8534 2"
      },
      {
        "url": "/projects/lifestyle/mixture-of-images/DSCF8554-2.jpg",
        "alt": "Dscf8554 2"
      },
      {
        "url": "/projects/lifestyle/mixture-of-images/DSCF8810-2.jpg",
        "alt": "Dscf8810 2"
      },
      {
        "url": "/projects/lifestyle/mixture-of-images/DSCF9038-2.jpg",
        "alt": "Dscf9038 2"
      },
      {
        "url": "/projects/lifestyle/mixture-of-images/DSCF9047-2.jpg",
        "alt": "Dscf9047 2"
      },
      {
        "url": "/projects/lifestyle/mixture-of-images/Dahliax3_4x6_.jpg",
        "alt": "Dahliax3 4X6 "
      },
      {
        "url": "/projects/lifestyle/mixture-of-images/_TE37935_copytfirst_editprint.jpg",
        "alt": " Te37935 Copytfirst Editprint"
      },
      {
        "url": "/projects/lifestyle/mixture-of-images/crop2320x304x6.jpg",
        "alt": "Crop2320X304X6"
      },
      {
        "url": "/projects/lifestyle/mixture-of-images/flower_edit_6x4.jpg",
        "alt": "Flower Edit 6X4"
      },
      {
        "url": "/projects/lifestyle/mixture-of-images/DSCF1227 copy.jpg",
        "alt": "DSCF1227 copy"
      },
      {
        "url": "/projects/lifestyle/mixture-of-images/DSCF0706-Enhanced-NRtcrop.jpg",
        "alt": "DSCF0706 Enhanced NRtcrop"
      }
    ],
    "featured": true
  },
  {
    "id": "portraits-womanhood",
    "title": "Portraits & Womanhood",
    "category": "Lifestyle",
    "year": "2024",
    "description": "Artistic studies of womanhood and family bonds.",
    "thumbnail": "/projects/portraits-womanhood/main.png",
    "images": [
      {
        "url": "/projects/portraits-womanhood/main.png",
        "alt": "Main"
      }
    ],
    "featured": true
  },
  {
    "id": "lifestyle-lifestyle-4",
    "title": "Lifestyle 4",
    "category": "Lifestyle",
    "year": "2025",
    "description": "Lifestyle photography collection: Lifestyle 4.",
    "thumbnail": "/projects/lifestyle/lifestyle-4/0T0A1684-2.jpg",
    "images": [
      { "url": "/projects/lifestyle/lifestyle-4/0T0A1684-2.jpg", "alt": "0T0A1684-2" },
      { "url": "/projects/lifestyle/lifestyle-4/0T0A1734-2.jpg", "alt": "0T0A1734-2" },
      { "url": "/projects/lifestyle/lifestyle-4/0T0A1823-2.jpg", "alt": "0T0A1823-2" },
      { "url": "/projects/lifestyle/lifestyle-4/0T0A1851-2.jpg", "alt": "0T0A1851-2" },
      { "url": "/projects/lifestyle/lifestyle-4/0T0A1911-2.jpg", "alt": "0T0A1911-2" },
      { "url": "/projects/lifestyle/lifestyle-4/0T0A1954-2.jpg", "alt": "0T0A1954-2" },
      { "url": "/projects/lifestyle/lifestyle-4/0T0A2053-2.jpg", "alt": "0T0A2053-2" },
      { "url": "/projects/lifestyle/lifestyle-4/0T0A2072-2.jpg", "alt": "0T0A2072-2" },
      { "url": "/projects/lifestyle/lifestyle-4/0T0A2085-2.jpg", "alt": "0T0A2085-2" },
      { "url": "/projects/lifestyle/lifestyle-4/0T0A2095-2.jpg", "alt": "0T0A2095-2" },
      { "url": "/projects/lifestyle/lifestyle-4/0T0A2098-2.jpg", "alt": "0T0A2098-2" },
      { "url": "/projects/lifestyle/lifestyle-4/0T0A2107-2.jpg", "alt": "0T0A2107-2" },
      { "url": "/projects/lifestyle/lifestyle-4/0T0A2115-2.jpg", "alt": "0T0A2115-2" },
      { "url": "/projects/lifestyle/lifestyle-4/0T0A2125-2.jpg", "alt": "0T0A2125-2" },
      { "url": "/projects/lifestyle/lifestyle-4/0T0A2127-2.jpg", "alt": "0T0A2127-2" },
      { "url": "/projects/lifestyle/lifestyle-4/0T0A2140-2.jpg", "alt": "0T0A2140-2" },
      { "url": "/projects/lifestyle/lifestyle-4/0T0A2220-2.jpg", "alt": "0T0A2220-2" },
      { "url": "/projects/lifestyle/lifestyle-4/0T0A2232-2.jpg", "alt": "0T0A2232-2" },
      { "url": "/projects/lifestyle/lifestyle-4/0T0A2240-2.jpg", "alt": "0T0A2240-2" },
      { "url": "/projects/lifestyle/lifestyle-4/0T0A2266-2.jpg", "alt": "0T0A2266-2" },
      { "url": "/projects/lifestyle/lifestyle-4/0T0A2277-2.jpg", "alt": "0T0A2277-2" },
      { "url": "/projects/lifestyle/lifestyle-4/0T0A2291-2.jpg", "alt": "0T0A2291-2" },
      { "url": "/projects/lifestyle/lifestyle-4/0T0A2384-2.jpg", "alt": "0T0A2384-2" },
      { "url": "/projects/lifestyle/lifestyle-4/0T0A2387-2.jpg", "alt": "0T0A2387-2" },
      { "url": "/projects/lifestyle/lifestyle-4/0T0A2389-2.jpg", "alt": "0T0A2389-2" },
      { "url": "/projects/lifestyle/lifestyle-4/0T0A2424-2.jpg", "alt": "0T0A2424-2" },
      { "url": "/projects/lifestyle/lifestyle-4/0T0A2434-2.jpg", "alt": "0T0A2434-2" },
      { "url": "/projects/lifestyle/lifestyle-4/0T0A2447-3.jpg", "alt": "0T0A2447-3" },
      { "url": "/projects/lifestyle/lifestyle-4/0T0A2464-2.jpg", "alt": "0T0A2464-2" },
      { "url": "/projects/lifestyle/lifestyle-4/0T0A2473-2.jpg", "alt": "0T0A2473-2" },
      { "url": "/projects/lifestyle/lifestyle-4/0T0A2486-2.jpg", "alt": "0T0A2486-2" },
      { "url": "/projects/lifestyle/lifestyle-4/0T0A2540-2.jpg", "alt": "0T0A2540-2" },
      { "url": "/projects/lifestyle/lifestyle-4/0T0A2728-2.jpg", "alt": "0T0A2728-2" },
      { "url": "/projects/lifestyle/lifestyle-4/0T0A2741-2.jpg", "alt": "0T0A2741-2" }
    ],
    "featured": true
  },
  {
    "id": "lifestyle-abby-cupcakes",
    "title": "Abby Cupcakes",
    "category": "Lifestyle",
    "year": "2025",
    "description": "Behind-the-scenes lifestyle photography with Abby Cupcakes.",
    "thumbnail": "/projects/lifestyle/abby-cupcakes/_TO12458.jpg",
    "images": [
      { "url": "/projects/lifestyle/abby-cupcakes/_TO12458.jpg", "alt": "_TO12458" },
      { "url": "/projects/lifestyle/abby-cupcakes/_TO12496ice.jpg", "alt": "_TO12496ice" },
      { "url": "/projects/lifestyle/abby-cupcakes/_TO12504i.jpg", "alt": "_TO12504i" },
      { "url": "/projects/lifestyle/abby-cupcakes/_TO12520.jpg", "alt": "_TO12520" },
      { "url": "/projects/lifestyle/abby-cupcakes/_TO12521i.jpg", "alt": "_TO12521i" },
      { "url": "/projects/lifestyle/abby-cupcakes/_TO12545.jpg", "alt": "_TO12545" },
      { "url": "/projects/lifestyle/abby-cupcakes/_TO12545ice.jpg", "alt": "_TO12545ice" },
      { "url": "/projects/lifestyle/abby-cupcakes/_TO12573pop.jpg", "alt": "_TO12573pop" },
      { "url": "/projects/lifestyle/abby-cupcakes/_TO12581i.jpg", "alt": "_TO12581i" },
      { "url": "/projects/lifestyle/abby-cupcakes/_TO12586i.jpg", "alt": "_TO12586i" },
      { "url": "/projects/lifestyle/abby-cupcakes/_TO12651.jpg", "alt": "_TO12651" },
      { "url": "/projects/lifestyle/abby-cupcakes/_TO12761.jpg", "alt": "_TO12761" },
      { "url": "/projects/lifestyle/abby-cupcakes/_TO12819.jpg", "alt": "_TO12819" },
      { "url": "/projects/lifestyle/abby-cupcakes/_TO12820.jpg", "alt": "_TO12820" },
      { "url": "/projects/lifestyle/abby-cupcakes/_TO12838.jpg", "alt": "_TO12838" },
      { "url": "/projects/lifestyle/abby-cupcakes/_TO12882.jpg", "alt": "_TO12882" },
      { "url": "/projects/lifestyle/abby-cupcakes/_TO12888.jpg", "alt": "_TO12888" },
      { "url": "/projects/lifestyle/abby-cupcakes/_TO12897i.jpg", "alt": "_TO12897i" },
      { "url": "/projects/lifestyle/abby-cupcakes/_TO12904.jpg", "alt": "_TO12904" },
      { "url": "/projects/lifestyle/abby-cupcakes/_TO12916.jpg", "alt": "_TO12916" },
      { "url": "/projects/lifestyle/abby-cupcakes/_TO12974.jpg", "alt": "_TO12974" }
    ],
    "featured": true
  },
  {
    "id": "lifestyle-lifestyle-5",
    "title": "Lifestyle 5",
    "category": "Lifestyle",
    "year": "2025",
    "description": "Lifestyle photography collection: Lifestyle 5.",
    "thumbnail": "/projects/lifestyle/lifestyle-5/lifestyle-5-1.png",
    "images": [
      {
        "url": "/projects/lifestyle/lifestyle-5/lifestyle-5-1.png",
        "alt": "Lifestyle 5 - Couple with dog"
      },
      {
        "url": "/projects/lifestyle/lifestyle-5/lifestyle-5-2.png",
        "alt": "Lifestyle 5 - Couple portrait"
      }
    ],
    "featured": true
  },
  {
    "id": "lifestyle-lifestyle-addition",
    "title": "Lifestyle Addition",
    "category": "Lifestyle",
    "year": "2025",
    "description": "Lifestyle photography collection: Lifestyle Addition.",
    "thumbnail": "/projects/lifestyle/lifestyle addition.png",
    "images": [
      {
        "url": "/projects/lifestyle/lifestyle addition.png",
        "alt": "Lifestyle Addition"
      }
    ],
    "featured": true
  },
  {
    "id": "lifestyle-lifestyle-addition-2",
    "title": "Lifestyle Addition 2",
    "category": "Lifestyle",
    "year": "2025",
    "description": "Lifestyle photography collection: Lifestyle Addition 2.",
    "thumbnail": "/projects/lifestyle/lifestyle additon 2.png",
    "images": [
      {
        "url": "/projects/lifestyle/lifestyle additon 2.png",
        "alt": "Lifestyle Addition 2"
      }
    ],
    "featured": true
  },
  {
    "id": "lifestyle-realestate",
    "title": "Lifestyle & Families",
    "category": "Families",
    "year": "2024",
    "description": "Capturing the narrative of modern spaces and luxury living.",
    "thumbnail": "/projects/lifestyle-realestate/main.png",
    "images": [
      {
        "url": "/projects/lifestyle-realestate/main.png",
        "alt": "Main"
      }
    ],
    "featured": true
  },
  {
    "id": "food-project",
    "title": "Culinary Art",
    "category": "Food",
    "year": "2024",
    "description": "Minimalist food photography highlighting the artistry of culinary plating.",
    "thumbnail": "/projects/food/main.png",
    "images": [
      {
        "url": "/projects/food/main.png",
        "alt": "Main"
      }
    ],
    "featured": true
  },
  {
    "id": "fur-project-cat",
    "title": "Cat",
    "category": "Fur project",
    "year": "2024",
    "description": "A beautiful collection of cat portraits capturing their unique personality.",
    "thumbnail": "/projects/fur-project/cat/0T0A7135.jpg",
    "images": [
      {
        "url": "/projects/fur-project/cat/0T0A7135.jpg",
        "alt": "0T0A7135"
      },
      {
        "url": "/projects/fur-project/cat/0T0A7150 copytree-2.jpg",
        "alt": "0T0A7150 Copytree 2"
      },
      {
        "url": "/projects/fur-project/cat/0T0A7175.jpg",
        "alt": "0T0A7175"
      },
      {
        "url": "/projects/fur-project/cat/0T0A7211.jpg",
        "alt": "0T0A7211"
      },
      {
        "url": "/projects/fur-project/cat/0T0A7277.jpg",
        "alt": "0T0A7277"
      }
    ],
    "featured": true
  },
  {
    "id": "fur-project-horse",
    "title": "Horse",
    "category": "Fur project",
    "year": "2024",
    "description": "A beautiful collection of horse portraits capturing their unique personality.",
    "thumbnail": "/projects/fur-project/horse/0T0A0973-3.jpg",
    "images": [
      {
        "url": "/projects/fur-project/horse/0T0A0973-3.jpg",
        "alt": "0T0A0973 3"
      },
      {
        "url": "/projects/fur-project/horse/0T0A0989-3.jpg",
        "alt": "0T0A0989 3"
      },
      {
        "url": "/projects/fur-project/horse/0T0A1089-3.jpg",
        "alt": "0T0A1089 3"
      },
      {
        "url": "/projects/fur-project/horse/0T0A1171-3.jpg",
        "alt": "0T0A1171 3"
      },
      {
        "url": "/projects/fur-project/horse/0T0A1393-3.jpg",
        "alt": "0T0A1393 3"
      },
      {
        "url": "/projects/fur-project/horse/0T0A1811-3.jpg",
        "alt": "0T0A1811 3"
      },
      {
        "url": "/projects/fur-project/horse/0T0A1841-3.jpg",
        "alt": "0T0A1841 3"
      },
      {
        "url": "/projects/fur-project/horse/0T0A1846-3.jpg",
        "alt": "0T0A1846 3"
      },
      {
        "url": "/projects/fur-project/horse/0T0A1902-3.jpg",
        "alt": "0T0A1902 3"
      },
      {
        "url": "/projects/fur-project/horse/0T0A2030-2-2.jpg",
        "alt": "0T0A2030 2 2"
      },
      {
        "url": "/projects/fur-project/horse/0T0A2152-3.jpg",
        "alt": "0T0A2152 3"
      },
      {
        "url": "/projects/fur-project/horse/0T0A2203-2-2.jpg",
        "alt": "0T0A2203 2 2"
      },
      {
        "url": "/projects/fur-project/horse/0T0A2240-2-2.jpg",
        "alt": "0T0A2240 2 2"
      },
      {
        "url": "/projects/fur-project/horse/0T0A2244-2-2.jpg",
        "alt": "0T0A2244 2 2"
      },
      {
        "url": "/projects/fur-project/horse/0T0A2265-3.jpg",
        "alt": "0T0A2265 3"
      },
      {
        "url": "/projects/fur-project/horse/0T0A2274-2.jpg",
        "alt": "0T0A2274 2"
      },
      {
        "url": "/projects/fur-project/horse/0T0A2275-3.jpg",
        "alt": "0T0A2275 3"
      },
      {
        "url": "/projects/fur-project/horse/0T0A2302-2.jpg",
        "alt": "0T0A2302 2"
      },
      {
        "url": "/projects/fur-project/horse/0T0A2363-3.jpg",
        "alt": "0T0A2363 3"
      },
      {
        "url": "/projects/fur-project/horse/0T0A2458 copy.jpg",
        "alt": "0T0A2458 Copy"
      },
      {
        "url": "/projects/fur-project/horse/0T0A2486-2-2.jpg",
        "alt": "0T0A2486 2 2"
      },
      {
        "url": "/projects/fur-project/horse/0T0A2553-2-2.jpg",
        "alt": "0T0A2553 2 2"
      },
      {
        "url": "/projects/fur-project/horse/0T0A2677-3.jpg",
        "alt": "0T0A2677 3"
      },
      {
        "url": "/projects/fur-project/horse/0T0A2810-3.jpg",
        "alt": "0T0A2810 3"
      },
      {
        "url": "/projects/fur-project/horse/0T0A2887-5.jpg",
        "alt": "0T0A2887 5"
      },
      {
        "url": "/projects/fur-project/horse/0T0A2909-2.jpg",
        "alt": "0T0A2909 2"
      },
      {
        "url": "/projects/fur-project/horse/0T0A2925-2.jpg",
        "alt": "0T0A2925 2"
      },
      {
        "url": "/projects/fur-project/horse/0T0A2928-2.jpg",
        "alt": "0T0A2928 2"
      },
      {
        "url": "/projects/fur-project/horse/0T0A2930-2.jpg",
        "alt": "0T0A2930 2"
      },
      {
        "url": "/projects/fur-project/horse/0T0A2949-2.jpg",
        "alt": "0T0A2949 2"
      },
      {
        "url": "/projects/fur-project/horse/0T0A2979-2.jpg",
        "alt": "0T0A2979 2"
      },
      {
        "url": "/projects/fur-project/horse/0T0A2986-2.jpg",
        "alt": "0T0A2986 2"
      },
      {
        "url": "/projects/fur-project/horse/0T0A2996-2.jpg",
        "alt": "0T0A2996 2"
      },
      {
        "url": "/projects/fur-project/horse/0T0A3084-3.jpg",
        "alt": "0T0A3084 3"
      },
      {
        "url": "/projects/fur-project/horse/0T0A3085-3.jpg",
        "alt": "0T0A3085 3"
      },
      {
        "url": "/projects/fur-project/horse/0T0A3105-3.jpg",
        "alt": "0T0A3105 3"
      },
      {
        "url": "/projects/fur-project/horse/0T0A3146-3.jpg",
        "alt": "0T0A3146 3"
      }
    ],
    "featured": true
  },
  {
    "id": "fur-project-dogs",
    "title": "Dogs",
    "category": "Fur project",
    "year": "2024",
    "description": "A beautiful collection of dogs portraits capturing their unique personality.",
    "thumbnail": "/projects/fur-project/dogs/0T0A0485-2.jpg",
    "images": [
      {
        "url": "/projects/fur-project/dogs/0T0A0485-2.jpg",
        "alt": "Dogs - 0T0A0485 2"
      },
      {
        "url": "/projects/fur-project/dogs/0T0A0665-2.jpg",
        "alt": "Dogs - 0T0A0665 2"
      },
      {
        "url": "/projects/fur-project/dogs/0T0A0819-2.jpg",
        "alt": "Dogs - 0T0A0819 2"
      },
      {
        "url": "/projects/fur-project/dogs/0T0A0842-2.jpg",
        "alt": "Dogs - 0T0A0842 2"
      },
      {
        "url": "/projects/fur-project/dogs/0T0A0865-2.jpg",
        "alt": "Dogs - 0T0A0865 2"
      },
      {
        "url": "/projects/fur-project/dogs/0T0A0933-2.jpg",
        "alt": "Dogs - 0T0A0933 2"
      },
      {
        "url": "/projects/fur-project/dogs/0T0A1038-2.jpg",
        "alt": "Dogs - 0T0A1038 2"
      },
      {
        "url": "/projects/fur-project/dogs/0T0A1136-2.jpg",
        "alt": "Dogs - 0T0A1136 2"
      },
      {
        "url": "/projects/fur-project/dogs/0T0A1226-2.jpg",
        "alt": "Dogs - 0T0A1226 2"
      },
      {
        "url": "/projects/fur-project/dogs/0T0A1240.jpg",
        "alt": "Dogs - 0T0A1240"
      },
      {
        "url": "/projects/fur-project/dogs/0T0A1249.jpg",
        "alt": "Dogs - 0T0A1249"
      },
      {
        "url": "/projects/fur-project/dogs/0T0A1275.jpg",
        "alt": "Dogs - 0T0A1275"
      },
      {
        "url": "/projects/fur-project/dogs/0T0A1281.jpg",
        "alt": "Dogs - 0T0A1281"
      },
      {
        "url": "/projects/fur-project/dogs/0T0A1373.jpg",
        "alt": "Dogs - 0T0A1373"
      },
      {
        "url": "/projects/fur-project/dogs/0T0A1378.jpg",
        "alt": "Dogs - 0T0A1378"
      },
      {
        "url": "/projects/fur-project/dogs/0T0A1380-copyweb.jpg",
        "alt": "Dogs - 0T0A1380 Copyweb"
      },
      {
        "url": "/projects/fur-project/dogs/0T0A1381-2.jpg",
        "alt": "Dogs - 0T0A1381 2"
      },
      {
        "url": "/projects/fur-project/dogs/0T0A1388.jpg",
        "alt": "Dogs - 0T0A1388"
      },
      {
        "url": "/projects/fur-project/dogs/0T0A1454.jpg",
        "alt": "Dogs - 0T0A1454"
      },
      {
        "url": "/projects/fur-project/dogs/0T0A1512-2.jpg",
        "alt": "Dogs - 0T0A1512 2"
      },
      {
        "url": "/projects/fur-project/dogs/0T0A1512web-2.jpg",
        "alt": "Dogs - 0T0A1512web 2"
      },
      {
        "url": "/projects/fur-project/dogs/0T0A1559.jpg",
        "alt": "Dogs - 0T0A1559"
      },
      {
        "url": "/projects/fur-project/dogs/0T0A1634.jpg",
        "alt": "Dogs - 0T0A1634"
      },
      {
        "url": "/projects/fur-project/dogs/0T0A1675.jpg",
        "alt": "Dogs - 0T0A1675"
      },
      {
        "url": "/projects/fur-project/dogs/0T0A1774.jpg",
        "alt": "Dogs - 0T0A1774"
      },
      {
        "url": "/projects/fur-project/dogs/0T0A1785.jpg",
        "alt": "Dogs - 0T0A1785"
      },
      {
        "url": "/projects/fur-project/dogs/0T0A1819.jpg",
        "alt": "Dogs - 0T0A1819"
      },
      {
        "url": "/projects/fur-project/dogs/0T0A1838.jpg",
        "alt": "Dogs - 0T0A1838"
      },
      {
        "url": "/projects/fur-project/dogs/0T0A1843-2.jpg",
        "alt": "Dogs - 0T0A1843 2"
      },
      {
        "url": "/projects/fur-project/dogs/0T0A1843.jpg",
        "alt": "Dogs - 0T0A1843"
      },
      {
        "url": "/projects/fur-project/dogs/0T0A2265.jpg",
        "alt": "Dogs - 0T0A2265"
      },
      {
        "url": "/projects/fur-project/dogs/0T0A2376.jpg",
        "alt": "Dogs - 0T0A2376"
      },
      {
        "url": "/projects/fur-project/dogs/0T0A2604.jpg",
        "alt": "Dogs - 0T0A2604"
      },
      {
        "url": "/projects/fur-project/dogs/0T0A2621.jpg",
        "alt": "Dogs - 0T0A2621"
      },
      {
        "url": "/projects/fur-project/dogs/0T0A2756.jpg",
        "alt": "Dogs - 0T0A2756"
      },
      {
        "url": "/projects/fur-project/dogs/0T0A2757.jpg",
        "alt": "Dogs - 0T0A2757"
      },
      {
        "url": "/projects/fur-project/dogs/0T0A2795.jpg",
        "alt": "Dogs - 0T0A2795"
      },
      {
        "url": "/projects/fur-project/dogs/0T0A2864.jpg",
        "alt": "Dogs - 0T0A2864"
      },
      {
        "url": "/projects/fur-project/dogs/0T0A2890.jpg",
        "alt": "Dogs - 0T0A2890"
      },
      {
        "url": "/projects/fur-project/dogs/0T0A2910.jpg",
        "alt": "Dogs - 0T0A2910"
      },
      {
        "url": "/projects/fur-project/dogs/0T0A3898-2.jpg",
        "alt": "Dogs - 0T0A3898 2"
      },
      {
        "url": "/projects/fur-project/dogs/0T0A4380-2.jpg",
        "alt": "Dogs - 0T0A4380 2"
      },
      {
        "url": "/projects/fur-project/dogs/0T0A4444-2.jpg",
        "alt": "Dogs - 0T0A4444 2"
      },
      {
        "url": "/projects/fur-project/dogs/0T0A4525-2.jpg",
        "alt": "Dogs - 0T0A4525 2"
      },
      {
        "url": "/projects/fur-project/dogs/0T0A4532-2.jpg",
        "alt": "Dogs - 0T0A4532 2"
      },
      {
        "url": "/projects/fur-project/dogs/0T0A4572-3.jpg",
        "alt": "Dogs - 0T0A4572 3"
      },
      {
        "url": "/projects/fur-project/dogs/0T0A4579-2.jpg",
        "alt": "Dogs - 0T0A4579 2"
      },
      {
        "url": "/projects/fur-project/dogs/0T0A4583-2.jpg",
        "alt": "Dogs - 0T0A4583 2"
      },
      {
        "url": "/projects/fur-project/dogs/0T0A4597-2.jpg",
        "alt": "Dogs - 0T0A4597 2"
      },
      {
        "url": "/projects/fur-project/dogs/0T0A4692-4-2.jpg",
        "alt": "Dogs - 0T0A4692 4 2"
      },
      {
        "url": "/projects/fur-project/dogs/0T0A4702-2-2.jpg",
        "alt": "Dogs - 0T0A4702 2 2"
      },
      {
        "url": "/projects/fur-project/dogs/0T0A4819-2.jpg",
        "alt": "Dogs - 0T0A4819 2"
      },
      {
        "url": "/projects/fur-project/dogs/0T0A4836-2.jpg",
        "alt": "Dogs - 0T0A4836 2"
      },
      {
        "url": "/projects/fur-project/dogs/0T0A4838-2-2.jpg",
        "alt": "Dogs - 0T0A4838 2 2"
      },
      {
        "url": "/projects/fur-project/dogs/0T0A4911-2.jpg",
        "alt": "Dogs - 0T0A4911 2"
      },
      {
        "url": "/projects/fur-project/dogs/0T0A5056-2.jpg",
        "alt": "Dogs - 0T0A5056 2"
      },
      {
        "url": "/projects/fur-project/dogs/0T0A5095-3.jpg",
        "alt": "Dogs - 0T0A5095 3"
      },
      {
        "url": "/projects/fur-project/dogs/0T0A5132-3.jpg",
        "alt": "Dogs - 0T0A5132 3"
      },
      {
        "url": "/projects/fur-project/dogs/0T0A5161-2.jpg",
        "alt": "Dogs - 0T0A5161 2"
      },
      {
        "url": "/projects/fur-project/dogs/0T0A5210-2.jpg",
        "alt": "Dogs - 0T0A5210 2"
      },
      {
        "url": "/projects/fur-project/dogs/0T0A5221.jpg",
        "alt": "Dogs - 0T0A5221"
      },
      {
        "url": "/projects/fur-project/dogs/0T0A5254-2.jpg",
        "alt": "Dogs - 0T0A5254 2"
      },
      {
        "url": "/projects/fur-project/dogs/0T0A5285-2.jpg",
        "alt": "Dogs - 0T0A5285 2"
      },
      {
        "url": "/projects/fur-project/dogs/0T0A5299-2.jpg",
        "alt": "Dogs - 0T0A5299 2"
      },
      {
        "url": "/projects/fur-project/dogs/0T0A5303-2.jpg",
        "alt": "Dogs - 0T0A5303 2"
      },
      {
        "url": "/projects/fur-project/dogs/0T0A5360-2.jpg",
        "alt": "Dogs - 0T0A5360 2"
      },
      {
        "url": "/projects/fur-project/dogs/0T0A5410-2-2.jpg",
        "alt": "Dogs - 0T0A5410 2 2"
      },
      {
        "url": "/projects/fur-project/dogs/0T0A5440-Leash-Removal-Leash-Removal.jpg",
        "alt": "Dogs - 0T0A5440 Leash Removal Leash Removal"
      },
      {
        "url": "/projects/fur-project/dogs/0T0A5530-2.jpg",
        "alt": "Dogs - 0T0A5530 2"
      },
      {
        "url": "/projects/fur-project/dogs/0T0A5584-2.jpg",
        "alt": "Dogs - 0T0A5584 2"
      },
      {
        "url": "/projects/fur-project/dogs/0T0A5610-2.jpg",
        "alt": "Dogs - 0T0A5610 2"
      },
      {
        "url": "/projects/fur-project/dogs/0T0A5630-3.jpg",
        "alt": "Dogs - 0T0A5630 3"
      },
      {
        "url": "/projects/fur-project/dogs/0T0A5689-3.jpg",
        "alt": "Dogs - 0T0A5689 3"
      },
      {
        "url": "/projects/fur-project/dogs/0T0A5704-3.jpg",
        "alt": "Dogs - 0T0A5704 3"
      },
      {
        "url": "/projects/fur-project/dogs/0T0A5730-2-2.jpg",
        "alt": "Dogs - 0T0A5730 2 2"
      },
      {
        "url": "/projects/fur-project/dogs/0T0A5787.jpg",
        "alt": "Dogs - 0T0A5787"
      },
      {
        "url": "/projects/fur-project/dogs/0T0A5982-2-2.jpg",
        "alt": "Dogs - 0T0A5982 2 2"
      },
      {
        "url": "/projects/fur-project/dogs/0T0A5997-copyt.jpg",
        "alt": "Dogs - 0T0A5997 Copyt"
      },
      {
        "url": "/projects/fur-project/dogs/0T0A6050-3.jpg",
        "alt": "Dogs - 0T0A6050 3"
      },
      {
        "url": "/projects/fur-project/dogs/0T0A6188-2-3.jpg",
        "alt": "Dogs - 0T0A6188 2 3"
      },
      {
        "url": "/projects/fur-project/dogs/0T0A6225-2-2.jpg",
        "alt": "Dogs - 0T0A6225 2 2"
      },
      {
        "url": "/projects/fur-project/dogs/0T0A6242-2.jpg",
        "alt": "Dogs - 0T0A6242 2"
      },
      {
        "url": "/projects/fur-project/dogs/0T0A6265-copyw-2.jpg",
        "alt": "Dogs - 0T0A6265 Copyw 2"
      },
      {
        "url": "/projects/fur-project/dogs/0T0A6316-3.jpg",
        "alt": "Dogs - 0T0A6316 3"
      },
      {
        "url": "/projects/fur-project/dogs/0T0A6335-2.jpg",
        "alt": "Dogs - 0T0A6335 2"
      },
      {
        "url": "/projects/fur-project/dogs/0T0A6375-copyt-4-2.jpg",
        "alt": "Dogs - 0T0A6375 Copyt 4 2"
      },
      {
        "url": "/projects/fur-project/dogs/0T0A6420-3-2.jpg",
        "alt": "Dogs - 0T0A6420 3 2"
      },
      {
        "url": "/projects/fur-project/dogs/0T0A6491-2-2.jpg",
        "alt": "Dogs - 0T0A6491 2 2"
      },
      {
        "url": "/projects/fur-project/dogs/0T0A6498-3.jpg",
        "alt": "Dogs - 0T0A6498 3"
      },
      {
        "url": "/projects/fur-project/dogs/0T0A6944-2-2.jpg",
        "alt": "Dogs - 0T0A6944 2 2"
      },
      {
        "url": "/projects/fur-project/dogs/0T0A7087-2-2.jpg",
        "alt": "Dogs - 0T0A7087 2 2"
      },
      {
        "url": "/projects/fur-project/dogs/0T0A7161-2-2.jpg",
        "alt": "Dogs - 0T0A7161 2 2"
      },
      {
        "url": "/projects/fur-project/dogs/0T0A7184-2-2.jpg",
        "alt": "Dogs - 0T0A7184 2 2"
      },
      {
        "url": "/projects/fur-project/dogs/0T0A7192-3-2.jpg",
        "alt": "Dogs - 0T0A7192 3 2"
      },
      {
        "url": "/projects/fur-project/dogs/0T0A7197-2-2.jpg",
        "alt": "Dogs - 0T0A7197 2 2"
      },
      {
        "url": "/projects/fur-project/dogs/0T0A7775-3.jpg",
        "alt": "Dogs - 0T0A7775 3"
      },
      {
        "url": "/projects/fur-project/dogs/0T0A7884-2.jpg",
        "alt": "Dogs - 0T0A7884 2"
      },
      {
        "url": "/projects/fur-project/dogs/0T0A8113-3.jpg",
        "alt": "Dogs - 0T0A8113 3"
      },
      {
        "url": "/projects/fur-project/dogs/0T0A8115-3.jpg",
        "alt": "Dogs - 0T0A8115 3"
      },
      {
        "url": "/projects/fur-project/dogs/0T0A8273-3.jpg",
        "alt": "Dogs - 0T0A8273 3"
      },
      {
        "url": "/projects/fur-project/dogs/0T0A8288-copyedit.jpg",
        "alt": "Dogs - 0T0A8288 Copyedit"
      },
      {
        "url": "/projects/fur-project/dogs/0T0A8289-3.jpg",
        "alt": "Dogs - 0T0A8289 3"
      },
      {
        "url": "/projects/fur-project/dogs/0T0A8326-4.jpg",
        "alt": "Dogs - 0T0A8326 4"
      },
      {
        "url": "/projects/fur-project/dogs/0T0A8362-3.jpg",
        "alt": "Dogs - 0T0A8362 3"
      },
      {
        "url": "/projects/fur-project/dogs/0T0A8405-3.jpg",
        "alt": "Dogs - 0T0A8405 3"
      },
      {
        "url": "/projects/fur-project/dogs/0T0A8532-3.jpg",
        "alt": "Dogs - 0T0A8532 3"
      },
      {
        "url": "/projects/fur-project/dogs/0T0A9622.jpg",
        "alt": "Dogs - 0T0A9622"
      },
      {
        "url": "/projects/fur-project/dogs/DSCF7120-3-2.jpg",
        "alt": "Dogs - DSCF7120 3 2"
      },
      {
        "url": "/projects/fur-project/dogs/DSCF7124-2-2.jpg",
        "alt": "Dogs - DSCF7124 2 2"
      },
      {
        "url": "/projects/fur-project/dogs/DSCF7686.jpg",
        "alt": "Dogs - DSCF7686"
      },
      {
        "url": "/projects/fur-project/dogs/DSCF7698-2.jpg",
        "alt": "Dogs - DSCF7698 2"
      },
      {
        "url": "/projects/fur-project/dogs/DSCF8458.jpg",
        "alt": "Dogs - DSCF8458"
      },
      {
        "url": "/projects/fur-project/dogs/DSCF8940-2.jpg",
        "alt": "Dogs - DSCF8940 2"
      },
      {
        "url": "/projects/fur-project/dogs/DSCF8960-2.jpg",
        "alt": "Dogs - DSCF8960 2"
      },
      {
        "url": "/projects/fur-project/dogs/TE33394-2.jpg",
        "alt": "Dogs - TE33394 2"
      },
      {
        "url": "/projects/fur-project/dogs/TE33397-2.jpg",
        "alt": "Dogs - TE33397 2"
      },
      {
        "url": "/projects/fur-project/dogs/TE33405-2.jpg",
        "alt": "Dogs - TE33405 2"
      },
      {
        "url": "/projects/fur-project/dogs/TE35646-2.jpg",
        "alt": "Dogs - TE35646 2"
      },
      {
        "url": "/projects/fur-project/dogs/TE36940edited-copy-3.jpg",
        "alt": "Dogs - TE36940edited Copy 3"
      },
      {
        "url": "/projects/fur-project/dogs/TE39762-2.jpg",
        "alt": "Dogs - TE39762 2"
      },
      {
        "url": "/projects/fur-project/dogs/TE39796-2.jpg",
        "alt": "Dogs - TE39796 2"
      },
      {
        "url": "/projects/fur-project/dogs/TE39825-2.jpg",
        "alt": "Dogs - TE39825 2"
      },
      {
        "url": "/projects/fur-project/dogs/TE39840-copy-2.jpg",
        "alt": "Dogs - TE39840 Copy 2"
      },
      {
        "url": "/projects/fur-project/dogs/TE39882-2.jpg",
        "alt": "Dogs - TE39882 2"
      },
      {
        "url": "/projects/fur-project/dogs/TE39890-copy-2.jpg",
        "alt": "Dogs - TE39890 Copy 2"
      },
      {
        "url": "/projects/fur-project/dogs/TE39964-2.jpg",
        "alt": "Dogs - TE39964 2"
      }
    ],
    "featured": true
  },
];

export const tanyaPortrait = '/profile/tanya-portrait.jpg';
export const stylistPortrait = tanyaPortrait;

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
