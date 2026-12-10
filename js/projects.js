/* =========================================================
   VANTE PORTFOLIO — js/projects.js (Bilingüe EN / ES)
   AQUÍ GESTIONAS TODOS TUS PROYECTOS.
   
   NOTA SOBRE IDIOMAS:
   Los campos que terminan en "Es" (titleEs, roleEs, descriptionEs, etc.)
   se muestran cuando el usuario activa el idioma Español.
   Si omites un campo "Es", se mostrará automáticamente la versión en inglés.
========================================================= */

window.VANTE_PROJECTS = {

    /* ================= FOTOGRAFÍA ================= */
    "photo-portraits-01": {
        discipline: "photography",
        category: "portraits",
        categoryLabel: "Portraits",
        categoryLabelEs: "Retratos",
        title: "Studio Portrait Series",
        titleEs: "Serie de Retratos en Estudio",
        year: "2026",
        role: "Lead Photographer & Retoucher",
        roleEs: "Fotógrafo Principal y Retocador",
        cover: "photography/portraits/portrait-01.jpg",
        description: "Intimate studio portrait session exploring natural expression, dramatic contrast and soft directional lighting.",
        descriptionEs: "Sesión íntima de retrato en estudio explorando expresión natural, contraste dramático e iluminación direccional suave.",
        specs: [
            { label: "Camera", value: "Canon EOS 700D" },
            { label: "Lighting", value: "Off-camera Flash & Reflector" },
            { label: "Software", value: "Lightroom & Photoshop" }
        ],
        gallery: [
            "photography/portraits/portrait-01.jpg",
            "photography/portraits/portrait-02.jpg",
            "photography/portraits/portrait-03.jpg"
        ],
        bts: [
            { src: "photography/portraits/bts-01.jpg", caption: "Studio lighting setup & backdrop positioning", captionEs: "Esquema de iluminación y montaje de fondo en estudio" },
            { src: "photography/portraits/bts-02.jpg", caption: "Behind the scenes during model direction", captionEs: "Detrás de cámaras durante la dirección de modelos" }
        ]
    },

    "photo-concerts-01": {
        discipline: "photography",
        category: "concerts",
        categoryLabel: "Concerts",
        categoryLabelEs: "Conciertos",
        title: "Stage & Sound",
        titleEs: "Escenario y Sonido",
        year: "2026",
        role: "Concert Photographer",
        roleEs: "Fotógrafo de Conciertos",
        cover: "photography/concerts/concert-01.jpg",
        description: "High-energy live music coverage capturing stage atmosphere, haze, silhouettes and raw performance moments.",
        descriptionEs: "Cobertura de música en vivo capturando atmósfera escénica, humo, siluetas y momentos de energía pura.",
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
        categoryLabelEs: "Fauna Silvestre",
        title: "Urban & Forest Fauna",
        titleEs: "Fauna Urbana y de Bosque",
        year: "2026",
        role: "Wildlife Photographer",
        roleEs: "Fotógrafo de Fauna Silvestre",
        cover: "photography/wildlife/wildlife-01.jpg",
        description: "Field photography documenting local birds, reptiles and mammals in natural light with a conservation-focused approach.",
        descriptionEs: "Fotografía de campo documentando aves, reptiles y mamíferos locales con luz natural y enfoque de conservación.",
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

    "photo-sports-01": {
        discipline: "photography",
        category: "sports",
        categoryLabel: "Sports",
        categoryLabelEs: "Deportes",
        title: "Sports & Action",
        titleEs: "Deportes y Acción",
        year: "2026",
        role: "Sports Photographer",
        roleEs: "Fotógrafo Deportivo",
        cover: "photography/sports/sports-01.jpg",
        description: "Dynamic sports photography capturing focus, motion, precision and high-speed action.",
        descriptionEs: "Fotografía deportiva dinámica capturando concentración, movimiento, precisión y acción a alta velocidad.",
        specs: [
            { label: "Focus", value: "Action & Fast Shutter" },
            { label: "Software", value: "Adobe Lightroom" }
        ],
        gallery: [
            "photography/sports/sports-01.jpg",
            "photography/sports/sports-02.jpg",
            "photography/sports/sports-03.jpg"
        ],
        bts: []
    },

    "photo-products-01": {
        discipline: "photography",
        category: "products",
        categoryLabel: "Products",
        categoryLabelEs: "Producto",
        title: "Commercial Product Study",
        titleEs: "Estudio Comercial de Producto",
        year: "2026",
        role: "Product Photographer & Compositor",
        roleEs: "Fotógrafo de Producto y Compositor",
        cover: "photography/products/product-01.jpg",
        description: "Clean, controlled product photography crafted with custom cyclorama setups, reflections and studio lighting.",
        descriptionEs: "Fotografía de producto limpia y controlada realizada con ciclorama personalizado, reflejos e iluminación de estudio.",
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
        categoryLabelEs: "Cinematográfico",
        title: "Light Studies",
        titleEs: "Estudios de Luz",
        year: "2026",
        role: "Photographer & Colorist",
        roleEs: "Fotógrafo y Colorista",
        cover: "photography/cinematic/cinematic-01.jpg",
        description: "Still frames shaped by moody shadows, color contrast and cinematic aspect ratios inspired by film.",
        descriptionEs: "Fotogramas moldeados por sombras profundas, contraste de color y encuadres inspirados en el cine.",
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
        categoryLabelEs: "Otros",
        title: "Visual Diary",
        titleEs: "Diario Visual",
        year: "2026",
        role: "Photographer",
        roleEs: "Fotógrafo",
        cover: "photography/miscellaneous/misc-01.jpg",
        description: "Experimental shots, architecture and everyday textures exploring composition and light.",
        descriptionEs: "Tomas experimentales, arquitectura y texturas cotidianas explorando composición y luz.",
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

    /* ================= VIDEOGRAFÍA ================= */
    "video-music-01": {
        discipline: "videography",
        category: "production",
        categoryLabel: "Production",
        categoryLabelEs: "Producción",
        title: "Music Video Project",
        titleEs: "Proyecto de Videoclip",
        year: "2026",
        role: "Director, Cinematographer & Editor",
        roleEs: "Director, Fotografía y Editor",
        cover: "videography/music-videos/cover.jpg",
        previewVideo: "videography/music-videos/preview.mp4",
        fullVideoUrl: "https://www.youtube.com/watch?v=TU_ID_AQUI",
        fullVideoLabel: "Watch Full Music Video on YouTube",
        fullVideoLabelEs: "Ver Videoclip Completo en YouTube",
        description: "A rhythm-driven visual piece directed, filmed and graded to amplify mood, performance and musical identity.",
        descriptionEs: "Pieza visual guiada por el ritmo, dirigida, filmada y colorizada para potenciar la identidad musical.",
        specs: [
            { label: "Type", value: "Full Production" },
            { label: "Editing & Color", value: "DaVinci Resolve" },
            { label: "VFX / Motion", value: "After Effects" }
        ],
        gallery: [],
        bts: [
            { src: "videography/music-videos/bts-01.jpg", caption: "On-set lighting and camera blocking", captionEs: "Iluminación en set y bloqueo de cámara" }
        ]
    },

    "video-short-01": {
        discipline: "videography",
        category: "production",
        categoryLabel: "Production",
        categoryLabelEs: "Producción",
        title: "Narrative Short Film",
        titleEs: "Cortometraje Narrativo",
        year: "2026",
        role: "Director of Photography & Production",
        roleEs: "Dirección de Fotografía y Producción",
        cover: "videography/short-films/cover.jpg",
        previewVideo: "videography/short-films/preview.mp4",
        fullVideoUrl: "https://www.youtube.com/watch?v=TU_ID_AQUI",
        fullVideoLabel: "Watch Full Short Film",
        fullVideoLabelEs: "Ver Cortometraje Completo",
        description: "Compact visual narrative exploring silence, pacing, atmospheric framing and emotional tension.",
        descriptionEs: "Narrativa visual compacta que explora el silencio, el ritmo, el encuadre atmosférico y la tensión emocional.",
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
        categoryLabelEs: "Edición de Video",
        title: "Commercial Edit & Color",
        titleEs: "Edición Comercial y Color",
        year: "2026",
        role: "Lead Video Editor & Colorist",
        roleEs: "Editor Principal y Colorista",
        cover: "videography/editing/commercial-cover.jpg",
        previewVideo: "videography/editing/commercial-preview.mp4",
        fullVideoUrl: "https://www.youtube.com/watch?v=TU_ID_AQUI",
        fullVideoLabel: "Watch Full Commercial",
        fullVideoLabelEs: "Ver Comercial Completo",
        description: "Fast-paced commercial edit focused on rhythm, sound design, clean typography and cinematic color grading.",
        descriptionEs: "Edición comercial dinámica enfocada en ritmo, diseño sonoro, tipografía limpia y corrección de color cinematográfica.",
        specs: [
            { label: "Type", value: "Post-Production / Editing" },
            { label: "Software", value: "DaVinci Resolve & After Effects" },
            { label: "Deliverables", value: "16:9 Master + 9:16 Social Cuts" }
        ],
        gallery: [],
        bts: [
            { src: "videography/editing/timeline-01.jpg", caption: "DaVinci Resolve timeline & color node tree", captionEs: "Línea de tiempo y nodos de color en DaVinci Resolve" }
        ]
    },

    "video-edit-02": {
        discipline: "videography",
        category: "editing",
        categoryLabel: "Video Editing",
        categoryLabelEs: "Edición de Video",
        title: "YouTube / Content Editing",
        titleEs: "Edición para YouTube y Contenido",
        year: "2026",
        role: "Video Editor",
        roleEs: "Editor de Video",
        cover: "videography/editing/content-cover.jpg",
        previewVideo: "videography/editing/content-preview.mp4",
        fullVideoUrl: "https://www.youtube.com/watch?v=TU_ID_AQUI",
        fullVideoLabel: "Watch Full Video on YouTube",
        fullVideoLabelEs: "Ver Video Completo en YouTube",
        description: "Dynamic long-form and short-form editing built around retention, pacing, custom subtitles and motion graphics.",
        descriptionEs: "Edición dinámica para formato largo y corto enfocada en retención, ritmo, subtítulos personalizados y motion graphics.",
        specs: [
            { label: "Type", value: "Post-Production / Editing" },
            { label: "Software", value: "DaVinci Resolve" }
        ],
        gallery: [],
        bts: []
    },

    /* ================= ANIMACIÓN & 3D ================= */
    "anim-hospital": {
        discipline: "animation",
        category: "3d",
        categoryLabel: "Animation & 3D",
        categoryLabelEs: "Animación y 3D",
        title: "Hospital Corridor",
        titleEs: "Pasillo de Hospital",
        year: "2026",
        role: "3D Environment, Lighting & Animation",
        roleEs: "Entorno 3D, Iluminación y Animación",
        cover: "animation/project-01/cover.jpg",
        previewVideo: "animation/project-01/showcase.mp4",
        fullVideoUrl: "https://www.youtube.com/watch?v=TU_ID_AQUI",
        fullVideoLabel: "Watch Full Sequence",
        fullVideoLabelEs: "Ver Secuencia Completa",
        description: "A dark corridor sequence focused on cinematic lighting, horror atmosphere, flickering emergency lights and environmental tension.",
        descriptionEs: "Secuencia de pasillo oscuro enfocada en iluminación cinematográfica, atmósfera de terror, luces de emergencia parpadeantes y tensión ambiental.",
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
            { src: "animation/project-01/bts-wireframe.jpg", caption: "Viewport wireframe & lighting pass", captionEs: "Wireframe en viewport y pase de iluminación" }
        ]
    },

    "anim-shattered-veil": {
        discipline: "animation",
        category: "3d",
        categoryLabel: "Worldbuilding",
        categoryLabelEs: "Construcción de Mundo",
        title: "Shattered Veil",
        titleEs: "Shattered Veil",
        year: "2026",
        role: "Concept Artist & 3D Worldbuilder",
        roleEs: "Arte Conceptual y Entornos 3D",
        cover: "animation/project-02/cover.jpg",
        previewVideo: "animation/project-02/showcase.mp4",
        fullVideoUrl: "https://www.youtube.com/watch?v=TU_ID_AQUI",
        fullVideoLabel: "Watch Full Breakdown",
        fullVideoLabelEs: "Ver Breakdown Completo",
        description: "Visual exploration for a dark fantasy post-apocalyptic world combining ritual magic, corrupted lifeforms and worn futuristic structures.",
        descriptionEs: "Exploración visual para un mundo postapocalíptico de fantasía oscura que combina magia ritual, formas de vida corruptas y estructuras futuristas desgastadas.",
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
        categoryLabelEs: "Personaje / Criatura",
        title: "Creature Study",
        titleEs: "Estudio de Criatura",
        year: "2026",
        role: "3D Animator & Lookdev",
        roleEs: "Animador 3D y Lookdev",
        cover: "animation/project-03/cover.jpg",
        previewVideo: "animation/project-03/showcase.mp4",
        fullVideoUrl: "",
        fullVideoLabel: "",
        description: "Character and creature animation study focused on silhouette, physicality, mood and dramatic presentation.",
        descriptionEs: "Estudio de animación de personajes y criaturas enfocado en silueta, peso físico, atmósfera y presentación dramática.",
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
