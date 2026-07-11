/* ============================================================
   LIEBES-WEBSITE – SCRIPT.JS
   ============================================================ */

// ⚡ EINSTELLUNGEN – HIER ANPASSEN
// ✏️ EUER BEZIEHUNGS-DATUM (Format: 'JJJJ-MM-TT')
const BEZIEHUNGS_DATUM = '2026-02-22';

// ✏️ Wie viele Sterne im Hintergrund?
const ANZAHL_STERNE = 120;

// ✏️ Wie oft ein neues Herz erscheint (in ms)
const HERZ_INTERVALL = 1000;

// ===== LOADER =====
window.addEventListener('load', () => {
    setTimeout(() => {
        document.getElementById('loader').classList.add('hidden');
    }, 1800);
});

// ===== STERNE =====
const starsContainer = document.getElementById('stars');
for (let i = 0; i < ANZAHL_STERNE; i++) {
    const star = document.createElement('div');
    star.classList.add('star');
    star.style.left = Math.random() * 100 + '%';
    star.style.top = Math.random() * 100 + '%';
    star.style.setProperty('--duration', (Math.random() * 3 + 2) + 's');
    star.style.setProperty('--delay', Math.random() * 3 + 's');
    starsContainer.appendChild(star);
}

// ===== SCHWEBENDE HERZEN =====
const heartsContainer = document.getElementById('heartsContainer');
const heartEmojis = ['❤️', '💕', '💖', '💗', '💓', '💝', '💘', '🥰', '✨', '🌹'];

function createFloatingHeart() {
    const heart = document.createElement('div');
    heart.classList.add('floating-heart');
    heart.textContent = heartEmojis[Math.floor(Math.random() * heartEmojis.length)];
    heart.style.left = Math.random() * 100 + '%';
    heart.style.fontSize = (Math.random() * 18 + 12) + 'px';
    heart.style.animationDuration = (Math.random() * 10 + 8) + 's';
    heartsContainer.appendChild(heart);
    setTimeout(() => heart.remove(), 20000);
}

setInterval(createFloatingHeart, HERZ_INTERVALL);
for (let i = 0; i < 8; i++) setTimeout(createFloatingHeart, i * 400);

const editableSelectors = [
    '.hero-title',
    '.hero-subtitle',
    '.hero-name',
    '#letter h3',
    '#letter p',
    '.signature',
    '.section-title',
    '.reason-card h3',
    '.reason-card p',
    '.timeline-content h3',
    '.timeline-content p',
    '.gallery-overlay .overlay-text',
    '.footer-text',
    '.footer-name',
    '.heart-button-text',
    '.heart-counter'
].join(',');

const editableElements = Array.from(document.querySelectorAll(editableSelectors));
const settingsToggle = document.getElementById('settingsToggle');
const settingsClose = document.getElementById('settingsClose');
const settingsPanel = document.getElementById('settingsPanel');
const editModeToggle = document.getElementById('editModeToggle');

function setEditMode(enabled) {
    editableElements.forEach((el) => {
        el.contentEditable = enabled ? 'true' : 'false';
        el.classList.toggle('editable-active', enabled);
        if (enabled) {
            el.addEventListener('blur', saveEditableContent);
        } else {
            el.removeEventListener('blur', saveEditableContent);
        }
    });
    document.body.classList.toggle('edit-mode', enabled);
}

function getEditableKey(element) {
    if (!element.dataset.editKey) {
        element.dataset.editKey = `editable-${editableElements.indexOf(element)}`;
    }
    return element.dataset.editKey;
}

function saveEditableContent(event) {
    const el = event.target;
    const key = getEditableKey(el);
    localStorage.setItem(key, el.innerHTML);
}

function loadEditableContent() {
    editableElements.forEach((el) => {
        const key = getEditableKey(el);
        const saved = localStorage.getItem(key);
        if (saved !== null) {
            el.innerHTML = saved;
        }
    });
}

settingsToggle.addEventListener('click', () => {
    settingsPanel.classList.toggle('active');
});

settingsClose.addEventListener('click', () => {
    settingsPanel.classList.remove('active');
});

editModeToggle.addEventListener('change', (event) => {
    setEditMode(event.target.checked);
});

document.addEventListener('click', (event) => {
    if (!settingsPanel.contains(event.target) && !settingsToggle.contains(event.target)) {
        settingsPanel.classList.remove('active');
    }
});

loadEditableContent();

// ===== CURSOR TRAIL (nur Desktop) =====
const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);

