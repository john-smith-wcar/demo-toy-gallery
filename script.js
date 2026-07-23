// Get all photo items
const photoItems = document.querySelectorAll('.photo-item img');
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');
const closeBtn = document.querySelector('.close');
const leftArrow = document.querySelector('.arrow.left');
const rightArrow = document.querySelector('.arrow.right');
const counter = document.getElementById('counter');

let currentIndex = 0;

// Open lightbox
photoItems.forEach((item, index) => {
    item.addEventListener('click', () => {
        currentIndex = index;
        openLightbox();
    });
});

function openLightbox() {
    lightbox.classList.add('active');
    updateImage();
}

function closeLightbox() {
    lightbox.classList.remove('active');
}

function updateImage() {
    lightboxImg.src = photoItems[currentIndex].src;
    counter.textContent = `${currentIndex + 1} / ${photoItems.length}`;
}

function nextImage() {
    currentIndex = (currentIndex + 1) % photoItems.length;
    updateImage();
}

function prevImage() {
    currentIndex = (currentIndex - 1 + photoItems.length) % photoItems.length;
    updateImage();
}

// Event listeners
closeBtn.addEventListener('click', closeLightbox);
rightArrow.addEventListener('click', nextImage);
leftArrow.addEventListener('click', prevImage);

// Close on background click
lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) {
        closeLightbox();
    }
});

// Keyboard navigation
document.addEventListener('keydown', (e) => {
    if (!lightbox.classList.contains('active')) return;
    
    if (e.key === 'Escape') {
        closeLightbox();
    } else if (e.key === 'ArrowRight') {
        nextImage();
    } else if (e.key === 'ArrowLeft') {
        prevImage();
    }
});

// Optional: Auto-advance slideshow (uncomment to enable)
// let slideshowInterval;
// function startSlideshow() {
//     slideshowInterval = setInterval(nextImage, 3000); // Change every 3 seconds
// }
// function stopSlideshow() {
//     clearInterval(slideshowInterval);
// }
// lightbox.addEventListener('mouseenter', stopSlideshow);
// lightbox.addEventListener('mouseleave', startSlideshow);
