// Данные 8 пользователей, их аватары, превью, соцсети и информация
const usersData = {
    user1: {
        name: 'Adaman',
        avatar: 'images/icons/Creator_1.jpg',
        background: 'images/backgrounds/Creator_1_background.jpg',
        previews: [
            'images/art/mini/Creator_1_art_1mini.jpg',
            'images/art/mini/Creator_1_art_2mini.jpg',
            'images/art/mini/Creator_1_art_3mini.jpg'
        ],
        info: 'Привет! Я Adaman, Начинающий художник.\n\nЛюблю в основном рисовать скетчи или простенькие картинки для практики в светотени, перспективу и пропорции.\n\nПо вопросам артов и коллабораций пишите в соцсети.',
        socials: [
            { label: 'X', url: 'https://x.com/Adaman_anime', icon: 'images/icons/x_icon.jpg' },
            { label: 'TG', url: 'https://t.me/adamanhalupa', icon: 'images/icons/tg_icon.jpg' },
            { label: 'Tumblr', url: 'https://www.tumblr.com/adamanka', icon: 'images/icons/tm_icon.jpg' }
        ],
        works: [
            {
                thumb: 'images/art/mini/Creator_1_art_1mini.jpg',
                full: 'images/art/full/Creator_1_art_1full.jpg'
            },
            {
                thumb: 'images/art/mini/Creator_1_art_2mini.jpg',
                full: 'images/art/full/Creator_1_art_2full.jpg'
            },
            {
                thumb: 'images/art/mini/Creator_1_art_3mini.jpg',
                full: 'images/art/full/Creator_1_art_3full.jpg'
            }
        ]
    },
    user2: {
        name: 'Художник 2',
        avatar: 'images/icons/Creator_2.jpg',
        background: '#9966CC',
        previews: [
            'images/art/mini/Creator_5_art_1mini.jpg',
            'images/art/mini/Creator_5_art_2mini.jpg',
            'images/art/mini/Creator_5_art_3mini.jpg'
        ],
        info: 'Тёмная эстетика, мистика и контрастные цвета.\n\nРисую иллюстрации к авторским историям и комиксам. Открыт(а) к заказам.',
        socials: [
            { label: 'VK', url: '', icon: 'images/icons/wk_icon.jpg' },
            { label: 'TG', url: '', icon: 'images/icons/tg_icon.jpg' }
        ],
        works: [
            {
                thumb: 'images/art/mini/Creator_5_art_1mini.jpg',
                full: 'images/art/full/Creator_5_art_1full.jpg'
            },
            {
                thumb: 'images/art/mini/Creator_5_art_2mini.jpg',
                full: 'images/art/full/Creator_5_art_2full.jpg'
            },
            {
                thumb: 'images/art/mini/Creator_5_art_3mini.jpg',
                full: 'images/art/full/Creator_5_art_3full.jpg'
            },
            {
                thumb: 'images/art/mini/Creator_5_art_4mini.jpg',
                full: 'images/art/full/Creator_5_art_4full.jpg'
            },
            {
                thumb: 'images/art/mini/Creator_5_art_5mini.jpg',
                full: 'images/art/full/Creator_5_art_5full.jpg'
            }
        ]
    },
    user3: {
        name: 'Void',
        avatar: 'images/icons/Creator_3.jpg',
        background: '#9966CC',
        previews: [
            'images/art/mini/Creator_5_art_1mini.jpg',
            'images/art/mini/Creator_5_art_2mini.jpg',
            'images/art/mini/Creator_5_art_3mini.jpg'
        ],
        info: 'Персонажи с загадочным взглядом и светлыми волосами.\n\nВ свободное время экспериментирую с цветом и светом.',
        socials: [
            { label: 'TG', url: '', icon: 'images/icons/tg_icon.jpg' },
            { label: 'Tumblr', url: '', icon: 'images/icons/tm_icon.jpg' }
        ],
        works: [
            {
                thumb: 'images/art/mini/Creator_5_art_1mini.jpg',
                full: 'images/art/full/Creator_5_art_1full.jpg'
            },
            {
                thumb: 'images/art/mini/Creator_5_art_2mini.jpg',
                full: 'images/art/full/Creator_5_art_2full.jpg'
            },
            {
                thumb: 'images/art/mini/Creator_5_art_3mini.jpg',
                full: 'images/art/full/Creator_5_art_3full.jpg'
            },
            {
                thumb: 'images/art/mini/Creator_5_art_4mini.jpg',
                full: 'images/art/full/Creator_5_art_4full.jpg'
            },
            {
                thumb: 'images/art/mini/Creator_5_art_5mini.jpg',
                full: 'images/art/full/Creator_5_art_5full.jpg'
            }
        ]
    },
    user4: {
        name: 'M4wer',
        avatar: 'images/icons/Creator_4.jpg',
        background: '#9966CC',
        previews: [
            'images/art/mini/Creator_5_art_1mini.jpg',
            'images/art/mini/Creator_5_art_2mini.jpg',
            'images/art/mini/Creator_5_art_3mini.jpg'
        ],
        info: 'Динамичные скетчи, красные акценты и характерные персонажи.\n\nРаботы регулярно обновляются.',
        socials: [
            { label: 'VK', url: '', icon: 'images/icons/wk_icon.jpg' },
            { label: 'TG', url: '', icon: 'images/icons/tg_icon.jpg' }
        ],
        works: [
            {
                thumb: 'images/art/mini/Creator_5_art_1mini.jpg',
                full: 'images/art/full/Creator_5_art_1full.jpg'
            },
            {
                thumb: 'images/art/mini/Creator_5_art_2mini.jpg',
                full: 'images/art/full/Creator_5_art_2full.jpg'
            },
            {
                thumb: 'images/art/mini/Creator_5_art_3mini.jpg',
                full: 'images/art/full/Creator_5_art_3full.jpg'
            },
            {
                thumb: 'images/art/mini/Creator_5_art_4mini.jpg',
                full: 'images/art/full/Creator_5_art_4full.jpg'
            },
            {
                thumb: 'images/art/mini/Creator_5_art_5mini.jpg',
                full: 'images/art/full/Creator_5_art_5full.jpg'
            }
        ]
    },
    user5: {
        name: 'DeersphereStudios',
        avatar: 'images/icons/Creator_5.jpg',
        background: 'images/backgrounds/Creator_5_background.png',
        previews: [
            'images/art/mini/Creator_5_art_1mini.jpg',
            'images/art/mini/Creator_5_art_2mini.jpg',
            'images/art/mini/Creator_5_art_3mini.jpg'
        ],
        info: 'DeersphereStudios — hiya im cheea! (they/them) | 25+ | currently working on Mushroom Oasis on itch.io 🍄❤️ this blog will mostly be doodles, quick updates and behind-the-scenes for ongoing projects!',
        socials: [
            { label: 'TG', url: '', icon: 'images/icons/tg_icon.jpg' },
            { label: 'Tumblr', url: 'https://deerspherestudios.tumblr.com', icon: 'images/icons/tm_icon.jpg' },
            { label: 'VK', url: '', icon: 'images/icons/wk_icon.jpg' }
        ],
        works: [
            {
                thumb: 'images/art/mini/Creator_5_art_1mini.jpg',
                full: 'images/art/full/Creator_5_art_1full.jpg'
            },
            {
                thumb: 'images/art/mini/Creator_5_art_2mini.jpg',
                full: 'images/art/full/Creator_5_art_2full.jpg'
            },
            {
                thumb: 'images/art/mini/Creator_5_art_3mini.jpg',
                full: 'images/art/full/Creator_5_art_3full.jpg'
            },
            {
                thumb: 'images/art/mini/Creator_5_art_4mini.jpg',
                full: 'images/art/full/Creator_5_art_4full.jpg'
            },
            {
                thumb: 'images/art/mini/Creator_5_art_5mini.jpg',
                full: 'images/art/full/Creator_5_art_5full.jpg'
            }
        ]
    },
    user6: {
        name: 'LunaArt',
        avatar: 'images/icons/Creator_6.jpg',
        background: '#9966CC',
        previews: [
            'images/art/mini/Creator_5_art_1mini.jpg',
            'images/art/mini/Creator_5_art_2mini.jpg',
            'images/art/mini/Creator_5_art_3mini.jpg'
        ],
        info: 'Нежные акварельные иллюстрации, звёзды и ночное небо.\n\nРисую обложки, постеры и открытки.',
        socials: [
            { label: 'TG', url: '', icon: 'images/icons/tg_icon.jpg' },
            { label: 'Tumblr', url: '', icon: 'images/icons/tm_icon.jpg' }
        ],
        works: [
            {
                thumb: 'images/art/mini/Creator_5_art_1mini.jpg',
                full: 'images/art/full/Creator_5_art_1full.jpg'
            },
            {
                thumb: 'images/art/mini/Creator_5_art_2mini.jpg',
                full: 'images/art/full/Creator_5_art_2full.jpg'
            },
            {
                thumb: 'images/art/mini/Creator_5_art_3mini.jpg',
                full: 'images/art/full/Creator_5_art_3full.jpg'
            },
            {
                thumb: 'images/art/mini/Creator_5_art_4mini.jpg',
                full: 'images/art/full/Creator_5_art_4full.jpg'
            },
            {
                thumb: 'images/art/mini/Creator_5_art_5mini.jpg',
                full: 'images/art/full/Creator_5_art_5full.jpg'
            }
        ]
    },
    user7: {
        name: 'Kaiman',
        avatar: 'images/icons/Creator_7.jpg',
        background: '#9966CC',
        previews: [
            'images/art/mini/Creator_5_art_1mini.jpg',
            'images/art/mini/Creator_5_art_2mini.jpg',
            'images/art/mini/Creator_5_art_3mini.jpg'
        ],
        info: 'Мрачный стиль, монстры и персонажи в духе тёмного фэнтези.\n\nЛюблю детализацию и работу с тенями.',
        socials: [
            { label: 'VK', url: '', icon: 'images/icons/wk_icon.jpg' },
            { label: 'Tumblr', url: '', icon: 'images/icons/tm_icon.jpg' }
        ],
        works: [
            {
                thumb: 'images/art/mini/Creator_5_art_1mini.jpg',
                full: 'images/art/full/Creator_5_art_1full.jpg'
            },
            {
                thumb: 'images/art/mini/Creator_5_art_3mini.jpg',
                full: 'images/art/full/Creator_5_art_3full.jpg'
            },
            {
                thumb: 'images/art/mini/Creator_5_art_4mini.jpg',
                full: 'images/art/full/Creator_5_art_4full.jpg'
            },
            {
                thumb: 'images/art/mini/Creator_5_art_5mini.jpg',
                full: 'images/art/full/Creator_5_art_5full.jpg'
            }
        ]
    },
    user8: {
        name: 'Shiro_Neko',
        avatar: 'images/icons/Creator_8.jpg',
        background: 'images/backgrounds/Creator_8_background.png',
        previews: [
            'images/art/mini/Creator_8_art_1mini.jpg',
            'images/art/mini/Creator_8_art_2mini.jpg',
            'images/art/mini/Creator_8_art_3mini.jpg'
        ],
        info: 'Милые чиби, коты и пастельные цвета.\n\nДелаю стикерпаки и аватарки на заказ.',
        socials: [
            { label: 'TG', url: '', icon: 'images/icons/tg_icon.jpg' },
            { label: 'VK', url: '', icon: 'images/icons/wk_icon.jpg' },
            { label: 'Tumblr', url: '', icon: 'images/icons/tm_icon.jpg' }
        ],
        works: [
            {
                thumb: 'images/art/mini/Creator_8_art_1mini.jpg',
                full: 'images/art/full/Creator_8_art_1full.jpg'
            },
            {
                thumb: 'images/art/mini/Creator_8_art_2mini.jpg',
                full: 'images/art/full/Creator_8_art_2full.jpg'
            },
            {
                thumb: 'images/art/mini/Creator_8_art_3mini.jpg',
                full: 'images/art/full/Creator_8_art_3full.jpg'
            }
        ]
    }
};

