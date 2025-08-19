  // Mobile drawer
    const toggleBtn = document.querySelector('.menu-toggle');
    const drawer = document.getElementById('mobile-drawer');
    toggleBtn?.addEventListener('click', () => {
      const open = drawer.classList.toggle('open');
      toggleBtn.setAttribute('aria-expanded', String(open));
      drawer.setAttribute('aria-hidden', String(!open));
    });

    // Smooth scroll active states (scrollspy)
    const navLinks = [...document.querySelectorAll('header .nav a[href^="#"]')];
    const sections = navLinks.map(a => document.querySelector(a.getAttribute('href'))).filter(Boolean);
    const setActive = () => {
      let idx = 0;
      sections.forEach((sec, i) => {
        const rect = sec.getBoundingClientRect();
        if(rect.top <= 100) idx = i;
      });
      navLinks.forEach(l => l.classList.remove('active'));
      navLinks[idx]?.classList.add('active');
    };
    document.addEventListener('scroll', setActive, {passive:true});
    window.addEventListener('load', setActive);

    // Reveal on scroll (Intersection Observer)
    const revealEls = document.querySelectorAll('.reveal');
    const io = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if(entry.isIntersecting){ entry.target.classList.add('visible'); io.unobserve(entry.target); }
      })
    }, {threshold:.12});
    revealEls.forEach(el => io.observe(el));

    // Project Filters
    const chips = document.querySelectorAll('.filters .chip');
    const grid = document.getElementById('project-grid');
    const cards = grid ? [...grid.children] : [];
    chips.forEach(ch => ch.addEventListener('click', () => {
      chips.forEach(c => c.classList.remove('active'));
      ch.classList.add('active');
      const f = ch.dataset.filter;
      cards.forEach(card => {
        const tags = card.getAttribute('data-tags');
        const show = (f === 'all') || tags.includes(f);
        card.style.display = show ? '' : 'none';
      });
    }));

    // Contact form (mailto fallback)
    const form = document.getElementById('contact-form');
    form?.addEventListener('submit', (e) => {
      e.preventDefault();
      const data = new FormData(form);
      const name = encodeURIComponent(data.get('name'));
      const email = encodeURIComponent(data.get('email'));
      const subject = encodeURIComponent(data.get('subject') || 'New message from portfolio');
      const message = encodeURIComponent(data.get('message'));
      const body = `Name: ${name}%0AEmail: ${email}%0A%0A${message}`;
      const mail = `mailto:your@email.com?subject=${subject}&body=${body}`; // <-- Put your email
      document.getElementById('form-status').textContent = 'Opening mail app…';
      window.location.href = mail;
    });

    // Footer year
    document.getElementById('year').textContent = new Date().getFullYear();

    // Back to top button
    const toTop = document.getElementById('toTop');
    const onScroll = () => {
      if(window.scrollY > 600){ toTop.classList.add('show') } else { toTop.classList.remove('show') }
    }
    document.addEventListener('scroll', onScroll, {passive:true});
    toTop.addEventListener('click', () => window.scrollTo({top:0, behavior:'smooth'}));