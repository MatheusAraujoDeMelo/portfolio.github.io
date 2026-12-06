document.addEventListener('DOMContentLoaded', () => {
  /* =========================================================
     1. ANO ATUAL NO FOOTER
  ========================================================= */
  const yearEl = document.getElementById('current-year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* =========================================================
     2. MENU MOBILE & SCROLL SUAVE PARA AS SEÇÕES
  ========================================================= */
  const menuToggle = document.getElementById('menu-toggle');
  const navMenu = document.getElementById('nav-menu');
  const scrollLinks = document.querySelectorAll('.scroll-link');

  menuToggle.addEventListener('click', () => {
    navMenu.classList.toggle('open');
  });

  scrollLinks.forEach((link) => {
    link.addEventListener('click', (e) => {
      const targetId = link.getAttribute('href');
      if (targetId && targetId.startsWith('#')) {
        e.preventDefault();
        const targetSection = document.querySelector(targetId);
        if (targetSection) {
          navMenu.classList.remove('open');
          targetSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }
    });
  });

  /* =========================================================
     3. HEADER DINÂMICO, BARRA DE PROGRESSO E SCROLL SPY
  ========================================================= */
  const header = document.getElementById('header');
  const progressBar = document.getElementById('scroll-progress');
  const sections = document.querySelectorAll('.section');
  const navLinks = document.querySelectorAll('.nav-link');

  window.addEventListener('scroll', () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const scrollPercent = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;

    // Atualiza barra de progresso vermelha
    progressBar.style.width = `${scrollPercent}%`;

    // Sombra no header
    if (scrollTop > 40) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }

    // Marca link ativo conforme a seção visível
    let currentSectionId = '';
    sections.forEach((sec) => {
      const top = sec.offsetTop - 160;
      const height = sec.offsetHeight;
      if (scrollTop >= top && scrollTop < top + height) {
        currentSectionId = sec.getAttribute('id');
      }
    });

    navLinks.forEach((link) => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${currentSectionId}`) {
        link.classList.add('active');
      }
    });
  });

  /* =========================================================
     4. EFEITO DE DIGITAÇÃO (TYPING ANIMATION)
  ========================================================= */
  const typingElement = document.getElementById('typing-text');
  const roles = [
    'Full Stack Pleno',
    'PHP (Laravel & CakePHP)',
    'Java & Spring Boot',
    'React, Angular & React Native',
    'APIs REST, MySQL & PostgreSQL'
  ];

  let roleIndex = 0;
  let charIndex = 0;
  let isDeleting = false;

  function typeEffect() {
    const currentRole = roles[roleIndex];
    if (isDeleting) {
      typingElement.textContent = currentRole.substring(0, charIndex - 1);
      charIndex--;
    } else {
      typingElement.textContent = currentRole.substring(0, charIndex + 1);
      charIndex++;
    }

    let speed = isDeleting ? 45 : 90;

    if (!isDeleting && charIndex === currentRole.length) {
      speed = 1800;
      isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
      speed = 400;
    }

    setTimeout(typeEffect, speed);
  }
  typeEffect();

  /* =========================================================
     5. ANIMAÇÃO DE REVEAL AO ROLAR + CONTADORES NUMÉRICOS
  ========================================================= */
  const revealElements = document.querySelectorAll('.reveal-up, .reveal-left, .reveal-right');
  const counters = document.querySelectorAll('.counter');
  let countersStarted = false;

  const animateCounters = () => {
    counters.forEach((counter) => {
      const target = +counter.getAttribute('data-target');
      const duration = 1500;
      const increment = target / (duration / 30);
      let current = 0;

      const updateCounter = () => {
        current += increment;
        if (current < target) {
          counter.textContent = Math.ceil(current);
          setTimeout(updateCounter, 30);
        } else {
          counter.textContent = target;
        }
      };
      updateCounter();
    });
  };

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('active');
          if (!countersStarted && entry.target.closest('#sobre, #inicio')) {
            countersStarted = true;
            animateCounters();
          }
        }
      });
    },
    { threshold: 0.18 }
  );

  revealElements.forEach((el) => observer.observe(el));

  /* =========================================================
     6. EFEITO 3D TILT NA FOTO DO PERFIL
  ========================================================= */
  const tiltCard = document.getElementById('tilt-card');
  if (tiltCard) {
    tiltCard.addEventListener('mousemove', (e) => {
      const rect = tiltCard.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;

      const rotateX = ((y - centerY) / centerY) * -10;
      const rotateY = ((x - centerX) / centerX) * 10;

      tiltCard.style.transform = `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
    });

    tiltCard.addEventListener('mouseleave', () => {
      tiltCard.style.transform = 'perspective(900px) rotateX(0deg) rotateY(0deg)';
    });
  }

  /* =========================================================
     7. CARROSSEL INTERATIVO DE PROJETOS (RESPONSIVO + AUTOPLAY)
  ========================================================= */
  const track = document.getElementById('carousel-track');
  const cards = Array.from(track.children);
  const prevBtn = document.getElementById('prev-project');
  const nextBtn = document.getElementById('next-project');
  const dotsContainer = document.getElementById('carousel-dots');

  let currentIndex = 0;
  let autoplayInterval;

  function getVisibleCards() {
    if (window.innerWidth <= 600) return 1;
    if (window.innerWidth <= 991) return 2;
    return 3;
  }

  function getMaxIndex() {
    return Math.max(0, cards.length - getVisibleCards());
  }

  function createDots() {
    dotsContainer.innerHTML = '';
    const maxIdx = getMaxIndex();
    for (let i = 0; i <= maxIdx; i++) {
      const dot = document.createElement('button');
      dot.classList.add('dot');
      if (i === currentIndex) dot.classList.add('active');
      dot.setAttribute('aria-label', `Slide ${i + 1}`);
      dot.addEventListener('click', () => {
        currentIndex = i;
        updateCarousel();
        resetAutoplay();
      });
      dotsContainer.appendChild(dot);
    }
  }

  function updateCarousel() {
    const maxIdx = getMaxIndex();
    if (currentIndex > maxIdx) currentIndex = 0;
    if (currentIndex < 0) currentIndex = maxIdx;

    const gap = 24;
    const cardWidth = cards[0].getBoundingClientRect().width;
    const moveX = currentIndex * (cardWidth + gap);
    track.style.transform = `translateX(-${moveX}px)`;

    const dots = dotsContainer.querySelectorAll('.dot');
    dots.forEach((dot, idx) => {
      dot.classList.toggle('active', idx === currentIndex);
    });
  }

  nextBtn.addEventListener('click', () => {
    currentIndex = currentIndex >= getMaxIndex() ? 0 : currentIndex + 1;
    updateCarousel();
    resetAutoplay();
  });

  prevBtn.addEventListener('click', () => {
    currentIndex = currentIndex <= 0 ? getMaxIndex() : currentIndex - 1;
    updateCarousel();
    resetAutoplay();
  });

  function startAutoplay() {
    autoplayInterval = setInterval(() => {
      currentIndex = currentIndex >= getMaxIndex() ? 0 : currentIndex + 1;
      updateCarousel();
    }, 4500);
  }

  function resetAutoplay() {
    clearInterval(autoplayInterval);
    startAutoplay();
  }

  window.addEventListener('resize', () => {
    createDots();
    updateCarousel();
  });

  createDots();
  updateCarousel();
  startAutoplay();

 /* =========================================================
     8. FORMULÁRIO DE CONTATO -> REDIRECIONA PARA O WHATSAPP
  ========================================================= */
  const contactForm = document.getElementById('contact-form');
  const formFeedback = document.getElementById('form-feedback');

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      // Coloque seu número no formato internacional: 55 + DDD + Número (sem espaços ou traços)
      const seuNumeroWhatsApp = '5548999646579';

      const nome = document.getElementById('nome').value.trim();
      const email = document.getElementById('email').value.trim();
      const mensagem = document.getElementById('mensagem').value.trim();

      // Monta a mensagem formatada com quebras de linha e negrito do WhatsApp
      const textoFormatado =
        `Olá Matheus! Vim pelo seu portfólio.\n\n` +
        `*Nome:* ${nome}\n` +
        `*E-mail:* ${email}\n` +
        `*Mensagem:* ${mensagem}`;

      // Codifica o texto para URL e abre o WhatsApp Web ou App
      const urlWhatsApp = `https://wa.me/${seuNumeroWhatsApp}?text=${encodeURIComponent(textoFormatado)}`;

      formFeedback.textContent = `Redirecionando para o WhatsApp, ${nome}...`;
      window.open(urlWhatsApp, '_blank', 'noopener,noreferrer');

      contactForm.reset();
      setTimeout(() => {
        formFeedback.textContent = '';
      }, 5000);
    });
  }
  /* =========================================================
     9. PARTÍCULAS TECNOLÓGICAS INTERATIVAS NO FUNDO (CANVAS)
  ========================================================= */
  const canvas = document.getElementById('bg-canvas');
  const ctx = canvas.getContext('2d');
  let particles = [];

  function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  resizeCanvas();
  window.addEventListener('resize', resizeCanvas);

  class Particle {
    constructor() {
      this.x = Math.random() * canvas.width;
      this.y = Math.random() * canvas.height;
      this.vx = (Math.random() - 0.5) * 0.6;
      this.vy = (Math.random() - 0.5) * 0.6;
      this.size = Math.random() * 2 + 1;
    }

    update() {
      this.x += this.vx;
      this.y += this.vy;

      if (this.x < 0 || this.x > canvas.width) this.vx *= -1;
      if (this.y < 0 || this.y > canvas.height) this.vy *= -1;
    }

    draw() {
      ctx.fillStyle = '#e50914';
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  function initParticles() {
    particles = [];
    const total = Math.min(55, Math.floor(window.innerWidth / 25));
    for (let i = 0; i < total; i++) {
      particles.push(new Particle());
    }
  }

  function animateParticles() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    for (let i = 0; i < particles.length; i++) {
      particles[i].update();
      particles[i].draw();

      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const dist = Math.hypot(dx, dy);

        if (dist < 130) {
          ctx.strokeStyle = `rgba(229, 9, 20, ${1 - dist / 130})`;
          ctx.lineWidth = 0.6;
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.stroke();
        }
      }
    }
    requestAnimationFrame(animateParticles);
  }

  /* =========================================================
     10. FULLPAGE SCROLL POR SEÇÃO NO DESKTOP (WHEEL + TECLADO)
  ========================================================= */
  const allSections = Array.from(document.querySelectorAll('.section'));
  let isScrollingSection = false;
  const scrollCooldown = 850; // Tempo de trava (ms) entre uma troca e outra

  function getCurrentSectionIndex() {
    const scrollPos = window.scrollY + window.innerHeight / 3;
    let index = 0;
    allSections.forEach((sec, idx) => {
      if (scrollPos >= sec.offsetTop) {
        index = idx;
      }
    });
    return index;
  }

  function goToSection(index) {
    if (index < 0 || index >= allSections.length) return;
    isScrollingSection = true;

    allSections[index].scrollIntoView({
      behavior: 'smooth',
      block: 'start'
    });

    setTimeout(() => {
      isScrollingSection = false;
    }, scrollCooldown);
  }

  // Evento da rodinha do mouse / trackpad
  window.addEventListener(
    'wheel',
    (e) => {
      // Ativa apenas no desktop (onde cada seção tem 100vh)
      if (window.innerWidth < 992) return;

      // Impede o scroll nativo picado no desktop
      e.preventDefault();

      if (isScrollingSection) return;

      // Ignora micro-movimentos acidentais de trackpad
      if (Math.abs(e.deltaY) < 20) return;

      const currentIdx = getCurrentSectionIndex();

      if (e.deltaY > 0) {
        // Scroll para baixo -> próxima seção
        goToSection(currentIdx + 1);
      } else {
        // Scroll para cima -> seção anterior
        goToSection(currentIdx - 1);
      }
    },
    { passive: false }
  );

  // Suporte opcional para setas do teclado (Cima / Baixo / PageUp / PageDown)
  window.addEventListener('keydown', (e) => {
    if (window.innerWidth < 992) return;

    // Não interfere enquanto o usuário estiver digitando no formulário
    const activeTag = document.activeElement.tagName.toLowerCase();
    if (activeTag === 'input' || activeTag === 'textarea') return;

    if (['ArrowDown', 'PageDown'].includes(e.key)) {
      e.preventDefault();
      if (!isScrollingSection) goToSection(getCurrentSectionIndex() + 1);
    } else if (['ArrowUp', 'PageUp'].includes(e.key)) {
      e.preventDefault();
      if (!isScrollingSection) goToSection(getCurrentSectionIndex() - 1);
    }
  });

  initParticles();
  animateParticles();
});
