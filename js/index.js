console.log('index.js loaded');

const posterPanel = document.querySelector('.selected-poster-panel');

let overlay = document.createElement('div');
overlay.style.position = 'fixed';
overlay.style.top = 0;
overlay.style.left = 0;
overlay.style.width = '100%';
overlay.style.height = '100%';
overlay.style.backgroundColor = 'rgba(0,0,0,0.5)';
overlay.style.zIndex = '9';
overlay.style.display = 'none';
document.body.appendChild(overlay);

function openPanel() {
  posterPanel.style.display = 'block';
  overlay.style.display = 'block';
  document.body.style.overflow = 'hidden';
}

function closePanel() {
  posterPanel.style.display = 'none';
  overlay.style.display = 'none';
  document.body.style.overflow = '';
}

overlay.addEventListener('click', closePanel);

document.body.addEventListener('click', e => {
  if (
    posterPanel.style.display === 'block' &&
    !posterPanel.contains(e.target) &&
    e.target !== overlay
  ) {
    closePanel();
  }
});

function showSelectedPoster(slide) {
  const panelImg = posterPanel.querySelector('.selected-poster-panel__img');
  const panelTitle = posterPanel.querySelector('.selected-poster-panel__title');
  const panelAuthor = posterPanel.querySelector('.selected-poster-panel__author');

  const img = slide.querySelector('img');
  const titleEl = slide.querySelector('.list-item-name');
  const authorEl = slide.querySelector('.list-item-author');

  panelImg.src = img ? img.src : '';
  panelTitle.textContent = titleEl ? titleEl.textContent : 'Unknown';
  panelAuthor.textContent = authorEl ? authorEl.textContent : '';

  openPanel();
}

function initSlider(containerSelector) {
  const slides = Array.from(document.querySelectorAll(`${containerSelector} .poster__slide`));
  let currentIndex = Math.floor(slides.length / 2);

  function updateClasses() {
    slides.forEach((slide, index) => {
      slide.className = 'poster__slide';
      const diff = index - currentIndex;

      if (diff === 0) {
        slide.classList.add('selected-slide');
      } else if (Math.abs(diff) === 1) {
        slide.classList.add('level-2', diff < 0 ? 'slide-left' : 'slide-right');
      } else if (Math.abs(diff) === 2) {
        slide.classList.add('level-3', diff < 0 ? 'slide-left' : 'slide-right');
      }
    });
  }

  slides.forEach((slide, index) => {
    slide.addEventListener('click', e => {
      e.stopPropagation();

      if (index === currentIndex) {
        showSelectedPoster(slide);
      } else {
        currentIndex = index;
        updateClasses();
      }
    });
  });

  updateClasses();
}

initSlider('.posters__slider-big');
initSlider('.posters__slider-mini');

document.querySelectorAll('.list-item-link').forEach(link => {
  link.addEventListener('click', e => {
    e.preventDefault();
    e.stopPropagation();

    const img = link.querySelector('img');
    const titleEl = link.querySelector('.list-item-name');
    const authorEl = link.querySelector('.list-item-author');

    const panelImg = posterPanel.querySelector('.selected-poster-panel__img');
    const panelTitle = posterPanel.querySelector('.selected-poster-panel__title');
    const panelAuthor = posterPanel.querySelector('.selected-poster-panel__author');

    panelImg.src = img ? img.src : '';
    panelTitle.textContent = titleEl ? titleEl.textContent : 'Unknown';
    panelAuthor.textContent = authorEl ? authorEl.textContent : '';

    openPanel();
  });
});