// DOM-элементы
const usersGrid = document.getElementById('usersGrid');
const usersScreen = document.getElementById('usersScreen');
const portfolioScreen = document.getElementById('portfolioScreen');
const backButton = document.getElementById('backButton');
const currentAvatar = document.getElementById('currentAvatar');
const currentName = document.getElementById('currentName');
const socialLinks = document.getElementById('socialLinks');
const portfolioGallery = document.getElementById('portfolioGallery');
const artistInfoContent = document.getElementById('artistInfoContent');
const imageModal = document.getElementById('imageModal');
const modalImage = document.getElementById('modalImage');
const modalCaption = document.getElementById('modalCaption');
const closeModal = document.getElementById('closeModal');
const prevImage = document.getElementById('prevImage');
const nextImage = document.getElementById('nextImage');
const toast = document.getElementById('toast');

// Состояние просмотра работ в модальном окне
let activeWorks = [];
let activeWorkIndex = 0;
let activeUserName = '';

// Всплывающее сообщение
let toastTimeout = null;
function showToast(message) {
    toast.textContent = message;
    toast.classList.add('show');
    clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => {
        toast.classList.remove('show');
    }, 2600);
}

// Fallback для аватара
function attachAvatarFallback(img, seed) {
    img.addEventListener('error', function handler() {
        img.removeEventListener('error', handler);
        img.src = `https://picsum.photos/seed/${encodeURIComponent(seed)}/200/200`;
    });
}

