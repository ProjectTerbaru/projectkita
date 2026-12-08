/**
 * ============================================================================
 * BURGUNDY ROMANCE – OUR LOVE STORY
 * Master JavaScript (Vanilla JS & GSAP Integration)
 * ============================================================================
 *
 * PETUNJUK KUSTOMISASI UNTUK PENGGUNA:
 * Anda dapat dengan mudah mengubah nama, tanggal jadian, teks surat,
 * dan keterangan galeri foto pada objek KONFIGURASI ROMANTIS di bawah ini.
 */

// ============================================================================
// 1. KONFIGURASI ROMANTIS (SILAKAN EDIT DI SINI)
// ============================================================================
const ROMANTIC_CONFIG = {
  // Inisial atau nama panggilan pasangan
  coupleInitials: "R & A",
  partnerName: "Sayangku",

  // TANGGAL MULAI HUBUNGAN (Format: TAHUN-BULAN-HARI)
  // Contoh: "2025-11-15" untuk 15 November 2025
  relationshipStartDate: "2025-11-15T00:00:00",

  // Teks Tanggal Spesial untuk ditampilkan di bagian Forever Us
  specialDateDisplay: "15 November 2025",

  // Volume musik background (0.0 sampai 1.0, disarankan 0.4 - 0.6)
  musicVolume: 0.5,

  // DATA GALERI POLAROID MEMORIES (8 SLOT FOTO)
  // Ganti judul, deskripsi, atau tanggal sesuai kenangan nyata kalian berdua
  memoriesData: [
    {
      img: "assets/images/foto06.jpg",
      title: "First Smile",
      date: "Momen Manis",
      desc: "Senyuman pertamamu yang berhasil meluluhkan seluruh duniaku.",
    },
    {
      img: "assets/images/foto10.jpg",
      title: "Coffee & Talks",
      date: "Sudut Kafe Favorit",
      desc: "Berbagi hangatnya kopi dan obrolan yang tak pernah habis.",
    },
    {
      img: "assets/images/foto14.jpg",
      title: "Sunset Walk",
      date: "Senja Bersamamu",
      desc: "Menatap jingga bersama jemari yang saling menggenggam erat.",
    },
    {
      img: "assets/images/foto21.jpg",
      title: "After Rainy",
      date: "Malam yang dingin",
      desc: "Saat hujan turun, pelukan dan tawamu adalah tempat berteduh terbaik.",
    },
    {
      img: "assets/images/foto20.jpg",
      title: "Road Trip Adventure",
      date: "Petualangan Berdua",
      desc: "Menyusuri jalanan panjang diiringi lagu kita dan senyum manismu.",
    },
    {
      img: "assets/images/foto18.png",
      title: "Our Special Date",
      date: "Malam Romantis",
      desc: "Malam istimewa di bawah temaram cahaya lilin dan tatapan penuh cinta.",
    },
    {
      img: "assets/images/foto04.jpeg",
      title: "Silly Moments",
      date: "Tawa Lepas",
      desc: "Bisa menjadi diri sendiri dan tertawa lepas tanpa rasa ragu.",
    },
    {
      img: "assets/images/foto08.jpg",
      title: "Stargazing Night",
      date: "Aku, kamu, dan pantai",
      desc: "Di tengah gemuruh nya ombak, hanya kamu yang paling tenang.",
    },
  ],
};

// ============================================================================
// 2. STATE MANAGER & INITIALIZATION
// ============================================================================
document.addEventListener("DOMContentLoaded", () => {
  initDateDisplays();
  initPetalsAndStardustCanvas();
  initCustomCursor();
  initAudioSystem();
  initOpeningScreen();
  initLoveCounter();
  initNavigation();
  initPolaroidLightbox();
  initLoveLetterEnvelope();
  initForeverSection();
  initScrollAnimations();
});

