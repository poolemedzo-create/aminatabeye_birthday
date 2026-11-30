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
