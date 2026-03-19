const currentPage = (() => {
  const file = window.location.pathname.split('/').pop();
  return file && file.length > 0 ? file : 'index.html';
})();

function setActiveNav() {
  const navLinks = document.querySelectorAll('[data-nav-link]');
  navLinks.forEach((link) => {
    const target = link.getAttribute('href');
    if (target === currentPage) {
      link.classList.add('active');
    }
  });
}

function initRevealObserver() {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const elements = [...document.querySelectorAll('.reveal')];

  if (prefersReducedMotion) {
    elements.forEach((el) => {
      el.style.transitionDelay = '0ms';
      el.classList.add('is-visible');
    });
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.16 }
  );

  elements.forEach((el, index) => {
    const delay = Math.min(index * 70, 420);
    el.style.transitionDelay = `${delay}ms`;
    observer.observe(el);
  });
}

function setYear() {
  const yearNode = document.getElementById('year');
  if (yearNode) {
    yearNode.textContent = new Date().getFullYear();
  }
}

function setupCountryFilters() {
  const filterButtons = document.querySelectorAll('[data-filter-btn]');
  const cards = document.querySelectorAll('[data-region]');

  if (!filterButtons.length || !cards.length) {
    return;
  }

  filterButtons.forEach((button) => {
    button.addEventListener('click', () => {
      const selected = button.dataset.filter;

      filterButtons.forEach((btn) => btn.classList.remove('active'));
      button.classList.add('active');

      cards.forEach((card) => {
        const region = card.dataset.region;
        if (selected === 'todos' || region === selected) {
          card.classList.remove('hidden');
        } else {
          card.classList.add('hidden');
        }
      });
    });
  });
}

function setupFallbackImages() {
  const images = document.querySelectorAll('img');
  const fallback =
    'data:image/svg+xml;charset=UTF-8,' +
    encodeURIComponent(
      '<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="900"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#ffe6a8"/><stop offset="100%" stop-color="#caefff"/></linearGradient></defs><rect width="100%" height="100%" fill="url(#g)"/><text x="50%" y="50%" text-anchor="middle" fill="#31284f" font-size="46" font-family="sans-serif">Imagem indisponivel</text></svg>'
    );

  images.forEach((img) => {
    img.addEventListener('error', () => {
      if (img.src !== fallback) {
        img.src = fallback;
      }
    });
  });
}

function createSpark(x, y) {
  const spark = document.createElement('span');
  spark.className = 'spark';
  spark.style.left = `${x}px`;
  spark.style.top = `${y}px`;
  document.body.appendChild(spark);
  window.setTimeout(() => spark.remove(), 750);
}

function setupCursorSparkles() {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReducedMotion) {
    return;
  }

  let lastTime = 0;
  window.addEventListener('mousemove', (event) => {
    const now = performance.now();
    if (now - lastTime > 85) {
      createSpark(event.clientX, event.clientY);
      lastTime = now;
    }
  });
}

function duplicateTickerTrack() {
  const tracks = document.querySelectorAll('.ticker-track');
  tracks.forEach((track) => {
    if (track.dataset.duplicated === 'true') {
      return;
    }

    track.innerHTML = track.innerHTML + track.innerHTML;
    track.dataset.duplicated = 'true';
  });
}

function setupScrollProgressBar() {
  const progress = document.createElement('div');
  progress.className = 'scroll-progress';
  document.body.appendChild(progress);

  const updateProgress = () => {
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    const ratio = maxScroll > 0 ? window.scrollY / maxScroll : 0;
    const clamped = Math.max(0, Math.min(1, ratio));
    progress.style.width = `${clamped * 100}%`;
  };

  updateProgress();
  window.addEventListener('scroll', updateProgress, { passive: true });
  window.addEventListener('resize', updateProgress);
}

function setupButtonBursts() {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReducedMotion) {
    return;
  }

  const clickables = document.querySelectorAll('.btn, .filter-btn, .option-btn, .timeline-step-nav, .timeline-jump, .map-pin');
  clickables.forEach((node) => {
    node.addEventListener('click', (event) => {
      const rect = node.getBoundingClientRect();
      const baseX = event.clientX || rect.left + rect.width / 2;
      const baseY = event.clientY || rect.top + rect.height / 2;

      for (let i = 0; i < 5; i += 1) {
        const offsetX = (Math.random() - 0.5) * 34;
        const offsetY = (Math.random() - 0.5) * 24;
        createSpark(baseX + offsetX, baseY + offsetY);
      }
    });
  });
}