// Приведение работы к объекту { thumb, full }
function normalizeWork(work) {
    if (typeof work === 'string') {
        return { thumb: work, full: work };
    }
    return {
        thumb: work.thumb || work.full || '',
        full: work.full || work.thumb || ''
    };
}

// Отрисовка главного экрана с превью
function renderUsers() {
    usersGrid.innerHTML = '';

    Object.keys(usersData).forEach((userId, index) => {
        const user = usersData[userId];

        const card = document.createElement('div');
        card.className = 'user-card';
        card.dataset.user = userId;

        // Аватар
        const avatarDiv = document.createElement('div');
        avatarDiv.className = 'user-avatar';
        avatarDiv.title = `Открыть портфолио: ${user.name}`;
        const avatarImg = document.createElement('img');
        avatarImg.src = user.avatar;
        avatarImg.alt = user.name;
        attachAvatarFallback(avatarImg, user.name + '_' + index);
        avatarDiv.appendChild(avatarImg);
        avatarDiv.addEventListener('click', () => openPortfolio(userId));

        // Никнейм
        const nameSpan = document.createElement('span');
        nameSpan.className = 'user-name';
        nameSpan.textContent = user.name;
        nameSpan.addEventListener('click', () => openPortfolio(userId));

        // 3 превью рисунка под иконкой
        const previewsDiv = document.createElement('div');
        previewsDiv.className = 'user-previews';

        const previewList = (user.previews && user.previews.length)
            ? user.previews
            : (user.works || []).map(w => normalizeWork(w).thumb).slice(0, 3);

        previewList.slice(0, 3).forEach((previewUrl, idx) => {
            const previewItem = document.createElement('div');
            previewItem.className = 'user-preview-item';
            previewItem.title = `${user.name} — рисунок ${idx + 1}`;
            previewItem.innerHTML = `<img src="${previewUrl}" alt="Превью ${idx + 1}" loading="lazy" decoding="async">`;
            previewItem.addEventListener('click', () => openPortfolio(userId));
            previewsDiv.appendChild(previewItem);
        });

        card.appendChild(avatarDiv);
        card.appendChild(nameSpan);
        card.appendChild(previewsDiv);
        usersGrid.appendChild(card);
    });
}