if (!isMobile) {
    document.addEventListener('mousemove', (e) => {
        const trail = document.createElement('div');
        trail.classList.add('cursor-trail');
        trail.style.left = e.clientX + 'px';
        trail.style.top = e.clientY + 'px';
        document.body.appendChild(trail);
        setTimeout(() => trail.remove(), 800);

        const x = (e.clientX / window.innerWidth - 0.5) * 2;
        const y = (e.clientY / window.innerHeight - 0.5) * 2;
        document.querySelectorAll('.orb').forEach((orb, i) => {
            const speed = (i + 1) * 12;
            orb.style.transform = `translate(${x * speed}px, ${y * speed}px)`;
        });
    });
}

// ===== SCROLL REVEAL =====
const revealElements = document.querySelectorAll('.reveal');
const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            const delay = entry.target.getAttribute('data-delay') || 0;
            setTimeout(() => {
                entry.target.classList.add('active');
            }, delay * 120);
            revealObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.1 });

revealElements.forEach(el => revealObserver.observe(el));

// ===== NAVBAR SCROLL =====
const navbar = document.getElementById('navbar');
const backToTop = document.getElementById('backToTop');

window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 50);
    backToTop.classList.toggle('visible', window.scrollY > 500);
});

// ===== HAMBURGER MENÜ =====
function toggleMenu() {
    const hamburger = document.getElementById('hamburger');
    const navLinks = document.getElementById('navLinks');
    const overlay = document.getElementById('mobileOverlay');

    hamburger.classList.toggle('active');
    navLinks.classList.toggle('active');
    overlay.classList.toggle('active');
    document.body.style.overflow = navLinks.classList.contains('active') ? 'hidden' : '';
}

function closeMenu() {
    const hamburger = document.getElementById('hamburger');
    const navLinks = document.getElementById('navLinks');
    const overlay = document.getElementById('mobileOverlay');

    hamburger.classList.remove('active');
    navLinks.classList.remove('active');
    overlay.classList.remove('active');
    document.body.style.overflow = '';
}

// ===== SMOOTH SCROLL =====
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const target = document.querySelector(link.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth' });
        }
    });
});

// ===== BEZIEHUNGS-COUNTER =====
const startDate = new Date(BEZIEHUNGS_DATUM + 'T18:00:00');

function updateCounter() {
    const now = new Date();
    const diff = now - startDate;

    if (diff < 0) return;

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((diff % (1000 * 60)) / 1000);

    document.getElementById('days').textContent = days;
    document.getElementById('hours').textContent = hours;
    document.getElementById('minutes').textContent = minutes;
    document.getElementById('seconds').textContent = seconds;

    const totalKisses = document.getElementById('totalKisses');
    if (totalKisses) {
        totalKisses.textContent = (days * 10).toLocaleString('de-DE');
    }
}

setInterval(updateCounter, 1000);
updateCounter();

// ===== HERZ BUTTON EXPLOSION =====
let clickCount = Number(localStorage.getItem('heartClickCount') || '0');
const heartCountLabel = document.getElementById('clickCount');
heartCountLabel.textContent = clickCount;

document.getElementById('heartBtn').addEventListener('click', (e) => {
    clickCount++;
    heartCountLabel.textContent = clickCount;
    localStorage.setItem('heartClickCount', clickCount);

    const rect = e.target.getBoundingClientRect();
    const x = rect.left + rect.width / 2;
    const y = rect.top + rect.height / 2;

    const count = isMobile ? 12 : 20;

    for (let i = 0; i < count; i++) {
        const heart = document.createElement('div');
        heart.classList.add('explosion-heart');
        heart.textContent = heartEmojis[Math.floor(Math.random() * heartEmojis.length)];
        heart.style.left = x + 'px';
        heart.style.top = y + 'px';
        heart.style.fontSize = (Math.random() * 20 + 14) + 'px';

        const angle = (Math.PI * 2 * i) / count;
        const distance = Math.random() * 180 + 80;
        heart.style.setProperty('--x', Math.cos(angle) * distance + 'px');
        heart.style.setProperty('--y', Math.sin(angle) * distance + 'px');

        document.body.appendChild(heart);
        setTimeout(() => heart.remove(), 1000);
    }

    if (navigator.vibrate) {
        navigator.vibrate(50);
    }
});

