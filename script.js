/* ═══════════════════════════════════════════
   Himanshu Singh — Portfolio JavaScript
   ═══════════════════════════════════════════ */
document.addEventListener('DOMContentLoaded', () => {

  /* ─── Easing Functions ────────────────── */
  const easeOutCubic = t => 1 - Math.pow(1 - t, 3);

  /* ─── 1. PARTICLES BACKGROUND ─────────── */
  const particlesEl = document.getElementById('particles');
  if (particlesEl) {
    for (let i = 0; i < 50; i++) {
      const p = document.createElement('div');
      p.className = 'particle';
      const size = Math.random() * 2 + 2;
      const x = Math.random() * 100;
      const y = Math.random() * 100;
      const opacity = Math.random() * 0.3 + 0.1;
      const dur = Math.random() * 15 + 12;
      const delay = Math.random() * 8;
      const isGold = Math.random() > 0.5;
      Object.assign(p.style, {
        width: `${size}px`, height: `${size}px`,
        left: `${x}%`, top: `${y}%`,
        backgroundColor: isGold ? '#d4a853' : '#2dd4bf',
        borderRadius: '50%',
        opacity: opacity,
        '--particle-opacity': opacity,
        animation: `floatUp ${dur}s ${delay}s infinite linear`
      });
      particlesEl.appendChild(p);
    }
  }

  /* ─── 2. NAVIGATION ───────────────────── */
  const navbar = document.getElementById('navbar');
  const hamburger = document.getElementById('hamburger');
  const navMenu = document.getElementById('nav-menu');

  window.addEventListener('scroll', () => {
    if (navbar) {
      navbar.classList.toggle('scrolled', window.scrollY > 50);
    }
    const btt = document.getElementById('back-to-top');
    if (btt) btt.classList.toggle('visible', window.scrollY > 500);
  }, { passive: true });

  hamburger?.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu?.classList.toggle('active');
  });

  // Close mobile menu on link click
  document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
      hamburger?.classList.remove('active');
      navMenu?.classList.remove('active');
    });
  });

  // Active nav highlighting
  const allSections = document.querySelectorAll('section[id]');
  const navObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.id;
        document.querySelectorAll('.nav-link').forEach(l => {
          l.classList.toggle('active', l.getAttribute('href') === `#${id}`);
        });
      }
    });
  }, { rootMargin: '-40% 0px -55% 0px', threshold: 0 });
  allSections.forEach(s => navObserver.observe(s));

  /* ─── 3. SMOOTH SCROLL ────────────────── */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', e => {
      e.preventDefault();
      const href = anchor.getAttribute('href');
      if (href === '#') return;
      const target = document.querySelector(href);
      if (target) {
        window.scrollTo({
          top: target.getBoundingClientRect().top + window.pageYOffset - 75,
          behavior: 'smooth'
        });
      }
    });
  });

  /* ─── 4. TYPING EFFECT (Landing) ──────── */
  let typingStarted = false;
  function runTypingEffect() {
    if (typingStarted) return;
    typingStarted = true;

    const nameEl = document.getElementById('landing-name');
    if (!nameEl) return;

    const fullName = 'Himanshu Singh';
    nameEl.textContent = '';
    let i = 0;

    function typeChar() {
      if (i < fullName.length) {
        nameEl.textContent += fullName.charAt(i);
        i++;
        setTimeout(typeChar, 90);
      } else {
        nameEl.classList.add('typed');
        // Chain: designation → intro → CTA → socials
        const desig = document.getElementById('landing-designation');
        const intro = document.getElementById('landing-intro');
        const cta   = document.getElementById('landing-cta');
        const socials = document.querySelectorAll('#landing-socials .social-icon');

        setTimeout(() => {
          desig?.classList.add('visible');
          setTimeout(() => {
            intro?.classList.add('visible');
            setTimeout(() => {
              cta?.classList.add('visible');
              setTimeout(() => {
                socials.forEach((icon, idx) => {
                  setTimeout(() => icon.classList.add('visible'), idx * 150);
                });
              }, 400);
            }, 500);
          }, 400);
        }, 300);
      }
    }
    typeChar();
  }

  /* ─── 5. INTERSECTION OBSERVER (Scroll Animations) ── */
  const scrollObserver = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        el.classList.add('animated');

        // Stagger children
        const staggerItems = el.querySelectorAll('.stagger-item');
        staggerItems.forEach((item, idx) => {
          setTimeout(() => {
            item.style.opacity = '1';
            item.style.transform = 'translateY(0)';
          }, idx * 120);
        });

        obs.unobserve(el);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -50px 0px' });

  document.querySelectorAll('.animate-on-scroll').forEach(el => scrollObserver.observe(el));

  /* ─── 6. SECTION-LEVEL OBSERVER ───────── */
  const sectionObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.id;
        if (id === 'landing') runTypingEffect();
        if (id === 'skills')  animateProgressBars();
        if (id === 'achievements') animateStatCounters();
        sectionObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  allSections.forEach(s => sectionObserver.observe(s));

  // Fallback: if landing is already in view
  if (document.getElementById('landing')) {
    setTimeout(runTypingEffect, 300);
  }

  /* ─── 7. SKILL PROGRESS BARS ──────────── */
  function animateProgressBars() {
    const bars = document.querySelectorAll('#skills .progress-bar');
    bars.forEach(bar => {
      if (bar.dataset.animated) return;
      bar.dataset.animated = 'true';

      const target = parseInt(bar.dataset.progress || 0);
      // Find the percent text element
      const skillItem = bar.closest('.skill-item');
      const percentEl = skillItem?.querySelector('.skill-percent');

      let start = null;
      const duration = 1500;

      function step(ts) {
        if (!start) start = ts;
        const elapsed = ts - start;
        const progress = Math.min(elapsed / duration, 1);
        const eased = easeOutCubic(progress);
        const current = Math.round(eased * target);

        bar.style.width = current + '%';
        if (percentEl) percentEl.textContent = current + '%';

        if (progress < 1) requestAnimationFrame(step);
      }
      // Slight stagger per bar
      setTimeout(() => requestAnimationFrame(step), Math.random() * 200);
    });
  }

  /* ─── 8. STAT COUNTERS ────────────────── */
  function animateStatCounters() {
    const counters = document.querySelectorAll('.stat-number');
    counters.forEach(counter => {
      if (counter.dataset.animated) return;
      counter.dataset.animated = 'true';

      const target = parseInt(counter.dataset.target || 0);
      const suffix = counter.nextElementSibling; // .stat-suffix

      let start = null;
      const duration = 2000;

      function step(ts) {
        if (!start) start = ts;
        const elapsed = ts - start;
        const progress = Math.min(elapsed / duration, 1);
        const eased = easeOutCubic(progress);
        const current = Math.round(eased * target);

        counter.textContent = current;
        if (progress < 1) {
          requestAnimationFrame(step);
        }
      }
      requestAnimationFrame(step);
    });
  }

  /* ─── 9. CERTIFICATION CARD 3D TILT ───── */
  document.querySelectorAll('.cert-card').forEach(card => {
    card.addEventListener('mousemove', e => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const cx = rect.width / 2;
      const cy = rect.height / 2;
      const rx = ((y - cy) / cy) * -5;
      const ry = ((x - cx) / cx) * 5;

      requestAnimationFrame(() => {
        card.style.transform = `perspective(800px) rotateX(${rx}deg) rotateY(${ry}deg)`;
      });
    });

    card.addEventListener('mouseleave', () => {
      requestAnimationFrame(() => {
        card.style.transform = 'perspective(800px) rotateX(0deg) rotateY(0deg)';
      });
    });
  });

  /* ─── 10. CONTACT FORM ────────────────── */
  const contactForm = document.getElementById('contact-form');
  if (contactForm) {
    // Floating label behavior
    contactForm.querySelectorAll('input, textarea').forEach(input => {
      // Set placeholder to space so :placeholder-shown works
      if (!input.getAttribute('placeholder')) {
        input.setAttribute('placeholder', ' ');
      }

      input.addEventListener('focus', () => input.parentElement.classList.add('has-value'));
      input.addEventListener('blur', () => {
        if (!input.value) input.parentElement.classList.remove('has-value');
      });
    });

    contactForm.addEventListener('submit', e => {
      e.preventDefault();
      const name = document.getElementById('contact-name')?.value || '';
      const email = document.getElementById('contact-email')?.value || '';
      const subject = document.getElementById('contact-subject')?.value || 'Portfolio Contact';
      const message = document.getElementById('contact-message')?.value || '';

      const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`);
      const mailto = `mailto:himanshusingh8102004@gmail.com?subject=${encodeURIComponent(subject)}&body=${body}`;
      window.location.href = mailto;

      // Show notification
      const notif = document.createElement('div');
      notif.className = 'success-notification';
      notif.textContent = '✓ Opening mail client…';
      document.body.appendChild(notif);
      setTimeout(() => notif.classList.add('show'), 50);
      setTimeout(() => {
        notif.classList.remove('show');
        setTimeout(() => notif.remove(), 400);
      }, 2500);

      contactForm.reset();
      contactForm.querySelectorAll('.form-group').forEach(g => g.classList.remove('has-value'));
    });

    // Pulse send button after form renders
    const sendBtn = document.getElementById('send-btn');
    if (sendBtn) {
      setTimeout(() => {
        sendBtn.style.animation = 'pulse 0.6s ease';
        setTimeout(() => sendBtn.style.animation = '', 700);
      }, 2000);
    }
  }

  /* ─── 11. BACK TO TOP ─────────────────── */
  document.getElementById('back-to-top')?.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

});
