// ═══════════════════════════════════════════════════════════════════════════════
// GALERIA.JS — Rocket Sport
// ═══════════════════════════════════════════════════════════════════════════════
gsap.registerPlugin(ScrollTrigger);

/* ─── 1. Hero Entrance ────────────────────────────────────────────────────── */
gsap.from('.page-hero-content > *', {
  opacity: 0,
  y: 40,
  duration: 0.9,
  stagger: 0.18,
  ease: 'power3.out',
  delay: 0.2,
});

/* ─── 2. Section Headers ──────────────────────────────────────────────────── */
gsap.utils.toArray([
  '.gal-section-header',
  '.gal-cliente-header',
  '.gal-logos-header',
  '.gal-mapa-header',
  '.vid-header',
]).forEach(function (header) {
  gsap.from(header.children, {
    scrollTrigger: {
      trigger: header,
      start: 'top 82%',
      toggleActions: 'play none none none',
    },
    opacity: 0,
    y: 32,
    duration: 0.75,
    stagger: 0.15,
    ease: 'power3.out',
  });
});

/* ─── 3. Filter Tabs Entrance ────────────────────────────────────────────── */
gsap.from('.gal-filter', {
  scrollTrigger: {
    trigger: '.gal-filters',
    start: 'top 85%',
    toggleActions: 'play none none none',
  },
  opacity: 0,
  y: 20,
  duration: 0.5,
  stagger: 0.1,
  ease: 'power2.out',
});

/* ═══════════════════════════════════════════════════════════════════════════
   4. VIDEO CAROUSEL
   ═══════════════════════════════════════════════════════════════════════════ */
(function () {
  var track    = document.getElementById('vidTrack');
  var prevBtn  = document.getElementById('vidPrev');
  var nextBtn  = document.getElementById('vidNext');
  var dotsWrap = document.getElementById('vidDots');

  if (!track || !prevBtn || !nextBtn || !dotsWrap) return;

  var slides  = Array.from(track.querySelectorAll('.vid-slide'));
  var total   = slides.length;
  var GAP     = 20;
  var current = 0;
  var dots    = [];

  /* Build dots */
  slides.forEach(function (_, i) {
    var dot = document.createElement('button');
    dot.className = 'vid-dot' + (i === 0 ? ' is-active' : '');
    dot.setAttribute('aria-label', 'Slide ' + (i + 1));
    dot.addEventListener('click', function () { goTo(i); });
    dotsWrap.appendChild(dot);
    dots.push(dot);
  });

  function slideWidth() {
    return slides[0].getBoundingClientRect().width + GAP;
  }

  function pauseAllVideos() {
    track.querySelectorAll('video').forEach(function (v) {
      v.pause();
    });
  }

  function goTo(index) {
    pauseAllVideos();
    /* Show 2 slides at a time; clamp so last slide is always visible */
    var maxIndex = Math.max(0, total - 2);
    current = Math.min(Math.max(index, 0), maxIndex);
    track.style.transform = 'translateX(-' + (current * slideWidth()) + 'px)';

    dots.forEach(function (d, i) {
      d.classList.toggle('is-active', i === current);
    });
  }

  prevBtn.addEventListener('click', function () { goTo(current - 1); });
  nextBtn.addEventListener('click', function () { goTo(current + 1); });

  /* Touch / swipe support */
  var touchStartX = 0;
  var touchEndX   = 0;

  track.addEventListener('touchstart', function (e) {
    touchStartX = e.changedTouches[0].screenX;
  }, { passive: true });

  track.addEventListener('touchend', function (e) {
    touchEndX = e.changedTouches[0].screenX;
    var diff  = touchStartX - touchEndX;
    if (Math.abs(diff) > 40) {
      if (diff > 0) goTo(current + 1);
      else goTo(current - 1);
    }
  }, { passive: true });

  /* Recalculate on resize */
  window.addEventListener('resize', function () {
    goTo(current);
  });

  /* GSAP entrance animation */
  gsap.from('.vid-slide', {
    scrollTrigger: {
      trigger: '.vid-carousel',
      start: 'top 85%',
      toggleActions: 'play none none none',
    },
    opacity: 0,
    y: 40,
    duration: 0.65,
    stagger: 0.12,
    ease: 'power3.out',
  });

  /* Click to play / pause video */
  slides.forEach(function (slide) {
    var video = slide.querySelector('video');
    if (!video) return;
    video.addEventListener('click', function () {
      if (video.paused) video.play();
      else video.pause();
    });
  });
})();