// ===== GEHEIME NACHRICHT =====
const secretNote = document.getElementById('secretNote');
const footerHearts = document.querySelector('.footer-hearts');
let secretClickCount = 0;
const SECRET_CLICK_THRESHOLD = 7;

let secretTimeout;

function showSecretNote() {
    if (!secretNote) return;
    secretNote.classList.add('active');
    clearTimeout(secretTimeout);
    secretTimeout = setTimeout(() => secretNote.classList.remove('active'), 15000);
}

if (footerHearts && secretNote) {
    footerHearts.addEventListener('click', () => {
        secretClickCount++;
        if (secretClickCount >= SECRET_CLICK_THRESHOLD) {
            secretNote.classList.add('active');
            secretClickCount = 0;
            clearTimeout(secretTimeout);
            secretTimeout = setTimeout(() => secretNote.classList.remove('active'), 15000);
        }
    });
}

const secretTrigger = document.getElementById('secretTrigger');
if (secretTrigger && secretNote) {
    secretTrigger.addEventListener('click', (event) => {
        event.stopPropagation();
        showSecretNote();
    });
}

if (secretNote) {
    document.addEventListener('click', (event) => {
        if (!secretNote.classList.contains('active')) return;
        if (event.target.closest('#secretNote') || event.target.closest('#secretTrigger')) return;
        secretNote.classList.remove('active');
        clearTimeout(secretTimeout);
    });
}

// ===== GALERIE FILTER =====
function filterGallery(type, event) {
    const items = document.querySelectorAll('.gallery-item');
    const buttons = document.querySelectorAll('.filter-btn');

    buttons.forEach(btn => btn.classList.remove('active'));
    if (event && event.currentTarget) {
        event.currentTarget.classList.add('active');
    }

    items.forEach(item => {
        if (type === 'all' || item.getAttribute('data-type') === type) {
            item.classList.remove('hidden');
        } else {
            item.classList.add('hidden');
        }
    });
}

// ===== GALERIE LIGHTBOX =====
let currentLightboxIndex = 0;
let lightboxItems = [];

document.querySelectorAll('.gallery-item').forEach((item, index) => {
    item.addEventListener('click', () => {
        lightboxItems = [...document.querySelectorAll('.gallery-item:not(.hidden)')];
        currentLightboxIndex = lightboxItems.indexOf(item);
        openLightbox();
    });
});

function openLightbox() {
    const lightbox = document.getElementById('lightbox');
    const content = document.getElementById('lightboxContent');
    const caption = document.getElementById('lightboxCaption');

    const item = lightboxItems[currentLightboxIndex];
    const img = item.querySelector('img');
    const video = item.querySelector('video');
    const overlayText = item.querySelector('.overlay-text');

    content.innerHTML = '';

    if (video && video.style.display !== 'none') {
        const v = document.createElement('video');
        const source = video.querySelector('source');
        v.src = video.currentSrc || (source ? source.src : '') || video.src;
        v.controls = true;
        v.autoplay = true;
        v.playsInline = true;
        v.muted = true;
        content.appendChild(v);
    } else if (img && img.style.display !== 'none') {
        const i = document.createElement('img');
        i.src = img.src;
        i.alt = img.alt;
        content.appendChild(i);
    }

    caption.textContent = overlayText ? overlayText.textContent : '';
    lightbox.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeLightbox() {
    document.getElementById('lightbox').classList.remove('active');
    document.body.style.overflow = '';
    const video = document.querySelector('#lightboxContent video');
    if (video) video.pause();
}

function navigateLightbox(direction) {
    currentLightboxIndex += direction;
    if (currentLightboxIndex < 0) currentLightboxIndex = lightboxItems.length - 1;
    if (currentLightboxIndex >= lightboxItems.length) currentLightboxIndex = 0;
    openLightbox();
}

document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') navigateLightbox(-1);
    if (e.key === 'ArrowRight') navigateLightbox(1);
});

let touchStartX = 0;
document.getElementById('lightbox').addEventListener('touchstart', (e) => {
    touchStartX = e.changedTouches[0].screenX;
}, { passive: true });

document.getElementById('lightbox').addEventListener('touchend', (e) => {
    const diff = e.changedTouches[0].screenX - touchStartX;
    if (Math.abs(diff) > 60) {
        navigateLightbox(diff > 0 ? -1 : 1);
    }
}, { passive: true });