// Update Year and Initial Date Displays
function initDateDisplays() {
  const yearElem = document.getElementById("current-year");
  if (yearElem) yearElem.textContent = new Date().getFullYear();

  const specialDateElem = document.getElementById("special-date-display");
  if (specialDateElem && ROMANTIC_CONFIG.specialDateDisplay) {
    specialDateElem.textContent = ROMANTIC_CONFIG.specialDateDisplay;
  }

  const letterDateElem = document.getElementById("letter-current-date");
  if (letterDateElem) {
    const options = { day: "numeric", month: "long", year: "numeric" };
    letterDateElem.textContent = new Date().toLocaleDateString(
      "id-ID",
      options,
    );
  }
}

// ============================================================================
// 3. BACKGROUND MUSIC & WEB AUDIO API SYNTHESIZER FALLBACK
// ============================================================================
let audioCtx = null;
let synthInterval = null;
let isMusicPlaying = false;
const bgAudio = document.getElementById("bg-audio");
const musicWidget = document.getElementById("music-widget");
const musicToggle = document.getElementById("music-toggle");
const musicStatusText = document.getElementById("music-status-text");

function initAudioSystem() {
  if (bgAudio) {
    bgAudio.volume = ROMANTIC_CONFIG.musicVolume;
  }

  if (musicToggle) {
    musicToggle.addEventListener("click", () => {
      toggleMusic();
    });
  }
}

// Start playing music
function playMusic() {
  if (isMusicPlaying) return;

  if (bgAudio) {
    const playPromise = bgAudio.play();
    if (playPromise !== undefined) {
      playPromise
        .then(() => {
          isMusicPlaying = true;
          updateMusicUI(true);
        })
        .catch(() => {
          // Fallback to Web Audio API romantic music box synth if audio file fails or blocked
          startRomanticSynthMelody();
          isMusicPlaying = true;
          updateMusicUI(true);
        });
    }
  } else {
    startRomanticSynthMelody();
    isMusicPlaying = true;
    updateMusicUI(true);
  }
}

// Pause music
function pauseMusic() {
  if (!isMusicPlaying) return;

  if (bgAudio && !bgAudio.paused) {
    bgAudio.pause();
  }
  stopRomanticSynthMelody();

  isMusicPlaying = false;
  updateMusicUI(false);
}

function toggleMusic() {
  if (isMusicPlaying) {
    pauseMusic();
  } else {
    playMusic();
  }
}

function updateMusicUI(isPlaying) {
  if (!musicWidget) return;

  if (isPlaying) {
    musicWidget.classList.add("playing");
    if (musicStatusText) musicStatusText.textContent = "Memutar Musik 🎵";
  } else {
    musicWidget.classList.remove("playing");
    if (musicStatusText) musicStatusText.textContent = "Musik Dijeda ⏸️";
  }
}

/**
 * Romantic Music Box Synthesizer (Web Audio API)
 * Plays an ethereal acoustic piano/chime progression inspired by Canon in D
 * so music ALWAYS works even if external mp3 is missing or blocked!
 */
function startRomanticSynthMelody() {
  if (synthInterval) return;

  try {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return;
    if (!audioCtx) audioCtx = new AudioContextClass();
    if (audioCtx.state === "suspended") audioCtx.resume();

    // Romantic Arpeggio Notes (Frequencies in Hz)
    const melody = [
      293.66,
      440.0,
      369.99,
      440.0, // D - A - F# - A
      220.0,
      329.63,
      277.18,
      329.63, // A - E - C# - E
      246.94,
      369.99,
      293.66,
      369.99, // Bm - F# - D - F#
      196.0,
      293.66,
      246.94,
      293.66, // G - D - B - D
      293.66,
      440.0,
      369.99,
      440.0, // D - A - F# - A
      196.0,
      293.66,
      246.94,
      329.63, // G - D - B - E
      220.0,
      329.63,
      277.18,
      440.0, // A - E - C# - A
      293.66,
      369.99,
      440.0,
      587.33, // D - F# - A - High D
    ];

    let noteIdx = 0;
    const playNote = () => {
      if (!isMusicPlaying || !audioCtx) return;

      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();

      osc.type = "sine";
      osc.frequency.setValueAtTime(melody[noteIdx], audioCtx.currentTime);

      // Warm music box envelope
      gain.gain.setValueAtTime(0.0001, audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.18, audioCtx.currentTime + 0.04);
      gain.gain.exponentialRampToValueAtTime(
        0.0001,
        audioCtx.currentTime + 1.2,
      );

      osc.connect(gain);
      gain.connect(audioCtx.destination);

      osc.start(audioCtx.currentTime);
      osc.stop(audioCtx.currentTime + 1.2);

      noteIdx = (noteIdx + 1) % melody.length;
    };

    playNote();
    synthInterval = setInterval(playNote, 620);
  } catch (e) {
    console.log("Web Audio API not supported or restricted");
  }
}

