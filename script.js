// === CONFIG ===
const TARGET_DATE = new Date('2027-06-10T00:00:00');

// Add your photo filenames here (inside the fotos/ folder)
const PHOTOS = [
    'fotos/WhatsApp Image 2026-12-08 at 14.11.21 (1).jpeg',
    'fotos/WhatsApp Image 2026-12-08 at 14.11.21 (2).jpeg',
    'fotos/WhatsApp Image 2026-12-08 at 14.11.21 (3).jpeg',
    'fotos/WhatsApp Image 2026-12-08 at 14.11.21.jpeg',
    'fotos/WhatsApp Image 2026-12-08 at 14.11.22 (1).jpeg',
    'fotos/WhatsApp Image 2026-12-08 at 14.11.22 (2).jpeg',
    'fotos/WhatsApp Image 2026-12-08 at 14.11.22 (3).jpeg',
    'fotos/WhatsApp Image 2026-12-08 at 14.11.22 (4).jpeg',
    'fotos/WhatsApp Image 2026-12-08 at 14.11.22 (5).jpeg',
    'fotos/WhatsApp Image 2026-12-08 at 14.11.22 (6).jpeg',
    'fotos/WhatsApp Image 2026-12-08 at 14.11.22 (7).jpeg',
    'fotos/WhatsApp Image 2026-12-08 at 14.11.22 (8).jpeg',
    'fotos/WhatsApp Image 2026-12-08 at 14.11.22.jpeg',
    'fotos/WhatsApp Image 2026-12-08 at 14.11.23 (1).jpeg',
    'fotos/WhatsApp Image 2026-12-08 at 14.11.23 (2).jpeg',
    'fotos/WhatsApp Image 2026-12-08 at 14.11.23 (3).jpeg',
    'fotos/WhatsApp Image 2026-12-08 at 14.11.23 (4).jpeg',
    'fotos/WhatsApp Image 2026-12-08 at 14.11.23 (5).jpeg',
    'fotos/WhatsApp Image 2026-12-08 at 14.11.23 (6).jpeg',
    'fotos/WhatsApp Image 2026-12-08 at 14.11.23.jpeg',
    'fotos/WhatsApp Image 2026-12-08 at 14.11.24 (1).jpeg',
    'fotos/WhatsApp Image 2026-12-08 at 14.11.24.jpeg',
    'fotos/WhatsApp Image 2026-12-08 at 14.13.17 (1).jpeg',
    'fotos/WhatsApp Image 2026-12-08 at 14.13.17.jpeg',
    'fotos/WhatsApp Image 2026-12-08 at 14.13.18 (1).jpeg',
    'fotos/WhatsApp Image 2026-12-08 at 14.13.18 (2).jpeg',
    'fotos/WhatsApp Image 2026-12-08 at 14.13.18.jpeg',
    'fotos/foto1.jpg',
    'fotos/foto10.jpg',
    'fotos/foto11.jpg',
    'fotos/foto12.jpg',
    'fotos/foto13.jpg',
    'fotos/foto14.jpg',
    'fotos/foto15.jpg',
    'fotos/foto16.jpg',
    'fotos/foto17.jpg',
    'fotos/foto18.jpg',
    'fotos/foto2.jpg',
    'fotos/foto3.jpg',
    'fotos/foto4.jpg',
    'fotos/foto5.jpg',
    'fotos/foto6.jpg',
    'fotos/foto7.jpg',
    'fotos/foto8.jpg',
    'fotos/foto9.jpg',
];

const SLIDE_INTERVAL = 3000; // ms between photos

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
let photoOrder = [];
let photoOrderPosition = 0;
let photosSeenThisRound = 1;
let slideTimer = null;
let beatSyncActive = false;
const MUSIC_BPM = 104;
const BEATS_PER_PHOTO = 4;

