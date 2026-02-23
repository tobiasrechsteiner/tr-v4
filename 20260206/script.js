/**
 * Portfolio Website JavaScript
 * Handles image preview on hover and link color randomization
 */

'use strict';

// Image mapping for hover previews
const IMAGE_MAP = {
  '1': 'image/raum-no_web2.jpg',
  '2': 'image/masterthesis2.png',
  '3': 'image/grilli-type.jpg',
  '4': 'image/grotesk.jpg',
  '5': 'image/hkb.png',
  '6': 'image/eclat.gif',
  '7': 'image/prologo.png'
};

// Available colors for links
const LINK_COLORS = ['red', 'yellow', 'green', 'blue'];

/**
 * Initialize background image hover functionality
 */
function initBackgroundImageHover() {
  const background = document.getElementById('background');
  const navigationLinks = document.querySelectorAll('.navigation');

  if (!background) {
    console.warn('Background element not found');
    return;
  }

  navigationLinks.forEach(link => {
    link.addEventListener('mouseenter', (event) => {
      const imageId = event.target.dataset.imageId;
      const imageSrc = IMAGE_MAP[imageId];

      if (imageSrc) {
        background.style.backgroundImage = `url(${imageSrc})`;
      }
    });

    link.addEventListener('mouseleave', () => {
      background.style.backgroundImage = '';
    });
  });
}

/**
 * Randomize link colors on page load
 * Ensures no adjacent links have the same color
 */
function randomizeLinkColors() {
  const links = document.querySelectorAll('a');
  let lastColor = null;

  links.forEach(link => {
    // Filter out the last used color to avoid repetition
    const availableColors = LINK_COLORS.filter(color => color !== lastColor);

    // Pick a random color from available options
    const randomIndex = Math.floor(Math.random() * availableColors.length);
    const selectedColor = availableColors[randomIndex];

    link.style.color = selectedColor;
    lastColor = selectedColor;
  });
}

/**
 * Update last modified date in footer
 */
function updateLastModified() {
  const lastModifiedElement = document.getElementById('last-modified');

  if (lastModifiedElement) {
    const lastModified = new Date(document.lastModified);
    const formattedDate = lastModified.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
    lastModifiedElement.textContent = formattedDate;
  }
}

/**
 * Initialize Read More functionality
 * Shows hidden sections when clicking "Read more" buttons
 */
function initReadMore() {
  const readMoreButtons = document.querySelectorAll('.read-more');

  readMoreButtons.forEach(button => {
    button.addEventListener('click', (event) => {
      event.preventDefault();

      const targetId = button.dataset.target;
      const targetSection = document.getElementById(targetId);

      if (targetSection) {
        // Show the target section
        targetSection.classList.remove('hidden');

        // Hide the button's parent paragraph
        button.parentElement.style.display = 'none';
      }
    });
  });
}

/**
 * Load carousel content from markdown file
 */
async function loadCarouselContent() {
  try {
    const response = await fetch('carousel-content.md');
    const text = await response.text();

    // Parse markdown file - look for lines with format: filename | caption
    const lines = text.split('\n');
    const carouselData = [];
    let inCodeBlock = false;

    for (const line of lines) {
      const trimmedLine = line.trim();

      // Toggle code block state
      if (trimmedLine.startsWith('```')) {
        inCodeBlock = !inCodeBlock;
        continue;
      }

      // Skip lines inside code blocks, empty lines, headers, dividers
      if (inCodeBlock || !trimmedLine || trimmedLine.startsWith('#') || trimmedLine.startsWith('---')) {
        continue;
      }

      // Parse line with format: filename.ext | Caption text
      if (trimmedLine.includes('|')) {
        const [filename, caption] = trimmedLine.split('|').map(s => s.trim());
        if (filename && caption) {
          carouselData.push({ filename, caption });
        }
      }
    }

    return carouselData;
  } catch (error) {
    console.error('Error loading carousel content:', error);
    return [];
  }
}

/**
 * Build carousel HTML from data
 */
function buildCarousel(carouselData) {
  const carousel = document.querySelector('.carousel');
  if (!carousel) return;

  carousel.innerHTML = '';

  carouselData.forEach((item, index) => {
    const itemDiv = document.createElement('div');
    itemDiv.className = 'carousel-item';
    if (index === 0) itemDiv.classList.add('active');

    // Determine if it's a video or image based on extension
    const ext = item.filename.split('.').pop().toLowerCase();
    const isVideo = ['mp4', 'webm', 'mov'].includes(ext);

    if (isVideo) {
      const video = document.createElement('video');
      video.src = `Carousel/${item.filename}`;
      video.autoplay = true;
      video.muted = true;
      video.loop = true;
      video.playsInline = true;
      itemDiv.appendChild(video);
    } else {
      const img = document.createElement('img');
      img.src = `Carousel/${item.filename}`;
      img.alt = item.caption;
      itemDiv.appendChild(img);
    }

    const caption = document.createElement('p');
    caption.className = 'carousel-caption';
    caption.textContent = item.caption;
    itemDiv.appendChild(caption);

    carousel.appendChild(itemDiv);
  });
}

/**
 * Initialize image carousel
 * Automatically cycles through images and videos with hover-to-pause
 */
async function initCarousel() {
  // Load and build carousel content
  const carouselData = await loadCarouselContent();
  if (carouselData.length === 0) {
    console.warn('No carousel content found');
    return;
  }

  buildCarousel(carouselData);

  const carousel = document.querySelector('.carousel');
  if (!carousel) return;

  const items = carousel.querySelectorAll('.carousel-item');
  if (items.length === 0) return;

  let currentIndex = 0;
  let intervalId = null;
  let isPaused = false;

  // Function to change carousel item
  function changeItem() {
    items[currentIndex].classList.remove('active');
    currentIndex = (currentIndex + 1) % items.length;
    items[currentIndex].classList.add('active');

    // Play video if it's a video element
    const video = items[currentIndex].querySelector('video');
    if (video) {
      video.play();
    }
  }

  // Start carousel interval
  function startCarousel() {
    if (!isPaused) {
      intervalId = setInterval(changeItem, 3000);
    }
  }

  // Stop carousel interval
  function stopCarousel() {
    if (intervalId) {
      clearInterval(intervalId);
      intervalId = null;
    }
  }

  // Pause on hover
  carousel.addEventListener('mouseenter', () => {
    isPaused = true;
    stopCarousel();
  });

  // Resume on mouse leave
  carousel.addEventListener('mouseleave', () => {
    isPaused = false;
    startCarousel();
  });

  // Start the carousel
  startCarousel();
}

/**
 * Initialize all functionality when DOM is ready
 */
function init() {
  initBackgroundImageHover();
  randomizeLinkColors();
  updateLastModified();
  initReadMore();
  initCarousel();
}

// Run initialization when DOM is fully loaded
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  // DOM is already loaded
  init();
}
