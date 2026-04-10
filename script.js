// === CONFIG ===
const TARGET_DATE = new Date('2026-06-04T00:00:00');

// Add your photo filenames here (inside the fotos/ folder)
const PHOTOS = [
    'fotos/foto1.jpg',
    'fotos/foto2.jpg',
    'fotos/foto3.jpg',
    'fotos/foto4.jpg',
    'fotos/foto5.jpg',
    'fotos/foto6.jpg',
    'fotos/foto7.jpg',
    'fotos/foto8.jpg',
    'fotos/foto9.jpg',
    'fotos/foto10.jpg',
    'fotos/foto11.jpg',
    'fotos/foto12.jpg',
    'fotos/foto13.jpg',
    'fotos/foto14.jpg',
    'fotos/foto15.jpg',
    'fotos/foto16.jpg',
    'fotos/foto17.jpg',
    'fotos/foto18.jpg',
];

const SLIDE_INTERVAL = 5000; // ms between photos

// === COUNTDOWN ===
function updateCountdown() {
    const now = new Date();
    const diff = TARGET_DATE - now;

    if (diff <= 0) {
        document.querySelector('.countdown-container').classList.add('arrived');
        document.querySelector('.date-text').style.display = 'none';
        return;
    }

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((diff / (1000 * 60)) % 60);
    const seconds = Math.floor((diff / 1000) % 60);

    document.getElementById('days').textContent = String(days).padStart(2, '0');
    document.getElementById('hours').textContent = String(hours).padStart(2, '0');
    document.getElementById('minutes').textContent = String(minutes).padStart(2, '0');
    document.getElementById('seconds').textContent = String(seconds).padStart(2, '0');
}

// === SLIDESHOW ===
let currentPhoto = 0;
let activeSlide = 0;

function initSlideshow() {
    if (PHOTOS.length === 0) return;

    const slides = document.querySelectorAll('#slideshow .slide');
    document.getElementById('photo-total').textContent = PHOTOS.length;
    document.getElementById('photo-current').textContent = '1';

    // Load first photo
    slides[0].style.backgroundImage = `url('${PHOTOS[0]}')`;
    slides[0].classList.add('active');

    if (PHOTOS.length > 1) {
        // Preload next
        slides[1].style.backgroundImage = `url('${PHOTOS[1]}')`;

        setInterval(() => {
            currentPhoto = (currentPhoto + 1) % PHOTOS.length;
            const nextPhoto = (currentPhoto + 1) % PHOTOS.length;

            const currentSlide = activeSlide;
            const nextSlide = 1 - activeSlide;

            slides[nextSlide].style.backgroundImage = `url('${PHOTOS[currentPhoto]}')`;
            slides[currentSlide].classList.remove('active');
            slides[nextSlide].classList.add('active');

            activeSlide = nextSlide;

            // Preload the one after next
            const preloadImg = new Image();
            preloadImg.src = PHOTOS[nextPhoto];

            document.getElementById('photo-current').textContent = currentPhoto + 1;
        }, SLIDE_INTERVAL);
    }
}

// === AUDIO ===
function initAudio() {
    const btn = document.getElementById('audio-btn');
    const audio = document.getElementById('bg-music');
    const iconMuted = document.getElementById('icon-muted');
    const iconPlaying = document.getElementById('icon-playing');

    btn.addEventListener('click', () => {
        if (audio.paused) {
            audio.play();
            btn.classList.add('playing');
            iconMuted.style.display = 'none';
            iconPlaying.style.display = 'block';
        } else {
            audio.pause();
            btn.classList.remove('playing');
            iconMuted.style.display = 'block';
            iconPlaying.style.display = 'none';
        }
    });
}

// === INIT ===
updateCountdown();
setInterval(updateCountdown, 1000);
initSlideshow();
initAudio();
