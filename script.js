document.addEventListener("DOMContentLoaded", () => {

    // ====================================
    // SİNEMATİK AÇILIŞ PERDESİ
    // ====================================
    const introCurtain = document.getElementById("introCurtain");
    setTimeout(() => {
        introCurtain?.classList.add("hide");
    }, 1450);

    // ====================================
    // İLERLEME ÇUBUĞU & SPOTLIGHT & NAVBAR
    // ====================================
    const navbar = document.querySelector(".navbar");
    const scrollProgress = document.getElementById("scrollProgress");
    const spotlight = document.getElementById("cursorSpotlight");

    window.addEventListener("scroll", () => {
        const scrollTop = window.scrollY;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const pct = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;

        if (scrollProgress) scrollProgress.style.width = `${pct}%`;
        navbar?.classList.toggle("scrolled", scrollTop > 50);
    }, { passive: true });

    window.addEventListener("pointermove", (e) => {
        if (!spotlight) return;
        spotlight.style.left = `${e.clientX}px`;
        spotlight.style.top = `${e.clientY}px`;
    }, { passive: true });

    // ====================================
    // ARKA PLAN MÜZİĞİ
    // ====================================
    const bgMusic = document.getElementById("bgMusic");
    const musicButton = document.getElementById("musicButton");
    const musicLabel = document.getElementById("musicLabel");

    if (bgMusic && musicButton && musicLabel) {
        bgMusic.volume = 0.45;
        let userMuted = false;

        const syncMusicUI = (isPlaying) => {
            musicButton.classList.toggle("playing", isPlaying);
            musicLabel.textContent = isPlaying ? "Müzik Açık" : "Müziği Aç";
        };

        const tryPlayMusic = async () => {
            if (userMuted) return;
            try {
                await bgMusic.play();
                syncMusicUI(true);
            } catch {
                syncMusicUI(false);
            }
        };

        tryPlayMusic();

        const unlockAudio = () => {
            if (!userMuted && bgMusic.paused) tryPlayMusic();
        };
        document.addEventListener("pointerdown", unlockAudio, { once: true });
        document.addEventListener("keydown", unlockAudio, { once: true });

        musicButton.addEventListener("click", async (e) => {
            e.stopPropagation();
            if (bgMusic.paused) {
                userMuted = false;
                await tryPlayMusic();
            } else {
                userMuted = true;
                bgMusic.pause();
                syncMusicUI(false);
            }
        });

        bgMusic.addEventListener("error", () => {
            syncMusicUI(false);
            musicLabel.textContent = "Dosya Hatası";
        });
    }

    // ====================================
    // SCROLL REVEAL
    // ====================================
    const revealTargets = document.querySelectorAll(
        ".section-heading, .timeline-item, .countdown, .envelope, .reason-card, .gift-box, .final-section"
    );
    revealTargets.forEach((el) => el.classList.add("reveal"));

    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) entry.target.classList.add("active");
            });
        },
        { threshold: 0.14 }
    );
    revealTargets.forEach((el) => observer.observe(el));

    // ====================================
    // KALP & KONFETİ EFEKTLERİ
    // ====================================
    function burstHearts(x, y, count = 18) {
        const symbols = ["♥", "♡", "✦", "❤"];
        for (let i = 0; i < count; i++) {
            const heart = document.createElement("span");
            heart.className = "floating-heart";
            heart.textContent = symbols[Math.floor(Math.random() * symbols.length)];
            heart.style.left = `${x}px`;
            heart.style.top = `${y}px`;
            heart.style.fontSize = `${Math.random() * 14 + 14}px`;

            const angle = Math.random() * Math.PI * 2;
            const distance = Math.random() * 145 + 60;
            heart.style.setProperty("--tx", `${Math.cos(angle) * distance}px`);
            heart.style.setProperty("--ty", `${Math.sin(angle) * distance - 85}px`);

            document.body.appendChild(heart);
            setTimeout(() => heart.remove(), 1800);
        }
    }

    function launchConfetti(count = 55) {
        const layer = document.getElementById("confettiLayer");
        if (!layer) return;
        const colors = ["#f0dec0", "#c7a477", "#8a1c3f", "#fff5e4"];

        for (let i = 0; i < count; i++) {
            const piece = document.createElement("span");
            piece.className = "confetti-piece";
            piece.style.left = `${Math.random() * 100}%`;
            piece.style.background = colors[i % colors.length];
            piece.style.setProperty("--drift", `${(Math.random() - 0.5) * 220}px`);
            piece.style.animationDuration = `${Math.random() * 2.2 + 2.4}s`;
            piece.style.animationDelay = `${Math.random() * 0.45}s`;
            layer.appendChild(piece);
            setTimeout(() => piece.remove(), 5200);
        }
    }

    // ====================================
    // FOTOĞRAFLAR & GALERİ
    // ====================================
 const photos = [
    { src: "./images/foto1.jpg.jpeg", caption: "İlk güzel anımız ❤️" },
    { src: "./images/foto2.jpg.jpeg", caption: "Seninle her şey güzel." },
    { src: "./images/foto3.jpg.jpeg", caption: "Unutulmaz bir gün." },
    { src: "./images/foto4.jpg.jpeg", caption: "İyi ki sen." },
    { src: "./images/foto5.jpg.jpeg", caption: "En güzel anılarımız." },
    { src: "./images/foto6.jpg.jpeg", caption: "Sonsuza kadar biz." },
    { src: "./images/foto7.jpg.jpeg", caption: "Birlikte nice yıllara." },
    { src: "./images/foto8.jpg.jpeg", caption: "Gülüşün yeter." },
    { src: "./images/foto9.jpg.jpeg", caption: "En sevdiğim insan." },
    { src: "./images/foto10.jpg.jpeg", caption: "Seni çok seviyorum ❤️" },
   
    { src: "./images/foto12.jpg.jpeg", caption: "2027'ye birlikte girerken ❤️" }
];
    const gallery = document.getElementById("gallery");
    const photoModal = document.getElementById("photoModal");
    const modalImage = document.getElementById("modalImage");
    const modalCaption = document.getElementById("modalCaption");

    photos.forEach((photo) => {
        const card = document.createElement("div");
        card.className = "photo-card reveal";

        const img = document.createElement("img");
        img.src = photo.src;
        img.alt = photo.caption;
        img.loading = "lazy";

        img.onerror = () => {
            img.style.display = "none";
            const error = document.createElement("p");
            error.textContent = "Fotoğraf bulunamadı: " + photo.src;
            error.style.fontSize = "12px";
            error.style.opacity = "0.6";
            card.appendChild(error);
        };

        const caption = document.createElement("p");
        caption.textContent = photo.caption;

        card.appendChild(img);
        card.appendChild(caption);
        gallery.appendChild(card);
        observer.observe(card);

        card.addEventListener("click", () => {
            if (!img.complete || img.naturalWidth === 0) return;
            modalImage.src = photo.src;
            modalCaption.textContent = photo.caption;
            photoModal.classList.add("open");
        });
    });

    document.getElementById("closeModal").addEventListener("click", () => photoModal.classList.remove("open"));
    photoModal.addEventListener("click", (e) => { if (e.target === photoModal) photoModal.classList.remove("open"); });
    document.addEventListener("keydown", (e) => { if (e.key === "Escape") photoModal.classList.remove("open"); });

    // ====================================
    // YILDIZLAR
    // ====================================
    const stars = document.getElementById("stars");
    for (let i = 0; i < 70; i++) {
        const star = document.createElement("span");
        star.className = "star";
        star.textContent = Math.random() > 0.4 ? "✦" : "·";
        star.style.left = `${Math.random() * 100}%`;
        star.style.top = `${Math.random() * 100}%`;
        star.style.fontSize = `${Math.random() * 12 + 5}px`;
        star.style.animationDuration = `${Math.random() * 3 + 2.5}s`;
        star.style.animationDelay = `${Math.random() * 4}s`;
        stars.appendChild(star);
    }

    document.getElementById("startButton").addEventListener("click", () => {
        document.getElementById("story").scrollIntoView({ behavior: "smooth" });
    });

    // ====================================
    // 2027 GERİ SAYIM
    // ====================================
    function updateCountdown() {
        const newYear = new Date(2027, 0, 1, 0, 0, 0);
        const diff = newYear - new Date();
        const countdown = document.getElementById("countdown");

        if (diff <= 0) {
            countdown.innerHTML = `
                <div class="time-box" style="grid-column:1/-1;padding:28px">
                    <strong>2027 ❤️</strong>
                    <span>MUTLU YILLAR SEVGİLİM</span>
                </div>`;
            return;
        }

        document.getElementById("days").textContent = String(Math.floor(diff / 86400000)).padStart(2, "0");
        document.getElementById("hours").textContent = String(Math.floor((diff / 3600000) % 24)).padStart(2, "0");
        document.getElementById("minutes").textContent = String(Math.floor((diff / 60000) % 60)).padStart(2, "0");
        document.getElementById("seconds").textContent = String(Math.floor((diff / 1000) % 60)).padStart(2, "0");
    }
    updateCountdown();
    setInterval(updateCountdown, 1000);

    // ====================================
    // MEKTUP
    // ====================================
    const envelope = document.getElementById("envelope");
    const letterPaper = document.getElementById("letterPaper");

    envelope.addEventListener("click", (e) => {
        const opening = !envelope.classList.contains("opened");
        envelope.classList.toggle("opened");
        letterPaper.classList.toggle("show");

        if (opening) {
            burstHearts(e.clientX, e.clientY, 22);
            launchConfetti(28);
            setTimeout(() => letterPaper.scrollIntoView({ behavior: "smooth", block: "center" }), 300);
        }
    });

    // ====================================
    // SEBEPLER (SIRALI + RASTGELE + SAYAÇ)
    // ====================================
    const reasons = [
        "Gülüşün en kötü günümü bile güzelleştirebildiği için.",
        "Sesini duyduğumda içimin huzurla dolması için.",
        "Yanımdayken zamanın nasıl geçtiğini unutmak için.",
        "Bakışlarında kaybolmayı sevdiğim için.",
        "En sıradan anları bile özel yapabildiğin için.",
        "Seninle çocuklar gibi gülebildiğim için.",
        "Varlığının bana iyi gelmesi için.",
        "Her fotoğrafımızın yüzümde tebessüm bırakması için.",
        "Seninle gelecek hayalleri kurabildiğim için.",
        "Kalbimin en güzel yerinde olduğun için.",
        "Gülüşünü özlediğim için.",
        "Bir mesajının bile günümü güzelleştirmesi için.",
        "Seninle sessiz kalmanın bile güzel olması için.",
        "Dünyayı daha güzel gösterdiğin için.",
        "En sevdiğim tesadüf olduğun için.",
        "Küçük mutlulukları birlikte büyüttüğümüz için.",
        "Seninle her şeyin daha anlamlı olması için.",
        "Bana kendimi iyi hissettirdiğin için.",
        "Hayatımın en güzel hikâyesinde olduğun için.",
        "Gözlerinin içindeki güzelliği sevdiğim için.",
        "Seni düşününce istemsizce gülümsediğim için.",
        "En güzel anılarımda sen olduğun için.",
        "Seninle yeni yerler keşfetmek istediğim için.",
        "Her gün yeniden seni seçmek istediğim için.",
        "Kalbime dokunabildiğin için.",
        "Küçük şeylerle mutlu olabildiğin için.",
        "Seninle geçen her dakikayı sevdiğim için.",
        "Bana umut verdiğin için.",
        "Güzel kalbin için.",
        "Dünyadaki en özel insanım olduğun için.",
        "Yanımda olduğunu bilmek yettiği için.",
        "Birlikte kurduğumuz hayaller için.",
        "Sana sarılmanın huzurunu sevdiğim için."
    ];

    let currentReason = 0;
    const seen = new Set([0]);
    const reasonNumber = document.getElementById("reasonNumber");
    const reasonText = document.getElementById("reasonText");
    const reasonProgress = document.getElementById("reasonProgress");

    function showReason(index, clientX, clientY) {
        currentReason = (index + reasons.length) % reasons.length;
        seen.add(currentReason);
        reasonText.classList.add("fade");
        burstHearts(clientX, clientY, 6);

        setTimeout(() => {
            reasonNumber.textContent = `${String(currentReason + 1).padStart(2, "0")} / ${reasons.length}`;
            reasonText.textContent = reasons[currentReason];
            reasonProgress.textContent = `Keşfedilen: ${seen.size} / ${reasons.length}`;
            reasonText.classList.remove("fade");
        }, 260);
    }

    document.getElementById("reasonButton").addEventListener("click", (e) => {
        showReason(currentReason + 1, e.clientX, e.clientY);
    });

    document.getElementById("randomReasonButton").addEventListener("click", (e) => {
        const next = Math.floor(Math.random() * reasons.length);
        showReason(next, e.clientX, e.clientY);
    });

    // ====================================
    // SÜRPRİZ KUTUSU
    // ====================================
    const giftButton = document.getElementById("giftButton");
    const giftMessage = document.getElementById("giftMessage");

    giftButton.addEventListener("click", (e) => {
        if (giftButton.classList.contains("opened")) return;
        giftButton.classList.add("opened");
        giftMessage.classList.add("show");
        burstHearts(e.clientX, e.clientY, 34);
        launchConfetti(75);
        setTimeout(() => giftMessage.scrollIntoView({ behavior: "smooth", block: "center" }), 350);
    });
});