// ═══════════════════════════════════════════════════════════════════════════════
// INICIO.JS — Rocket Sport
// ═══════════════════════════════════════════════════════════════════════════════

gsap.registerPlugin(ScrollTrigger);

// ─── HERO: Animación de entrada ───────────────────────────────────────────────
window.addEventListener('DOMContentLoaded', function () {
    gsap.from('.video-hero-content > *', {
        opacity: 0,
        y: 40,
        duration: 0.9,
        stagger: 0.18,
        ease: 'power3.out',
        delay: 0.3,
    });
});

// ═══════════════════════════════════════════════════════════════════════════════
// FRAME ANIMATION — Cancha (frame27)
// ═══════════════════════════════════════════════════════════════════════════════
const img = document.querySelector('img[alt="Cancha"]');
const mainScroll = document.getElementById('inicio-scroll');
const MAX_FRAMES = 126;

// Precargar frames
for (let i = 1; i <= MAX_FRAMES; i++) {
    const p = new Image();
    p.src = `../frame27/ezgif-frame-${i.toString().padStart(3, '0')}.png`;
}

let mainTop = mainScroll ? mainScroll.offsetTop : 0;
let maxScroll = mainScroll ? mainScroll.offsetHeight - window.innerHeight : 1;

window.addEventListener('resize', () => {
    if (!mainScroll) return;
    mainTop = mainScroll.offsetTop;
    maxScroll = mainScroll.offsetHeight - window.innerHeight;
}, { passive: true });

window.addEventListener('scroll', () => {
    if (!mainScroll || !img) return;

    const scrollPosition = window.scrollY - mainTop;
    let scrollFraction = scrollPosition / maxScroll;
    scrollFraction = Math.max(0, Math.min(1, scrollFraction));

    // Frame mapping
    let frameIndex = 1;
    if (scrollFraction < 0.15) {
        frameIndex = Math.floor(1 + (scrollFraction / 0.15) * (15 - 1));
    } else if (scrollFraction < 0.85) {
        frameIndex = Math.floor(15 + ((scrollFraction - 0.15) / 0.70) * (97 - 15));
    } else {
        frameIndex = Math.floor(97 + ((scrollFraction - 0.85) / 0.15) * (MAX_FRAMES - 97));
    }
    frameIndex = Math.max(1, Math.min(MAX_FRAMES, frameIndex));
    img.src = `../frame27/ezgif-frame-${frameIndex.toString().padStart(3, '0')}.png`;
}, { passive: true });

// ═══════════════════════════════════════════════════════════════════════════════
// SCROLL REVEALS
// ═══════════════════════════════════════════════════════════════════════════════

// Price banner
gsap.from('.inicio-price-col', {
    scrollTrigger: { trigger: '.inicio-price-banner', start: 'top 80%', once: true },
    y: 40, opacity: 0, duration: 0.7, stagger: 0.15, ease: 'power3.out'
});

// Beneficios header
gsap.from('.beneficios-header > *', {
    scrollTrigger: { trigger: '.beneficios-section', start: 'top 80%', once: true },
    y: 30, opacity: 0, duration: 0.7, stagger: 0.12, ease: 'power3.out'
});

// Beneficio cards
gsap.from('.beneficio-card', {
    scrollTrigger: { trigger: '.beneficios-grid', start: 'top 82%', once: true },
    y: 50, opacity: 0, duration: 0.7, stagger: 0.1, ease: 'power3.out'
});

// Discover cards
gsap.from('.discover-card', {
    scrollTrigger: { trigger: '.discover-grid', start: 'top 80%', once: true },
    y: 50, opacity: 0, duration: 0.7, stagger: 0.1
});

// ═══════════════════════════════════════════════════════════════════════════════
// HOVER GLOW
// ═══════════════════════════════════════════════════════════════════════════════
function addGlowHover(selector) {
    document.querySelectorAll(selector).forEach(el => {
        el.addEventListener('mouseenter', () => {
            gsap.to(el, { boxShadow: '0 0 30px rgba(38,87,164,0.4),0 0 60px rgba(38,87,164,0.15)', scale: 1.025, duration: 0.35, ease: 'power2.out' });
        });
        el.addEventListener('mouseleave', () => {
            gsap.to(el, { boxShadow: '0 0 0px rgba(38,87,164,0)', scale: 1, duration: 0.4, ease: 'power2.inOut' });
        });
    });
}

addGlowHover('.beneficio-card');
addGlowHover('.discover-card');

// Arrow animation on discover cards
document.querySelectorAll('.discover-card').forEach(card => {
    const arrow = card.querySelector('.discover-card-arrow');
    if (!arrow) return;
    card.addEventListener('mouseenter', () => gsap.to(arrow, { x: 6, duration: 0.3 }));
    card.addEventListener('mouseleave', () => gsap.to(arrow, { x: 0, duration: 0.3 }));
});