// Проверка: строка является цветом
function isColorValue(value) {
    if (typeof value !== 'string') return false;
    const v = value.trim();
    return (
        /^#([0-9a-f]{3}|[0-9a-f]{6})$/i.test(v) ||
        /^rgba?\(/i.test(v) ||
        /^hsla?\(/i.test(v)
    );
}

// Применение индивидуального фона
function applyUserBackground(user) {
    // Сброс предыдущего фона
    portfolioScreen.classList.remove('custom-bg', 'bg-image', 'bg-color');
    portfolioScreen.style.removeProperty('--portfolio-bg');
    portfolioScreen.style.removeProperty('--portfolio-bg-color');

    if (!user.background) return;

    if (isColorValue(user.background)) {
        portfolioScreen.classList.add('custom-bg', 'bg-color');
        portfolioScreen.style.setProperty('--portfolio-bg-color', user.background);
        return;
    }

    // Картинка: включаем сразу, но проверяем, что файл существует
    portfolioScreen.classList.add('custom-bg', 'bg-image');
    portfolioScreen.style.setProperty('--portfolio-bg', `url("${user.background}")`);

    const testImg = new Image();
    testImg.onerror = () => {
        // Если картинка не найдена (404) — убираем кастомный фон
        portfolioScreen.classList.remove('custom-bg', 'bg-image');
        portfolioScreen.style.removeProperty('--portfolio-bg');
        console.warn('Фон пользователя не найден:', user.background);
    };
    testImg.src = user.background;
}

// Открытие страницы пользователя
function openPortfolio(userId) {
    const user = usersData[userId];
    if (!user) return;

    // Шапка: аватар и никнейм
    currentAvatar.src = user.avatar;
    currentAvatar.alt = user.name;
    attachAvatarFallback(currentAvatar, user.name + '_header');
    currentName.textContent = user.name;

    // Соцсети справа сверху
    socialLinks.innerHTML = '';
    user.socials.forEach(social => {
        const btn = document.createElement('button');
        btn.className = 'social-btn';
        btn.type = 'button';
        btn.title = social.url ? `Перейти: ${social.label}` : 'Ссылка не действительна';

        if (social.icon) {
            btn.innerHTML = `<img src="${social.icon}" alt="${social.label}">`;
        } else {
            btn.textContent = social.label;
        }

        btn.addEventListener('click', () => {
            if (!social.url || social.url.trim() === '') {
                showToast('Ссылка не действительна');
            } else {
                window.open(social.url, '_blank', 'noopener,noreferrer');
            }
        });

        socialLinks.appendChild(btn);
    });

    // Нормализуем работы
    activeWorks = (user.works || []).map(normalizeWork);
    activeWorkIndex = 0;
    activeUserName = user.name;

    // Галерея рисунков (thumb-версии)
    portfolioGallery.innerHTML = '';
    activeWorks.forEach((work, index) => {
        const item = document.createElement('div');
        item.className = 'portfolio-item';
        item.setAttribute('role', 'button');
        item.setAttribute('tabindex', '0');
        item.title = `${user.name} — Рисунок ${index + 1}`;
        item.innerHTML = `<img src="${work.thumb}" alt="Картинка ${index + 1}" loading="lazy" decoding="async">`;

        item.addEventListener('click', () => openImageModal(index));

        item.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                openImageModal(index);
            }
        });

        portfolioGallery.appendChild(item);
    });

    // Информация от художника справа
    artistInfoContent.textContent = user.info || 'Информация пока не добавлена.';

    // Сброс прокрутки галереи
    portfolioGallery.scrollTop = 0;

    // Индивидуальный фон
    applyUserBackground(user);

    // Переход на экран портфолио
    document.body.classList.add('portfolio-open');
    usersScreen.style.transform = 'translateX(-100%)';
    usersScreen.style.opacity = '0';
    portfolioScreen.classList.add('active');
}