function setupHeroTitleEcho() {
  const titles = document.querySelectorAll('.hero-title');
  titles.forEach((title) => {
    if (!title.dataset.echo) {
      title.dataset.echo = title.textContent.trim();
    }
  });
}

function setupCursorHalo() {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReducedMotion) {
    return;
  }

  const halo = document.createElement('span');
  halo.className = 'cursor-halo';
  document.body.appendChild(halo);

  let targetX = window.innerWidth * 0.5;
  let targetY = window.innerHeight * 0.5;
  let x = targetX;
  let y = targetY;

  const animate = () => {
    x += (targetX - x) * 0.18;
    y += (targetY - y) * 0.18;
    halo.style.transform = `translate(${x}px, ${y}px)`;
    window.requestAnimationFrame(animate);
  };

  window.addEventListener('mousemove', (event) => {
    targetX = event.clientX;
    targetY = event.clientY;
    halo.classList.add('is-visible');
  });

  window.addEventListener('mouseleave', () => {
    halo.classList.remove('is-visible');
  });

  animate();
}

function setupWowGlare() {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReducedMotion) {
    return;
  }

  const targets = document.querySelectorAll(
    '.window, .panel, .gallery-card, .architect-card, .country-card, .challenge, .score-card, .quote-block'
  );

  targets.forEach((target) => {
    target.classList.add('wow-glare-target');

    target.addEventListener('pointermove', (event) => {
      const rect = target.getBoundingClientRect();
      const gx = ((event.clientX - rect.left) / rect.width) * 100;
      const gy = ((event.clientY - rect.top) / rect.height) * 100;

      target.style.setProperty('--gx', `${Math.max(0, Math.min(100, gx))}%`);
      target.style.setProperty('--gy', `${Math.max(0, Math.min(100, gy))}%`);
      target.classList.add('is-glare');
    });

    target.addEventListener('pointerleave', () => {
      target.classList.remove('is-glare');
    });
  });
}

function setupMagneticButtons() {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReducedMotion) {
    return;
  }

  const magneticTargets = document.querySelectorAll('.btn, .filter-btn, .timeline-step-nav, .timeline-jump');
  magneticTargets.forEach((target) => {
    target.style.setProperty('--mx', '0px');
    target.style.setProperty('--my', '0px');

    target.addEventListener('mousemove', (event) => {
      const rect = target.getBoundingClientRect();
      const x = event.clientX - rect.left - rect.width / 2;
      const y = event.clientY - rect.top - rect.height / 2;
      const mx = Math.max(-7, Math.min(7, x * 0.12));
      const my = Math.max(-7, Math.min(7, y * 0.12));

      target.style.setProperty('--mx', `${mx}px`);
      target.style.setProperty('--my', `${my}px`);
    });

    target.addEventListener('mouseleave', () => {
      target.style.setProperty('--mx', '0px');
      target.style.setProperty('--my', '0px');
    });
  });
}

function setupInteractiveMap() {
  const mapShell = document.querySelector('[data-map-shell]');
  if (!mapShell) {
    return;
  }

  const pins = [...mapShell.querySelectorAll('[data-map-pin]')];
  const titleNode = mapShell.querySelector('[data-map-title]');
  const textNode = mapShell.querySelector('[data-map-text]');
  const filterButtons = [...document.querySelectorAll('[data-filter-btn]')];

  if (!pins.length || !titleNode || !textNode) {
    return;
  }

  const filterByRegion = new Map(filterButtons.map((button) => [button.dataset.filter, button]));

  function activatePin(pin) {
    pins.forEach((entry) => {
      entry.classList.toggle('active', entry === pin);
    });

    titleNode.textContent = pin.dataset.title || pin.getAttribute('aria-label') || '';
    textNode.textContent = pin.dataset.text || '';

    const region = pin.dataset.region;
    const regionButton = filterByRegion.get(region);
    if (regionButton && !regionButton.classList.contains('active')) {
      regionButton.click();
    }
  }

  pins.forEach((pin) => {
    pin.addEventListener('click', () => activatePin(pin));
  });

  const defaultPin = pins.find((pin) => pin.classList.contains('active')) || pins[0];
  activatePin(defaultPin);
}

document.addEventListener('DOMContentLoaded', () => {
  setActiveNav();
  setYear();
  initRevealObserver();
  setupCountryFilters();
  setupFallbackImages();
  setupCursorSparkles();
  duplicateTickerTrack();
  setupScrollProgressBar();
  setupButtonBursts();
  setupInteractiveMap();
  setupHeroTitleEcho();
  setupCursorHalo();
  setupWowGlare();
  setupMagneticButtons();
});