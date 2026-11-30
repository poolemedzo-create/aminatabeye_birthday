document.addEventListener("DOMContentLoaded", () => {

    // =================================
    // CONNEXION PAR MOT DE PASSE
    // =================================

    const passwordInput = document.querySelector("#password");
    const errorMessage = document.querySelector("#errorMessage");
    const loginPage = document.querySelector("#loginPage");
    const celebration = document.querySelector("#celebration");
    const discoverButton = document.querySelector("#discoverButton");
    const togglePassword = document.querySelector("#togglePassword");

    const PASSWORD = "Aminata";

    if (discoverButton) {
        discoverButton.addEventListener("click", () => {
            if (passwordInput.value.trim() === PASSWORD) {
                errorMessage.textContent = "";
                loginPage.classList.add("hidden");
                celebration.classList.remove("hidden");
                launchConfetti();
            } else {
                errorMessage.textContent =
                    "Ce n'est pas le bon mot de passe. Réessaie ❤️";
                passwordInput.value = "";
                passwordInput.focus();
            }
        });
    }

    if (passwordInput && discoverButton) {
        passwordInput.addEventListener("keydown", (event) => {
            if (event.key === "Enter") discoverButton.click();
        });
    }

    if (togglePassword && passwordInput) {
        togglePassword.addEventListener("click", () => {
            const hidden = passwordInput.type === "password";
            passwordInput.type = hidden ? "text" : "password";
            togglePassword.textContent = hidden ? "◎" : "◉";
        });
    }

    // =================================
    // CONFETTIS
    // =================================

    function launchConfetti() {
        const layer = document.querySelector("#confettiLayer");
        if (!layer) return;

        layer.innerHTML = "";

        const colors = [
            "#e8a6b7", "#d4af37", "#ffffff",
            "#f5c6d6", "#c98b9b"
        ];

        for (let i = 0; i < 150; i++) {
            const piece = document.createElement("span");
            piece.className = "confetti-piece";
            piece.style.left = Math.random() * 100 + "vw";
            piece.style.width = (5 + Math.random() * 7) + "px";
            piece.style.height = (8 + Math.random() * 10) + "px";
            piece.style.setProperty(
                "--drift",
                (Math.random() * 200 - 100) + "px"
            );
            piece.style.backgroundColor =
                colors[Math.floor(Math.random() * colors.length)];
            piece.style.animationDuration =
                (2 + Math.random() * 2) + "s";
            piece.style.animationDelay =
                Math.random() * 0.8 + "s";

            layer.appendChild(piece);
        }

        setTimeout(() => {
            layer.innerHTML = "";
        }, 4500);
    }

    // =================================
    // MUSIQUE
    // =================================

    const music = document.querySelector("#birthdayMusic");
    const musicButton = document.querySelector("#musicToggle");
    const musicLabel = musicButton?.querySelector(".music-label");
    const musicIcon = musicButton?.querySelector(".music-icon");

    if (music && musicButton && musicLabel && musicIcon) {

        music.loop = true;

        function updateMusicButton() {
            const playing = !music.paused;

            musicButton.classList.toggle("playing", playing);
            musicLabel.textContent = playing ? "Pause" : "Reprendre";
            musicIcon.textContent = playing ? "Ⅱ" : "♫";
            musicButton.setAttribute("aria-pressed", String(playing));
        }

        musicButton.addEventListener("click", async () => {
            if (music.paused) {
                try {
                    await music.play();
                } catch (error) {
                    console.error("Erreur audio :", error);
                    musicLabel.textContent = "Erreur musique";
                }
            } else {
                music.pause();
            }

            updateMusicButton();
        });

        music.addEventListener("play", updateMusicButton);
        music.addEventListener("pause", updateMusicButton);
        music.addEventListener("ended", updateMusicButton);

        music.addEventListener("error", () => {
            console.error("Fichier audio introuvable ou illisible :", music.src);
            musicLabel.textContent = "Audio introuvable";
        });

        updateMusicButton();
    }

});


