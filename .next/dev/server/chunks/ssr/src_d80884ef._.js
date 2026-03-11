module.exports = [
"[project]/src/data/projects.ts [app-ssr] (ecmascript)", ((__turbopack_context__) => {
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
    "instagramPosts",
    ()=>instagramPosts,
    "projects",
    ()=>projects,
    "stylistPortrait",
    ()=>stylistPortrait
]);
const categories = [
    'Editorial',
    'Beauty',
    'Fashion',
    'Portrait',
    'Campaign',
    'Creative Direction',
    'Ecommerce',
    'Runway',
    'Event Dressing'
];
const projects = [
    {
        id: 'vogue-ph',
        title: 'VOGUE PH',
        category: 'Creative Direction',
        year: '2025',
        description: 'A dream come true - fashion assistant for @voguephilippines. Exploring the interaction of Americana (the suit) with Filipiniana. Utmost gratitude to the Vogue team for the cross-continental coordination.',
        thumbnail: '/projects/vogue-ph/1.jpg',
        images: [
            {
                url: '/projects/vogue-ph/1.jpg',
                alt: 'VOGUE PH 1'
            },
            {
                url: '/projects/vogue-ph/2.jpg',
                alt: 'VOGUE PH 2'
            },
            {
                url: '/projects/vogue-ph/3.jpg',
                alt: 'VOGUE PH 3'
            },
            {
                url: '/projects/vogue-ph/4.jpg',
                alt: 'VOGUE PH 4'
            },
            {
                url: '/projects/vogue-ph/5.jpg',
                alt: 'VOGUE PH 5'
            },
            {
                url: '/projects/vogue-ph/6.jpg',
                alt: 'VOGUE PH 6'
            },
            {
                url: '/projects/vogue-ph/7.jpg',
                alt: 'VOGUE PH 7'
            },
            {
                url: '/projects/vogue-ph/8.jpg',
                alt: 'VOGUE PH 8'
            }
        ],
        featured: true,
        gridSpan: 'large'
    },
    {
        id: 'grief-suffocation',
        title: 'GRIEF | SUFFOCATION',
        category: 'Editorial',
        year: '2025',
        description: 'A conceptual editorial exploring the themes of grief and suffocation. Shot at Coco\'s Garden Manila, this series features avant-garde styling with pieces from Amihan Aquilizan, Carl Jan Cruz, and more.',
        thumbnail: '/projects/grief-suffocation/1.jpg',
        images: [
            {
                url: '/projects/grief-suffocation/1.jpg',
                alt: 'GRIEF | SUFFOCATION 1'
            },
            {
                url: '/projects/grief-suffocation/2.jpg',
                alt: 'GRIEF | SUFFOCATION 2'
            },
            {
                url: '/projects/grief-suffocation/3.jpg',
                alt: 'GRIEF | SUFFOCATION 3'
            },
            {
                url: '/projects/grief-suffocation/4.jpg',
                alt: 'GRIEF | SUFFOCATION 4'
            },
            {
                url: '/projects/grief-suffocation/5.jpg',
                alt: 'GRIEF | SUFFOCATION 5'
            },
            {
                url: '/projects/grief-suffocation/6.jpg',
                alt: 'GRIEF | SUFFOCATION 6'
            }
        ],
        featured: true,
        gridSpan: 'large'
    },
    {
        id: 'archetype',
        title: 'ARCHETYPE',
        category: 'Runway',
        year: '2025',
        description: 'In threads of stories, archetypes weave, A rebel’s edge, a dreamer’s sleeve. Bold and soft, they dance and play, Fashion whispers, night and day. Identity in every seam.',
        thumbnail: '/projects/archetype/1.jpg',
        images: [
            {
                url: '/projects/archetype/1.jpg',
                alt: 'ARCHETYPE 1'
            },
            {
                url: '/projects/archetype/2.jpg',
                alt: 'ARCHETYPE 2'
            },
            {
                url: '/projects/archetype/3.jpg',
                alt: 'ARCHETYPE 3'
            },
            {
                url: '/projects/archetype/4.jpg',
                alt: 'ARCHETYPE 4'
            },
            {
                url: '/projects/archetype/5.jpg',
                alt: 'ARCHETYPE 5'
            },
            {
                url: '/projects/archetype/6.jpg',
                alt: 'ARCHETYPE 6'
            }
        ],
        featured: true,
        gridSpan: 'large'
    },
    {
        id: 'nova',
        title: 'NOVA',
        category: 'Ecommerce',
        year: '2025',
        description: 'A deep-dive into the heydays of Studio 54. Personal work exploring look inspirations from the iconic disco era, featuring @endemannmenswear and Purple 22 vintage.',
        thumbnail: '/projects/nova/1.jpg',
        images: [
            {
                url: '/projects/nova/1.jpg',
                alt: 'NOVA 1'
            },
            {
                url: '/projects/nova/2.jpg',
                alt: 'NOVA 2'
            },
            {
                url: '/projects/nova/3.jpg',
                alt: 'NOVA 3'
            }
        ],
        featured: true,
        gridSpan: 'large'
    },
    {
        id: 'boys-draft',
        title: 'BOYS | DRAFT MAGAZINE',
        category: 'Event Dressing',
        year: '2026',
        description: 'A joyful exploration of wonder, "teenage dreams", and growing up. Creative Direction and Photography @boyshootsworld. Styling @the.stylistgenesis for Draft Magazine.',
        thumbnail: '/projects/boys/1.jpg',
        images: [
            {
                url: '/projects/boys/1.jpg',
                alt: 'BOYS | DRAFT MAGAZINE 1'
            },
            {
                url: '/projects/boys/2.jpg',
                alt: 'BOYS | DRAFT MAGAZINE 2'
            },
            {
                url: '/projects/boys/3.jpg',
                alt: 'BOYS | DRAFT MAGAZINE 3'
            },
            {
                url: '/projects/boys/4.jpg',
                alt: 'BOYS | DRAFT MAGAZINE 4'
            },
            {
                url: '/projects/boys/5.jpg',
                alt: 'BOYS | DRAFT MAGAZINE 5'
            },
            {
                url: '/projects/boys/6.jpg',
                alt: 'BOYS | DRAFT MAGAZINE 6'
            },
            {
                url: '/projects/boys/7.jpg',
                alt: 'BOYS | DRAFT MAGAZINE 7'
            }
        ],
        featured: true,
        gridSpan: 'large'
    },
    {
        id: 'boys-editorial',
        title: 'BOYS | EDITORIAL',
        category: 'Editorial',
        year: '2026',
        description: 'Further explorations of "BOYS". An editorial series focusing on youthful energy and avant-garde styling.',
        thumbnail: '/projects/project6/1.jpg',
        images: [
            {
                url: '/projects/project6/1.jpg',
                alt: 'BOYS | EDITORIAL 1'
            },
            {
                url: '/projects/project6/2.jpg',
                alt: 'BOYS | EDITORIAL 2'
            },
            {
                url: '/projects/project6/3.jpg',
                alt: 'BOYS | EDITORIAL 3'
            },
            {
                url: '/projects/project6/4.jpg',
                alt: 'BOYS | EDITORIAL 4'
            }
        ],
        featured: true,
        gridSpan: 'medium'
    },
    {
        id: 'grief-outtakes',
        title: 'OUTTAKES FROM "GRIEF"',
        category: 'Editorial',
        year: '2026',
        description: 'Shot on location at Coco\'s Garden, Manila. Raw outtakes and behind-the-scenes moments from the "GRIEF" editorial series.',
        thumbnail: '/projects/project7/1.jpg',
        images: [
            {
                url: '/projects/project7/1.jpg',
                alt: 'GRIEF OUTTAKES 1'
            },
            {
                url: '/projects/project7/2.jpg',
                alt: 'GRIEF OUTTAKES 2'
            },
            {
                url: '/projects/project7/3.jpg',
                alt: 'GRIEF OUTTAKES 3'
            },
            {
                url: '/projects/project7/4.jpg',
                alt: 'GRIEF OUTTAKES 4'
            },
            {
                url: '/projects/project7/5.jpg',
                alt: 'GRIEF OUTTAKES 5'
            }
        ],
        featured: false,
        gridSpan: 'medium'
    },
    {
        id: 'archetype-outtakes',
        title: 'OUTTAKES FOR "ARCHETYPE"',
        category: 'Editorial',
        year: '2026',
        description: 'Outtakes for "archetype" @mindly.journal. Exploring characters and storytelling through fashion.',
        thumbnail: '/projects/project8/1.jpg',
        images: [
            {
                url: '/projects/project8/1.jpg',
                alt: 'ARCHETYPE OUTTAKES 1'
            },
            {
                url: '/projects/project8/2.jpg',
                alt: 'ARCHETYPE OUTTAKES 2'
            },
            {
                url: '/projects/project8/3.jpg',
                alt: 'ARCHETYPE OUTTAKES 3'
            }
        ],
        featured: false,
        gridSpan: 'small'
    },
    {
        id: 'grief-acceptance',
        title: 'GRIEF | ACCEPTANCE',
        category: 'Editorial',
        year: '2025',
        description: 'Blurred memories yet so familiar, every presence stitched by thread, layers of garments, a part of me now. Shot on location at Coco\'s Garden, Manila.',
        thumbnail: '/projects/project9/1.jpg',
        images: [
            {
                url: '/projects/project9/1.jpg',
                alt: 'GRIEF ACCEPTANCE 1'
            },
            {
                url: '/projects/project9/2.jpg',
                alt: 'GRIEF ACCEPTANCE 2'
            },
            {
                url: '/projects/project9/3.jpg',
                alt: 'GRIEF ACCEPTANCE 3'
            },
            {
                url: '/projects/project9/4.jpg',
                alt: 'GRIEF ACCEPTANCE 4'
            },
            {
                url: '/projects/project9/5.jpg',
                alt: 'GRIEF ACCEPTANCE 5'
            },
            {
                url: '/projects/project9/6.jpg',
                alt: 'GRIEF ACCEPTANCE 6'
            }
        ],
        featured: true,
        gridSpan: 'large'
    },
    {
        id: 'grief-longing',
        title: 'GRIEF | LONGING',
        category: 'Editorial',
        year: '2025',
        description: 'A profound look into the state of longing within the "GRIEF" narrative. Shot at Coco\'s Garden Manila, featuring experimental silhouettes such as the Carl Jan Cruz Kurtina Gown, L\'Eblemoria Modular Basahan Dress, and pieces from Amihan Aquilizan.',
        thumbnail: '/projects/project10/1.jpg',
        images: [
            {
                url: '/projects/project10/1.jpg',
                alt: 'GRIEF | LONGING 1'
            },
            {
                url: '/projects/project10/2.jpg',
                alt: 'GRIEF | LONGING 2'
            },
            {
                url: '/projects/project10/3.jpg',
                alt: 'GRIEF | LONGING 3'
            },
            {
                url: '/projects/project10/4.jpg',
                alt: 'GRIEF | LONGING 4'
            },
            {
                url: '/projects/project10/5.jpg',
                alt: 'GRIEF | LONGING 5'
            }
        ],
        featured: false,
        gridSpan: 'medium'
    },
    {
        id: 'disorder-red',
        title: 'DISORDER ~ PT.1 ~ RED',
        category: 'Campaign',
        year: '2025',
        description: '"Ecstasy meets agony meets ecstasy again." A vivid, red-drenched exploration of identity and the self-discarded. Dreaming of shapes, colours, and textures to marry minds and freely explore unwoven paths together. Is an identity born, formed, found, cherrypicked, discarded, loved, loathed? Which one; who knows.',
        thumbnail: '/projects/project11/1.jpg',
        images: [
            {
                url: '/projects/project11/1.jpg',
                alt: 'DISORDER ~ PT.1 ~ RED 1'
            },
            {
                url: '/projects/project11/2.jpg',
                alt: 'DISORDER ~ PT.1 ~ RED 2'
            },
            {
                url: '/projects/project11/3.jpg',
                alt: 'DISORDER ~ PT.1 ~ RED 3'
            },
            {
                url: '/projects/project11/4.jpg',
                alt: 'DISORDER ~ PT.1 ~ RED 4'
            }
        ],
        featured: true,
        gridSpan: 'medium'
    },
    {
        id: 'mindly-archetype',
        title: 'MINDLY JOURNAL | ARCHETYPE',
        category: 'Creative Direction',
        year: '2025',
        description: 'In threads of stories, archetypes weave, a rebel\'s edge, a dreamer\'s sleeve. Bold and soft, they dance and play. Creative direction and styling for Mindly Journal, featuring archival wardrobe from Celine, Dior, and Chrome Hearts.',
        thumbnail: '/projects/project12/1.jpg',
        images: [
            {
                url: '/projects/project12/1.jpg',
                alt: 'MINDLY JOURNAL | ARCHETYPE 1'
            },
            {
                url: '/projects/project12/2.jpg',
                alt: 'MINDLY JOURNAL | ARCHETYPE 2'
            },
            {
                url: '/projects/project12/3.jpg',
                alt: 'MINDLY JOURNAL | ARCHETYPE 3'
            },
            {
                url: '/projects/project12/4.jpg',
                alt: 'MINDLY JOURNAL | ARCHETYPE 4'
            },
            {
                url: '/projects/project12/5.jpg',
                alt: 'MINDLY JOURNAL | ARCHETYPE 5'
            }
        ],
        featured: true,
        gridSpan: 'large'
    }
];
const instagramPosts = [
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
const stylistPortrait = '/profile/profile.jpg';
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
}),
"[project]/src/app/about/page.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>AboutPage
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/app-dir/link.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$image$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/image.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$projects$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/data/projects.ts [app-ssr] (ecmascript)");
'use client';
;
;
;
;
;
function AboutPage() {
    const [isVisible, setIsVisible] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const [imageLoaded, setImageLoaded] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const contentRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(null);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        window.scrollTo(0, 0);
        const timer = setTimeout(()=>setIsVisible(true), 100);
        return ()=>clearTimeout(timer);
    }, []);
    const clients = [
        'Vogue',
        'Harper\'s Bazaar',
        'Nike',
        'Adidas',
        'Zara',
        'Dior',
        'Gucci',
        'Elle',
        'W Magazine',
        'i-D'
    ];
    const publications = [
        'Vogue Italia',
        'Dazed Magazine',
        'AnOther Magazine',
        'The Gentlewoman',
        'Numéro',
        'CR Fashion Book'
    ];
    const awards = [
        'Fashion Stylist of the Year — Nominee, 2025',
        'Vogue Philippines — Featured Stylist, 2025',
        'Creative Director Recognition — Manila Fashion Week, 2024',
        'Best Editorial Styling — Southeast Asia Fashion Awards, 2023'
    ];
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "min-h-screen bg-[#0b0b0b]",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "pt-28 md:pt-36 pb-20 md:pb-28 max-w-[1400px] mx-auto px-6 md:px-10 lg:px-16",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: `transition-all duration-1000 ease-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`,
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "relative overflow-hidden bg-[#111111] sticky top-32",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$image$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                    src: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$projects$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["stylistPortrait"],
                                    alt: "THE STYLIST GENESIS - Fashion Stylist",
                                    width: 800,
                                    height: 1200,
                                    onLoad: ()=>setImageLoaded(true),
                                    className: `w-full h-auto transition-opacity duration-700 ${imageLoaded ? 'opacity-100' : 'opacity-0'}`,
                                    priority: true
                                }, void 0, false, {
                                    fileName: "[project]/src/app/about/page.tsx",
                                    lineNumber: 47,
                                    columnNumber: 29
                                }, this),
                                !imageLoaded && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "aspect-[3/4] bg-[#111111] animate-pulse"
                                }, void 0, false, {
                                    fileName: "[project]/src/app/about/page.tsx",
                                    lineNumber: 58,
                                    columnNumber: 33
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/app/about/page.tsx",
                            lineNumber: 46,
                            columnNumber: 25
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/src/app/about/page.tsx",
                        lineNumber: 42,
                        columnNumber: 21
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        ref: contentRef,
                        className: `transition-all duration-1000 ease-out delay-200 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`,
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "text-[10px] tracking-[0.3em] uppercase text-[#9a9a9a] font-sans font-light mb-4",
                                children: "About"
                            }, void 0, false, {
                                fileName: "[project]/src/app/about/page.tsx",
                                lineNumber: 70,
                                columnNumber: 25
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                                className: "font-serif text-4xl md:text-5xl text-[#eaeaea] font-light tracking-[0.03em] mb-10",
                                children: "THE STYLIST GENESIS"
                            }, void 0, false, {
                                fileName: "[project]/src/app/about/page.tsx",
                                lineNumber: 73,
                                columnNumber: 25
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "space-y-5 mb-16",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "text-[#9a9a9a] text-sm md:text-[15px] font-sans font-light leading-[1.8]",
                                        children: "THE STYLIST GENESIS is a premier fashion styling house dedicated to elevated visual storytelling. Based in the Philippines, Genesis specializes in high-fashion editorials, commercial styling, and creative direction that challenges the boundaries of contemporary aesthetic."
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/about/page.tsx",
                                        lineNumber: 79,
                                        columnNumber: 29
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "text-[#9a9a9a] text-sm md:text-[15px] font-sans font-light leading-[1.8]",
                                        children: "The approach is rooted in a deep understanding of garment construction, historical context, and cultural narrative. Every project is a curated architectural study of the body — a dialogue between texture, form, and silhouettes that seeks to reveal the soul of the collection."
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/about/page.tsx",
                                        lineNumber: 85,
                                        columnNumber: 29
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "text-[#9a9a9a] text-sm md:text-[15px] font-sans font-light leading-[1.8]",
                                        children: "Having collaborated with leading international publications and iconic brands like Vogue Philippines, Genesis brings a distinct, cinematic vision to every shoot. The styling is defined by a refined balance of avant-garde experimentation and timeless elegance."
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/about/page.tsx",
                                        lineNumber: 91,
                                        columnNumber: 29
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/app/about/page.tsx",
                                lineNumber: 78,
                                columnNumber: 25
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "border-t border-white/[0.08] mb-12"
                            }, void 0, false, {
                                fileName: "[project]/src/app/about/page.tsx",
                                lineNumber: 100,
                                columnNumber: 25
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "mb-14",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                        className: "text-[10px] tracking-[0.3em] uppercase text-[#9a9a9a] font-sans font-light mb-6",
                                        children: "Selected Clients"
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/about/page.tsx",
                                        lineNumber: 104,
                                        columnNumber: 29
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "flex flex-wrap gap-x-8 gap-y-3",
                                        children: clients.map((client)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "font-serif text-lg md:text-xl text-[#eaeaea]/80 font-light tracking-[0.02em]",
                                                children: client
                                            }, client, false, {
                                                fileName: "[project]/src/app/about/page.tsx",
                                                lineNumber: 109,
                                                columnNumber: 37
                                            }, this))
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/about/page.tsx",
                                        lineNumber: 107,
                                        columnNumber: 29
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/app/about/page.tsx",
                                lineNumber: 103,
                                columnNumber: 25
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "mb-14",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                        className: "text-[10px] tracking-[0.3em] uppercase text-[#9a9a9a] font-sans font-light mb-6",
                                        children: "Publications"
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/about/page.tsx",
                                        lineNumber: 121,
                                        columnNumber: 29
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "flex flex-wrap gap-x-8 gap-y-3",
                                        children: publications.map((pub)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "font-serif text-lg md:text-xl text-[#eaeaea]/80 font-light tracking-[0.02em]",
                                                children: pub
                                            }, pub, false, {
                                                fileName: "[project]/src/app/about/page.tsx",
                                                lineNumber: 126,
                                                columnNumber: 37
                                            }, this))
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/about/page.tsx",
                                        lineNumber: 124,
                                        columnNumber: 29
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/app/about/page.tsx",
                                lineNumber: 120,
                                columnNumber: 25
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                        className: "text-[10px] tracking-[0.3em] uppercase text-[#9a9a9a] font-sans font-light mb-6",
                                        children: "Awards"
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/about/page.tsx",
                                        lineNumber: 138,
                                        columnNumber: 29
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "space-y-3",
                                        children: awards.map((award)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                className: "text-sm text-[#9a9a9a] font-sans font-light leading-relaxed",
                                                children: award
                                            }, award, false, {
                                                fileName: "[project]/src/app/about/page.tsx",
                                                lineNumber: 143,
                                                columnNumber: 37
                                            }, this))
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/about/page.tsx",
                                        lineNumber: 141,
                                        columnNumber: 29
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/app/about/page.tsx",
                                lineNumber: 137,
                                columnNumber: 25
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "border-t border-white/[0.08] mt-14 mb-12"
                            }, void 0, false, {
                                fileName: "[project]/src/app/about/page.tsx",
                                lineNumber: 154,
                                columnNumber: 25
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "text-[#9a9a9a] text-sm font-sans font-light mb-4",
                                        children: "Interested in working together?"
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/about/page.tsx",
                                        lineNumber: 158,
                                        columnNumber: 29
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                        href: "/contact",
                                        className: "inline-block text-xs tracking-[0.3em] uppercase text-[#eaeaea] hover:text-white font-sans font-light border-b border-white/[0.2] hover:border-white/50 pb-1 transition-all duration-500",
                                        children: "Get in Touch"
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/about/page.tsx",
                                        lineNumber: 161,
                                        columnNumber: 29
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/app/about/page.tsx",
                                lineNumber: 157,
                                columnNumber: 25
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/app/about/page.tsx",
                        lineNumber: 64,
                        columnNumber: 21
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/app/about/page.tsx",
                lineNumber: 40,
                columnNumber: 17
            }, this)
        }, void 0, false, {
            fileName: "[project]/src/app/about/page.tsx",
            lineNumber: 38,
            columnNumber: 13
        }, this)
    }, void 0, false, {
        fileName: "[project]/src/app/about/page.tsx",
        lineNumber: 37,
        columnNumber: 9
    }, this);
}
}),
];

//# sourceMappingURL=src_d80884ef._.js.map