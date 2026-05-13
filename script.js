const themeToggle = document.querySelector('.theme-toggle');
const themeIcon = themeToggle.querySelector('.theme-icon');
const rootElement = document.documentElement;
const modal = document.getElementById('modal');
const modalImage = document.getElementById('modalImage');
const modalProjectTitle = document.getElementById('modalProjectTitle');
const modalImageIndex = document.getElementById('modalImageIndex');
const prevButton = document.querySelector('.modal-prev');
const nextButton = document.querySelector('.modal-next');
const closeButton = document.querySelector('.modal-close');

let currentGallery = [];
let currentIndex = 0;
let currentProjectName = '';

const setTheme = (theme) => {
  if (theme === 'dark') {
    document.body.classList.add('dark');
    themeIcon.textContent = '🌙';
  } else {
    document.body.classList.remove('dark');
    themeIcon.textContent = '☀️';
  }
  localStorage.setItem('theme', theme);
};

const initializeTheme = () => {
  const savedTheme = localStorage.getItem('theme');
  if (savedTheme) {
    setTheme(savedTheme);
    return;
  }
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  setTheme(prefersDark ? 'dark' : 'light');
};

themeToggle.addEventListener('click', () => {
  const nextTheme = document.body.classList.contains('dark') ? 'light' : 'dark';
  setTheme(nextTheme);
});

const openModal = () => {
  modal.classList.add('open');
  modal.setAttribute('aria-hidden', 'false');
};

const closeModal = () => {
  modal.classList.remove('open');
  modal.setAttribute('aria-hidden', 'true');
};

const updateModal = () => {
  if (!currentGallery.length) return;
  modalImage.src = currentGallery[currentIndex];
  modalImage.alt = `${currentProjectName} preview ${currentIndex + 1}`;
  modalProjectTitle.textContent = currentProjectName;
  modalImageIndex.textContent = `${currentIndex + 1} / ${currentGallery.length}`;
};

const handleGalleryThumb = (event) => {
  const thumb = event.currentTarget;
  const card = thumb.closest('.project-card');
  const projectName = card.dataset.project;
  const thumbs = Array.from(card.querySelectorAll('.gallery-thumb'));
  currentGallery = thumbs.map((item) => item.dataset.src);
  currentIndex = Number(thumb.dataset.index);
  currentProjectName = projectName;
  updateModal();
  openModal();
};

const galleryButtons = document.querySelectorAll('.gallery-thumb');
if (galleryButtons.length) {
  galleryButtons.forEach((button) => {
    button.addEventListener('click', handleGalleryThumb);
  });
}

prevButton.addEventListener('click', () => {
  currentIndex = (currentIndex - 1 + currentGallery.length) % currentGallery.length;
  updateModal();
});

nextButton.addEventListener('click', () => {
  currentIndex = (currentIndex + 1) % currentGallery.length;
  updateModal();
});

closeButton.addEventListener('click', closeModal);
modal.addEventListener('click', (event) => {
  if (event.target === modal) {
    closeModal();
  }
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') {
    closeModal();
  }
  if (modal.classList.contains('open')) {
    if (event.key === 'ArrowRight') nextButton.click();
    if (event.key === 'ArrowLeft') prevButton.click();
  }
});

initializeTheme();