// Возврат на главный экран
backButton.addEventListener('click', () => {
    portfolioScreen.classList.remove('active');
    usersScreen.style.transform = 'translateX(0)';
    usersScreen.style.opacity = '1';
    document.body.classList.remove('portfolio-open');
});

// Обновление изображения в модальном окне (full-версия)
function renderModalImage() {
    if (!activeWorks.length) return;
    const current = activeWorks[activeWorkIndex];
    const fullUrl = current.full || current.thumb;

    modalImage.onerror = function () {
        if (current.thumb && modalImage.src !== current.thumb) {
            modalImage.src = current.thumb;
        }
    };
    modalImage.src = fullUrl;

    modalCaption.textContent = `${activeUserName} — Рисунок ${activeWorkIndex + 1} из ${activeWorks.length}`;

    const showNav = activeWorks.length > 1;
    prevImage.style.display = showNav ? 'flex' : 'none';
    nextImage.style.display = showNav ? 'flex' : 'none';
}

// Открытие модального окна
function openImageModal(index) {
    if (!activeWorks.length) return;
    activeWorkIndex = ((index % activeWorks.length) + activeWorks.length) % activeWorks.length;
    renderModalImage();
    imageModal.classList.add('active');
    document.body.classList.add('modal-open');
}

// Листание
function showPrevImage() {
    if (activeWorks.length <= 1) return;
    activeWorkIndex = (activeWorkIndex - 1 + activeWorks.length) % activeWorks.length;
    renderModalImage();
}