/* ─── 5. Logos Animation ─────────────────────────────────────────────────── */
gsap.from('.gal-logo-card', {
  scrollTrigger: {
    trigger: '.gal-logos-grid',
    start: 'top 85%',
    toggleActions: 'play none none none',
  },
  opacity: 0,
  y: 30,
  duration: 0.65,
  stagger: 0.14,
  ease: 'power3.out',
});

/* ─── 6. Map Animation ───────────────────────────────────────────────────── */
gsap.from('.gal-mapa-wrap', {
  scrollTrigger: {
    trigger: '.gal-mapa-section',
    start: 'top 82%',
    toggleActions: 'play none none none',
  },
  opacity: 0,
  y: 40,
  duration: 0.8,
  ease: 'power3.out',
});

gsap.from('.gal-info-item', {
  scrollTrigger: {
    trigger: '.gal-mapa-info',
    start: 'top 88%',
    toggleActions: 'play none none none',
  },
  opacity: 0,
  y: 24,
  duration: 0.55,
  stagger: 0.14,
  ease: 'power3.out',
});

/* ─── 7. CTA Animation ───────────────────────────────────────────────────── */
gsap.from('.spec-cta-content > *', {
  scrollTrigger: {
    trigger: '.spec-cta-section',
    start: 'top 80%',
    toggleActions: 'play none none none',
  },
  opacity: 0,
  y: 36,
  duration: 0.75,
  stagger: 0.16,
  ease: 'power3.out',
});

/* ═══════════════════════════════════════════════════════════════════════════
   8. FILTER SYSTEM
   ═══════════════════════════════════════════════════════════════════════════ */
(function () {
  var filterBtns = Array.from(document.querySelectorAll('.gal-filter'));
  var allItems   = Array.from(document.querySelectorAll('.gal-item'));

  function applyFilter(filter) {
    filterBtns.forEach(function (btn) {
      btn.classList.toggle('is-active', btn.dataset.filter === filter);
    });

    allItems.forEach(function (item) {
      var cat   = item.dataset.category;
      var show  = filter === 'all' || cat === filter;

      if (show) {
        item.classList.remove('is-hidden');
        gsap.fromTo(item,
          { opacity: 0, scale: 0.92 },
          { opacity: 1, scale: 1, duration: 0.45, ease: 'power2.out' }
        );
      } else {
        item.classList.add('is-hidden');
      }
    });

    buildLightboxImages();
  }

  filterBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      applyFilter(btn.dataset.filter);
    });
  });

  /* Initial build */
  buildLightboxImages();
})();

/* ═══════════════════════════════════════════════════════════════════════════
   9. LIGHTBOX
   ═══════════════════════════════════════════════════════════════════════════ */
var lightbox      = document.getElementById('lightbox');
var lightboxImg   = document.getElementById('lightboxImg');
var lightboxClose = document.getElementById('lightboxClose');
var lightboxPrev  = document.getElementById('lightboxPrev');
var lightboxNext  = document.getElementById('lightboxNext');

var lbImages  = [];
var lbIndex   = 0;

/* Build array from currently visible gal-items */
function buildLightboxImages() {
  lbImages = [];
  document.querySelectorAll('.gal-item:not(.is-hidden)').forEach(function (item) {
    var img = item.querySelector('img');
    if (img) lbImages.push({ src: img.src, alt: img.alt });
  });

  /* Rebind clicks */
  document.querySelectorAll('.gal-item:not(.is-hidden)').forEach(function (item, i) {
    item.onclick = function () { openLightbox(lbImages, i); };
  });
}

