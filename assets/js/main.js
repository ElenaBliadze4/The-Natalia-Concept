const WHATSAPP_NUMBER = '995568040736';

// Gallery Carousel Logic
let currentGallerySlide = 0;
const totalGallerySlides = 2;

function updateGalleryCarousel() {
    const track = document.getElementById('gallery-track');
    if (!track) return;
    track.style.transform = `translateX(-${currentGallerySlide * 100}%)`;

    for (let i = 0; i < totalGallerySlides; i++) {
        const dot = document.getElementById(`gallery-dot-${i}`);
        if (!dot) continue;
        if (i === currentGallerySlide) {
            dot.classList.remove('w-2.5', 'bg-white/20');
            dot.classList.add('w-8', 'bg-[#ebdcc5]');
        } else {
            dot.classList.remove('w-8', 'bg-[#ebdcc5]');
            dot.classList.add('w-2.5', 'bg-white/20');
        }
    }
}

function nextGallerySlide() {
    currentGallerySlide = (currentGallerySlide + 1) % totalGallerySlides;
    updateGalleryCarousel();
}

function prevGallerySlide() {
    currentGallerySlide = (currentGallerySlide - 1 + totalGallerySlides) % totalGallerySlides;
    updateGalleryCarousel();
}

function goToGallerySlide(index) {
    currentGallerySlide = Math.max(0, Math.min(index, totalGallerySlides - 1));
    updateGalleryCarousel();
}

(function initGallerySwipe() {
    const carousel = document.getElementById('gallery-carousel');
    if (!carousel) return;
    let startX = 0;

    carousel.addEventListener('touchstart', (e) => {
        startX = e.touches[0].clientX;
    }, { passive: true });

    carousel.addEventListener('touchend', (e) => {
        const diffX = startX - e.changedTouches[0].clientX;
        if (Math.abs(diffX) > 50) {
            if (diffX > 0) {
                nextGallerySlide();
            } else {
                prevGallerySlide();
            }
        }
    }, { passive: true });
})();

// Gallery Videos: autoplay muted when reaching carousel, unmute on click
(function initGalleryVideos() {
    const gallerySection = document.getElementById('gallery');
    const videos = document.querySelectorAll('#gallery video.gallery-video');
    if (!gallerySection || !videos.length) return;

    function playMutedVideos() {
        videos.forEach((video) => {
            video.muted = true;
            const playPromise = video.play();
            if (playPromise && typeof playPromise.catch === 'function') {
                playPromise.catch(() => {});
            }
        });
    }

    function pauseAllVideos() {
        videos.forEach((video) => {
            video.pause();
        });
    }

    if ('IntersectionObserver' in window) {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        playMutedVideos();
                    } else {
                        pauseAllVideos();
                    }
                });
            },
            { threshold: 0.25 }
        );
        observer.observe(gallerySection);
    } else {
        playMutedVideos();
    }

    videos.forEach((video) => {
        video.addEventListener('click', (e) => {
            e.stopPropagation();

            if (video.muted) {
                videos.forEach((other) => {
                    if (other !== video) {
                        other.muted = true;
                    }
                });
                video.muted = false;
                video.play().catch(() => {});
                return;
            }

            if (video.paused) {
                video.play().catch(() => {});
            } else {
                video.pause();
            }
        });
    });
})();

// Secondary Light Theme Switcher (Dark is primary by default)
function applyTheme(theme) {
    const isLight = theme === 'light';
    document.body.classList.toggle('theme-light', isLight);
    localStorage.setItem('site_theme', isLight ? 'light' : 'dark');

    document.querySelectorAll('.site-logo').forEach((img) => {
        const darkSrc = img.getAttribute('data-dark-src');
        const lightSrc = img.getAttribute('data-light-src');
        if (isLight && lightSrc) {
            img.src = lightSrc;
        } else if (!isLight && darkSrc) {
            img.src = darkSrc;
        }
    });

    const icon = document.getElementById('theme-icon');
    if (icon) {
        icon.className = isLight ? 'fas fa-moon text-xs' : 'fas fa-sun text-xs';
    }
}

function toggleTheme() {
    const current = localStorage.getItem('site_theme') || 'dark';
    applyTheme(current === 'dark' ? 'light' : 'dark');
}

document.addEventListener('DOMContentLoaded', () => {
    const savedTheme = localStorage.getItem('site_theme') || 'dark';
    applyTheme(savedTheme);
});

// Modals helpers
const MODAL_IDS = ['stylistModal', 'menuModal', 'servicesModal', 'productsModal'];

function openModal(modalId) {
    const modal = document.getElementById(modalId);
    if (!modal) return;
    modal.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
}

function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    if (!modal) return;
    modal.classList.add('hidden');
    document.body.style.overflow = 'auto';
}

function openStylistModal() {
    openModal('stylistModal');
}

function closeStylistModal() {
    closeModal('stylistModal');
}

function openMenuModal() {
    openModal('menuModal');
}

function closeMenuModal() {
    closeModal('menuModal');
}

function openServicesModal() {
    openModal('servicesModal');
}

function closeServicesModal() {
    closeModal('servicesModal');
}

function openProductsModal() {
    openModal('productsModal');
}

function closeProductsModal() {
    closeModal('productsModal');
}

document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        MODAL_IDS.forEach((id) => {
            const modal = document.getElementById(id);
            if (modal && !modal.classList.contains('hidden')) {
                closeModal(id);
            }
        });
    }
});

MODAL_IDS.forEach((id) => {
    const modal = document.getElementById(id);
    if (!modal) return;
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            closeModal(id);
        }
    });
});

function toggleMobileMenu() {
    const menu = document.getElementById('mobile-menu');
    if (menu) {
        menu.classList.toggle('hidden');
    }
}

function handleFormSubmit(e) {
    e.preventDefault();
    const form = e.target;
    const name = form.querySelector('input[type="text"]').value.trim();
    const phone = form.querySelector('input[type="tel"]').value.trim();
    const serviceSelect = form.querySelector('select');
    const serviceText = serviceSelect.options[serviceSelect.selectedIndex]?.textContent.trim() || serviceSelect.value;
    const msg = form.querySelector('textarea').value.trim();

    const whatsappText =
        `Hello! I would like to book a visit at The Natalia Concept.\n\n` +
        `Name: ${name}\n` +
        `Phone: ${phone}\n` +
        `Service: ${serviceText}\n` +
        `Notes: ${msg || '-'}`;

    const successBox = document.getElementById('formSuccess');
    if (successBox) {
        successBox.classList.remove('hidden');
    }

    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(whatsappText)}`;
    setTimeout(() => {
        window.open(url, '_blank', 'noopener,noreferrer');
    }, 600);
}