/* =========================================================
   PRELOADER
========================================================= */
(function preloader() {
  const preloader = document.getElementById('preloader');
  const progressEl = document.getElementById('preloaderProgress');
  let progress = 0;

  const interval = setInterval(() => {
    progress += Math.random() * 22;
    if (progress >= 100) progress = 100;
    progressEl.style.width = progress + '%';
    if (progress === 100) clearInterval(interval);
  }, 90);

  window.addEventListener('load', () => {
    progressEl.style.width = '100%';
    setTimeout(() => preloader.classList.add('loaded'), 300);
  });
  setTimeout(() => preloader.classList.add('loaded'), 2000);
})();

/* =========================================================
   NAVBAR: scroll state, active link, mobile menu
========================================================= */
(function navbar() {
  const navbarEl = document.getElementById('navbar');
  const navLinks = document.getElementById('navLinks');
  const navToggle = document.getElementById('navToggle');
  const links = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('main .section[id]');

  window.addEventListener('scroll', () => {
    navbarEl.classList.toggle('scrolled', window.scrollY > 40);
  });

  navToggle.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('open');
    document.body.style.overflow = isOpen ? 'hidden' : '';
  });

  links.forEach((link) => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
      document.body.style.overflow = '';
    });
  });

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.getAttribute('id');
          links.forEach((link) => {
            link.classList.toggle('active', link.dataset.section === id);
          });
        }
      });
    },
    { rootMargin: '-45% 0px -45% 0px' }
  );
  sections.forEach((section) => observer.observe(section));
})();

/* =========================================================
   SCROLL PROGRESS BAR
========================================================= */
(function scrollProgress() {
  const bar = document.getElementById('scrollProgress');
  window.addEventListener('scroll', () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    bar.style.width = pct + '%';
  });
})();

/* =========================================================
   BACK TO TOP
========================================================= */
(function backToTop() {
  const btn = document.getElementById('backToTop');
  window.addEventListener('scroll', () => {
    btn.classList.toggle('show', window.scrollY > 500);
  });
  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
})();

/* =========================================================
   SCROLL REVEAL (IntersectionObserver)
========================================================= */
(function scrollReveal() {
  const targets = document.querySelectorAll('[data-reveal]');
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry, i) => {
        if (entry.isIntersecting) {
          setTimeout(() => entry.target.classList.add('is-visible'), (i % 4) * 90);
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 }
  );
  targets.forEach((el) => observer.observe(el));
})();

/* =========================================================
   HERO TYPING EFFECT
========================================================= */
(function typingEffect() {
  const el = document.getElementById('typingText');
  const words = ['Backend Developer.', 'Python Developer.', 'API Architect.', 'Problem Solver.'];
  let wordIndex = 0, charIndex = 0, deleting = false;

  function tick() {
    const currentWord = words[wordIndex];
    if (!deleting) {
      charIndex++;
      el.textContent = currentWord.slice(0, charIndex);
      if (charIndex === currentWord.length) {
        deleting = true;
        setTimeout(tick, 1600);
        return;
      }
    } else {
      charIndex--;
      el.textContent = currentWord.slice(0, charIndex);
      if (charIndex === 0) {
        deleting = false;
        wordIndex = (wordIndex + 1) % words.length;
      }
    }
    setTimeout(tick, deleting ? 40 : 70);
  }
  tick();
})();

/* =========================================================
   ANIMATED STAT COUNTERS
========================================================= */
(function counters() {
  const counters = document.querySelectorAll('.stat-number');
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        const target = parseInt(el.dataset.count, 10);
        const duration = 1500;
        const start = performance.now();

        function step(now) {
          const progress = Math.min((now - start) / duration, 1);
          const eased = 1 - Math.pow(1 - progress, 3);
          el.textContent = Math.round(eased * target);
          if (progress < 1) requestAnimationFrame(step);
        }
        requestAnimationFrame(step);
        observer.unobserve(el);
      });
    },
    { threshold: 0.5 }
  );
  counters.forEach((el) => observer.observe(el));
})();

/* =========================================================
   SKILL BARS
========================================================= */
(function skillBars() {
  const bars = document.querySelectorAll('.skill-bar-fill');
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.style.width = entry.target.dataset.width + '%';
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.4 }
  );
  bars.forEach((el) => observer.observe(el));
})();

