module.exports = [
"[project]/src/components/ProjectCard.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$image$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/image.js [app-ssr] (ecmascript)");
'use client';
;
;
;
const aspectRatioMap = {
    default: 'aspect-[3/4]',
    tall: 'aspect-[2/3]',
    wide: 'aspect-[4/5]'
};
const ProjectCard = ({ project, index = 0, onClick })=>{
    const [isLoaded, setIsLoaded] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const [isVisible, setIsVisible] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const cardRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(null);
    // Unified aspect ratio
    const getAspectClass = ()=>'aspect-[4/5]';
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        const el = cardRef.current;
        if (!el) return;
        const observer = new IntersectionObserver(([entry])=>{
            if (entry.isIntersecting) {
                setIsVisible(true);
                observer.unobserve(el);
            }
        }, {
            rootMargin: '100px',
            threshold: 0.05
        });
        observer.observe(el);
        return ()=>observer.disconnect();
    }, []);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        ref: cardRef,
        className: `transition-all duration-[1.2s] ease-[cubic-bezier(0.25,0.46,0.45,0.94)] ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`,
        style: {
            transitionDelay: `${index % 6 * 120}ms`
        },
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            onClick: onClick,
            className: "block group relative overflow-hidden cursor-pointer",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "relative overflow-hidden bg-[#111111]",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: getAspectClass(),
                        children: [
                            isVisible && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$image$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                src: project.thumbnail,
                                alt: project.title,
                                fill: true,
                                sizes: "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw",
                                onLoad: ()=>setIsLoaded(true),
                                className: `object-cover transition-all duration-[1.4s] ease-[cubic-bezier(0.25,0.46,0.45,0.94)] group-hover:scale-[1.05] ${isLoaded ? 'opacity-100' : 'opacity-0'}`
                            }, void 0, false, {
                                fileName: "[project]/src/components/ProjectCard.tsx",
                                lineNumber: 61,
                                columnNumber: 15
                            }, ("TURBOPACK compile-time value", void 0)),
                            !isLoaded && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "absolute inset-0 bg-[#111111]",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "absolute inset-0 bg-gradient-to-b from-white/[0.02] to-transparent animate-pulse"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/ProjectCard.tsx",
                                    lineNumber: 75,
                                    columnNumber: 17
                                }, ("TURBOPACK compile-time value", void 0))
                            }, void 0, false, {
                                fileName: "[project]/src/components/ProjectCard.tsx",
                                lineNumber: 74,
                                columnNumber: 15
                            }, ("TURBOPACK compile-time value", void 0))
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/ProjectCard.tsx",
                        lineNumber: 59,
                        columnNumber: 11
                    }, ("TURBOPACK compile-time value", void 0)),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "absolute inset-0 bg-gradient-to-t from-black/60 via-black/0 to-black/0 opacity-0 group-hover:opacity-100 transition-all duration-700 ease-out"
                    }, void 0, false, {
                        fileName: "[project]/src/components/ProjectCard.tsx",
                        lineNumber: 81,
                        columnNumber: 11
                    }, ("TURBOPACK compile-time value", void 0)),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "absolute inset-0 flex flex-col justify-end p-5 md:p-7",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "transform translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-600 ease-out delay-75",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "text-[9px] md:text-[10px] tracking-[0.3em] uppercase text-white/60 font-sans font-light mb-1.5",
                                    children: project.category
                                }, void 0, false, {
                                    fileName: "[project]/src/components/ProjectCard.tsx",
                                    lineNumber: 86,
                                    columnNumber: 15
                                }, ("TURBOPACK compile-time value", void 0)),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                    className: "font-serif text-lg md:text-xl lg:text-2xl text-white font-light tracking-[0.02em] leading-tight",
                                    children: project.title
                                }, void 0, false, {
                                    fileName: "[project]/src/components/ProjectCard.tsx",
                                    lineNumber: 89,
                                    columnNumber: 15
                                }, ("TURBOPACK compile-time value", void 0))
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/ProjectCard.tsx",
                            lineNumber: 85,
                            columnNumber: 13
                        }, ("TURBOPACK compile-time value", void 0))
                    }, void 0, false, {
                        fileName: "[project]/src/components/ProjectCard.tsx",
                        lineNumber: 84,
                        columnNumber: 11
                    }, ("TURBOPACK compile-time value", void 0))
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/ProjectCard.tsx",
                lineNumber: 58,
                columnNumber: 9
            }, ("TURBOPACK compile-time value", void 0))
        }, void 0, false, {
            fileName: "[project]/src/components/ProjectCard.tsx",
            lineNumber: 53,
            columnNumber: 7
        }, ("TURBOPACK compile-time value", void 0))
    }, void 0, false, {
        fileName: "[project]/src/components/ProjectCard.tsx",
        lineNumber: 47,
        columnNumber: 5
    }, ("TURBOPACK compile-time value", void 0));
};
const __TURBOPACK__default__export__ = ProjectCard;
}),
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
}),
"[project]/src/components/InstagramSection.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$image$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/image.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$projects$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/data/projects.ts [app-ssr] (ecmascript)");
'use client';
;
;
;
;
const InstagramSection = ()=>{
    const sectionRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(null);
    const [isVisible, setIsVisible] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        const el = sectionRef.current;
        if (!el) return;
        const observer = new IntersectionObserver(([entry])=>{
            if (entry.isIntersecting) {
                setIsVisible(true);
                observer.unobserve(el);
            }
        }, {
            threshold: 0.1
        });
        observer.observe(el);
        return ()=>observer.disconnect();
    }, []);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
        ref: sectionRef,
        className: "py-20 md:py-28 border-t border-white/[0.08]",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "max-w-[1800px] mx-auto px-6 md:px-10 lg:px-16",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "flex items-center justify-between mb-12",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "text-[10px] tracking-[0.3em] uppercase text-[#9a9a9a] font-sans font-light mb-3",
                                    children: "Follow Along"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/InstagramSection.tsx",
                                    lineNumber: 35,
                                    columnNumber: 13
                                }, ("TURBOPACK compile-time value", void 0)),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                    className: "font-serif text-2xl md:text-3xl text-[#eaeaea] font-light tracking-[0.05em]",
                                    children: "Latest from Instagram"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/InstagramSection.tsx",
                                    lineNumber: 38,
                                    columnNumber: 13
                                }, ("TURBOPACK compile-time value", void 0))
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/InstagramSection.tsx",
                            lineNumber: 34,
                            columnNumber: 11
                        }, ("TURBOPACK compile-time value", void 0)),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                            href: "https://www.instagram.com/the.stylistgenesis/",
                            target: "_blank",
                            rel: "noopener noreferrer",
                            className: "text-xs tracking-[0.2em] uppercase text-[#9a9a9a] hover:text-white transition-colors duration-300 font-sans font-light hidden md:block",
                            children: "@the.stylistgenesis"
                        }, void 0, false, {
                            fileName: "[project]/src/components/InstagramSection.tsx",
                            lineNumber: 42,
                            columnNumber: 11
                        }, ("TURBOPACK compile-time value", void 0))
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/InstagramSection.tsx",
                    lineNumber: 33,
                    columnNumber: 9
                }, ("TURBOPACK compile-time value", void 0)),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-3",
                    children: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$projects$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["instagramImages"].map((img, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                            href: "https://www.instagram.com/the.stylistgenesis/",
                            target: "_blank",
                            rel: "noopener noreferrer",
                            className: `block relative group overflow-hidden aspect-square bg-[#111111] transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`,
                            style: {
                                transitionDelay: `${i * 100}ms`
                            },
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$image$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                    src: img,
                                    alt: `Instagram post ${i + 1}`,
                                    fill: true,
                                    sizes: "(max-width: 640px) 50vw, (max-width: 768px) 33vw, 16vw",
                                    className: "object-cover transition-transform duration-700 group-hover:scale-[1.06]"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/InstagramSection.tsx",
                                    lineNumber: 64,
                                    columnNumber: 15
                                }, ("TURBOPACK compile-time value", void 0)),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-all duration-500 flex items-center justify-center",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                                        className: "w-6 h-6 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-500",
                                        viewBox: "0 0 24 24",
                                        fill: "none",
                                        stroke: "currentColor",
                                        strokeWidth: "1",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                                                x: "2",
                                                y: "2",
                                                width: "20",
                                                height: "20",
                                                rx: "5"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/InstagramSection.tsx",
                                                lineNumber: 79,
                                                columnNumber: 19
                                            }, ("TURBOPACK compile-time value", void 0)),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                                                cx: "12",
                                                cy: "12",
                                                r: "5"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/InstagramSection.tsx",
                                                lineNumber: 80,
                                                columnNumber: 19
                                            }, ("TURBOPACK compile-time value", void 0)),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                                                cx: "17.5",
                                                cy: "6.5",
                                                r: "1.5",
                                                fill: "currentColor"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/InstagramSection.tsx",
                                                lineNumber: 81,
                                                columnNumber: 19
                                            }, ("TURBOPACK compile-time value", void 0))
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/InstagramSection.tsx",
                                        lineNumber: 72,
                                        columnNumber: 17
                                    }, ("TURBOPACK compile-time value", void 0))
                                }, void 0, false, {
                                    fileName: "[project]/src/components/InstagramSection.tsx",
                                    lineNumber: 71,
                                    columnNumber: 15
                                }, ("TURBOPACK compile-time value", void 0))
                            ]
                        }, i, true, {
                            fileName: "[project]/src/components/InstagramSection.tsx",
                            lineNumber: 55,
                            columnNumber: 13
                        }, ("TURBOPACK compile-time value", void 0)))
                }, void 0, false, {
                    fileName: "[project]/src/components/InstagramSection.tsx",
                    lineNumber: 53,
                    columnNumber: 9
                }, ("TURBOPACK compile-time value", void 0)),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "mt-8 text-center md:hidden",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                        href: "https://www.instagram.com/the.stylistgenesis/",
                        target: "_blank",
                        rel: "noopener noreferrer",
                        className: "text-xs tracking-[0.2em] uppercase text-[#9a9a9a] hover:text-white transition-colors duration-300 font-sans font-light",
                        children: "@the.stylistgenesis"
                    }, void 0, false, {
                        fileName: "[project]/src/components/InstagramSection.tsx",
                        lineNumber: 90,
                        columnNumber: 11
                    }, ("TURBOPACK compile-time value", void 0))
                }, void 0, false, {
                    fileName: "[project]/src/components/InstagramSection.tsx",
                    lineNumber: 89,
                    columnNumber: 9
                }, ("TURBOPACK compile-time value", void 0))
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/InstagramSection.tsx",
            lineNumber: 31,
            columnNumber: 7
        }, ("TURBOPACK compile-time value", void 0))
    }, void 0, false, {
        fileName: "[project]/src/components/InstagramSection.tsx",
        lineNumber: 30,
        columnNumber: 5
    }, ("TURBOPACK compile-time value", void 0));
};
const __TURBOPACK__default__export__ = InstagramSection;
}),
];

//# sourceMappingURL=src_4079f1ee._.js.map