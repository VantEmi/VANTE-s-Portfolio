/* =========================================================
   VANTE PORTFOLIO — js/script.js (v3 Multi-Page + Project Modal)
   Brand: VANTE
   Author: Emiliano Cervantes
========================================================= */

document.addEventListener("DOMContentLoaded", () => {
    const body = document.body;

    const loader = document.getElementById("loader");
    const cursor = document.getElementById("cursor");
    const cursorDot = document.getElementById("cursorDot");
    const scrollProgress = document.getElementById("scrollProgress");

    const siteHeader = document.getElementById("siteHeader");
    const navToggle = document.getElementById("navToggle");
    const navMenu = document.getElementById("navMenu");
    const navLinks = document.querySelectorAll(".navbar__menu a");

    const revealElements = document.querySelectorAll(".reveal");
    const filterButtons = document.querySelectorAll(".filter-button");
    const filterableItems = document.querySelectorAll("[data-category]");

    const lightbox = document.getElementById("lightbox");
    const lightboxImage = document.getElementById("lightboxImage");
    const lightboxClose = document.getElementById("lightboxClose");
    const lightboxPrev = document.getElementById("lightboxPrev");
    const lightboxNext = document.getElementById("lightboxNext");

    const currentYear = document.getElementById("currentYear");

    let activeLightboxImages = [];
    let currentLightboxIndex = 0;

    /* =====================================================
       SISTEMA DE IDIOMA EN / ES CON LOCALSTORAGE
    ===================================================== */
    let currentLang = localStorage.getItem("vanteLang") || "en";
    let currentOpenProjectId = null;

    const getLangText = (key, fallback = "") => {
        if (window.VANTE_I18N && window.VANTE_I18N[currentLang] && window.VANTE_I18N[currentLang][key]) {
            return window.VANTE_I18N[currentLang][key];
        }
        return fallback;
    };

    const applyLanguage = (lang) => {
        currentLang = lang === "es" ? "es" : "en";
        localStorage.setItem("vanteLang", currentLang);
        document.documentElement.lang = currentLang;

        if (window.VANTE_I18N && window.VANTE_I18N[currentLang]) {
            const dict = window.VANTE_I18N[currentLang];
            document.querySelectorAll("[data-i18n]").forEach((el) => {
                const key = el.getAttribute("data-i18n");
                if (dict[key]) {
                    el.textContent = dict[key];
                }
            });
        }

        const langToggle = document.getElementById("langToggle");
        if (langToggle) {
            const enOpt = langToggle.querySelector('[data-lang-opt="en"]');
            const esOpt = langToggle.querySelector('[data-lang-opt="es"]');
            if (enOpt) enOpt.classList.toggle("is-active", currentLang === "en");
            if (esOpt) esOpt.classList.toggle("is-active", currentLang === "es");
        }

        // Si el modal de proyecto está abierto, lo actualiza al nuevo idioma
        if (currentOpenProjectId && projectModal && projectModal.classList.contains("is-open")) {
            openProjectModal(currentOpenProjectId);
        }
    };

    const langToggleBtn = document.getElementById("langToggle");
    if (langToggleBtn) {
        langToggleBtn.addEventListener("click", () => {
            applyLanguage(currentLang === "en" ? "es" : "en");
        });
    }


    /* =====================================================
       CURRENT YEAR
    ===================================================== */
    if (currentYear) {
        currentYear.textContent = new Date().getFullYear();
    }

    /* =====================================================
       LOADER (SOLO EN INDEX.HTML)
    ===================================================== */
    if (loader) {
        const loaderAlreadyShown = sessionStorage.getItem("vanteLoaderShown");
        const hasSectionHash = window.location.hash && window.location.hash !== "#home";

        if (loaderAlreadyShown || hasSectionHash) {
            loader.style.display = "none";
        } else {
            sessionStorage.setItem("vanteLoaderShown", "true");
            window.addEventListener("load", () => {
                setTimeout(() => loader.classList.add("loader--hidden"), 550);
                setTimeout(() => { loader.style.display = "none"; }, 1450);
            });
        }
    }

    /* =====================================================
       CUSTOM CURSOR
    ===================================================== */
    const isTouchDevice = window.matchMedia("(hover: none)").matches;

    if (!isTouchDevice && cursor && cursorDot) {
        let mouseX = 0, mouseY = 0, cursorX = 0, cursorY = 0;

        document.addEventListener("mousemove", (event) => {
            mouseX = event.clientX;
            mouseY = event.clientY;
            cursorDot.style.left = `${mouseX}px`;
            cursorDot.style.top = `${mouseY}px`;
        });

        const animateCursor = () => {
            cursorX += (mouseX - cursorX) * 0.14;
            cursorY += (mouseY - cursorY) * 0.14;
            cursor.style.left = `${cursorX}px`;
            cursor.style.top = `${cursorY}px`;
            requestAnimationFrame(animateCursor);
        };
        animateCursor();

        document.addEventListener("mouseover", (e) => {
            if (e.target.closest("a, button, [data-project-id], .discipline-card")) {
                cursor.classList.add("is-hovering");
            }
        });

        document.addEventListener("mouseout", (e) => {
            if (e.target.closest("a, button, [data-project-id], .discipline-card")) {
                cursor.classList.remove("is-hovering");
            }
        });

        document.addEventListener("mouseleave", () => {
            cursor.style.opacity = "0";
            cursorDot.style.opacity = "0";
        });

        document.addEventListener("mouseenter", () => {
            cursor.style.opacity = "1";
            cursorDot.style.opacity = "1";
        });
    }

    /* =====================================================
       NAVBAR MOBILE
    ===================================================== */
    const closeMobileMenu = () => {
        if (!navToggle || !navMenu) return;
        navToggle.classList.remove("is-open");
        navMenu.classList.remove("is-open");
        body.classList.remove("no-scroll");
    };

    const openMobileMenu = () => {
        if (!navToggle || !navMenu) return;
        navToggle.classList.add("is-open");
        navMenu.classList.add("is-open");
        body.classList.add("no-scroll");
    };

    if (navToggle && navMenu) {
        navToggle.addEventListener("click", () => {
            if (navMenu.classList.contains("is-open")) closeMobileMenu();
            else openMobileMenu();
        });
    }

    navLinks.forEach((link) => link.addEventListener("click", closeMobileMenu));
    window.addEventListener("resize", () => {
        if (window.innerWidth > 860) closeMobileMenu();
    });

    /* =====================================================
       SCROLL HEADER + PROGRESS BAR
    ===================================================== */
    const updateScrollUI = () => {
        const scrollTop = window.scrollY;
        const documentHeight = document.documentElement.scrollHeight - window.innerHeight;
        const scrollPercent = documentHeight > 0 ? (scrollTop / documentHeight) * 100 : 0;

        if (scrollProgress) scrollProgress.style.width = `${scrollPercent}%`;
        if (siteHeader) siteHeader.classList.toggle("scrolled", scrollTop > 40);
    };

    updateScrollUI();
    window.addEventListener("scroll", updateScrollUI);

    /* =====================================================
       SCROLL REVEAL
    ===================================================== */
    if ("IntersectionObserver" in window) {
        const revealObserver = new IntersectionObserver(
            (entries, observer) => {
                entries.forEach((entry) => {
                    if (!entry.isIntersecting) return;
                    entry.target.classList.add("is-visible");
                    observer.unobserve(entry.target);
                });
            },
            { threshold: 0.12, rootMargin: "0px 0px -30px 0px" }
        );
        revealElements.forEach((el) => revealObserver.observe(el));
    } else {
        revealElements.forEach((el) => el.classList.add("is-visible"));
    }

    /* =====================================================
       FILTROS (FUNCIONA EN PHOTOGRAPHY Y VIDEOGRAPHY)
    ===================================================== */
    filterButtons.forEach((button) => {
        button.addEventListener("click", () => {
            const filter = button.getAttribute("data-filter");

            filterButtons.forEach((btn) => btn.classList.remove("active"));
            button.classList.add("active");

            filterableItems.forEach((item) => {
                const category = item.getAttribute("data-category");
                if (filter === "all" || category === filter) {
                    item.classList.remove("is-hidden");
                    setTimeout(() => item.classList.add("is-visible"), 25);
                } else {
                    item.classList.add("is-hidden");
                    item.classList.remove("is-visible");
                }
            });
        });
    });

    /* =====================================================
       FALLBACK ROBUSTO PARA IMÁGENES Y VIDEOS FALTANTES
    ===================================================== */
    const applyImageFallback = (image) => {
        if (!image || image.dataset.fallbackApplied || image.id === "lightboxImage") return;
        image.dataset.fallbackApplied = "true";
        image.style.opacity = "0";

        const parent = image.parentElement;
        if (!parent) return;

        parent.style.background =
            "linear-gradient(135deg, rgba(95, 75, 139, 0.32), rgba(21, 17, 31, 0.96))";

        if (!parent.querySelector(".missing-media-label")) {
            const label = document.createElement("span");
            label.className = "missing-media-label";
            label.textContent = "Add media";
            parent.style.position = "relative";
            parent.appendChild(label);
        }
    };

    const applyVideoFallback = (video) => {
        if (!video || video.dataset.fallbackApplied) return;
        video.dataset.fallbackApplied = "true";

        const parent = video.parentElement;
        if (!parent) return;

        parent.style.background =
            "linear-gradient(135deg, rgba(95, 75, 139, 0.25), rgba(13, 11, 20, 0.96))";

        if (!parent.querySelector(".missing-media-label")) {
            const label = document.createElement("span");
            label.className = "missing-media-label";
            label.textContent = "Add video";
            parent.style.position = "relative";
            parent.appendChild(label);
        }
    };

    const bindMediaFallbacks = (root = document) => {
        root.querySelectorAll("img").forEach((img) => {
            if (img.id === "lightboxImage") return;
            if (img.complete && img.naturalWidth === 0) {
                applyImageFallback(img);
            } else {
                img.addEventListener("error", () => applyImageFallback(img));
            }
        });

        root.querySelectorAll("video").forEach((video) => {
            video.addEventListener("error", () => applyVideoFallback(video));
            video.querySelectorAll("source").forEach((source) => {
                source.addEventListener("error", () => applyVideoFallback(video));
            });
        });
    };

    bindMediaFallbacks(document);

    /* =====================================================
       LIGHTBOX (VISOR FULLSCREEN PARA FOTOS DENTRO DEL MODAL)
    ===================================================== */
    const openLightboxWithList = (imagesList, startIndex) => {
        if (!lightbox || !lightboxImage || !imagesList.length) return;
        activeLightboxImages = imagesList;
        currentLightboxIndex = startIndex;

        lightboxImage.src = activeLightboxImages[currentLightboxIndex];
        lightbox.classList.add("is-open");
        lightbox.setAttribute("aria-hidden", "false");
    };

    const closeLightbox = () => {
        if (!lightbox || !lightboxImage) return;
        lightbox.classList.remove("is-open");
        lightbox.setAttribute("aria-hidden", "true");
        setTimeout(() => { lightboxImage.src = ""; }, 250);
    };

    const showNextImage = () => {
        if (!activeLightboxImages.length) return;
        currentLightboxIndex = (currentLightboxIndex + 1) % activeLightboxImages.length;
        lightboxImage.src = activeLightboxImages[currentLightboxIndex];
    };

    const showPrevImage = () => {
        if (!activeLightboxImages.length) return;
        currentLightboxIndex =
            (currentLightboxIndex - 1 + activeLightboxImages.length) % activeLightboxImages.length;
        lightboxImage.src = activeLightboxImages[currentLightboxIndex];
    };

    if (lightboxClose) lightboxClose.addEventListener("click", closeLightbox);
    if (lightboxNext) lightboxNext.addEventListener("click", showNextImage);
    if (lightboxPrev) lightboxPrev.addEventListener("click", showPrevImage);
    if (lightbox) {
        lightbox.addEventListener("click", (e) => {
            if (e.target === lightbox) closeLightbox();
        });
    }

    /* =====================================================
       VENTANA EXPANDIBLE DE PROYECTO (PROJECT MODAL)
    ===================================================== */
    let projectModal = document.getElementById("projectModal");

    if (!projectModal && window.VANTE_PROJECTS) {
        projectModal = document.createElement("div");
        projectModal.id = "projectModal";
        projectModal.className = "project-modal";
        projectModal.setAttribute("aria-hidden", "true");
        projectModal.innerHTML = `
            <div class="project-modal__dialog" role="dialog" aria-modal="true">
                <button class="project-modal__close" id="projectModalClose" aria-label="Close project">&times;</button>
                <div class="project-modal__body" id="projectModalBody"></div>
            </div>
        `;
        document.body.appendChild(projectModal);
    }

    const projectModalBody = document.getElementById("projectModalBody");
    const projectModalClose = document.getElementById("projectModalClose");

    const closeProjectModal = () => {
        if (!projectModal) return;
        projectModal.classList.remove("is-open");
        projectModal.setAttribute("aria-hidden", "true");
        body.classList.remove("no-scroll");

        // Pausa cualquier video dentro del modal al cerrarlo
        projectModal.querySelectorAll("video").forEach((v) => v.pause());
    };

    const openProjectModal = (projectId) => {
        if (!projectModal || !projectModalBody || !window.VANTE_PROJECTS) return;
        const project = window.VANTE_PROJECTS[projectId];
        if (!project) return;
        currentOpenProjectId = projectId;
        const isEs = currentLang === "es";
        const pTitle = (isEs && project.titleEs) ? project.titleEs : project.title;
        const pCat = (isEs && project.categoryLabelEs) ? project.categoryLabelEs : (project.categoryLabel || project.discipline);
        const pRole = (isEs && project.roleEs) ? project.roleEs : project.role;
        const pDesc = (isEs && project.descriptionEs) ? project.descriptionEs : (project.description || "");
        const pFullLabel = (isEs && project.fullVideoLabelEs) ? project.fullVideoLabelEs : (project.fullVideoLabel || getLangText("modal.watchFull", "Watch Full Project"));

        // 1. Specs HTML
        const specsHtml = (project.specs && project.specs.length)
            ? `<div class="project-modal__specs">
                ${project.specs.map((s) => `
                    <div class="project-modal__spec-row">
                        <small>${s.label}</small>
                        <span>${s.value}</span>
                    </div>
                `).join("")}
               </div>`
            : "";

        // 2. Preview Video + Link al proyecto completo (para Video y Animación)
        let videoHtml = "";
        if (project.previewVideo || project.fullVideoUrl) {
            const videoPlayer = project.previewVideo
                ? `<div class="project-modal__video-box">
                       <video autoplay muted loop playsinline controls preload="metadata" poster="${project.cover || ""}">
                           <source src="${project.previewVideo}" type="video/mp4">
                       </video>
                   </div>`
                : "";

            const fullLinkBtn = project.fullVideoUrl
                ? `<div class="project-modal__cta">
                       <a href="${project.fullVideoUrl}" class="button button--primary" target="_blank" rel="noopener noreferrer">
                           ${pFullLabel} &rarr;
                       </a>
                   </div>`
                : "";

            videoHtml = `<div class="project-modal__video-wrap">${videoPlayer}${fullLinkBtn}</div>`;
        }

        // 3. Galería de la sesión / renders
        const galleryImages = project.gallery || [];
        const galleryHtml = galleryImages.length
            ? `<h3 class="project-modal__section-title">${getLangText("modal.gallery", "Project Gallery")}</h3>
               <div class="project-modal__gallery">
                   ${galleryImages.map((src, idx) => `
                       <button class="project-modal__gallery-btn" data-modal-img-index="${idx}">
                           <img src="${src}" alt="${project.title} image ${idx + 1}" loading="lazy">
                       </button>
                   `).join("")}
               </div>`
            : "";

        // 4. Behind The Scenes / Breakdown
        const btsItems = project.bts || [];
        const btsHtml = btsItems.length
            ? `<h3 class="project-modal__section-title">${getLangText("modal.bts", "Behind The Scenes / Breakdown")}</h3>
               <div class="project-modal__bts-grid">
                   ${btsItems.map((item, idx) => `
                       <figure class="project-modal__bts-card">
                           <button data-modal-bts-index="${idx}">
                               <img src="${item.src}" alt="Behind the scenes ${idx + 1}" loading="lazy">
                           </button>
                           ${(isEs && item.captionEs) ? `<figcaption>${item.captionEs}</figcaption>` : (item.caption ? `<figcaption>${item.caption}</figcaption>` : "")}
                       </figure>
                   `).join("")}
               </div>`
            : "";

        projectModalBody.innerHTML = `
            <div class="project-modal__header">
                <div class="project-modal__meta-top">
                    <span>${pCat}</span>
                    ${project.year ? `<span>• ${project.year}</span>` : ""}
                </div>
                <h2 class="project-modal__title">${pTitle}</h2>
                ${pRole ? `<p class="project-modal__role">${getLangText("modal.role", "Role")}: ${pRole}</p>` : ""}
            </div>

            <div class="project-modal__info">
                <p class="project-modal__description">${pDesc}</p>
                ${specsHtml}
            </div>

            ${videoHtml}
            ${galleryHtml}
            ${btsHtml}
        `;

        // Activar fallbacks y lightbox dentro del modal recién creado
        bindMediaFallbacks(projectModalBody);

        const allModalImages = [
            ...galleryImages,
            ...btsItems.map((b) => b.src)
        ];

        projectModalBody.querySelectorAll("[data-modal-img-index]").forEach((btn) => {
            btn.addEventListener("click", () => {
                const idx = parseInt(btn.getAttribute("data-modal-img-index"), 10);
                openLightboxWithList(allModalImages, idx);
            });
        });

        projectModalBody.querySelectorAll("[data-modal-bts-index]").forEach((btn) => {
            btn.addEventListener("click", () => {
                const idx = galleryImages.length + parseInt(btn.getAttribute("data-modal-bts-index"), 10);
                openLightboxWithList(allModalImages, idx);
            });
        });

        projectModal.classList.add("is-open");
        projectModal.setAttribute("aria-hidden", "false");
        body.classList.add("no-scroll");
        projectModal.querySelector(".project-modal__dialog").scrollTop = 0;
    };

    // Conectar todos los elementos con data-project-id
    document.querySelectorAll("[data-project-id]").forEach((trigger) => {
        trigger.addEventListener("click", (e) => {
            // Si el usuario hizo clic en un enlace directo externo, respeta el enlace
            if (e.target.closest("a[href^='http']")) return;
            e.preventDefault();
            openProjectModal(trigger.getAttribute("data-project-id"));
        });
    });

    if (projectModalClose) projectModalClose.addEventListener("click", closeProjectModal);
    if (projectModal) {
        projectModal.addEventListener("click", (e) => {
            if (e.target === projectModal) closeProjectModal();
        });
    }

    document.addEventListener("keydown", (event) => {
        if (lightbox && lightbox.classList.contains("is-open")) {
            if (event.key === "Escape") closeLightbox();
            if (event.key === "ArrowRight") showNextImage();
            if (event.key === "ArrowLeft") showPrevImage();
            return;
        }
        if (projectModal && projectModal.classList.contains("is-open") && event.key === "Escape") {
            closeProjectModal();
        }
    });

    /* =====================================================
       VIDEO AUTOPLAY CONTROL
    ===================================================== */
    const videos = document.querySelectorAll("video");
    if ("IntersectionObserver" in window && videos.length > 0) {
        const videoObserver = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    const video = entry.target;
                    if (entry.isIntersecting) {
                        const p = video.play();
                        if (p !== undefined) p.catch(() => {});
                    } else {
                        video.pause();
                    }
                });
            },
            { threshold: 0.2 }
        );
        videos.forEach((video) => videoObserver.observe(video));
    }

    /* =====================================================
       SMOOTH SCROLL OFFSET & HERO PARALLAX
    ===================================================== */
    document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
        anchor.addEventListener("click", (event) => {
            const targetId = anchor.getAttribute("href");
            if (!targetId || targetId === "#") return;
            const targetElement = document.querySelector(targetId);
            if (!targetElement) return;

            event.preventDefault();
            const headerHeight = siteHeader ? siteHeader.offsetHeight : 0;
            const targetPosition =
                targetElement.getBoundingClientRect().top + window.scrollY - headerHeight + 2;
            window.scrollTo({ top: targetPosition, behavior: "smooth" });
        });
    });

    const heroVideo = document.querySelector(".hero__video");
    const heroContent = document.querySelector(".hero__content");
    if (heroVideo || heroContent) {
        window.addEventListener("scroll", () => {
            const scrollY = window.scrollY;
            if (scrollY >= window.innerHeight) return;
            if (heroVideo) heroVideo.style.transform = `translateY(${scrollY * 0.16}px) scale(1.04)`;
            if (heroContent) heroContent.style.transform = `translateY(${scrollY * -0.045}px)`;
        });
    }

    applyLanguage(currentLang);
});