// ===== VIDEO GALLERY LOADING =====
document.querySelectorAll('.gallery-item.video-item').forEach(item => {
    const video = item.querySelector('video');
    const placeholder = item.querySelector('.gallery-placeholder');
    if (!video || !placeholder) return;

    const showVideo = () => {
        placeholder.style.display = 'none';
        video.style.display = 'block';
    };

    const showPlaceholder = () => {
        video.style.display = 'none';
        placeholder.style.display = 'flex';
    };

    video.addEventListener('loadedmetadata', showVideo);
    video.addEventListener('loadeddata', showVideo);
    video.addEventListener('error', showPlaceholder);

    if (video.readyState > 0) {
        showVideo();
    }
});

// ===== VIDEO HOVER PLAY =====
document.querySelectorAll('.video-item').forEach(item => {
    const video = item.querySelector('video');
    if (!video) return;

    item.addEventListener('mouseenter', () => {
        video.play().catch(() => {});
    });

    item.addEventListener('mouseleave', () => {
        video.pause();
        video.currentTime = 0;
    });
});

const loveMessages = [
    'Heute denke ich an dein Lächeln, das meinen Tag heller macht.',
    'Du bist mein Lieblingsmensch und mein schönster Zufluchtsort.',
    'Bei dir komme ich endlich zur Ruhe, auch wenn alles sonst chaotisch ist.',
    'Deine Nähe macht jede Stunde wertvoller – danke, dass es dich gibt.',
    'Du bist mein größtes Glück und mein liebster Gedanke.',
    'Mit dir fühlt sich Zuhause immer warm und sicher an.'
];

function getRandomLoveMessage() {
    return loveMessages[Math.floor(Math.random() * loveMessages.length)];
}

const loveMessageText = document.getElementById('loveMessageText');
const newLoveMessageBtn = document.getElementById('newLoveMessageBtn');
const quizNextButtons = document.querySelectorAll('.quiz-next-btn');

function setRandomLoveMessage() {
    if (!loveMessageText) return;
    loveMessageText.textContent = getRandomLoveMessage();
}

if (newLoveMessageBtn) {
    newLoveMessageBtn.addEventListener('click', setRandomLoveMessage);
}

setRandomLoveMessage();

function showQuizPage(index) {
    document.querySelectorAll('.quiz-page').forEach((page) => {
        page.classList.toggle('active', Number(page.dataset.page) === index);
    });
}

function triggerHeartRain() {
    const count = 60;
    for (let i = 0; i < count; i++) {
        setTimeout(() => createFloatingHeart(), i * 120);
    }
}

function resetQuiz() {
    showQuizPage(0);
    document.querySelectorAll('.quiz-result').forEach((box) => {
        box.textContent = '';
        box.style.color = '';
        box.style.background = '';
        box.style.border = '';
    });
    document.querySelectorAll('.quiz-question input[type="radio"]').forEach((input) => {
        input.checked = false;
    });
}

const quizResetBtn = document.getElementById('quizResetBtn');
if (quizResetBtn) {
    quizResetBtn.addEventListener('click', resetQuiz);
}

quizNextButtons.forEach((button) => {
    button.addEventListener('click', (event) => {
        const page = event.currentTarget.closest('.quiz-page');
        if (!page) return;

        const questions = page.querySelectorAll('.quiz-question');
        const resultBox = page.querySelector('.quiz-result');
        let allCorrect = true;
        let anySelected = false;

        questions.forEach((question) => {
            const input = question.querySelector('input[type="radio"]:checked');
            const correctData = question.dataset.correct?.split('|') || [];

            if (!input) {
                allCorrect = false;
                return;
            }

            anySelected = true;
            if (!correctData.includes(input.value)) {
                allCorrect = false;
            }
        });

        if (!resultBox) return;

        if (!anySelected) {
            resultBox.textContent = 'Bitte beantworte alle drei Fragen, bevor du weitermachst.';
            resultBox.style.color = 'rgba(255, 255, 255, 0.9)';
            resultBox.style.background = 'rgba(255, 45, 117, 0.12)';
            resultBox.style.border = '1px solid rgba(255, 45, 117, 0.2)';
            return;
        }

        if (allCorrect) {
            resultBox.textContent = 'Perfekt! Du hast alle drei Fragen richtig beantwortet. Weiter zum nächsten Quiz.';
            resultBox.style.color = '#b8ffb8';
            resultBox.style.background = 'rgba(72, 145, 84, 0.18)';
            resultBox.style.border = '1px solid rgba(72, 145, 84, 0.35)';
        } else {
            resultBox.textContent = 'Einige Antworten sind noch nicht ganz richtig. Probier es gern noch einmal oder geh weiter, wenn du magst.';
            resultBox.style.color = '#ffd8d8';
            resultBox.style.background = 'rgba(255, 45, 117, 0.12)';
            resultBox.style.border = '1px solid rgba(255, 45, 117, 0.2)';
        }

        const currentIndex = Number(page.dataset.page);
        const nextIndex = Math.min(currentIndex + 1, 4);

        if (allCorrect && currentIndex === 4) {
            resultBox.textContent = 'Wow! Du hast das gesamte Quiz geschafft! ❤️';
            triggerHeartRain();
            return;
        }

        if (currentIndex < 4) {
            setTimeout(() => {
                showQuizPage(nextIndex);
            }, 700);
        }
    });
});