function stopRomanticSynthMelody() {
  if (synthInterval) {
    clearInterval(synthInterval);
    synthInterval = null;
  }
}

// ============================================================================
// 4. OPENING SCREEN & CINEMATIC TRANSITION
// ============================================================================
function initOpeningScreen() {
  const openingScreen = document.getElementById("opening-screen");
  const btnOpenSurprise = document.getElementById("btn-open-surprise");

  if (!btnOpenSurprise || !openingScreen) return;

  btnOpenSurprise.addEventListener("click", () => {
    // 1. Play background music
    playMusic();

    // 2. Cinematic transition
    if (typeof gsap !== "undefined") {
      gsap.to(".opening-content", {
        scale: 0.9,
        opacity: 0,
        y: -30,
        duration: 0.8,
        ease: "power2.inOut",
      });

      gsap.to(openingScreen, {
        opacity: 0,
        scale: 1.08,
        duration: 1.2,
        delay: 0.3,
        ease: "power3.inOut",
        onComplete: () => {
          openingScreen.classList.add("is-hidden");
          document.body.classList.remove("is-locked");
          // Trigger initial hero reveal
          triggerHeroAnimations();
        },
      });
    } else {
      openingScreen.classList.add("is-hidden");
      document.body.classList.remove("is-locked");
    }

    // Trigger celebratory rose petal burst
    triggerPetalsBurst();
  });
}

function triggerHeroAnimations() {
  if (typeof gsap !== "undefined") {
    gsap.from(".hero-badge", { opacity: 0, y: 20, duration: 0.8, delay: 0.2 });
    gsap.from(".hero-title", { opacity: 0, y: 30, duration: 1, delay: 0.4 });
    gsap.from(".hero-quote", { opacity: 0, y: 20, duration: 0.8, delay: 0.6 });
    gsap.from(".love-counter-card", {
      opacity: 0,
      scale: 0.95,
      duration: 0.8,
      delay: 0.7,
    });
    gsap.from(".hero-actions", {
      opacity: 0,
      y: 20,
      duration: 0.8,
      delay: 0.8,
    });
    gsap.from(".hero-frame-wrap", {
      opacity: 0,
      scale: 0.9,
      duration: 1.2,
      delay: 0.4,
    });
  }
}

// ============================================================================
// 5. ROSE PETALS & GOLD STARDUST CANVAS ENGINE
// ============================================================================
let petals = [];
let stardust = [];
let canvasAnimId = null;