function showNextImage() {
    if (activeWorks.length <= 1) return;
    activeWorkIndex = (activeWorkIndex + 1) % activeWorks.length;
    renderModalImage();
}

prevImage.addEventListener('click', (e) => {
    e.stopPropagation();
    showPrevImage();
});

nextImage.addEventListener('click', (e) => {
    e.stopPropagation();
    showNextImage();
});

function closeImageModal() {
    imageModal.classList.remove('active');
    document.body.classList.remove('modal-open');
}

closeModal.addEventListener('click', closeImageModal);

imageModal.addEventListener('click', (e) => {
    if (e.target === imageModal) {
        closeImageModal();
    }
});

document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        closeImageModal();
    } else if (imageModal.classList.contains('active')) {
        if (e.key === 'ArrowLeft') showPrevImage();
        if (e.key === 'ArrowRight') showNextImage();
    }
});

// Свайпы на мобильных
let touchStartX = 0;
imageModal.addEventListener('touchstart', (e) => {
    touchStartX = e.changedTouches[0].screenX;
}, { passive: true });

imageModal.addEventListener('touchend', (e) => {
    if (!imageModal.classList.contains('active') || activeWorks.length <= 1) return;
    const touchEndX = e.changedTouches[0].screenX;
    const diff = touchStartX - touchEndX;
    if (Math.abs(diff) > 50) {
        if (diff > 0) showNextImage();
        else showPrevImage();
    }
}, { passive: true });

// Запуск при загрузке
renderUsers();


// === Фоновая музыка ===
const bgMusic = document.getElementById('bgMusic');
const volumeSlider = document.getElementById('volumeSlider');
const volumeBtn = document.getElementById('volumeBtn');

const DEFAULT_VOLUME = 0.3; // 30% с самого начала
let lastVolume = DEFAULT_VOLUME;

bgMusic.volume = DEFAULT_VOLUME;
volumeSlider.value = 30;

function updateVolumeIcon() {
    const v = bgMusic.volume;
    if (bgMusic.muted || v === 0) {
        volumeBtn.textContent = '🔇';
    } else if (v < 0.5) {
        volumeBtn.textContent = '🔈';
    } else {
        volumeBtn.textContent = '🔊';
    }
}

// Пытаемся запустить сразу при загрузке
function tryStartMusic() {
    bgMusic.play().catch(() => {
        // Автовоспроизведение заблокировано браузером — запустим по первому действию пользователя
    });
}
tryStartMusic();

// Запуск по первому клику / нажатию клавиши / касанию, если автозапуск не сработал
function firstInteractionPlay() {
    if (bgMusic.paused) {
        bgMusic.play().catch(() => {});
    }
    document.removeEventListener('click', firstInteractionPlay);
    document.removeEventListener('keydown', firstInteractionPlay);
    document.removeEventListener('touchstart', firstInteractionPlay);
}
document.addEventListener('click', firstInteractionPlay);
document.addEventListener('keydown', firstInteractionPlay);
document.addEventListener('touchstart', firstInteractionPlay, { passive: true });

// Ползунок громкости
volumeSlider.addEventListener('input', () => {
    const v = Number(volumeSlider.value) / 100;
    bgMusic.volume = v;
    bgMusic.muted = false;
    if (v > 0) lastVolume = v;
    updateVolumeIcon();
});

// Кнопка mute / unmute
volumeBtn.addEventListener('click', () => {
    if (bgMusic.muted || bgMusic.volume === 0) {
        bgMusic.muted = false;
        bgMusic.volume = lastVolume || DEFAULT_VOLUME;
        volumeSlider.value = Math.round(bgMusic.volume * 100);
    } else {
        lastVolume = bgMusic.volume;
        bgMusic.muted = true;
    }
    if (bgMusic.paused) {
        bgMusic.play().catch(() => {});
    }
    updateVolumeIcon();
});

updateVolumeIcon();
