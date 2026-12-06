/* =========================================================
   VANTE PORTFOLIO — js/projects.js
   AQUÍ GESTIONAS TODOS TUS PROYECTOS (Fotografía, Video y Animación).
   
   CÓMO EDITAR O AGREGAR UN PROYECTO:
   1. Busca la sección correspondiente (photography, videography o animation).
   2. Edita los textos, rutas de archivos o links de YouTube.
   3. Para agregar un proyecto nuevo, copia un bloque completo desde { hasta },
      pégalo debajo y cámbiale el "id" por uno único (sin espacios).
   
   NOTAS IMPORTANTES:
   - En GitHub Pages las mayúsculas y minúsculas SÍ importan (Foto.JPG != foto.jpg).
   - Para videos largos: usa un clip corto ligero en "previewVideo" (3-6 seg, sin audio)
     y pon tu enlace completo de YouTube/Vimeo en "fullVideoUrl".
   - Si un proyecto no tiene BTS (detrás de cámaras), deja "bts: []" vacío.
========================================================= */

window.VANTE_PROJECTS = {

    /* =====================================================
       FOTOGRAFÍA (SESIONES / SERIES)
       Categorías válidas: "portraits", "concerts", "wildlife", "products", "cinematic", "miscellaneous"
    ===================================================== */
    "photo-portraits-01": {
        discipline: "photography",
        category: "portraits",
        categoryLabel: "Portraits",
        title: "Studio Portrait Series",
        year: "2026",
        role: "Lead Photographer & Retoucher",
        cover: "photography/portraits/portrait-01.jpg",
        description: "Intimate studio portrait session exploring natural expression, dramatic contrast and soft directional lighting.",
        specs: [
            { label: "Camera", value: "Canon EOS 700D" },
            { label: "Lighting", value: "Off-camera Flash & Reflector" },
            { label: "Software", value: "Lightroom & Photoshop" }
        ],
        // Resto de las fotos de esta sesión (aparecen dentro de la ventana expandida)
        gallery: [
            "photography/portraits/portrait-01.jpg",
            "photography/portraits/portrait-02.jpg",
            "photography/portraits/portrait-03.jpg"
        ],
        // Detrás de cámaras (opcional: deja [] si no tienes fotos BTS todavía)
        bts: [
            { src: "photography/portraits/bts-01.jpg", caption: "Studio lighting setup & backdrop positioning" },
            { src: "photography/portraits/bts-02.jpg", caption: "Behind the scenes during model direction" }
        ]
    },

    "photo-concerts-01": {
        discipline: "photography",
        category: "concerts",
        categoryLabel: "Concerts",
        title: "Stage & Sound",
        year: "2026",
        role: "Concert Photographer",
        cover: "photography/concerts/concert-01.jpg",
        description: "High-energy live music coverage capturing stage atmosphere, haze, silhouettes and raw performance moments.",
        specs: [
            { label: "Style", value: "Live Event / Low Light" },
            { label: "Software", value: "Adobe Lightroom" }
        ],
        gallery: [
            "photography/concerts/concert-01.jpg",
            "photography/concerts/concert-02.jpg",
            "photography/concerts/concert-03.jpg"
        ],
        bts: []
    },

    "photo-wildlife-01": {
        discipline: "photography",
        category: "wildlife",
        categoryLabel: "Wildlife",
        title: "Urban & Forest Fauna",
        year: "2026",
        role: "Wildlife Photographer",
        cover: "photography/wildlife/wildlife-01.jpg",
        description: "Field photography documenting local birds, reptiles and mammals in natural light with a conservation-focused approach.",
        specs: [
            { label: "Focus", value: "Natural Light & Fieldwork" },
            { label: "Software", value: "Adobe Lightroom" }
        ],
        gallery: [
            "photography/wildlife/wildlife-01.jpg",
            "photography/wildlife/wildlife-02.jpg",
            "photography/wildlife/wildlife-03.jpg"
        ],
        bts: []
    },

    "photo-products-01": {
        discipline: "photography",
        category: "products",
        categoryLabel: "Products",
        title: "Commercial Product Study",
        year: "2026",
        role: "Product Photographer & Compositor",
        cover: "photography/products/product-01.jpg",
        description: "Clean, controlled product photography crafted with custom cyclorama setups, reflections and studio lighting.",
        specs: [
            { label: "Setup", value: "Portable Backdrop & Continuous Light" },
            { label: "Software", value: "Lightroom & Photoshop" }
        ],
        gallery: [
            "photography/products/product-01.jpg",
            "photography/products/product-02.jpg",
            "photography/products/product-03.jpg"
        ],
        bts: []
    },

    "photo-cinematic-01": {
        discipline: "photography",
        category: "cinematic",
        categoryLabel: "Cinematic",
        title: "Light Studies",
        year: "2026",
        role: "Photographer & Colorist",
        cover: "photography/cinematic/cinematic-01.jpg",
        description: "Still frames shaped by moody shadows, color contrast and cinematic aspect ratios inspired by film.",
        specs: [
            { label: "Grading", value: "Cinematic Color Curves" },
            { label: "Software", value: "Lightroom & Photoshop" }
        ],
        gallery: [
            "photography/cinematic/cinematic-01.jpg",
            "photography/cinematic/cinematic-02.jpg",
            "photography/cinematic/cinematic-03.jpg"
        ],
        bts: []
    },

    "photo-misc-01": {
        discipline: "photography",
        category: "miscellaneous",
        categoryLabel: "Misc",
        title: "Visual Diary",
        year: "2026",
        role: "Photographer",
        cover: "photography/miscellaneous/misc-01.jpg",
        description: "Experimental shots, architecture and everyday textures exploring composition and light.",
        specs: [
            { label: "Software", value: "Adobe Lightroom" }
        ],
        gallery: [
            "photography/miscellaneous/misc-01.jpg",
            "photography/miscellaneous/misc-02.jpg",
            "photography/miscellaneous/misc-03.jpg"
        ],
        bts: []
    },

    /* =====================================================
       VIDEOGRAFÍA (DIVIDIDO EN "production" Y "editing")
       Categorías válidas: "production", "editing"
    ===================================================== */
    "video-music-01": {
        discipline: "videography",
        category: "production",
        categoryLabel: "Production",
        title: "Music Video Project",
        year: "2026",
        role: "Director, Cinematographer & Editor",
        cover: "videography/music-videos/cover.jpg",
        // Clip corto (3-6 seg, sin audio, < 3 MB) para el preview automático
        previewVideo: "videography/music-videos/preview.mp4",
        // LINK AL VIDEO COMPLETO (YouTube, Vimeo, Drive, etc.)
        fullVideoUrl: "https://www.youtube.com/watch?v=TU_ID_AQUI",
        fullVideoLabel: "Watch Full Music Video on YouTube",
        description: "A rhythm-driven visual piece directed, filmed and graded to amplify mood, performance and musical identity.",
        specs: [
            { label: "Type", value: "Full Production" },
            { label: "Editing & Color", value: "DaVinci Resolve" },
            { label: "VFX / Motion", value: "After Effects" }
        ],
        gallery: [],
        bts: [
            { src: "videography/music-videos/bts-01.jpg", caption: "On-set lighting and camera blocking" }
        ]
    },

    "video-short-01": {
        discipline: "videography",
        category: "production",
        categoryLabel: "Production",
        title: "Narrative Short Film",
        year: "2026",
        role: "Director of Photography & Production",
        cover: "videography/short-films/cover.jpg",
        previewVideo: "videography/short-films/preview.mp4",
        fullVideoUrl: "https://www.youtube.com/watch?v=TU_ID_AQUI",
        fullVideoLabel: "Watch Full Short Film",
        description: "Compact visual narrative exploring silence, pacing, atmospheric framing and emotional tension.",
        specs: [
            { label: "Type", value: "Full Production" },
            { label: "Software", value: "DaVinci Resolve" }
        ],
        gallery: [],
        bts: []
    },

    "video-edit-01": {
        discipline: "videography",
        category: "editing",
        categoryLabel: "Video Editing",
        title: "Commercial Edit & Color",
        year: "2026",
        role: "Lead Video Editor & Colorist",
        cover: "videography/editing/commercial-cover.jpg",
        previewVideo: "videography/editing/commercial-preview.mp4",
        fullVideoUrl: "https://www.youtube.com/watch?v=TU_ID_AQUI",
        fullVideoLabel: "Watch Full Commercial",
        description: "Fast-paced commercial edit focused on rhythm, sound design, clean typography and cinematic color grading.",
        specs: [
            { label: "Type", value: "Post-Production / Editing" },
            { label: "Software", value: "DaVinci Resolve & After Effects" },
            { label: "Deliverables", value: "16:9 Master + 9:16 Social Cuts" }
        ],
        gallery: [],
        bts: [
            { src: "videography/editing/timeline-01.jpg", caption: "DaVinci Resolve timeline & color node tree" }
        ]
    },

    "video-edit-02": {
        discipline: "videography",
        category: "editing",
        categoryLabel: "Video Editing",
        title: "YouTube / Content Editing",
        year: "2026",
        role: "Video Editor",
        cover: "videography/editing/content-cover.jpg",
        previewVideo: "videography/editing/content-preview.mp4",
        fullVideoUrl: "https://www.youtube.com/watch?v=TU_ID_AQUI",
        fullVideoLabel: "Watch Full Video on YouTube",
        description: "Dynamic long-form and short-form editing built around retention, pacing, custom subtitles and motion graphics.",
        specs: [
            { label: "Type", value: "Post-Production / Editing" },
            { label: "Software", value: "DaVinci Resolve" }
        ],
        gallery: [],
        bts: []
    },

    /* =====================================================
       ANIMACIÓN & 3D
    ===================================================== */
    "anim-hospital": {
        discipline: "animation",
        category: "3d",
        categoryLabel: "Animation & 3D",
        title: "Hospital Corridor",
        year: "2026",
        role: "3D Environment, Lighting & Animation",
        cover: "animation/project-01/cover.jpg",
        previewVideo: "animation/project-01/showcase.mp4",
        fullVideoUrl: "https://www.youtube.com/watch?v=TU_ID_AQUI",
        fullVideoLabel: "Watch Full Sequence",
        description: "A dark corridor sequence focused on cinematic lighting, horror atmosphere, flickering emergency lights and environmental tension.",
        specs: [
            { label: "3D Software", value: "Blender" },
            { label: "Focus", value: "Lighting, Environment & Camera" },
            { label: "Post", value: "DaVinci Resolve" }
        ],
        gallery: [
            "animation/project-01/image-01.jpg",
            "animation/project-01/image-02.jpg",
            "animation/project-01/image-03.jpg"
        ],
        bts: [
            { src: "animation/project-01/bts-wireframe.jpg", caption: "Viewport wireframe & lighting pass" }
        ]
    },

    "anim-shattered-veil": {
        discipline: "animation",
        category: "3d",
        categoryLabel: "Worldbuilding",
        title: "Shattered Veil",
        year: "2026",
        role: "Concept Artist & 3D Worldbuilder",
        cover: "animation/project-02/cover.jpg",
        previewVideo: "animation/project-02/showcase.mp4",
        fullVideoUrl: "https://www.youtube.com/watch?v=TU_ID_AQUI",
        fullVideoLabel: "Watch Full Breakdown",
        description: "Visual exploration for a dark fantasy post-apocalyptic world combining ritual magic, corrupted lifeforms and worn futuristic structures.",
        specs: [
            { label: "Tools", value: "Blender & Photoshop" },
            { label: "Focus", value: "Worldbuilding & 3D Blocking" }
        ],
        gallery: [
            "animation/project-02/image-01.jpg",
            "animation/project-02/image-02.jpg",
            "animation/project-02/image-03.jpg"
        ],
        bts: []
    },

    "anim-creature": {
        discipline: "animation",
        category: "3d",
        categoryLabel: "Character / Creature",
        title: "Creature Study",
        year: "2026",
        role: "3D Animator & Lookdev",
        cover: "animation/project-03/cover.jpg",
        previewVideo: "animation/project-03/showcase.mp4",
        fullVideoUrl: "", // Si lo dejas vacío "", el botón de enlace externo no aparece
        fullVideoLabel: "",
        description: "Character and creature animation study focused on silhouette, physicality, mood and dramatic presentation.",
        specs: [
            { label: "Tools", value: "Blender / Maya" },
            { label: "Focus", value: "Motion Study & Rendering" }
        ],
        gallery: [
            "animation/project-03/image-01.jpg",
            "animation/project-03/image-02.jpg",
            "animation/project-03/image-03.jpg"
        ],
        bts: []
    }
};
