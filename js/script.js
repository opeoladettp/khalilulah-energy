// JavaScript Logic for Ibrahim Energy Systems

document.addEventListener('DOMContentLoaded', () => {
  // Mobile Nav Toggle
  const menuToggle = document.getElementById('menu-toggle');
  const navLinks = document.getElementById('nav-links');

  if (menuToggle && navLinks) {
    menuToggle.addEventListener('click', () => {
      navLinks.classList.toggle('active');
    });

    const links = navLinks.querySelectorAll('a');
    links.forEach(link => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('active');
      });
    });
  }

  // Project Tabs Switcher
  const projectTabBtns = document.querySelectorAll('.project-tab-btn');
  const projectPanes = document.querySelectorAll('.project-pane');

  projectTabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      projectTabBtns.forEach(b => b.classList.remove('active'));
      projectPanes.forEach(p => p.classList.remove('active'));

      btn.classList.add('active');
      const projId = btn.getAttribute('data-proj');
      const pane = document.getElementById(projId);
      if (pane) {
        pane.classList.add('active');
      }
    });
  });

  // Carbon Impact Calculator
  const capacityRange = document.getElementById('capacityRange');
  const capacityVal = document.getElementById('capacityVal');
  const hoursRange = document.getElementById('hoursRange');
  const hoursVal = document.getElementById('hoursVal');
  
  const carbonResult = document.getElementById('carbonResult');
  const treesResult = document.getElementById('treesResult');

  function calculateOffset() {
    const capacity = parseFloat(capacityRange.value);
    const hours = parseFloat(hoursRange.value);
    
    // Update labels
    capacityVal.textContent = capacity;
    hoursVal.textContent = hours.toLocaleString();

    // Calculation: MW * hours = MWh. Clean energy saves ~0.4 tonnes of CO2 per MWh compared to grid mix.
    const carbonSaved = Math.round(capacity * hours * 0.4);
    // 1 Tonne of CO2 offset is roughly equivalent to planting 50 trees.
    const treesRequired = Math.round(carbonSaved * 50);

    carbonResult.textContent = carbonSaved.toLocaleString();
    treesResult.textContent = treesRequired.toLocaleString();
  }

  if (capacityRange && hoursRange) {
    capacityRange.addEventListener('input', calculateOffset);
    hoursRange.addEventListener('input', calculateOffset);
    // Initial calc
    calculateOffset();
  }

  // Contact Form Submission Simulation
  const contactForm = document.getElementById('contactForm');
  const successMsg = document.getElementById('successMsg');

  if (contactForm && successMsg) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const name = document.getElementById('contactName').value;
      const email = document.getElementById('contactEmail').value;

      if (name && email) {
        contactForm.classList.add('hidden');
        successMsg.classList.remove('hidden');
        successMsg.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    });
  }

  // Hero: Mouse-driven parallax on image only (panels use CSS float animation)
  const hero = document.querySelector('.hero');
  const heroImg = document.querySelector('.hero-parallax-img');
  
  let mouseX = 0;
  let mouseY = 0;

  function updateHeroParallax() {
    if (window.innerWidth > 1024 && heroImg) {
      // Image subtly tracks mouse
      const xShift = mouseX * 28;
      const yShift = mouseY * 16;
      heroImg.style.transform = `translate3d(${xShift}px, ${yShift}px, 0)`;
    } else if (heroImg) {
      heroImg.style.transform = 'none';
    }
  }

  if (hero) {
    hero.addEventListener('mousemove', (e) => {
      const rect = hero.getBoundingClientRect();
      mouseX = (e.clientX - rect.left) / rect.width - 0.5;
      mouseY = (e.clientY - rect.top) / rect.height - 0.5;
      updateHeroParallax();
    });

    hero.addEventListener('mouseleave', () => {
      const startTime = performance.now();
      const startX = mouseX;
      const startY = mouseY;
      const duration = 600;

      const resetPos = (time) => {
        const elapsed = time - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const ease = 1 - Math.pow(1 - progress, 3); // easeOutCubic

        mouseX = startX * (1 - ease);
        mouseY = startY * (1 - ease);

        updateHeroParallax();
        if (progress < 1) requestAnimationFrame(resetPos);
      };
      requestAnimationFrame(resetPos);
    });
  }

  // Scroll-triggered reveal animations for cards & sections (class-based to preserve CSS hover)
  const revealEls = document.querySelectorAll('.leaf-card, .stat-box, .tool-card, .project-tab-btn, .cert-badge');
  
  revealEls.forEach((el, i) => {
    el.classList.add('reveal-item');
    el.style.transitionDelay = `${i * 0.07}s`;
  });

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        // Reset delay after reveal so hover works instantly
        setTimeout(() => {
          entry.target.style.transitionDelay = '0s';
        }, 600);
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

  revealEls.forEach(el => revealObserver.observe(el));

  // Statistics Animations
  const countUpElements = document.querySelectorAll('.counter-value');

  // Counter animation logic
  const animateCounter = (el) => {
    const target = parseInt(el.getAttribute('data-target')) || 0;
    const prefix = el.getAttribute('data-prefix') || '';
    const suffix = el.getAttribute('data-suffix') || '';
    const duration = 1500; // ms
    const startTime = performance.now();

    const updateCount = (currentTime) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const ease = progress * (2 - progress); // OutQuad easing
      const current = Math.floor(ease * target);

      el.textContent = prefix + current.toLocaleString() + suffix;

      if (progress < 1) {
        requestAnimationFrame(updateCount);
      } else {
        el.textContent = prefix + target.toLocaleString() + suffix;
      }
    };
    requestAnimationFrame(updateCount);
  };

  // Setup Intersection Observer
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  };

  const animationObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        
        // Trigger counter
        if (el.classList.contains('counter-value') && !el.classList.contains('animated')) {
          el.classList.add('animated');
          animateCounter(el);
        }
        observer.unobserve(el);
      }
    });
  }, observerOptions);

  // Observe statistics numbers
  countUpElements.forEach(el => animationObserver.observe(el));
});


