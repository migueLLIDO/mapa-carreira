// scroll
const observerOptions = {
  threshold: 0.1,
  rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
    }
  });
}, observerOptions);


document.addEventListener('DOMContentLoaded', () => {
  const animatedElements = document.querySelectorAll(
    '#estagiario, #junior, #pleno, #senior, .barBoeder, #others li, #idiomas span'
  );

  animatedElements.forEach((el, index) => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = `opacity 0.6s ease ${index * 0.1}s, transform 0.6s ease ${index * 0.1}s`;
    observer.observe(el);
  });

  // barra
  const bars = document.querySelectorAll('.bar');
  bars.forEach(bar => {
    const originalWidth = bar.style.width || bar.getAttribute('data-width') || '0%';
    bar.setAttribute('data-width', originalWidth);
    
    
    bar.style.width = '0';
    bar.style.transition = 'width 1.5s ease-out';
  });

  const barObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const originalWidth = entry.target.getAttribute('data-width');
        if (originalWidth) {
          requestAnimationFrame(() => {
            entry.target.style.width = originalWidth;
          });
        }
       
        barObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.3 });

  bars.forEach(bar => {
    barObserver.observe(bar);
  });

  //  heter
  let lastScroll = 0;
  window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    const header = document.querySelector('header');
    if (header) {
      const scrolled = currentScroll * 0.5;
      header.style.transform = `translateY(${scrolled}px)`;
    }
    lastScroll = currentScroll;
  });

  // animacao card
  const cards = document.querySelectorAll('#estagiario, #junior, #pleno, #senior');
  cards.forEach((card, index) => {
    const cardObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animate-in');
        }
      });
    }, { threshold: 0.2 });

    cardObserver.observe(card);
  });
});

// glow
document.addEventListener('mousemove', (e) => {
  const interactiveElements = document.querySelectorAll(
    '#btn, #contato a, .mapApredizado li, #others li'
  );

  interactiveElements.forEach(el => {
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    if (x >= 0 && x <= rect.width && y >= 0 && y <= rect.height) {
      el.style.setProperty('--mouse-x', `${x}px`);
      el.style.setProperty('--mouse-y', `${y}px`);
    }
  });
});