/* =========================================================
   PROJECT FILTERS
========================================================= */
(function projectFilters() {
  const buttons = document.querySelectorAll('.filter-btn');
  const cards = document.querySelectorAll('.project-card');

  buttons.forEach((btn) => {
    btn.addEventListener('click', () => {
      buttons.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      const filter = btn.dataset.filter;

      cards.forEach((card) => {
        const categories = card.dataset.category.split(' ');
        const show = filter === 'all' || categories.includes(filter);
        card.classList.toggle('hidden-card', !show);
      });
    });
  });
})();

/* =========================================================
   PROJECT CARD SUBTLE TILT
========================================================= */
(function tiltCards() {
  const cards = document.querySelectorAll('.tilt-card');
  if (window.matchMedia('(hover: none), (pointer: coarse)').matches) return;

  cards.forEach((card) => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const rotateX = ((y / rect.height) - 0.5) * -5;
      const rotateY = ((x / rect.width) - 0.5) * 5;
      card.style.transform = `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-3px)`;
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = 'perspective(900px) rotateX(0) rotateY(0) translateY(0)';
    });
  });
})();

/* =========================================================
   TESTIMONIAL CAROUSEL
========================================================= */
(function testimonials() {
  const slides = document.querySelectorAll('.testimonial-slide');
  const dotsWrap = document.getElementById('testimonialDots');
  let current = 0;
  let timer;

  slides.forEach((_, i) => {
    const dot = document.createElement('button');
    if (i === 0) dot.classList.add('active');
    dot.addEventListener('click', () => goTo(i));
    dotsWrap.appendChild(dot);
  });
  const dots = dotsWrap.querySelectorAll('button');

  function goTo(index) {
    slides[current].classList.remove('active');
    dots[current].classList.remove('active');
    current = index;
    slides[current].classList.add('active');
    dots[current].classList.add('active');
  }

  function next() {
    goTo((current + 1) % slides.length);
  }

  function start() {
    timer = setInterval(next, 5000);
  }
  function stop() {
    clearInterval(timer);
  }

  start();
  const wrap = document.querySelector('.testimonial-wrap');
  wrap.addEventListener('mouseenter', stop);
  wrap.addEventListener('mouseleave', start);
})();

/* =========================================================
   TOAST HELPER
========================================================= */
function showToast(message) {
  const toast = document.getElementById('toast');
  const toastMsg = document.getElementById('toastMsg');
  toastMsg.textContent = message;
  toast.classList.add('show');
  clearTimeout(showToast._t);
  showToast._t = setTimeout(() => toast.classList.remove('show'), 3200);
}

/* =========================================================
   CONTACT FORM — sends real email via EmailJS
   Setup (one-time, from your EmailJS dashboard at emailjs.com):
     1. Create an Email Service (e.g. connect your Gmail) -> copy its Service ID
     2. Create an Email Template using {{name}} {{email}} {{subject}} {{message}}
        as variables -> copy its Template ID
     3. Account -> General -> copy your Public Key
     4. Paste all three values below.
========================================================= */
(function contactForm() {
  const EMAILJS_PUBLIC_KEY = 'CmxdQap2og6TMQQhe';
  const EMAILJS_SERVICE_ID = 'service_b76tcl6';
  const EMAILJS_TEMPLATE_ID = 'template_d9f9lx5';
  const isConfigured = ![EMAILJS_PUBLIC_KEY, EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID].some((v) => v.startsWith('YOUR_'));

  if (isConfigured && window.emailjs) {
    emailjs.init(EMAILJS_PUBLIC_KEY);
  }

  const form = document.getElementById('contactForm');
  const submitBtn = document.getElementById('submitBtn');

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    if (!isConfigured) {
      showToast('Email not configured yet — add your EmailJS IDs in script.js.');
      return;
    }

    submitBtn.classList.add('submitting');

    emailjs.sendForm(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, form)
      .then(() => {
        submitBtn.classList.remove('submitting');
        showToast('Thanks! Your message has been sent successfully.');
        form.reset();
      })
      .catch((err) => {
        submitBtn.classList.remove('submitting');
        showToast('Something went wrong. Please try emailing me directly.');
      });
  });
})();

/* =========================================================
   COPY EMAIL TO CLIPBOARD
========================================================= */
(function copyEmail() {
  const btn = document.getElementById('copyEmailBtn');
  btn.addEventListener('click', async () => {
    const value = btn.dataset.value;
    try {
      await navigator.clipboard.writeText(value);
    } catch (err) {
      /* clipboard API unavailable — toast still confirms intent */
    }
    showToast('Email address copied to clipboard.');
  });
})();

/* =========================================================
   FOOTER YEAR
========================================================= */
document.getElementById('year').textContent = new Date().getFullYear();
