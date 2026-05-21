const setBodyScrollLock = (locked: boolean) => {
  document.body.style.overflow = locked ? 'hidden' : '';
};

document.addEventListener('DOMContentLoaded', () => {
  const header = document.querySelector<HTMLElement>('#header');
  const mobileToggle = document.querySelector<HTMLButtonElement>('[data-mobile-toggle]');
  const mobileMenu = document.querySelector<HTMLElement>('[data-mobile-menu]');
  const mobileLinks = document.querySelectorAll<HTMLAnchorElement>('[data-mobile-link]');
  const sections = document.querySelectorAll<HTMLElement>('main section[id]');
  const navLinks = document.querySelectorAll<HTMLAnchorElement>('.site-header .nav-link');

  const closeMobileMenu = () => {
    mobileToggle?.classList.remove('is-open');
    mobileMenu?.classList.remove('is-open');
    mobileToggle?.setAttribute('aria-expanded', 'false');
    mobileMenu?.setAttribute('aria-hidden', 'true');
    mobileMenu?.setAttribute('inert', '');
    setBodyScrollLock(false);
  };

  const checkScroll = () => {
    header?.classList.toggle('is-scrolled', window.scrollY > 50);
  };

  checkScroll();
  window.addEventListener('scroll', checkScroll, { passive: true });

  mobileToggle?.addEventListener('click', () => {
    const isOpen = !mobileToggle.classList.contains('is-open');
    mobileToggle.classList.toggle('is-open', isOpen);
    mobileMenu?.classList.toggle('is-open', isOpen);
    mobileToggle.setAttribute('aria-expanded', String(isOpen));
    mobileMenu?.setAttribute('aria-hidden', String(!isOpen));

    if (isOpen) {
      mobileMenu?.removeAttribute('inert');
      mobileLinks[0]?.focus();
    } else {
      mobileMenu?.setAttribute('inert', '');
    }

    setBodyScrollLock(isOpen);
  });

  mobileLinks.forEach((link) => {
    link.addEventListener('click', closeMobileMenu);
  });

  window.addEventListener('scroll', () => {
    let current = '';

    sections.forEach((section) => {
      if (window.scrollY >= section.offsetTop - 250) {
        current = section.id;
      }
    });

    navLinks.forEach((link) => {
      link.classList.toggle('is-active', link.getAttribute('href') === `#${current}`);
    });
  }, { passive: true });

  const revealElements = document.querySelectorAll<HTMLElement>('.reveal');

  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.15,
      rootMargin: '0px 0px -50px 0px',
    });

    revealElements.forEach((element) => revealObserver.observe(element));
  } else {
    revealElements.forEach((element) => element.classList.add('is-visible'));
  }

  const lightbox = document.querySelector<HTMLElement>('[data-lightbox]');
  const lightboxImg = document.querySelector<HTMLImageElement>('[data-lightbox-img]');
  const lightboxClose = document.querySelector<HTMLButtonElement>('[data-lightbox-close]');
  const galleryButtons = document.querySelectorAll<HTMLButtonElement>('[data-lightbox-src]');
  let lightboxTrigger: HTMLButtonElement | null = null;

  const closeLightbox = () => {
    lightbox?.classList.remove('is-open');
    window.setTimeout(() => {
      if (lightboxImg) {
        lightboxImg.src = '';
      }
    }, 300);
    setBodyScrollLock(false);
    lightboxTrigger?.focus();
    lightboxTrigger = null;
  };

  galleryButtons.forEach((button) => {
    button.addEventListener('click', () => {
      const imageSrc = button.dataset.lightboxSrc;

      if (!imageSrc || !lightboxImg || !lightbox) {
        return;
      }

      lightboxTrigger = button;
      lightboxImg.src = imageSrc;
      lightbox.classList.add('is-open');
      setBodyScrollLock(true);
      lightbox.focus();
    });
  });

  lightboxClose?.addEventListener('click', closeLightbox);

  lightbox?.addEventListener('click', (event) => {
    if (event.target === lightbox) {
      closeLightbox();
    }
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      closeLightbox();
    }
  });

  const form = document.querySelector<HTMLFormElement>('[data-contact-form]');
  const submitBtn = document.querySelector<HTMLButtonElement>('[data-submit-btn]');

  form?.addEventListener('submit', (event) => {
    event.preventDefault();

    if (!submitBtn) {
      return;
    }

    const originalText = submitBtn.innerText;
    submitBtn.innerText = 'Enviant petició...';
    submitBtn.style.opacity = '0.7';
    submitBtn.disabled = true;

    window.setTimeout(() => {
      submitBtn.innerText = 'Petició enviada! Et contestem aviat.';
      submitBtn.style.backgroundColor = '#10B981';
      submitBtn.style.borderColor = '#10B981';
      submitBtn.style.color = '#fff';
      submitBtn.style.opacity = '1';
      form.reset();

      window.setTimeout(() => {
        submitBtn.innerText = originalText;
        submitBtn.style.backgroundColor = '';
        submitBtn.style.borderColor = '';
        submitBtn.style.color = '';
        submitBtn.disabled = false;
      }, 4000);
    }, 1500);
  });
});