function initPetalsAndStardustCanvas() {
  const canvas = document.getElementById("petals-canvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");

  function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  resizeCanvas();
  window.addEventListener("resize", resizeCanvas);

  // Petal Class
  class RosePetal {
    constructor() {
      this.reset(true);
    }

    reset(initial = false) {
      this.x = Math.random() * canvas.width;
      this.y = initial ? Math.random() * canvas.height : -30;
      this.size = Math.random() * 12 + 10; // 10px to 22px
      this.speedY = Math.random() * 1.4 + 0.8;
      this.speedX = Math.random() * 1.2 - 0.6;
      this.rotation = Math.random() * 360;
      this.rotationSpeed = (Math.random() - 0.5) * 2;
      this.sway = Math.random() * 2 * Math.PI;
      this.swaySpeed = Math.random() * 0.02 + 0.01;
      this.opacity = Math.random() * 0.45 + 0.55;

      // Romantic Petal Hues: Burgundy, Wine, Ruby Red, Soft Rose
      const hues = [
        { r: 112, g: 28, b: 50 }, // Wine Red #701C32
        { r: 168, g: 32, b: 68 }, // Ruby Rose
        { r: 74, g: 7, b: 24 }, // Deep Burgundy #4A0718
        { r: 204, g: 58, b: 88 }, // Soft Crimson
      ];
      this.color = hues[Math.floor(Math.random() * hues.length)];
    }

    update() {
      this.y += this.speedY;
      this.sway += this.swaySpeed;
      this.x += Math.sin(this.sway) * 1.2 + this.speedX;
      this.rotation += this.rotationSpeed;

      if (
        this.y > canvas.height + 40 ||
        this.x < -40 ||
        this.x > canvas.width + 40
      ) {
        this.reset();
      }
    }

    draw(ctx) {
      ctx.save();
      ctx.translate(this.x, this.y);
      ctx.rotate((this.rotation * Math.PI) / 180);
      ctx.scale(Math.sin(this.sway * 1.5), 1); // 3D tumbling effect

      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.bezierCurveTo(
        this.size * 0.5,
        -this.size * 0.8,
        this.size,
        -this.size * 0.3,
        0,
        this.size,
      );
      ctx.bezierCurveTo(
        -this.size,
        -this.size * 0.3,
        -this.size * 0.5,
        -this.size * 0.8,
        0,
        0,
      );

      const grad = ctx.createLinearGradient(0, -this.size, 0, this.size);
      grad.addColorStop(
        0,
        `rgba(${this.color.r + 30}, ${this.color.g + 20}, ${this.color.b + 20}, ${this.opacity})`,
      );
      grad.addColorStop(
        1,
        `rgba(${this.color.r}, ${this.color.g}, ${this.color.b}, ${this.opacity * 0.85})`,
      );

      ctx.fillStyle = grad;
      ctx.fill();
      ctx.restore();
    }
  }

  // Floating Gold Stardust Class
  class GoldStardust {
    constructor() {
      this.reset(true);
    }

    reset(initial = false) {
      this.x = Math.random() * canvas.width;
      this.y = initial ? Math.random() * canvas.height : canvas.height + 20;
      this.size = Math.random() * 2.2 + 0.8;
      this.speedY = -(Math.random() * 0.6 + 0.2); // Drifts upwards gently
      this.speedX = (Math.random() - 0.5) * 0.4;
      this.alpha = Math.random() * 0.6 + 0.2;
      this.fadeSpeed = Math.random() * 0.015 + 0.005;
      this.increasing = Math.random() > 0.5;
    }

    update() {
      this.y += this.speedY;
      this.x += this.speedX;

      // Twinkle
      if (this.increasing) {
        this.alpha += this.fadeSpeed;
        if (this.alpha >= 0.85) this.increasing = false;
      } else {
        this.alpha -= this.fadeSpeed;
        if (this.alpha <= 0.15) this.increasing = true;
      }

      if (this.y < -20) {
        this.reset();
      }
    }

    draw(ctx) {
      ctx.save();
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(243, 222, 176, ${this.alpha})`;
      ctx.shadowColor = "#D6B36A";
      ctx.shadowBlur = 8;
      ctx.fill();
      ctx.restore();
    }
  }

  // Populate particles
  const petalCount = window.innerWidth < 768 ? 16 : 28;
  const dustCount = window.innerWidth < 768 ? 25 : 45;

  petals = Array.from({ length: petalCount }, () => new RosePetal());
  stardust = Array.from({ length: dustCount }, () => new GoldStardust());

  // Render Loop
  function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Update and draw stardust
    for (let i = 0; i < stardust.length; i++) {
      stardust[i].update();
      stardust[i].draw(ctx);
    }

    // Update and draw petals
    for (let i = 0; i < petals.length; i++) {
      petals[i].update();
      petals[i].draw(ctx);
    }

    canvasAnimId = requestAnimationFrame(animate);
  }

  animate();
}

function triggerPetalsBurst() {
  // Briefly increase petal drift speeds on surprise open
  petals.forEach((p) => {
    p.speedY *= 1.8;
  });
  setTimeout(() => {
    petals.forEach((p) => {
      p.speedY = Math.random() * 1.4 + 0.8;
    });
  }, 3000);
}

// ============================================================================
// 6. CUSTOM MOUSE CURSOR (DESKTOP)
// ============================================================================
function initCustomCursor() {
  const cursor = document.getElementById("custom-cursor");
  if (!cursor || window.matchMedia("(pointer: coarse)").matches) return;

  let mouseX = -100,
    mouseY = -100;
  let trailX = -100,
    trailY = -100;

  document.addEventListener("mousemove", (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    cursor.classList.add("active");
  });

  document.addEventListener("mouseleave", () => {
    cursor.classList.remove("active");
  });

  function renderCursor() {
    // Smooth trail follow with lerp
    trailX += (mouseX - trailX) * 0.2;
    trailY += (mouseY - trailY) * 0.2;

    cursor.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0)`;
    const trail = cursor.querySelector(".cursor-trail");
    if (trail) {
      trail.style.transform = `translate3d(${trailX - mouseX}px, ${trailY - mouseY}px, 0)`;
    }

    requestAnimationFrame(renderCursor);
  }
  renderCursor();

  // Add hover state to interactive elements
  const interactiveSelectors =
    "a, button, .polaroid-card, .wax-seal, .timeline-card, input, [role='button']";
  document.querySelectorAll(interactiveSelectors).forEach((el) => {
    el.addEventListener("mouseenter", () => cursor.classList.add("hovering"));
    el.addEventListener("mouseleave", () =>
      cursor.classList.remove("hovering"),
    );
  });
}

// ============================================================================
// 7. LIVE LOVE COUNTER (DAYS, HOURS, MINUTES, SECONDS)
// ============================================================================
function initLoveCounter() {
  const startDate = new Date(ROMANTIC_CONFIG.relationshipStartDate).getTime();
  const daysEl = document.getElementById("count-days");
  const hoursEl = document.getElementById("count-hours");
  const minsEl = document.getElementById("count-minutes");
  const secsEl = document.getElementById("count-seconds");

  if (!daysEl || !hoursEl || !minsEl || !secsEl) return;

  function updateCounter() {
    const now = new Date().getTime();
    const difference = Math.max(0, now - startDate);

    const days = Math.floor(difference / (1000 * 60 * 60 * 24));
    const hours = Math.floor(
      (difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60),
    );
    const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((difference % (1000 * 60)) / 1000);

    daysEl.textContent = days;
    hoursEl.textContent = hours.toString().padStart(2, "0");
    minsEl.textContent = minutes.toString().padStart(2, "0");
    secsEl.textContent = seconds.toString().padStart(2, "0");
  }

  updateCounter();
  setInterval(updateCounter, 1000);
}

// ============================================================================
// 8. NAVIGATION, SMOOTH SCROLL, SCROLL PROGRESS
// ============================================================================
function initNavigation() {
  const header = document.getElementById("main-header");
  const navToggle = document.getElementById("nav-toggle");
  const navMenu = document.getElementById("nav-menu");
  const navLinks = document.querySelectorAll(".nav-link");
  const progressBar = document.getElementById("scroll-progress");

  // Mobile menu toggle
  if (navToggle && navMenu) {
    navToggle.addEventListener("click", () => {
      navToggle.classList.toggle("is-active");
      navMenu.classList.toggle("is-active");
    });

    // Close menu when clicking link
    navLinks.forEach((link) => {
      link.addEventListener("click", () => {
        navToggle.classList.remove("is-active");
        navMenu.classList.remove("is-active");
      });
    });
  }

  // Window Scroll Event
  window.addEventListener(
    "scroll",
    () => {
      const scrollY = window.scrollY;

      // Header blur state
      if (header) {
        if (scrollY > 50) {
          header.classList.add("scrolled");
        } else {
          header.classList.remove("scrolled");
        }
      }

      // Scroll Progress Bar
      if (progressBar) {
        const docHeight =
          document.documentElement.scrollHeight - window.innerHeight;
        const progress = docHeight > 0 ? (scrollY / docHeight) * 100 : 0;
        progressBar.style.width = `${progress}%`;
      }

      // Active Section Link Highlight
      const sections = document.querySelectorAll("section[id]");
      sections.forEach((sec) => {
        const top = sec.offsetTop - 140;
        const height = sec.offsetHeight;
        const id = sec.getAttribute("id");

        if (scrollY >= top && scrollY < top + height) {
          navLinks.forEach((link) => {
            link.classList.remove("active");
            if (link.getAttribute("href") === `#${id}`) {
              link.classList.add("active");
            }
          });
        }
      });
    },
    { passive: true },
  );
}

// ============================================================================
// 9. POLAROID MEMORIES GALLERY & FULLSCREEN LIGHTBOX
// ============================================================================
let currentLightboxIndex = 0;

function initPolaroidLightbox() {
  const polaroidCards = document.querySelectorAll(".polaroid-card");
  const modal = document.getElementById("lightbox-modal");
  const backdrop = document.getElementById("lightbox-backdrop");
  const closeBtn = document.getElementById("lightbox-close");
  const prevBtn = document.getElementById("lightbox-prev");
  const nextBtn = document.getElementById("lightbox-next");

  const lbImg = document.getElementById("lightbox-img");
  const lbTitle = document.getElementById("lightbox-title");
  const lbDesc = document.getElementById("lightbox-desc");
  const lbDate = document.getElementById("lightbox-date");
  const lbCounter = document.getElementById("lightbox-counter");

  if (!modal) return;

  function openLightbox(index) {
    currentLightboxIndex = index;
    const data = ROMANTIC_CONFIG.memoriesData[index] || {
      img: `assets/images/couple${index + 1}.jpg`,
      title: `Memory #${index + 1}`,
      date: "Special Moment",
      desc: "Setiap memori bersamamu selalu indah untuk dikenang kembali.",
    };

    if (lbImg) {
      lbImg.src = data.img;
      lbImg.alt = data.title;
    }
    if (lbTitle) lbTitle.textContent = data.title;
    if (lbDesc) lbDesc.textContent = data.desc;
    if (lbDate) lbDate.textContent = data.date;
    if (lbCounter) {
      lbCounter.textContent = `Photo ${index + 1} of ${ROMANTIC_CONFIG.memoriesData.length}`;
    }

    modal.classList.add("is-active");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden"; // Lock scroll
  }

  function closeLightbox() {
    modal.classList.remove("is-active");
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  function showNext() {
    const nextIdx =
      (currentLightboxIndex + 1) % ROMANTIC_CONFIG.memoriesData.length;
    openLightbox(nextIdx);
  }

  function showPrev() {
    const prevIdx =
      (currentLightboxIndex - 1 + ROMANTIC_CONFIG.memoriesData.length) %
      ROMANTIC_CONFIG.memoriesData.length;
    openLightbox(prevIdx);
  }

  // Attach card click handlers
  polaroidCards.forEach((card) => {
    card.addEventListener("click", () => {
      const idx = parseInt(card.getAttribute("data-index"), 10) || 0;
      openLightbox(idx);
    });
  });

  // Modal Control Handlers
  if (closeBtn) closeBtn.addEventListener("click", closeLightbox);
  if (backdrop) backdrop.addEventListener("click", closeLightbox);
  if (nextBtn) nextBtn.addEventListener("click", showNext);
  if (prevBtn) prevBtn.addEventListener("click", showPrev);

  // Keyboard navigation
  document.addEventListener("keydown", (e) => {
    if (!modal.classList.contains("is-active")) return;
    if (e.key === "Escape") closeLightbox();
    if (e.key === "ArrowRight") showNext();
    if (e.key === "ArrowLeft") showPrev();
  });
}

// ============================================================================
// 10. INTERACTIVE LOVE LETTER (BURGUNDY ENVELOPE & WAX SEAL)
// ============================================================================
function initLoveLetterEnvelope() {
  const envelopeBox = document.getElementById("envelope-box");
  const waxSeal = document.getElementById("wax-seal");
  const btnCloseLetter = document.getElementById("btn-close-letter");
  const hint = document.getElementById("envelope-hint");

  if (!envelopeBox || !waxSeal) return;

  function openEnvelope() {
    envelopeBox.classList.add("is-open");
    if (hint)
      hint.textContent =
        "Surat telah terbuka. Selamat membaca kisah cinta ini ❤️";

    // Play soft typing animation effect or paragraph reveal
    revealLetterText();
  }

  function closeEnvelope() {
    envelopeBox.classList.remove("is-open");
    if (hint)
      hint.textContent = "Sentuh segel emas untuk membaca kembali isi surat ✦";
  }

  waxSeal.addEventListener("click", openEnvelope);
  waxSeal.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      openEnvelope();
    }
  });

  if (btnCloseLetter) {
    btnCloseLetter.addEventListener("click", (e) => {
      e.stopPropagation();
      closeEnvelope();
    });
  }
}