function openLightbox(images, index) {
  lbImages  = images;
  lbIndex   = index;
  lightboxImg.src = images[index].src;
  lightboxImg.alt = images[index].alt;
  lightbox.classList.add('is-open');
  document.body.style.overflow = 'hidden';
}

function closeLightbox() {
  lightbox.classList.remove('is-open');
  lightboxImg.src = '';
  document.body.style.overflow = '';
}

function showNext() {
  lbIndex = (lbIndex + 1) % lbImages.length;
  lightboxImg.style.opacity = '0';
  setTimeout(function () {
    lightboxImg.src = lbImages[lbIndex].src;
    lightboxImg.alt = lbImages[lbIndex].alt;
    lightboxImg.style.opacity = '1';
  }, 150);
}

function showPrev() {
  lbIndex = (lbIndex - 1 + lbImages.length) % lbImages.length;
  lightboxImg.style.opacity = '0';
  setTimeout(function () {
    lightboxImg.src = lbImages[lbIndex].src;
    lightboxImg.alt = lbImages[lbIndex].alt;
    lightboxImg.style.opacity = '1';
  }, 150);
}

if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
if (lightboxNext)  lightboxNext.addEventListener('click', showNext);
if (lightboxPrev)  lightboxPrev.addEventListener('click', showPrev);

/* Backdrop click closes */
if (lightbox) {
  lightbox.addEventListener('click', function (e) {
    if (e.target === lightbox) closeLightbox();
  });
}

/* Keyboard navigation */
document.addEventListener('keydown', function (e) {
  if (!lightbox || !lightbox.classList.contains('is-open')) return;
  if (e.key === 'Escape')      closeLightbox();
  if (e.key === 'ArrowRight')  showNext();
  if (e.key === 'ArrowLeft')   showPrev();
});

/* ── Rancho Contento strip lightbox ── */
(function () {
  /* Collect only the first 13 (non-duplicate) items */
  var stripItems = Array.from(
    document.querySelectorAll('.gal-strip-item[data-lightbox-group="rancho"]:not([aria-hidden])')
  );

  var ranchoImages = stripItems.map(function (item) {
    var img = item.querySelector('img');
    return { src: img.src, alt: img.alt };
  });

  stripItems.forEach(function (item) {
    item.addEventListener('click', function () {
      var idx = parseInt(item.dataset.index, 10) || 0;
      openLightbox(ranchoImages, idx);
    });
  });
})();

/* ═══════════════════════════════════════════════════════════════════════════
   10. DRAG-TO-SCROLL — #ranchoStrip
   ═══════════════════════════════════════════════════════════════════════════ */
(function () {
  var strip = document.getElementById('ranchoStrip');
  if (!strip) return;

  var isDragging  = false;
  var startX      = 0;
  var scrollLeft  = 0;
  var hasDragged  = false;

  strip.addEventListener('mousedown', function (e) {
    isDragging = true;
    hasDragged = false;
    startX     = e.pageX - strip.offsetLeft;
    scrollLeft = strip.scrollLeft;
    /* Pause marquee while dragging */
    strip.style.animationPlayState = 'paused';
  });

  strip.addEventListener('mousemove', function (e) {
    if (!isDragging) return;
    e.preventDefault();
    var x    = e.pageX - strip.offsetLeft;
    var walk = (x - startX) * 1.5;
    strip.scrollLeft = scrollLeft - walk;
    if (Math.abs(walk) > 4) hasDragged = true;
  });

  function endDrag() {
    isDragging = false;
    strip.style.animationPlayState = '';
  }

  strip.addEventListener('mouseup',    endDrag);
  strip.addEventListener('mouseleave', endDrag);

  /* Prevent click from firing if the user actually dragged */
  strip.addEventListener('click', function (e) {
    if (hasDragged) {
      e.stopPropagation();
      hasDragged = false;
    }
  }, true);
})();