(() => {
    const lightbox = document.createElement("div");
    lightbox.id = "photoLightbox";
    lightbox.innerHTML = `
        <button type="button" aria-label="Fermer">&times;</button>
        <img src="" alt="Photo en grand format">
    `;
    document.body.appendChild(lightbox);

    const preview = lightbox.querySelector("img");
    const closeButton = lightbox.querySelector("button");

    document.querySelectorAll(".memories-section .media-card img").forEach(photo => {
        photo.addEventListener("click", () => {
            preview.src = photo.currentSrc || photo.src;
            preview.alt = photo.alt || "Souvenir";
            lightbox.classList.add("active");
            document.body.style.overflow = "hidden";
        });
    });

    function closeLightbox() {
        lightbox.classList.remove("active");
        document.body.style.overflow = "";
        preview.src = "";
    }

    closeButton.addEventListener("click", closeLightbox);

    lightbox.addEventListener("click", event => {
        if (event.target === lightbox) closeLightbox();
    });

    document.addEventListener("keydown", event => {
        if (event.key === "Escape") closeLightbox();
    });
})();









/* ===== VISIONNEUSE COMPLETE PHOTOS + VIDEOS ===== */
(() => {
    const cards = [...document.querySelectorAll(
        ".memories-section .media-card"
    )];

    if (!cards.length) return;

    const items = cards.map(card => ({
        type: card.querySelector("video") ? "video" : "image",
        source: card.querySelector("video source")?.src ||
                card.querySelector("video")?.src ||
                card.querySelector("img")?.src,
        poster: card.querySelector("video")?.poster || "",
        caption: card.querySelector(".media-caption")?.textContent || ""
    })).filter(item => item.source);

    const viewer = document.createElement("div");
    viewer.id = "mediaViewer";

    viewer.innerHTML = `
        <button class="viewer-close" aria-label="Fermer">&times;</button>
        <button class="viewer-arrow viewer-prev" aria-label="Précédent">&#10094;</button>
        <div class="viewer-content"></div>
        <button class="viewer-arrow viewer-next" aria-label="Suivant">&#10095;</button>
        <div class="viewer-caption"></div>
        <div class="viewer-counter"></div>
    `;

    document.body.appendChild(viewer);

    const content = viewer.querySelector(".viewer-content");
    const caption = viewer.querySelector(".viewer-caption");
    const counter = viewer.querySelector(".viewer-counter");

    let current = 0;
    let isOpen = false;

    function render(index) {
        current = (index + items.length) % items.length;

        const item = items[current];

        const oldMedia = content.firstElementChild;
        if (oldMedia) oldMedia.pause?.();

        content.classList.add("viewer-changing");

        setTimeout(() => {
            content.innerHTML = "";

            let media;

            if (item.type === "video") {
                media = document.createElement("video");
                media.src = item.source;
                media.controls = true;
                media.playsInline = true;
                media.preload = "metadata";
                if (item.poster) media.poster = item.poster;
            } else {
                media = document.createElement("img");
                media.src = item.source;
                media.alt = item.caption || "Souvenir";
            }

            content.appendChild(media);
            caption.textContent = item.caption;
            counter.textContent = `${current + 1} / ${items.length}`;

            content.classList.remove("viewer-changing");
        }, 180);
    }

    function open(index) {
        isOpen = true;
        viewer.classList.add("viewer-active");
        document.body.style.overflow = "hidden";
        render(index);
    }

    function close() {
        isOpen = false;
        viewer.classList.remove("viewer-active");
        content.querySelector("video")?.pause();
        content.innerHTML = "";
        document.body.style.overflow = "";
    }

    cards.forEach((card, index) => {
        card.querySelector("img")?.addEventListener("click", () => open(index));

        card.querySelector("video")?.addEventListener("click", event => {
            event.preventDefault();
            open(index);
        });
    });

    viewer.querySelector(".viewer-prev").addEventListener("click", () => render(current - 1));
    viewer.querySelector(".viewer-next").addEventListener("click", () => render(current + 1));
    viewer.querySelector(".viewer-close").addEventListener("click", close);

    viewer.addEventListener("click", event => {
        if (event.target === viewer) close();
    });

    document.addEventListener("keydown", event => {
        if (!isOpen) return;

        if (event.key === "Escape") close();
        if (event.key === "ArrowLeft") render(current - 1);
        if (event.key === "ArrowRight") render(current + 1);
    });

    let touchStart = 0;

    viewer.addEventListener("touchstart", event => {
        touchStart = event.changedTouches[0].screenX;
    }, { passive: true });

    viewer.addEventListener("touchend", event => {
        const difference = event.changedTouches[0].screenX - touchStart;

        if (Math.abs(difference) > 70) {
            render(difference < 0 ? current + 1 : current - 1);
        }
    }, { passive: true });
})();