function shufflePhotos() {
    photoOrder = PHOTOS.map((_, index) => index);
    for (let index = photoOrder.length - 1; index > 0; index -= 1) {
        const randomIndex = Math.floor(Math.random() * (index + 1));
        [photoOrder[index], photoOrder[randomIndex]] = [photoOrder[randomIndex], photoOrder[index]];
    }

    // Avoid repeating the last photo when a new shuffled round begins.
    if (photoOrder.length > 1 && photoOrder[0] === currentPhoto) {
        [photoOrder[0], photoOrder[1]] = [photoOrder[1], photoOrder[0]];
    }
    photoOrderPosition = 0;
}

function advancePhoto() {
    if (PHOTOS.length < 2) return;

    photoOrderPosition += 1;
    if (photoOrderPosition >= photoOrder.length) {
        shufflePhotos();
        photosSeenThisRound = 0;
    }
    currentPhoto = photoOrder[photoOrderPosition];
    photosSeenThisRound += 1;

    const slides = document.querySelectorAll('#slideshow .slide');
    const currentSlide = activeSlide;
    const nextSlide = 1 - activeSlide;
    slides[nextSlide].style.backgroundImage = `url('${PHOTOS[currentPhoto]}')`;
    slides[currentSlide].classList.remove('active');
    slides[nextSlide].classList.add('active');
    activeSlide = nextSlide;

    const nextPhoto = photoOrder[(photoOrderPosition + 1) % photoOrder.length];
    const preloadImg = new Image();
    preloadImg.src = PHOTOS[nextPhoto];
    document.getElementById('photo-current').textContent = String(photosSeenThisRound);
}

function initSlideshow() {
    if (PHOTOS.length === 0) return;

    const slides = document.querySelectorAll('#slideshow .slide');
    document.getElementById('photo-total').textContent = PHOTOS.length;
    shufflePhotos();
    currentPhoto = photoOrder[photoOrderPosition];
    slides[0].style.backgroundImage = `url('${PHOTOS[currentPhoto]}')`;
    slides[0].classList.add('active');
    document.getElementById('photo-current').textContent = '1';

    if (PHOTOS.length > 1) {
        // Keep the slideshow moving if music is paused or unavailable.
        slideTimer = setInterval(() => {
            const audio = document.getElementById('bg-music');
            if (audio.paused || !beatSyncActive) advancePhoto();
        }, SLIDE_INTERVAL);
    }
}

// === AUDIO ===
function initAudio() {
    const btn = document.getElementById('audio-btn');
    const audio = document.getElementById('bg-music');
    const iconMuted = document.getElementById('icon-muted');
    const iconPlaying = document.getElementById('icon-playing');
    let beatSyncTimer = null;
    let lastPhotoBar = -1;
    const secondsPerPhoto = (60 / MUSIC_BPM) * BEATS_PER_PHOTO;

    function startBeatSync() {
        if (beatSyncTimer) clearInterval(beatSyncTimer);
        let previousAudioTime = audio.currentTime;
        lastPhotoBar = Math.floor(previousAudioTime / secondsPerPhoto);
        beatSyncActive = true;

        // Follow the audio element's clock without rerouting its sound output.
        beatSyncTimer = setInterval(() => {
            if (audio.paused || audio.ended) return;
            const currentTime = audio.currentTime;
            const currentBar = Math.floor(currentTime / secondsPerPhoto);

            // The track loops; re-anchor the photo sequence when playback returns to its start.
            if (currentTime < previousAudioTime - 0.5) lastPhotoBar = -1;
            if (currentBar > lastPhotoBar) {
                lastPhotoBar = currentBar;
                advancePhoto();
            }
            previousAudioTime = currentTime;
        }, 80);
    }

    function stopBeatSync() {
        if (beatSyncTimer) clearInterval(beatSyncTimer);
        beatSyncTimer = null;
        beatSyncActive = false;
    }

    btn.addEventListener('click', () => {
        if (audio.paused) {
            audio.play().then(startBeatSync).catch(() => {
                stopBeatSync();
                btn.classList.remove('playing');
                iconMuted.style.display = 'block';
                iconPlaying.style.display = 'none';
            });
            btn.classList.add('playing');
            iconMuted.style.display = 'none';
            iconPlaying.style.display = 'block';
        } else {
            audio.pause();
            stopBeatSync();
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


