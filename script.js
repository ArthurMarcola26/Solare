const menuButton = document.getElementById('menuButton');
const mainNav = document.getElementById('mainNav');

menuButton.addEventListener('click', () => {
  const isOpen = mainNav.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(isOpen));
});

mainNav.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    mainNav.classList.remove('open');
    menuButton.setAttribute('aria-expanded', 'false');
  });
});

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.09 });

document.querySelectorAll('.reveal').forEach((element) => revealObserver.observe(element));

const sections = [...document.querySelectorAll('main section[id]')];
const navLinks = [...mainNav.querySelectorAll('a[href^="#"]')];
const activeObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      navLinks.forEach((link) => {
        link.classList.toggle('active', link.getAttribute('href') === `#${entry.target.id}`);
      });
    }
  });
}, { rootMargin: '-40% 0px -52% 0px', threshold: 0 });
sections.forEach((section) => activeObserver.observe(section));

const demoImage = document.getElementById('demoImage');
const demoCaption = document.getElementById('demoCaption');
const demoTabs = [...document.querySelectorAll('.demo-tab')];
demoTabs.forEach((tab) => {
  tab.addEventListener('click', () => {
    demoTabs.forEach((item) => {
      item.classList.remove('active');
      item.setAttribute('aria-selected', 'false');
    });
    tab.classList.add('active');
    tab.setAttribute('aria-selected', 'true');
    demoImage.style.opacity = '0';
    window.setTimeout(() => {
      demoImage.src = tab.dataset.screen;
      demoCaption.textContent = tab.dataset.caption;
      demoImage.style.opacity = '1';
    }, 160);
  });
});

const modal = document.getElementById('imageModal');
const modalImage = document.getElementById('modalImage');
const modalTitle = document.getElementById('modalTitle');
document.querySelectorAll('.gallery-card').forEach((card) => {
  card.addEventListener('click', () => {
    modalImage.src = card.dataset.image;
    modalTitle.textContent = card.dataset.title;
    modal.showModal();
  });
});
document.getElementById('closeModal').addEventListener('click', () => modal.close());
modal.addEventListener('click', (event) => {
  const bounds = modal.getBoundingClientRect();
  const outside = event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom;
  if (outside) modal.close();
});

const currentUrl = window.location.href.split('#')[0];
const qrCode = document.getElementById('qrCode');
qrCode.src = `https://api.qrserver.com/v1/create-qr-code/?size=220x220&margin=0&data=${encodeURIComponent(currentUrl)}`;

document.getElementById('copyLink').addEventListener('click', async (event) => {
  try {
    await navigator.clipboard.writeText(currentUrl);
    event.currentTarget.textContent = 'Link copiado!';
    window.setTimeout(() => { event.currentTarget.textContent = 'Copiar link da página'; }, 1800);
  } catch (error) {
    event.currentTarget.textContent = 'Copie o endereço do navegador';
  }
});


// Player do vídeo: evita erro de incorporação em visualização local e carrega o iframe apenas sob demanda.
const youtubePlayer = document.getElementById('youtubePlayer');
const playVideo = document.getElementById('playVideo');

if (youtubePlayer && playVideo) {
  playVideo.addEventListener('click', () => {
    const videoId = youtubePlayer.dataset.videoId;
    const youtubeUrl = `https://www.youtube.com/watch?v=${videoId}`;

    // Arquivos HTML abertos diretamente não enviam uma origem HTTP válida ao player.
    // Nesse caso, o vídeo é aberto no YouTube, sem mostrar um player quebrado.
    if (window.location.protocol === 'file:') {
      window.open(youtubeUrl, '_blank', 'noopener,noreferrer');
      return;
    }

    const iframe = document.createElement('iframe');
    iframe.src = `https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0&playsinline=1`;
    iframe.title = 'Vídeo Pitch Solare';
    iframe.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';
    iframe.referrerPolicy = 'origin-when-cross-origin';
    iframe.allowFullscreen = true;

    youtubePlayer.classList.add('is-playing');
    youtubePlayer.replaceChildren(iframe);
  });
}
