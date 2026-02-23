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
const LINK_COLORS = ['red', 'green', 'blue'];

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
 * Initialize Close All functionality
 * Hides all expanded sections and shows all "Read more" buttons again
 */
function initCloseAll() {
  const closeAllButton = document.getElementById('close-all');

  if (closeAllButton) {
    closeAllButton.addEventListener('click', (event) => {
      event.preventDefault();

      // Hide all expanded sections
      const expandedSections = document.querySelectorAll('.bio div[id^="section-"]');
      expandedSections.forEach(section => {
        section.classList.add('hidden');
      });

      // Show all "Read more" button containers again
      const buttonContainers = document.querySelectorAll('.bio h3');
      buttonContainers.forEach(h3 => {
        const button = h3.querySelector('.read-more');
        if (button) {
          h3.style.display = '';
        }
      });
    });
  }
}

/**
 * Load carousel content from markdown file
 */
async function loadCarouselContent() {
  try {
    // Add cache-busting parameter to force fresh load
    const timestamp = new Date().getTime();
    const response = await fetch(`carousel-content.md?v=${timestamp}`);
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
 * Build horizontal scrolling carousel HTML from data
 */
function buildCarousel(carouselData) {
  const carousel = document.querySelector('.carousel');
  if (!carousel) return;

  carousel.innerHTML = '';

  // Create track container
  const track = document.createElement('div');
  track.className = 'carousel-track';

  // Create items - triple for seamless infinite loop
  const allItems = [...carouselData, ...carouselData, ...carouselData];

  allItems.forEach((item) => {
    const itemDiv = document.createElement('div');
    itemDiv.className = 'carousel-item';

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

    // Parse markdown links in caption: [text](url)
    const linkRegex = /\[([^\]]+)\]\(([^\)]+)\)/g;
    let captionHTML = item.caption;

    // Check if there are any markdown links
    if (linkRegex.test(item.caption)) {
      // Reset regex lastIndex after test
      linkRegex.lastIndex = 0;
      captionHTML = item.caption.replace(linkRegex, (match, text, url) => {
        return `<a href="${url}" target="_blank" rel="noopener noreferrer">${text}</a>`;
      });
      caption.innerHTML = captionHTML;
    } else {
      caption.textContent = item.caption;
    }

    itemDiv.appendChild(caption);

    track.appendChild(itemDiv);
  });

  carousel.appendChild(track);
}

/**
 * Initialize horizontal scrolling carousel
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
  const track = carousel.querySelector('.carousel-track');
  if (!carousel || !track) return;

  // Play all videos
  const videos = track.querySelectorAll('video');
  videos.forEach(video => video.play());

  // Calculate scroll boundaries for infinite loop
  const singleSetWidth = track.scrollWidth / 3;

  // Start at the middle set
  carousel.scrollLeft = singleSetWidth;

  // Infinite scroll detection
  function checkScrollPosition() {
    const scrollPos = carousel.scrollLeft;
    const maxScroll = track.scrollWidth - carousel.offsetWidth;

    // If scrolled to the very end, loop back to middle set
    if (scrollPos >= maxScroll - 10) {
      carousel.scrollLeft = singleSetWidth + (scrollPos - maxScroll);
    }
    // If scrolled to the very beginning, loop forward to middle set
    else if (scrollPos <= 10) {
      carousel.scrollLeft = singleSetWidth + scrollPos;
    }
  }

  // Drag scrolling functionality
  let isDragging = false;
  let startX = 0;
  let scrollLeft = 0;

  carousel.addEventListener('mousedown', (e) => {
    isDragging = true;
    startX = e.pageX - carousel.offsetLeft;
    scrollLeft = carousel.scrollLeft;
  });

  carousel.addEventListener('mouseleave', () => {
    isDragging = false;
  });

  carousel.addEventListener('mouseup', () => {
    isDragging = false;
  });

  carousel.addEventListener('mousemove', (e) => {
    if (!isDragging) return;
    e.preventDefault();
    const x = e.pageX - carousel.offsetLeft;
    const walk = (x - startX) * 2;
    carousel.scrollLeft = scrollLeft - walk;
  });

  // Mouse wheel scrolling
  carousel.addEventListener('wheel', (e) => {
    e.preventDefault();
    carousel.scrollLeft += e.deltaY;
  });

  // Check scroll position during manual scrolling
  carousel.addEventListener('scroll', checkScrollPosition);
}

/**
 * Initialize all functionality when DOM is ready
 */
function init() {
  initBackgroundImageHover();
  randomizeLinkColors();
  updateLastModified();
  initReadMore();
  initCloseAll();
  initCarousel();
}

// Run initialization when DOM is fully loaded
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  // DOM is already loaded
  init();
}
