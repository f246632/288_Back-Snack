// ===================================
// Gallery & Lightbox JavaScript
// ===================================

document.addEventListener('DOMContentLoaded', function() {

    // ===================================
    // Gallery Elements
    // ===================================
    const galleryItems = document.querySelectorAll('.gallery-item');
    const lightbox = document.getElementById('lightbox');
    const lightboxImage = document.getElementById('lightboxImage');
    const lightboxClose = document.getElementById('lightboxClose');
    const lightboxPrev = document.getElementById('lightboxPrev');
    const lightboxNext = document.getElementById('lightboxNext');

    let currentImageIndex = 0;
    const images = Array.from(galleryItems).map(item => {
        return {
            src: item.querySelector('img').src,
            alt: item.querySelector('img').alt
        };
    });

    // ===================================
    // Open Lightbox
    // ===================================
    galleryItems.forEach((item, index) => {
        item.addEventListener('click', function() {
            currentImageIndex = index;
            openLightbox(currentImageIndex);
        });
    });

    function openLightbox(index) {
        lightbox.classList.add('active');
        updateLightboxImage(index);
        document.body.style.overflow = 'hidden';

        // Add animation
        lightboxImage.style.opacity = '0';
        lightboxImage.style.transform = 'scale(0.9)';
        setTimeout(() => {
            lightboxImage.style.transition = 'all 0.3s ease';
            lightboxImage.style.opacity = '1';
            lightboxImage.style.transform = 'scale(1)';
        }, 10);
    }

    // ===================================
    // Close Lightbox
    // ===================================
    function closeLightbox() {
        lightboxImage.style.opacity = '0';
        lightboxImage.style.transform = 'scale(0.9)';
        setTimeout(() => {
            lightbox.classList.remove('active');
            document.body.style.overflow = '';
        }, 300);
    }

    lightboxClose.addEventListener('click', closeLightbox);

    // Close on background click
    lightbox.addEventListener('click', function(e) {
        if (e.target === lightbox) {
            closeLightbox();
        }
    });

    // Close with Escape key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && lightbox.classList.contains('active')) {
            closeLightbox();
        }
    });

    // ===================================
    // Navigate Lightbox Images
    // ===================================
    function updateLightboxImage(index) {
        currentImageIndex = index;
        const image = images[currentImageIndex];

        // Fade out
        lightboxImage.style.opacity = '0';
        lightboxImage.style.transform = 'scale(0.95)';

        setTimeout(() => {
            lightboxImage.src = image.src;
            lightboxImage.alt = image.alt;

            // Fade in
            setTimeout(() => {
                lightboxImage.style.opacity = '1';
                lightboxImage.style.transform = 'scale(1)';
            }, 50);
        }, 200);
    }

    // Previous image
    lightboxPrev.addEventListener('click', function() {
        currentImageIndex = (currentImageIndex - 1 + images.length) % images.length;
        updateLightboxImage(currentImageIndex);
    });

    // Next image
    lightboxNext.addEventListener('click', function() {
        currentImageIndex = (currentImageIndex + 1) % images.length;
        updateLightboxImage(currentImageIndex);
    });

    // Keyboard navigation
    document.addEventListener('keydown', function(e) {
        if (!lightbox.classList.contains('active')) return;

        if (e.key === 'ArrowLeft') {
            currentImageIndex = (currentImageIndex - 1 + images.length) % images.length;
            updateLightboxImage(currentImageIndex);
        } else if (e.key === 'ArrowRight') {
            currentImageIndex = (currentImageIndex + 1) % images.length;
            updateLightboxImage(currentImageIndex);
        }
    });

    // ===================================
    // Touch Swipe Support for Mobile
    // ===================================
    let touchStartX = 0;
    let touchEndX = 0;

    lightbox.addEventListener('touchstart', function(e) {
        touchStartX = e.changedTouches[0].screenX;
    }, false);

    lightbox.addEventListener('touchend', function(e) {
        touchEndX = e.changedTouches[0].screenX;
        handleSwipe();
    }, false);

    function handleSwipe() {
        const swipeThreshold = 50;
        const diff = touchStartX - touchEndX;

        if (Math.abs(diff) > swipeThreshold) {
            if (diff > 0) {
                // Swipe left - next image
                currentImageIndex = (currentImageIndex + 1) % images.length;
                updateLightboxImage(currentImageIndex);
            } else {
                // Swipe right - previous image
                currentImageIndex = (currentImageIndex - 1 + images.length) % images.length;
                updateLightboxImage(currentImageIndex);
            }
        }
    }

    // ===================================
    // Prevent Body Scroll When Lightbox Open
    // ===================================
    function preventBodyScroll(e) {
        if (lightbox.classList.contains('active')) {
            e.preventDefault();
        }
    }

    // Add wheel event listener
    document.addEventListener('wheel', preventBodyScroll, { passive: false });

    // ===================================
    // Gallery Image Loading Animation
    // ===================================
    galleryItems.forEach(item => {
        const img = item.querySelector('img');

        img.addEventListener('load', function() {
            item.style.opacity = '1';
        });

        // Fallback for cached images
        if (img.complete) {
            item.style.opacity = '1';
        }
    });

    // ===================================
    // Gallery Hover Effects
    // ===================================
    galleryItems.forEach(item => {
        item.addEventListener('mouseenter', function() {
            const overlay = this.querySelector('.gallery-overlay');
            overlay.style.transition = 'opacity 0.3s ease';
        });
    });

    // ===================================
    // Preload Adjacent Images
    // ===================================
    function preloadAdjacentImages(index) {
        const prevIndex = (index - 1 + images.length) % images.length;
        const nextIndex = (index + 1) % images.length;

        // Preload previous image
        const prevImg = new Image();
        prevImg.src = images[prevIndex].src;

        // Preload next image
        const nextImg = new Image();
        nextImg.src = images[nextIndex].src;
    }

    // Preload images when lightbox opens
    const originalOpenLightbox = openLightbox;
    openLightbox = function(index) {
        originalOpenLightbox(index);
        preloadAdjacentImages(index);
    };

    // ===================================
    // Image Counter Display
    // ===================================
    function addImageCounter() {
        const counter = document.createElement('div');
        counter.id = 'imageCounter';
        counter.style.cssText = `
            position: absolute;
            top: 20px;
            left: 50%;
            transform: translateX(-50%);
            color: white;
            background-color: rgba(0, 0, 0, 0.7);
            padding: 8px 16px;
            border-radius: 20px;
            font-size: 14px;
            font-weight: 500;
            z-index: 2001;
        `;
        lightbox.appendChild(counter);
        return counter;
    }

    const imageCounter = addImageCounter();

    function updateImageCounter() {
        imageCounter.textContent = `${currentImageIndex + 1} / ${images.length}`;
    }

    // Update counter when image changes
    const originalUpdateLightboxImage = updateLightboxImage;
    updateLightboxImage = function(index) {
        originalUpdateLightboxImage(index);
        updateImageCounter();
    };

    // ===================================
    // Gallery Category Filter (Optional)
    // ===================================
    const galleryFilterButtons = document.querySelectorAll('[data-gallery-filter]');

    if (galleryFilterButtons.length > 0) {
        galleryFilterButtons.forEach(button => {
            button.addEventListener('click', function() {
                const filter = this.getAttribute('data-gallery-filter');

                galleryFilterButtons.forEach(btn => btn.classList.remove('active'));
                this.classList.add('active');

                galleryItems.forEach(item => {
                    const category = item.getAttribute('data-category');

                    if (filter === 'all' || category === filter) {
                        item.style.display = 'block';
                        setTimeout(() => {
                            item.style.opacity = '1';
                            item.style.transform = 'scale(1)';
                        }, 10);
                    } else {
                        item.style.opacity = '0';
                        item.style.transform = 'scale(0.9)';
                        setTimeout(() => {
                            item.style.display = 'none';
                        }, 300);
                    }
                });
            });
        });
    }

    // ===================================
    // Zoom Effect on Lightbox Image
    // ===================================
    let isZoomed = false;

    lightboxImage.addEventListener('click', function(e) {
        e.stopPropagation();

        if (!isZoomed) {
            this.style.transform = 'scale(1.5)';
            this.style.cursor = 'zoom-out';
            isZoomed = true;
        } else {
            this.style.transform = 'scale(1)';
            this.style.cursor = 'zoom-in';
            isZoomed = false;
        }
    });

    // Reset zoom when changing images
    const originalUpdateLightboxImageWithZoom = updateLightboxImage;
    updateLightboxImage = function(index) {
        isZoomed = false;
        lightboxImage.style.cursor = 'zoom-in';
        originalUpdateLightboxImageWithZoom(index);
    };

    // ===================================
    // Performance: IntersectionObserver for Gallery
    // ===================================
    const galleryObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.animation = 'fadeInScale 0.5s ease-out forwards';
                galleryObserver.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });

    galleryItems.forEach(item => galleryObserver.observe(item));

    // Add animation styles
    const style = document.createElement('style');
    style.textContent = `
        @keyframes fadeInScale {
            from {
                opacity: 0;
                transform: scale(0.9);
            }
            to {
                opacity: 1;
                transform: scale(1);
            }
        }
    `;
    document.head.appendChild(style);

    // ===================================
    // Accessibility Improvements
    // ===================================

    // Add ARIA labels
    galleryItems.forEach((item, index) => {
        item.setAttribute('role', 'button');
        item.setAttribute('aria-label', `View image ${index + 1} of ${images.length}`);
        item.setAttribute('tabindex', '0');

        // Keyboard access
        item.addEventListener('keydown', function(e) {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                currentImageIndex = index;
                openLightbox(currentImageIndex);
            }
        });
    });

    // Lightbox controls ARIA
    lightboxClose.setAttribute('aria-label', 'Close lightbox');
    lightboxPrev.setAttribute('aria-label', 'Previous image');
    lightboxNext.setAttribute('aria-label', 'Next image');

    console.log('🖼️ Gallery initialized with', images.length, 'images');
});