/* ===== GALERIE AUTOMATIQUE ET VISIONNEUSE ===== */
(async function () {
    const gallery = document.querySelector(".memories-section .gallery-grid");
    if (!gallery) return;

    try {
        const response = await fetch("assets/photos/manifest.json");
        if (!response.ok) throw new Error("Manifest introuvable");

        const raw = await response.text();
        const medias = JSON.parse(raw.replace(/^\uFEFF/, ""));

        gallery.innerHTML = "";

        medias.forEach((item, index) => {
            const card = document.createElement("div");
            card.className = "media-card";
            card.dataset.index = index;

            const caption = document.createElement("div");
            caption.className = "media-caption";
            caption.textContent = item.type === "video"
                ? "Un souvenir en vidéo ♡"
                : "Un joli souvenir ♡";

            if (item.type === "video") {
                const video = document.createElement("video");
                video.src = item.src;
                video.muted = true;
                video.loop = true;
                video.playsInline = true;
                video.preload = "metadata";
                card.appendChild(video);
            } else {
                const img = document.createElement("img");
                img.src = item.src;
                img.alt = "Souvenir " + (index + 1);
                img.loading = "lazy";
                card.appendChild(img);
            }

            card.appendChild(caption);
            gallery.appendChild(card);
        });

        const viewer = document.createElement("div");
        viewer.id = "mediaViewer";
        viewer.innerHTML = `
            <button class="viewer-close" aria-label="Fermer">&times;</button>
            <button class="viewer-arrow viewer-prev" aria-label="Précédent">&#10094;</button>
            <div class="viewer-content"></div>
            <button class="viewer-arrow viewer-next" aria-label="Suivant">&#10095;</button>
            <div class="viewer-caption"></div>
            <div class="viewer-counter"></div>
        `;
        document.body.appendChild(viewer);

        const content = viewer.querySelector(".viewer-content");
        const caption = viewer.querySelector(".viewer-caption");
        const counter = viewer.querySelector(".viewer-counter");

        let current = 0;
        let isOpen = false;
        let renderToken = 0;

        function render(index) {
            current = (index + medias.length) % medias.length;
            const token = ++renderToken;
            const item = medias[current];

            content.classList.add("viewer-changing");

            const oldVideo = content.querySelector("video");
            if (oldVideo) oldVideo.pause();

            setTimeout(() => {
                if (token !== renderToken) return;

                content.innerHTML = "";

                let media;

                if (item.type === "video") {
                    media = document.createElement("video");
                    media.src = item.src;
                    media.controls = true;
                    media.playsInline = true;
                    media.preload = "metadata";
                } else {
                    media = document.createElement("img");
                    media.src = item.src;
                    media.alt = "Souvenir " + (current + 1);
                }

                content.appendChild(media);
                caption.textContent = item.type === "video"
                    ? "Un souvenir en vidéo ♡"
                    : "Un joli souvenir ♡";

                counter.textContent = `${current + 1} / ${medias.length}`;

                requestAnimationFrame(() => {
                    content.classList.remove("viewer-changing");
                });
            }, 160);
        }

        function open(index) {
            isOpen = true;
            viewer.classList.add("viewer-active");
            document.body.style.overflow = "hidden";
            render(index);
        }

        function close() {
            isOpen = false;
            viewer.classList.remove("viewer-active");
            content.querySelector("video")?.pause();
            content.innerHTML = "";
            document.body.style.overflow = "";
        }

        gallery.querySelectorAll(".media-card").forEach((card, index) => {
            card.addEventListener("click", () => open(index));
        });

        viewer.querySelector(".viewer-prev").addEventListener("click", () => render(current - 1));
        viewer.querySelector(".viewer-next").addEventListener("click", () => render(current + 1));
        viewer.querySelector(".viewer-close").addEventListener("click", close);

        viewer.addEventListener("click", event => {
            if (event.target === viewer) close();
        });

        document.addEventListener("keydown", event => {
            if (!isOpen) return;
            if (event.key === "Escape") close();
            if (event.key === "ArrowLeft") render(current - 1);
            if (event.key === "ArrowRight") render(current + 1);
        });

        let touchStart = 0;

        viewer.addEventListener("touchstart", event => {
            touchStart = event.changedTouches[0].screenX;
        }, { passive: true });

        viewer.addEventListener("touchend", event => {
            const delta = event.changedTouches[0].screenX - touchStart;
            if (Math.abs(delta) > 65) {
                render(delta < 0 ? current + 1 : current - 1);
            }
        }, { passive: true });

        console.log("Galerie chargée :", medias.length, "médias");

    } catch (error) {
        console.error("Erreur galerie :", error);
        gallery.innerHTML = "<p>Impossible de charger les souvenirs.</p>";
    }
})();

