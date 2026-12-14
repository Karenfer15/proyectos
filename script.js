document.addEventListener("DOMContentLoaded", () => {
    // Aplicar todos los textos desde CONFIG
    document.title = CONFIG.tituloPestana;
    document.getElementById("recipient-name").textContent = CONFIG.nombreParejaInicio;
    document.getElementById("sender-signature").textContent = CONFIG.firmaRemitente;
    document.getElementById("main-heading").innerHTML = CONFIG.tituloPrincipal;
    document.getElementById("anniversary-date").textContent = CONFIG.fechaAniversario;
    document.getElementById("couple-names").textContent = CONFIG.nombresPareja;
    document.getElementById("final-photo").src = CONFIG.fotoFinal;
    document.getElementById("closing-heading").innerHTML = CONFIG.tituloCierre;
    document.getElementById("closing-subtext").innerHTML = CONFIG.subtituloCierre;

    // =========================================
    // 1. LÓGICA DE LAS 7 VELAS
    // =========================================
    const totalCandles = 7;
    let litCount = 0;

    const candlesContainer = document.getElementById("candles-container");
    const instructionText = document.getElementById("instruction-text");
    const heartBtn = document.getElementById("heart-btn");
    const introScreen = document.getElementById("intro-screen");
    const mainScreen = document.getElementById("main-screen");

    for (let i = 0; i < totalCandles; i++) {
        const candle = document.createElement("div");
        candle.className = "candle";
        const flame = document.createElement("div");
        flame.className = "flame";
        candle.appendChild(flame);
        candlesContainer.appendChild(candle);
    }

    const candles = document.querySelectorAll(".candle");
    instructionText.textContent = CONFIG.mensajesVelas[0];

    heartBtn.addEventListener("click", () => {
        if (litCount < totalCandles) {
            candles[litCount].classList.add("lit");
            litCount++;

            if (litCount < totalCandles) {
                instructionText.style.opacity = 0;
                setTimeout(() => {
                    instructionText.textContent = CONFIG.mensajesVelas[litCount] || "Sigue tocando...";
                    instructionText.style.opacity = 1;
                }, 150);
            } else {
                instructionText.textContent = CONFIG.mensajeFinalVelas;
                setTimeout(() => {
                    introScreen.style.opacity = 0;
                    setTimeout(() => {
                        introScreen.classList.add("hidden");
                        mainScreen.classList.remove("hidden");
                        window.scrollTo(0, 0);
                    }, 700);
                }, 800);
            }
        }
    });

    // =========================================
    // 2. CARRUSEL DE FOTOS TÁCTIL / DESLIZABLE
    // =========================================
    const track = document.getElementById("carousel-track");
    const dotsContainer = document.getElementById("carousel-dots");
    const wrapper = document.getElementById("carousel-wrapper");
    let currentSlide = 0;

    CONFIG.fotosCarrusel.forEach((src, index) => {
        const slide = document.createElement("div");
        slide.className = "carousel-slide";
        const img = document.createElement("img");
        img.src = src;
        img.alt = `Recuerdo ${index + 1}`;
        slide.appendChild(img);
        track.appendChild(slide);

        const dot = document.createElement("div");
        dot.className = index === 0 ? "dot active" : "dot";
        dot.addEventListener("click", () => goToSlide(index));
        dotsContainer.appendChild(dot);
    });

    const dots = document.querySelectorAll(".dot");

    function goToSlide(index) {
        if (index < 0) index = CONFIG.fotosCarrusel.length - 1;
        if (index >= CONFIG.fotosCarrusel.length) index = 0;
        currentSlide = index;
        track.style.transform = `translateX(-${currentSlide * 100}%)`;
        dots.forEach((d, i) => d.classList.toggle("active", i === currentSlide));
    }

    let startX = 0;
    wrapper.addEventListener("touchstart", (e) => {
        startX = e.touches[0].clientX;
    }, { passive: true });

    wrapper.addEventListener("touchend", (e) => {
        const endX = e.changedTouches[0].clientX;
        const diff = startX - endX;
        if (Math.abs(diff) > 40) {
            if (diff > 0) goToSlide(currentSlide + 1);
            else goToSlide(currentSlide - 1);
        }
    });

    // =========================================
    // 3. REPRODUCTOR CASSETTE + YOUTUBE
    // =========================================
  const cassetteBtn = document.getElementById("cassette-btn");
const musicHint = document.getElementById("music-hint");
const youtubeContainer = document.getElementById("youtube-container");
const youtubeUrl = "https://www.youtube.com/watch?v=dI78Wf4k-LI";

if (musicHint) {
    musicHint.textContent = "Toca para abrir en YouTube";
}

if (youtubeContainer) {
    youtubeContainer.classList.remove("hidden");
    youtubeContainer.innerHTML = `
        <a href="${youtubeUrl}" target="_blank" rel="noopener noreferrer"
           style="display:inline-block;margin-top:0.5rem;padding:8px 18px;border-radius:18px;background:#6e3b2e;color:#fff;text-decoration:none;font-style:italic;">
            Abrir en YouTube ↗
        </a>
    `;
}

if (cassetteBtn) {
    cassetteBtn.addEventListener("click", () => {
        cassetteBtn.classList.add("playing");
        const opened = window.open(youtubeUrl, "_blank", "noopener,noreferrer");
        if (!opened) {
            window.location.href = youtubeUrl;
        }
    });
}
    cassetteBtn.addEventListener("click", () => {
        if (!musicOpened) {
            musicOpened = true;
            cassetteBtn.classList.add("playing");
            musicHint.classList.add("hidden");
            youtubeContainer.classList.remove("hidden");
            const videoId = extractYoutubeId(CONFIG.youtubeVideoId);
            youtubeIframe.src = `https://www.youtube.com/embed/${videoId}?rel=0`;
        }
    });

    // =========================================
    // 4. SOBRE CON SELLO Y CONFETI
    // =========================================
    const envelopeContainer = document.getElementById("envelope-container");
    const letterPaper = document.getElementById("letter-paper");
    const letterBody = document.getElementById("letter-body");

    CONFIG.parrafosCarta.forEach((texto, idx) => {
        const p = document.createElement("p");
        p.textContent = texto;
        if (idx === CONFIG.parrafosCarta.length - 1) {
            p.classList.add("highlight-quote");
        }
        letterBody.appendChild(p);
    });

    envelopeContainer.addEventListener("click", () => {
        envelopeContainer.classList.add("hidden");
        letterPaper.classList.remove("hidden");
        launchConfetti();
    });

    // =========================================
    // 5. BOTÓN "VOLVER A VERLO"
    // =========================================
    document.getElementById("replay-btn").addEventListener("click", () => {
        litCount = 0;
        candles.forEach(c => c.classList.remove("lit"));
        instructionText.textContent = CONFIG.mensajesVelas[0];

        envelopeContainer.classList.remove("hidden");
        letterPaper.classList.add("hidden");
        goToSlide(0);

        mainScreen.classList.add("hidden");
        introScreen.classList.remove("hidden");
        introScreen.style.opacity = 1;
        window.scrollTo(0, 0);
    });

    // =========================================
    // 6. ANIMACIÓN DE CONFETI EN CANVAS
    // =========================================
    function launchConfetti() {
        const canvas = document.getElementById("confetti-canvas");
        const ctx = canvas.getContext("2d");
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;

        const colors = ["#d9534f", "#f0ad4e", "#5bc0de", "#5cb85c", "#c87d65", "#8c2323"];
        const pieces = [];

        for (let i = 0; i < 110; i++) {
            pieces.push({
                x: Math.random() * canvas.width,
                y: Math.random() * canvas.height - canvas.height,
                w: Math.random() * 8 + 5,
                h: Math.random() * 6 + 4,
                color: colors[Math.floor(Math.random() * colors.length)],
                speedY: Math.random() * 3 + 2,
                speedX: Math.random() * 2 - 1,
                rotation: Math.random() * 360,
                rotSpeed: Math.random() * 6 - 3
            });
        }

        let frames = 0;
        function animate() {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            pieces.forEach(p => {
                p.y += p.speedY;
                p.x += p.speedX;
                p.rotation += p.rotSpeed;

                ctx.save();
                ctx.translate(p.x, p.y);
                ctx.rotate((p.rotation * Math.PI) / 180);
                ctx.fillStyle = p.color;
                ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
                ctx.restore();
            });

            frames++;
            if (frames < 220) {
                requestAnimationFrame(animate);
            } else {
                ctx.clearRect(0, 0, canvas.width, canvas.height);
            }
        }
        animate();
    }
});