function revealLetterText() {
  const paras = document.querySelectorAll(".letter-para");
  if (typeof gsap !== "undefined") {
    gsap.fromTo(
      paras,
      { opacity: 0, y: 15 },
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
        stagger: 0.35,
        ease: "power2.out",
        delay: 0.4,
      },
    );
  }
}

// ============================================================================
// 11. FOREVER US - VIRTUAL HUG & HEARTS BURST
// ============================================================================
function initForeverSection() {
  const btnSendLove = document.getElementById("btn-send-love");
  const counterText = document.getElementById("love-click-count");

  if (!btnSendLove) return;

  // Retrieve stored hug count
  let loveCount =
    parseInt(localStorage.getItem("burgundy_love_count"), 10) || 0;
  if (counterText) counterText.textContent = loveCount;

  btnSendLove.addEventListener("click", (e) => {
    loveCount++;
    if (counterText) counterText.textContent = loveCount;
    localStorage.setItem("burgundy_love_count", loveCount);

    // Button scale animation
    btnSendLove.style.transform = "scale(0.92)";
    setTimeout(() => {
      btnSendLove.style.transform = "";
    }, 150);

    // Spawn 20 floating romantic emojis
    spawnHeartBurst(e.clientX, e.clientY);
  });
}

function spawnHeartBurst(originX, originY) {
  const heartIcons = ["❤️", "💖", "💕", "🌹", "✨", "💌", "💍", "🥰", "🌸"];
  const burstCount = 18;

  for (let i = 0; i < burstCount; i++) {
    const el = document.createElement("div");
    el.className = "floating-heart-burst";
    el.textContent = heartIcons[Math.floor(Math.random() * heartIcons.length)];

    // Randomize trajectory
    const angle = (Math.PI * 2 * i) / burstCount + (Math.random() - 0.5) * 0.5;
    const distance = Math.random() * 160 + 90;
    const tx = Math.cos(angle) * distance;
    const ty = Math.sin(angle) * distance - 80;
    const tyEnd = ty - (Math.random() * 140 + 80);
    const rot = (Math.random() - 0.5) * 60;
    const rotEnd = (Math.random() - 0.5) * 140;

    el.style.left = `${originX || window.innerWidth / 2}px`;
    el.style.top = `${originY || window.innerHeight / 2}px`;
    el.style.setProperty("--tx", `${tx}px`);
    el.style.setProperty("--ty", `${ty}px`);
    el.style.setProperty("--ty-end", `${tyEnd}px`);
    el.style.setProperty("--rot", `${rot}deg`);
    el.style.setProperty("--rot-end", `${rotEnd}deg`);

    document.body.appendChild(el);

    // Auto remove element after animation completes
    setTimeout(() => {
      if (el && el.parentNode) {
        el.parentNode.removeChild(el);
      }
    }, 2300);
  }
}

// ============================================================================
// 12. SCROLL REVEAL OBSERVER
// ============================================================================
function initScrollAnimations() {
  const revealElements = document.querySelectorAll(".reveal-item");

  if (!("IntersectionObserver" in window)) {
    // Fallback if browser doesn't support IntersectionObserver
    revealElements.forEach((el) => el.classList.add("is-revealed"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-revealed");
          obs.unobserve(entry.target); // Reveal once
        }
      });
    },
    {
      root: null,
      threshold: 0.12,
      rootMargin: "0px 0px -40px 0px",
    },
  );

  revealElements.forEach((el) => observer.observe(el));
}
