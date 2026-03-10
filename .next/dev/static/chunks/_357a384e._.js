(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push([typeof document === "object" ? document.currentScript : undefined,
"[project]/src/data/projects.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "categories",
    ()=>categories,
    "getAdjacentProjects",
    ()=>getAdjacentProjects,
    "getFeaturedProjects",
    ()=>getFeaturedProjects,
    "getProjectById",
    ()=>getProjectById,
    "getProjectsByCategory",
    ()=>getProjectsByCategory,
    "instagramImages",
    ()=>instagramImages,
    "photographerPortrait",
    ()=>photographerPortrait,
    "projects",
    ()=>projects
]);
const categories = [
    'Editorial',
    'Beauty',
    'Fashion',
    'Portrait',
    'Campaign'
];
const projects = [
    {
        id: 'noir-elegance',
        title: 'Noir Elegance',
        category: 'Editorial',
        year: '2025',
        description: 'A study in shadow and form. This editorial explores the intersection of haute couture and cinematic darkness, captured for Vogue Italia.',
        thumbnail: 'https://d64gsuwffb70l.cloudfront.net/69afb09ffd7768ec1efc3078_1773121841317_56323213.jpg',
        images: [
            {
                url: 'https://d64gsuwffb70l.cloudfront.net/69afb09ffd7768ec1efc3078_1773121841317_56323213.jpg',
                alt: 'Noir Elegance 1'
            },
            {
                url: 'https://d64gsuwffb70l.cloudfront.net/69afb09ffd7768ec1efc3078_1773121843692_82bd3cb2.png',
                alt: 'Noir Elegance 2'
            },
            {
                url: 'https://d64gsuwffb70l.cloudfront.net/69afb09ffd7768ec1efc3078_1773121846462_3b80f302.png',
                alt: 'Noir Elegance 3'
            }
        ],
        featured: true,
        gridSpan: 'large'
    },
    {
        id: 'luminous-skin',
        title: 'Luminous Skin',
        category: 'Beauty',
        year: '2025',
        description: 'Exploring the raw beauty of light on skin. A beauty editorial celebrating natural radiance and artistic makeup for Harper\'s Bazaar.',
        thumbnail: 'https://d64gsuwffb70l.cloudfront.net/69afb09ffd7768ec1efc3078_1773121864530_2a61e6a0.jpg',
        images: [
            {
                url: 'https://d64gsuwffb70l.cloudfront.net/69afb09ffd7768ec1efc3078_1773121864530_2a61e6a0.jpg',
                alt: 'Luminous Skin 1'
            },
            {
                url: 'https://d64gsuwffb70l.cloudfront.net/69afb09ffd7768ec1efc3078_1773121865972_3f60a79b.jpg',
                alt: 'Luminous Skin 2'
            },
            {
                url: 'https://d64gsuwffb70l.cloudfront.net/69afb09ffd7768ec1efc3078_1773121866651_9866a3ed.png',
                alt: 'Luminous Skin 3'
            }
        ],
        featured: true,
        gridSpan: 'medium'
    },
    {
        id: 'urban-silhouettes',
        title: 'Urban Silhouettes',
        category: 'Fashion',
        year: '2025',
        description: 'Where architecture meets fashion. Models become part of the urban landscape in this editorial for Dazed Magazine.',
        thumbnail: 'https://d64gsuwffb70l.cloudfront.net/69afb09ffd7768ec1efc3078_1773121886408_35895d92.jpg',
        images: [
            {
                url: 'https://d64gsuwffb70l.cloudfront.net/69afb09ffd7768ec1efc3078_1773121886408_35895d92.jpg',
                alt: 'Urban Silhouettes 1'
            },
            {
                url: 'https://d64gsuwffb70l.cloudfront.net/69afb09ffd7768ec1efc3078_1773121887254_9326da82.jpg',
                alt: 'Urban Silhouettes 2'
            },
            {
                url: 'https://d64gsuwffb70l.cloudfront.net/69afb09ffd7768ec1efc3078_1773121887701_7b067bef.jpg',
                alt: 'Urban Silhouettes 3'
            }
        ],
        featured: true,
        gridSpan: 'medium'
    },
    {
        id: 'the-gaze',
        title: 'The Gaze',
        category: 'Portrait',
        year: '2024',
        description: 'Intimate portrait series exploring vulnerability and strength through the lens of dramatic studio lighting.',
        thumbnail: 'https://d64gsuwffb70l.cloudfront.net/69afb09ffd7768ec1efc3078_1773121918180_6a32cd59.png',
        images: [
            {
                url: 'https://d64gsuwffb70l.cloudfront.net/69afb09ffd7768ec1efc3078_1773121918180_6a32cd59.png',
                alt: 'The Gaze 1'
            },
            {
                url: 'https://d64gsuwffb70l.cloudfront.net/69afb09ffd7768ec1efc3078_1773121916168_3b582761.jpg',
                alt: 'The Gaze 2'
            },
            {
                url: 'https://d64gsuwffb70l.cloudfront.net/69afb09ffd7768ec1efc3078_1773121915568_0138d915.jpg',
                alt: 'The Gaze 3'
            }
        ],
        featured: false,
        gridSpan: 'small'
    },
    {
        id: 'midnight-bloom',
        title: 'Midnight Bloom',
        category: 'Campaign',
        year: '2025',
        description: 'Spring/Summer campaign for a luxury fashion house. Dark florals meet modern elegance in this nocturnal collection.',
        thumbnail: 'https://d64gsuwffb70l.cloudfront.net/69afb09ffd7768ec1efc3078_1773121947527_da08818b.png',
        images: [
            {
                url: 'https://d64gsuwffb70l.cloudfront.net/69afb09ffd7768ec1efc3078_1773121947527_da08818b.png',
                alt: 'Midnight Bloom 1'
            },
            {
                url: 'https://d64gsuwffb70l.cloudfront.net/69afb09ffd7768ec1efc3078_1773121946073_6524b431.png',
                alt: 'Midnight Bloom 2'
            },
            {
                url: 'https://d64gsuwffb70l.cloudfront.net/69afb09ffd7768ec1efc3078_1773121939187_1b008ad1.jpg',
                alt: 'Midnight Bloom 3'
            }
        ],
        featured: true,
        gridSpan: 'large'
    },
    {
        id: 'ethereal-light',
        title: 'Ethereal Light',
        category: 'Editorial',
        year: '2024',
        description: 'An ethereal exploration of light and shadow, shot on location in abandoned industrial spaces for i-D Magazine.',
        thumbnail: 'https://d64gsuwffb70l.cloudfront.net/69afb09ffd7768ec1efc3078_1773121843692_82bd3cb2.png',
        images: [
            {
                url: 'https://d64gsuwffb70l.cloudfront.net/69afb09ffd7768ec1efc3078_1773121843692_82bd3cb2.png',
                alt: 'Ethereal Light 1'
            },
            {
                url: 'https://d64gsuwffb70l.cloudfront.net/69afb09ffd7768ec1efc3078_1773121841317_56323213.jpg',
                alt: 'Ethereal Light 2'
            },
            {
                url: 'https://d64gsuwffb70l.cloudfront.net/69afb09ffd7768ec1efc3078_1773121845156_f401ace3.jpg',
                alt: 'Ethereal Light 3'
            }
        ],
        featured: false,
        gridSpan: 'medium'
    },
    {
        id: 'velvet-hours',
        title: 'Velvet Hours',
        category: 'Beauty',
        year: '2024',
        description: 'A beauty story about the golden hours between dusk and darkness. Rich textures and luminous skin for Allure.',
        thumbnail: 'https://d64gsuwffb70l.cloudfront.net/69afb09ffd7768ec1efc3078_1773121865972_3f60a79b.jpg',
        images: [
            {
                url: 'https://d64gsuwffb70l.cloudfront.net/69afb09ffd7768ec1efc3078_1773121865972_3f60a79b.jpg',
                alt: 'Velvet Hours 1'
            },
            {
                url: 'https://d64gsuwffb70l.cloudfront.net/69afb09ffd7768ec1efc3078_1773121866140_62f7c632.png',
                alt: 'Velvet Hours 2'
            },
            {
                url: 'https://d64gsuwffb70l.cloudfront.net/69afb09ffd7768ec1efc3078_1773121864530_2a61e6a0.jpg',
                alt: 'Velvet Hours 3'
            }
        ],
        featured: false,
        gridSpan: 'small'
    },
    {
        id: 'concrete-dreams',
        title: 'Concrete Dreams',
        category: 'Fashion',
        year: '2024',
        description: 'Brutalist architecture as a backdrop for avant-garde fashion. A visual dialogue between structure and fluidity.',
        thumbnail: 'https://d64gsuwffb70l.cloudfront.net/69afb09ffd7768ec1efc3078_1773121887254_9326da82.jpg',
        images: [
            {
                url: 'https://d64gsuwffb70l.cloudfront.net/69afb09ffd7768ec1efc3078_1773121887254_9326da82.jpg',
                alt: 'Concrete Dreams 1'
            },
            {
                url: 'https://d64gsuwffb70l.cloudfront.net/69afb09ffd7768ec1efc3078_1773121888057_ff2fd246.png',
                alt: 'Concrete Dreams 2'
            },
            {
                url: 'https://d64gsuwffb70l.cloudfront.net/69afb09ffd7768ec1efc3078_1773121886408_35895d92.jpg',
                alt: 'Concrete Dreams 3'
            }
        ],
        featured: false,
        gridSpan: 'medium'
    },
    {
        id: 'inner-worlds',
        title: 'Inner Worlds',
        category: 'Portrait',
        year: '2024',
        description: 'A deeply personal portrait series capturing the quiet intensity of creative minds. Shot in natural light.',
        thumbnail: 'https://d64gsuwffb70l.cloudfront.net/69afb09ffd7768ec1efc3078_1773121916168_3b582761.jpg',
        images: [
            {
                url: 'https://d64gsuwffb70l.cloudfront.net/69afb09ffd7768ec1efc3078_1773121916168_3b582761.jpg',
                alt: 'Inner Worlds 1'
            },
            {
                url: 'https://d64gsuwffb70l.cloudfront.net/69afb09ffd7768ec1efc3078_1773121915963_64c7c914.jpg',
                alt: 'Inner Worlds 2'
            },
            {
                url: 'https://d64gsuwffb70l.cloudfront.net/69afb09ffd7768ec1efc3078_1773121918180_6a32cd59.png',
                alt: 'Inner Worlds 3'
            }
        ],
        featured: true,
        gridSpan: 'small'
    },
    {
        id: 'chrome-hearts',
        title: 'Chrome Hearts',
        category: 'Campaign',
        year: '2024',
        description: 'Luxury accessories campaign blending industrial aesthetics with refined elegance. Shot in a converted warehouse.',
        thumbnail: 'https://d64gsuwffb70l.cloudfront.net/69afb09ffd7768ec1efc3078_1773121946073_6524b431.png',
        images: [
            {
                url: 'https://d64gsuwffb70l.cloudfront.net/69afb09ffd7768ec1efc3078_1773121946073_6524b431.png',
                alt: 'Chrome Hearts 1'
            },
            {
                url: 'https://d64gsuwffb70l.cloudfront.net/69afb09ffd7768ec1efc3078_1773121945085_94f355f1.png',
                alt: 'Chrome Hearts 2'
            },
            {
                url: 'https://d64gsuwffb70l.cloudfront.net/69afb09ffd7768ec1efc3078_1773121947527_da08818b.png',
                alt: 'Chrome Hearts 3'
            }
        ],
        featured: false,
        gridSpan: 'medium'
    },
    {
        id: 'shadow-play',
        title: 'Shadow Play',
        category: 'Editorial',
        year: '2024',
        description: 'Playing with light and absence. A monochromatic editorial that strips fashion down to its essential forms.',
        thumbnail: 'https://d64gsuwffb70l.cloudfront.net/69afb09ffd7768ec1efc3078_1773121846462_3b80f302.png',
        images: [
            {
                url: 'https://d64gsuwffb70l.cloudfront.net/69afb09ffd7768ec1efc3078_1773121846462_3b80f302.png',
                alt: 'Shadow Play 1'
            },
            {
                url: 'https://d64gsuwffb70l.cloudfront.net/69afb09ffd7768ec1efc3078_1773121843692_82bd3cb2.png',
                alt: 'Shadow Play 2'
            },
            {
                url: 'https://d64gsuwffb70l.cloudfront.net/69afb09ffd7768ec1efc3078_1773121845156_f401ace3.jpg',
                alt: 'Shadow Play 3'
            }
        ],
        featured: false,
        gridSpan: 'large'
    },
    {
        id: 'glass-skin',
        title: 'Glass Skin',
        category: 'Beauty',
        year: '2023',
        description: 'The art of luminous, dewy skin. A beauty editorial celebrating the Korean glass skin trend for W Magazine.',
        thumbnail: 'https://d64gsuwffb70l.cloudfront.net/69afb09ffd7768ec1efc3078_1773121866651_9866a3ed.png',
        images: [
            {
                url: 'https://d64gsuwffb70l.cloudfront.net/69afb09ffd7768ec1efc3078_1773121866651_9866a3ed.png',
                alt: 'Glass Skin 1'
            },
            {
                url: 'https://d64gsuwffb70l.cloudfront.net/69afb09ffd7768ec1efc3078_1773121864530_2a61e6a0.jpg',
                alt: 'Glass Skin 2'
            },
            {
                url: 'https://d64gsuwffb70l.cloudfront.net/69afb09ffd7768ec1efc3078_1773121865972_3f60a79b.jpg',
                alt: 'Glass Skin 3'
            }
        ],
        featured: false,
        gridSpan: 'small'
    },
    {
        id: 'after-dark',
        title: 'After Dark',
        category: 'Fashion',
        year: '2023',
        description: 'Nocturnal fashion captured under city lights. A love letter to nighttime style for AnOther Magazine.',
        thumbnail: 'https://d64gsuwffb70l.cloudfront.net/69afb09ffd7768ec1efc3078_1773121887701_7b067bef.jpg',
        images: [
            {
                url: 'https://d64gsuwffb70l.cloudfront.net/69afb09ffd7768ec1efc3078_1773121887701_7b067bef.jpg',
                alt: 'After Dark 1'
            },
            {
                url: 'https://d64gsuwffb70l.cloudfront.net/69afb09ffd7768ec1efc3078_1773121886408_35895d92.jpg',
                alt: 'After Dark 2'
            },
            {
                url: 'https://d64gsuwffb70l.cloudfront.net/69afb09ffd7768ec1efc3078_1773121887254_9326da82.jpg',
                alt: 'After Dark 3'
            }
        ],
        featured: false,
        gridSpan: 'medium'
    },
    {
        id: 'quiet-strength',
        title: 'Quiet Strength',
        category: 'Portrait',
        year: '2023',
        description: 'Portraits that speak volumes in silence. A series exploring the power of stillness and presence.',
        thumbnail: 'https://d64gsuwffb70l.cloudfront.net/69afb09ffd7768ec1efc3078_1773121915568_0138d915.jpg',
        images: [
            {
                url: 'https://d64gsuwffb70l.cloudfront.net/69afb09ffd7768ec1efc3078_1773121915568_0138d915.jpg',
                alt: 'Quiet Strength 1'
            },
            {
                url: 'https://d64gsuwffb70l.cloudfront.net/69afb09ffd7768ec1efc3078_1773121916168_3b582761.jpg',
                alt: 'Quiet Strength 2'
            },
            {
                url: 'https://d64gsuwffb70l.cloudfront.net/69afb09ffd7768ec1efc3078_1773121915963_64c7c914.jpg',
                alt: 'Quiet Strength 3'
            }
        ],
        featured: false,
        gridSpan: 'small'
    },
    {
        id: 'new-wave',
        title: 'New Wave',
        category: 'Campaign',
        year: '2023',
        description: 'A campaign for emerging designers pushing the boundaries of contemporary fashion. Fresh perspectives, bold vision.',
        thumbnail: 'https://d64gsuwffb70l.cloudfront.net/69afb09ffd7768ec1efc3078_1773121939187_1b008ad1.jpg',
        images: [
            {
                url: 'https://d64gsuwffb70l.cloudfront.net/69afb09ffd7768ec1efc3078_1773121939187_1b008ad1.jpg',
                alt: 'New Wave 1'
            },
            {
                url: 'https://d64gsuwffb70l.cloudfront.net/69afb09ffd7768ec1efc3078_1773121947527_da08818b.png',
                alt: 'New Wave 2'
            },
            {
                url: 'https://d64gsuwffb70l.cloudfront.net/69afb09ffd7768ec1efc3078_1773121945085_94f355f1.png',
                alt: 'New Wave 3'
            }
        ],
        featured: false,
        gridSpan: 'medium'
    },
    {
        id: 'raw-beauty',
        title: 'Raw Beauty',
        category: 'Editorial',
        year: '2023',
        description: 'Unretouched, unfiltered. An editorial celebrating imperfection and authentic beauty for The Gentlewoman.',
        thumbnail: 'https://d64gsuwffb70l.cloudfront.net/69afb09ffd7768ec1efc3078_1773121845156_f401ace3.jpg',
        images: [
            {
                url: 'https://d64gsuwffb70l.cloudfront.net/69afb09ffd7768ec1efc3078_1773121845156_f401ace3.jpg',
                alt: 'Raw Beauty 1'
            },
            {
                url: 'https://d64gsuwffb70l.cloudfront.net/69afb09ffd7768ec1efc3078_1773121841317_56323213.jpg',
                alt: 'Raw Beauty 2'
            },
            {
                url: 'https://d64gsuwffb70l.cloudfront.net/69afb09ffd7768ec1efc3078_1773121846462_3b80f302.png',
                alt: 'Raw Beauty 3'
            }
        ],
        featured: false,
        gridSpan: 'small'
    },
    {
        id: 'monochrome-soul',
        title: 'Monochrome Soul',
        category: 'Portrait',
        year: '2023',
        description: 'Black and white portraits that reveal the soul beneath the surface. A deeply personal body of work.',
        thumbnail: 'https://d64gsuwffb70l.cloudfront.net/69afb09ffd7768ec1efc3078_1773121915963_64c7c914.jpg',
        images: [
            {
                url: 'https://d64gsuwffb70l.cloudfront.net/69afb09ffd7768ec1efc3078_1773121915963_64c7c914.jpg',
                alt: 'Monochrome Soul 1'
            },
            {
                url: 'https://d64gsuwffb70l.cloudfront.net/69afb09ffd7768ec1efc3078_1773121918180_6a32cd59.png',
                alt: 'Monochrome Soul 2'
            },
            {
                url: 'https://d64gsuwffb70l.cloudfront.net/69afb09ffd7768ec1efc3078_1773121915568_0138d915.jpg',
                alt: 'Monochrome Soul 3'
            }
        ],
        featured: false,
        gridSpan: 'medium'
    },
    {
        id: 'silk-and-shadow',
        title: 'Silk & Shadow',
        category: 'Fashion',
        year: '2023',
        description: 'Luxurious fabrics meet dramatic lighting in this fashion editorial exploring texture and movement.',
        thumbnail: 'https://d64gsuwffb70l.cloudfront.net/69afb09ffd7768ec1efc3078_1773121888057_ff2fd246.png',
        images: [
            {
                url: 'https://d64gsuwffb70l.cloudfront.net/69afb09ffd7768ec1efc3078_1773121888057_ff2fd246.png',
                alt: 'Silk & Shadow 1'
            },
            {
                url: 'https://d64gsuwffb70l.cloudfront.net/69afb09ffd7768ec1efc3078_1773121887701_7b067bef.jpg',
                alt: 'Silk & Shadow 2'
            },
            {
                url: 'https://d64gsuwffb70l.cloudfront.net/69afb09ffd7768ec1efc3078_1773121886408_35895d92.jpg',
                alt: 'Silk & Shadow 3'
            }
        ],
        featured: false,
        gridSpan: 'large'
    },
    {
        id: 'golden-hour',
        title: 'Golden Hour',
        category: 'Beauty',
        year: '2023',
        description: 'Capturing the magic of golden hour light on skin. A warm, luminous beauty story for Elle.',
        thumbnail: 'https://d64gsuwffb70l.cloudfront.net/69afb09ffd7768ec1efc3078_1773121866140_62f7c632.png',
        images: [
            {
                url: 'https://d64gsuwffb70l.cloudfront.net/69afb09ffd7768ec1efc3078_1773121866140_62f7c632.png',
                alt: 'Golden Hour 1'
            },
            {
                url: 'https://d64gsuwffb70l.cloudfront.net/69afb09ffd7768ec1efc3078_1773121866651_9866a3ed.png',
                alt: 'Golden Hour 2'
            },
            {
                url: 'https://d64gsuwffb70l.cloudfront.net/69afb09ffd7768ec1efc3078_1773121865972_3f60a79b.jpg',
                alt: 'Golden Hour 3'
            }
        ],
        featured: false,
        gridSpan: 'small'
    },
    {
        id: 'noir-campaign',
        title: 'Noir Campaign',
        category: 'Campaign',
        year: '2023',
        description: 'A dark, moody campaign for a luxury fragrance brand. Evoking mystery and desire through visual storytelling.',
        thumbnail: 'https://d64gsuwffb70l.cloudfront.net/69afb09ffd7768ec1efc3078_1773121945085_94f355f1.png',
        images: [
            {
                url: 'https://d64gsuwffb70l.cloudfront.net/69afb09ffd7768ec1efc3078_1773121945085_94f355f1.png',
                alt: 'Noir Campaign 1'
            },
            {
                url: 'https://d64gsuwffb70l.cloudfront.net/69afb09ffd7768ec1efc3078_1773121939187_1b008ad1.jpg',
                alt: 'Noir Campaign 2'
            },
            {
                url: 'https://d64gsuwffb70l.cloudfront.net/69afb09ffd7768ec1efc3078_1773121946073_6524b431.png',
                alt: 'Noir Campaign 3'
            }
        ],
        featured: false,
        gridSpan: 'medium'
    }
];
const instagramImages = [
    'https://d64gsuwffb70l.cloudfront.net/69afb09ffd7768ec1efc3078_1773121988501_98376bb2.jpg',
    'https://d64gsuwffb70l.cloudfront.net/69afb09ffd7768ec1efc3078_1773121987970_71d620ec.png',
    'https://d64gsuwffb70l.cloudfront.net/69afb09ffd7768ec1efc3078_1773121995685_90f26c03.png',
    'https://d64gsuwffb70l.cloudfront.net/69afb09ffd7768ec1efc3078_1773121990627_1919b349.jpg',
    'https://d64gsuwffb70l.cloudfront.net/69afb09ffd7768ec1efc3078_1773121991565_f2328bca.jpg',
    'https://d64gsuwffb70l.cloudfront.net/69afb09ffd7768ec1efc3078_1773121993245_8a11a485.jpg'
];
const photographerPortrait = 'https://d64gsuwffb70l.cloudfront.net/69afb09ffd7768ec1efc3078_1773121966129_fc39d984.jpg';
function getProjectById(id) {
    return projects.find((p)=>p.id === id);
}
function getProjectsByCategory(category) {
    return projects.filter((p)=>p.category === category);
}
function getFeaturedProjects() {
    return projects.filter((p)=>p.featured);
}
function getAdjacentProjects(id) {
    const index = projects.findIndex((p)=>p.id === id);
    return {
        prev: index > 0 ? projects[index - 1] : null,
        next: index < projects.length - 1 ? projects[index + 1] : null
    };
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/Lightbox.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/x.js [app-client] (ecmascript) <export default as X>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$left$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronLeft$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/chevron-left.js [app-client] (ecmascript) <export default as ChevronLeft>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$right$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronRight$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/chevron-right.js [app-client] (ecmascript) <export default as ChevronRight>");
;
var _s = __turbopack_context__.k.signature();
'use client';
;
;
const Lightbox = ({ images, initialIndex = 0, isOpen, onClose })=>{
    _s();
    const [currentIndex, setCurrentIndex] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(initialIndex);
    const [isAnimating, setIsAnimating] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const touchStartX = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(0);
    const touchEndX = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(0);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "Lightbox.useEffect": ()=>{
            if (isOpen) {
                setCurrentIndex(initialIndex);
                document.body.style.overflow = 'hidden';
            } else {
                document.body.style.overflow = '';
            }
            return ({
                "Lightbox.useEffect": ()=>{
                    document.body.style.overflow = '';
                }
            })["Lightbox.useEffect"];
        }
    }["Lightbox.useEffect"], [
        isOpen,
        initialIndex
    ]);
    const goNext = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "Lightbox.useCallback[goNext]": ()=>{
            if (isAnimating) return;
            setIsAnimating(true);
            setCurrentIndex({
                "Lightbox.useCallback[goNext]": (prev)=>(prev + 1) % images.length
            }["Lightbox.useCallback[goNext]"]);
            setTimeout({
                "Lightbox.useCallback[goNext]": ()=>setIsAnimating(false)
            }["Lightbox.useCallback[goNext]"], 400);
        }
    }["Lightbox.useCallback[goNext]"], [
        images.length,
        isAnimating
    ]);
    const goPrev = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "Lightbox.useCallback[goPrev]": ()=>{
            if (isAnimating) return;
            setIsAnimating(true);
            setCurrentIndex({
                "Lightbox.useCallback[goPrev]": (prev)=>(prev - 1 + images.length) % images.length
            }["Lightbox.useCallback[goPrev]"]);
            setTimeout({
                "Lightbox.useCallback[goPrev]": ()=>setIsAnimating(false)
            }["Lightbox.useCallback[goPrev]"], 400);
        }
    }["Lightbox.useCallback[goPrev]"], [
        images.length,
        isAnimating
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "Lightbox.useEffect": ()=>{
            if (!isOpen) return;
            const handleKeyDown = {
                "Lightbox.useEffect.handleKeyDown": (e)=>{
                    if (e.key === 'Escape') onClose();
                    if (e.key === 'ArrowRight') goNext();
                    if (e.key === 'ArrowLeft') goPrev();
                }
            }["Lightbox.useEffect.handleKeyDown"];
            window.addEventListener('keydown', handleKeyDown);
            return ({
                "Lightbox.useEffect": ()=>window.removeEventListener('keydown', handleKeyDown)
            })["Lightbox.useEffect"];
        }
    }["Lightbox.useEffect"], [
        isOpen,
        onClose,
        goNext,
        goPrev
    ]);
    const handleTouchStart = (e)=>{
        touchStartX.current = e.touches[0].clientX;
    };
    const handleTouchMove = (e)=>{
        touchEndX.current = e.touches[0].clientX;
    };
    const handleTouchEnd = ()=>{
        const diff = touchStartX.current - touchEndX.current;
        if (Math.abs(diff) > 50) {
            if (diff > 0) goNext();
            else goPrev();
        }
    };
    if (!isOpen) return null;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "fixed inset-0 z-[200] bg-[#0b0b0b]/95 backdrop-blur-sm flex items-center justify-center",
        onTouchStart: handleTouchStart,
        onTouchMove: handleTouchMove,
        onTouchEnd: handleTouchEnd,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                onClick: onClose,
                className: "absolute top-6 right-6 z-10 p-3 text-[#9a9a9a] hover:text-white transition-colors duration-300",
                "aria-label": "Close lightbox",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__["X"], {
                    size: 20,
                    strokeWidth: 1
                }, void 0, false, {
                    fileName: "[project]/src/components/Lightbox.tsx",
                    lineNumber: 90,
                    columnNumber: 9
                }, ("TURBOPACK compile-time value", void 0))
            }, void 0, false, {
                fileName: "[project]/src/components/Lightbox.tsx",
                lineNumber: 85,
                columnNumber: 7
            }, ("TURBOPACK compile-time value", void 0)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "absolute top-7 left-6 z-10",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                    className: "text-[11px] tracking-[0.2em] uppercase text-[#9a9a9a] font-sans font-light",
                    children: [
                        currentIndex + 1,
                        " / ",
                        images.length
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/Lightbox.tsx",
                    lineNumber: 95,
                    columnNumber: 9
                }, ("TURBOPACK compile-time value", void 0))
            }, void 0, false, {
                fileName: "[project]/src/components/Lightbox.tsx",
                lineNumber: 94,
                columnNumber: 7
            }, ("TURBOPACK compile-time value", void 0)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                onClick: goPrev,
                className: "absolute left-4 md:left-8 top-1/2 -translate-y-1/2 z-10 p-3 text-[#9a9a9a] hover:text-white transition-colors duration-300",
                "aria-label": "Previous image",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$left$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronLeft$3e$__["ChevronLeft"], {
                    size: 28,
                    strokeWidth: 1
                }, void 0, false, {
                    fileName: "[project]/src/components/Lightbox.tsx",
                    lineNumber: 106,
                    columnNumber: 9
                }, ("TURBOPACK compile-time value", void 0))
            }, void 0, false, {
                fileName: "[project]/src/components/Lightbox.tsx",
                lineNumber: 101,
                columnNumber: 7
            }, ("TURBOPACK compile-time value", void 0)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                onClick: goNext,
                className: "absolute right-4 md:right-8 top-1/2 -translate-y-1/2 z-10 p-3 text-[#9a9a9a] hover:text-white transition-colors duration-300",
                "aria-label": "Next image",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$right$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronRight$3e$__["ChevronRight"], {
                    size: 28,
                    strokeWidth: 1
                }, void 0, false, {
                    fileName: "[project]/src/components/Lightbox.tsx",
                    lineNumber: 115,
                    columnNumber: 9
                }, ("TURBOPACK compile-time value", void 0))
            }, void 0, false, {
                fileName: "[project]/src/components/Lightbox.tsx",
                lineNumber: 110,
                columnNumber: 7
            }, ("TURBOPACK compile-time value", void 0)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "w-full h-full flex items-center justify-center px-16 md:px-24 py-20",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                    src: images[currentIndex].url,
                    alt: images[currentIndex].alt,
                    className: "max-w-full max-h-full object-contain animate-fade-in"
                }, currentIndex, false, {
                    fileName: "[project]/src/components/Lightbox.tsx",
                    lineNumber: 120,
                    columnNumber: 9
                }, ("TURBOPACK compile-time value", void 0))
            }, void 0, false, {
                fileName: "[project]/src/components/Lightbox.tsx",
                lineNumber: 119,
                columnNumber: 7
            }, ("TURBOPACK compile-time value", void 0))
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/Lightbox.tsx",
        lineNumber: 78,
        columnNumber: 5
    }, ("TURBOPACK compile-time value", void 0));
};
_s(Lightbox, "Y1MZmLZaviXUPxLWTXoEnD9EGJU=");
_c = Lightbox;
const __TURBOPACK__default__export__ = Lightbox;
var _c;
__turbopack_context__.k.register(_c, "Lightbox");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/app/project/[id]/page.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>ProjectPage
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/navigation.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/app-dir/link.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$left$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowLeft$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/arrow-left.js [app-client] (ecmascript) <export default as ArrowLeft>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$left$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronLeft$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/chevron-left.js [app-client] (ecmascript) <export default as ChevronLeft>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$right$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronRight$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/chevron-right.js [app-client] (ecmascript) <export default as ChevronRight>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$maximize$2d$2$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Maximize2$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/maximize-2.js [app-client] (ecmascript) <export default as Maximize2>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$projects$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/data/projects.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Lightbox$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/Lightbox.tsx [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
'use client';
;
;
;
;
;
;
function ProjectPage() {
    _s();
    const params = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useParams"])();
    const id = params.id;
    const router = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRouter"])();
    const project = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$projects$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getProjectById"])(id || '');
    const adjacent = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$projects$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getAdjacentProjects"])(id || '');
    const [lightboxOpen, setLightboxOpen] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [lightboxIndex, setLightboxIndex] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(0);
    const [isHeaderVisible, setIsHeaderVisible] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [loadedImages, setLoadedImages] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(new Set());
    const [visibleImages, setVisibleImages] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(new Set());
    const imageRefs = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])([]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "ProjectPage.useEffect": ()=>{
            window.scrollTo(0, 0);
            setIsHeaderVisible(false);
            setLoadedImages(new Set());
            setVisibleImages(new Set());
            const timer = setTimeout({
                "ProjectPage.useEffect.timer": ()=>setIsHeaderVisible(true)
            }["ProjectPage.useEffect.timer"], 100);
            return ({
                "ProjectPage.useEffect": ()=>clearTimeout(timer)
            })["ProjectPage.useEffect"];
        }
    }["ProjectPage.useEffect"], [
        id
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "ProjectPage.useEffect": ()=>{
            const observers = [];
            imageRefs.current.forEach({
                "ProjectPage.useEffect": (el, idx)=>{
                    if (!el) return;
                    const observer = new IntersectionObserver({
                        "ProjectPage.useEffect": ([entry])=>{
                            if (entry.isIntersecting) {
                                setVisibleImages({
                                    "ProjectPage.useEffect": (prev)=>new Set([
                                            ...prev,
                                            idx
                                        ])
                                }["ProjectPage.useEffect"]);
                                observer.unobserve(el);
                            }
                        }
                    }["ProjectPage.useEffect"], {
                        rootMargin: '200px',
                        threshold: 0.05
                    });
                    observer.observe(el);
                    observers.push(observer);
                }
            }["ProjectPage.useEffect"]);
            return ({
                "ProjectPage.useEffect": ()=>observers.forEach({
                        "ProjectPage.useEffect": (o)=>o.disconnect()
                    }["ProjectPage.useEffect"])
            })["ProjectPage.useEffect"];
        }
    }["ProjectPage.useEffect"], [
        id,
        project
    ]);
    if (!project) {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "min-h-screen bg-[#0b0b0b] flex items-center justify-center",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "text-center",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                        className: "font-serif text-3xl text-[#eaeaea] font-light mb-4",
                        children: "Project Not Found"
                    }, void 0, false, {
                        fileName: "[project]/src/app/project/[id]/page.tsx",
                        lineNumber: 59,
                        columnNumber: 21
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                        href: "/work",
                        className: "text-xs tracking-[0.2em] uppercase text-[#9a9a9a] hover:text-white font-sans font-light transition-colors duration-300",
                        children: "Back to Work"
                    }, void 0, false, {
                        fileName: "[project]/src/app/project/[id]/page.tsx",
                        lineNumber: 60,
                        columnNumber: 21
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/app/project/[id]/page.tsx",
                lineNumber: 58,
                columnNumber: 17
            }, this)
        }, void 0, false, {
            fileName: "[project]/src/app/project/[id]/page.tsx",
            lineNumber: 57,
            columnNumber: 13
        }, this);
    }
    const openLightbox = (index)=>{
        setLightboxIndex(index);
        setLightboxOpen(true);
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "min-h-screen bg-[#0b0b0b]",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "fixed top-28 left-6 md:left-10 lg:left-16 z-30",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                    onClick: ()=>router.push('/work'),
                    className: "flex items-center gap-2 text-[#9a9a9a] hover:text-white transition-colors duration-300 group",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$left$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowLeft$3e$__["ArrowLeft"], {
                            size: 16,
                            strokeWidth: 1,
                            className: "transition-transform duration-300 group-hover:-translate-x-1"
                        }, void 0, false, {
                            fileName: "[project]/src/app/project/[id]/page.tsx",
                            lineNumber: 84,
                            columnNumber: 21
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            className: "text-xs tracking-[0.2em] uppercase font-sans font-light",
                            children: "Back"
                        }, void 0, false, {
                            fileName: "[project]/src/app/project/[id]/page.tsx",
                            lineNumber: 85,
                            columnNumber: 21
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/app/project/[id]/page.tsx",
                    lineNumber: 80,
                    columnNumber: 17
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/app/project/[id]/page.tsx",
                lineNumber: 79,
                columnNumber: 13
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: `pt-32 md:pt-44 pb-12 md:pb-20 px-6 md:px-10 lg:px-16 max-w-[1200px] mx-auto transition-all duration-1000 ease-out ${isHeaderVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`,
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex flex-col md:flex-row md:items-end md:justify-between gap-6",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "text-[10px] tracking-[0.3em] uppercase text-[#9a9a9a] font-sans font-light mb-4",
                                        children: project.category
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/project/[id]/page.tsx",
                                        lineNumber: 96,
                                        columnNumber: 25
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                                        className: "font-serif text-4xl md:text-5xl lg:text-6xl text-[#eaeaea] font-light tracking-[0.03em]",
                                        children: project.title
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/project/[id]/page.tsx",
                                        lineNumber: 99,
                                        columnNumber: 25
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/app/project/[id]/page.tsx",
                                lineNumber: 95,
                                columnNumber: 21
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex items-center gap-8 text-[#9a9a9a]",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "text-[11px] tracking-[0.2em] uppercase font-sans font-light",
                                        children: project.year
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/project/[id]/page.tsx",
                                        lineNumber: 104,
                                        columnNumber: 25
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "text-[11px] tracking-[0.2em] uppercase font-sans font-light",
                                        children: [
                                            project.images.length,
                                            " Images"
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/app/project/[id]/page.tsx",
                                        lineNumber: 107,
                                        columnNumber: 25
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/app/project/[id]/page.tsx",
                                lineNumber: 103,
                                columnNumber: 21
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/app/project/[id]/page.tsx",
                        lineNumber: 94,
                        columnNumber: 17
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "mt-8 md:mt-10 text-[#9a9a9a] text-sm md:text-base font-sans font-light leading-relaxed max-w-2xl",
                        children: project.description
                    }, void 0, false, {
                        fileName: "[project]/src/app/project/[id]/page.tsx",
                        lineNumber: 114,
                        columnNumber: 17
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/app/project/[id]/page.tsx",
                lineNumber: 90,
                columnNumber: 13
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "max-w-[1200px] mx-auto px-6 md:px-10 lg:px-16",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "border-t border-white/[0.08]"
                }, void 0, false, {
                    fileName: "[project]/src/app/project/[id]/page.tsx",
                    lineNumber: 121,
                    columnNumber: 17
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/app/project/[id]/page.tsx",
                lineNumber: 120,
                columnNumber: 13
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "py-12 md:py-20 max-w-[1200px] mx-auto px-6 md:px-10 lg:px-16",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "flex flex-col gap-8 md:gap-12",
                    children: project.images.map((image, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            ref: (el)=>{
                                imageRefs.current[i] = el;
                            },
                            className: `relative group cursor-pointer transition-all duration-1000 ease-out ${visibleImages.has(i) ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`,
                            style: {
                                transitionDelay: `${i * 150}ms`
                            },
                            onClick: ()=>openLightbox(i),
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "relative overflow-hidden bg-[#111111]",
                                children: [
                                    visibleImages.has(i) && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                                        src: image.url,
                                        alt: image.alt,
                                        loading: "lazy",
                                        onLoad: ()=>setLoadedImages((prev)=>new Set([
                                                    ...prev,
                                                    i
                                                ])),
                                        className: `w-full transition-all duration-700 ${loadedImages.has(i) ? 'opacity-100' : 'opacity-0'}`
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/project/[id]/page.tsx",
                                        lineNumber: 138,
                                        columnNumber: 37
                                    }, this),
                                    !loadedImages.has(i) && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "aspect-[3/4] bg-[#111111] animate-pulse"
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/project/[id]/page.tsx",
                                        lineNumber: 148,
                                        columnNumber: 37
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-500",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$maximize$2d$2$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Maximize2$3e$__["Maximize2"], {
                                            size: 18,
                                            strokeWidth: 1,
                                            className: "text-white/70"
                                        }, void 0, false, {
                                            fileName: "[project]/src/app/project/[id]/page.tsx",
                                            lineNumber: 153,
                                            columnNumber: 37
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/project/[id]/page.tsx",
                                        lineNumber: 152,
                                        columnNumber: 33
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/app/project/[id]/page.tsx",
                                lineNumber: 136,
                                columnNumber: 29
                            }, this)
                        }, i, false, {
                            fileName: "[project]/src/app/project/[id]/page.tsx",
                            lineNumber: 128,
                            columnNumber: 25
                        }, this))
                }, void 0, false, {
                    fileName: "[project]/src/app/project/[id]/page.tsx",
                    lineNumber: 126,
                    columnNumber: 17
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/app/project/[id]/page.tsx",
                lineNumber: 125,
                columnNumber: 13
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "border-t border-white/[0.08]",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "max-w-[1200px] mx-auto px-6 md:px-10 lg:px-16 py-16 md:py-20",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex items-center justify-between",
                        children: [
                            adjacent.prev ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                href: `/project/${adjacent.prev.id}`,
                                className: "flex items-center gap-3 group",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$left$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronLeft$3e$__["ChevronLeft"], {
                                        size: 16,
                                        strokeWidth: 1,
                                        className: "text-[#9a9a9a] group-hover:text-white transition-all duration-300 group-hover:-translate-x-1"
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/project/[id]/page.tsx",
                                        lineNumber: 171,
                                        columnNumber: 33
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                className: "text-[10px] tracking-[0.3em] uppercase text-[#9a9a9a] font-sans font-light mb-1",
                                                children: "Previous"
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/project/[id]/page.tsx",
                                                lineNumber: 173,
                                                columnNumber: 37
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                className: "font-serif text-lg text-[#eaeaea] font-light group-hover:text-white transition-colors duration-300",
                                                children: adjacent.prev.title
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/project/[id]/page.tsx",
                                                lineNumber: 176,
                                                columnNumber: 37
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/app/project/[id]/page.tsx",
                                        lineNumber: 172,
                                        columnNumber: 33
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/app/project/[id]/page.tsx",
                                lineNumber: 167,
                                columnNumber: 29
                            }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {}, void 0, false, {
                                fileName: "[project]/src/app/project/[id]/page.tsx",
                                lineNumber: 182,
                                columnNumber: 29
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                href: "/work",
                                className: "hidden md:block text-xs tracking-[0.2em] uppercase text-[#9a9a9a] hover:text-white font-sans font-light transition-colors duration-300",
                                children: "All Work"
                            }, void 0, false, {
                                fileName: "[project]/src/app/project/[id]/page.tsx",
                                lineNumber: 186,
                                columnNumber: 25
                            }, this),
                            adjacent.next ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                href: `/project/${adjacent.next.id}`,
                                className: "flex items-center gap-3 group text-right",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                className: "text-[10px] tracking-[0.3em] uppercase text-[#9a9a9a] font-sans font-light mb-1",
                                                children: "Next"
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/project/[id]/page.tsx",
                                                lineNumber: 200,
                                                columnNumber: 37
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                className: "font-serif text-lg text-[#eaeaea] font-light group-hover:text-white transition-colors duration-300",
                                                children: adjacent.next.title
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/project/[id]/page.tsx",
                                                lineNumber: 203,
                                                columnNumber: 37
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/app/project/[id]/page.tsx",
                                        lineNumber: 199,
                                        columnNumber: 33
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$right$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronRight$3e$__["ChevronRight"], {
                                        size: 16,
                                        strokeWidth: 1,
                                        className: "text-[#9a9a9a] group-hover:text-white transition-all duration-300 group-hover:translate-x-1"
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/project/[id]/page.tsx",
                                        lineNumber: 207,
                                        columnNumber: 33
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/app/project/[id]/page.tsx",
                                lineNumber: 195,
                                columnNumber: 29
                            }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {}, void 0, false, {
                                fileName: "[project]/src/app/project/[id]/page.tsx",
                                lineNumber: 210,
                                columnNumber: 29
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/app/project/[id]/page.tsx",
                        lineNumber: 164,
                        columnNumber: 21
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/src/app/project/[id]/page.tsx",
                    lineNumber: 163,
                    columnNumber: 17
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/app/project/[id]/page.tsx",
                lineNumber: 162,
                columnNumber: 13
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Lightbox$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                images: project.images,
                initialIndex: lightboxIndex,
                isOpen: lightboxOpen,
                onClose: ()=>setLightboxOpen(false)
            }, void 0, false, {
                fileName: "[project]/src/app/project/[id]/page.tsx",
                lineNumber: 217,
                columnNumber: 13
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/app/project/[id]/page.tsx",
        lineNumber: 77,
        columnNumber: 9
    }, this);
}
_s(ProjectPage, "PXgJFSQLYEmAf0hxwZi4ZoKj7XA=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useParams"],
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRouter"]
    ];
});
_c = ProjectPage;
var _c;
__turbopack_context__.k.register(_c, "ProjectPage");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/node_modules/lucide-react/dist/esm/icons/arrow-left.js [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>ArrowLeft
]);
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$createLucideIcon$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/createLucideIcon.js [app-client] (ecmascript)");
;
const ArrowLeft = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$createLucideIcon$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])("ArrowLeft", [
    [
        "path",
        {
            d: "m12 19-7-7 7-7",
            key: "1l729n"
        }
    ],
    [
        "path",
        {
            d: "M19 12H5",
            key: "x3x0zl"
        }
    ]
]);
;
 //# sourceMappingURL=arrow-left.js.map
}),
"[project]/node_modules/lucide-react/dist/esm/icons/arrow-left.js [app-client] (ecmascript) <export default as ArrowLeft>", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "ArrowLeft",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$left$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$left$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/arrow-left.js [app-client] (ecmascript)");
}),
"[project]/node_modules/lucide-react/dist/esm/icons/chevron-left.js [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>ChevronLeft
]);
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$createLucideIcon$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/createLucideIcon.js [app-client] (ecmascript)");
;
const ChevronLeft = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$createLucideIcon$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])("ChevronLeft", [
    [
        "path",
        {
            d: "m15 18-6-6 6-6",
            key: "1wnfg3"
        }
    ]
]);
;
 //# sourceMappingURL=chevron-left.js.map
}),
"[project]/node_modules/lucide-react/dist/esm/icons/chevron-left.js [app-client] (ecmascript) <export default as ChevronLeft>", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "ChevronLeft",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$left$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$left$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/chevron-left.js [app-client] (ecmascript)");
}),
"[project]/node_modules/lucide-react/dist/esm/icons/chevron-right.js [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>ChevronRight
]);
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$createLucideIcon$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/createLucideIcon.js [app-client] (ecmascript)");
;
const ChevronRight = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$createLucideIcon$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])("ChevronRight", [
    [
        "path",
        {
            d: "m9 18 6-6-6-6",
            key: "mthhwq"
        }
    ]
]);
;
 //# sourceMappingURL=chevron-right.js.map
}),
"[project]/node_modules/lucide-react/dist/esm/icons/chevron-right.js [app-client] (ecmascript) <export default as ChevronRight>", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "ChevronRight",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$right$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$right$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/chevron-right.js [app-client] (ecmascript)");
}),
"[project]/node_modules/lucide-react/dist/esm/icons/maximize-2.js [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>Maximize2
]);
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$createLucideIcon$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/createLucideIcon.js [app-client] (ecmascript)");
;
const Maximize2 = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$createLucideIcon$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])("Maximize2", [
    [
        "polyline",
        {
            points: "15 3 21 3 21 9",
            key: "mznyad"
        }
    ],
    [
        "polyline",
        {
            points: "9 21 3 21 3 15",
            key: "1avn1i"
        }
    ],
    [
        "line",
        {
            x1: "21",
            x2: "14",
            y1: "3",
            y2: "10",
            key: "ota7mn"
        }
    ],
    [
        "line",
        {
            x1: "3",
            x2: "10",
            y1: "21",
            y2: "14",
            key: "1atl0r"
        }
    ]
]);
;
 //# sourceMappingURL=maximize-2.js.map
}),
"[project]/node_modules/lucide-react/dist/esm/icons/maximize-2.js [app-client] (ecmascript) <export default as Maximize2>", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Maximize2",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$maximize$2d$2$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$maximize$2d$2$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/maximize-2.js [app-client] (ecmascript)");
}),
]);

//# sourceMappingURL=_357a384e._.js.map