// ===== MUSIK =====
const bgMusic = document.getElementById('bgMusic');
const musicToggle = document.getElementById('musicToggle');
const musicBars = document.getElementById('musicBars');
let isMusicPlaying = false;

musicToggle.addEventListener('click', () => {
    isMusicPlaying = !isMusicPlaying;
    musicBars.classList.toggle('paused', !isMusicPlaying);

    if (isMusicPlaying) {
        bgMusic.currentTime = 0;
        bgMusic.play().catch(() => {
            console.log('🎵 Lege eine MP3 in: musik/unser-song.mp3');
            isMusicPlaying = false;
            musicBars.classList.add('paused');
        });
    } else {
        bgMusic.pause();
    }
});

// ===== TOUCH HERZEN (Handy) =====
if (isMobile) {
    document.addEventListener('touchstart', (e) => {
        if (e.target.closest('button, a, .gallery-item, .nav-links')) return;

        const touch = e.changedTouches[0];
        const heart = document.createElement('div');
        heart.classList.add('explosion-heart');
        heart.textContent = heartEmojis[Math.floor(Math.random() * heartEmojis.length)];
        heart.style.left = touch.clientX + 'px';
        heart.style.top = touch.clientY + 'px';
        heart.style.fontSize = '1.5rem';
        heart.style.setProperty('--x', (Math.random() - 0.5) * 100 + 'px');
        heart.style.setProperty('--y', -100 - Math.random() * 100 + 'px');
        document.body.appendChild(heart);
        setTimeout(() => heart.remove(), 1000);
    }, { passive: true });
}

// ===== CONSOLE EASTER EGG =====
console.log('%c❤️ Diese Website wurde mit Liebe für Emma gemacht! ❤️', 
    'font-size: 20px; color: #ff2d75; font-weight: bold;');
console.log('%cFür die beste Lady Babymaus der Welt! 🐭💕', 
    'font-size: 14px; color: #a855f7;');

// ===== PASSWORT-SCHUTZ =====
const PASSWORD_KEY = 'emmaAccessAllowed';
const PASSWORD_CODE = '22022026';
const passwordScreen = document.getElementById('passwordScreen');
const passwordInput = document.getElementById('passwordInput');
const passwordSubmit = document.getElementById('passwordSubmit');
const passwordError = document.getElementById('passwordError');

function lockPasswordScreen() {
    if (!passwordScreen) return;
    passwordScreen.style.display = 'flex';
    document.body.style.overflow = 'hidden';
    passwordInput?.focus();
}

function unlockPasswordScreen() {
    if (!passwordScreen) return;
    passwordScreen.style.display = 'none';
    document.body.style.overflow = '';
}

function validatePassword() {
    if (!passwordInput || !passwordError) return;
    const value = passwordInput.value.trim();
    if (value === PASSWORD_CODE) {
        localStorage.setItem(PASSWORD_KEY, 'true');
        passwordError.textContent = '';
        unlockPasswordScreen();
    } else {
        passwordError.textContent = 'Das Passwort ist falsch. Versuch es bitte nochmal.';
        passwordInput.classList.add('error');
        setTimeout(() => passwordInput.classList.remove('error'), 400);
        passwordInput.focus();
    }
}

function initPasswordProtection() {
    if (!passwordScreen || !passwordInput || !passwordSubmit) return;
    if (localStorage.getItem(PASSWORD_KEY) === 'true') {
        unlockPasswordScreen();
    } else {
        lockPasswordScreen();
    }

    passwordSubmit.addEventListener('click', validatePassword);
    passwordInput.addEventListener('keydown', (event) => {
        if (event.key === 'Enter') {
            validatePassword();
        }
    });
}

initPasswordProtection();
