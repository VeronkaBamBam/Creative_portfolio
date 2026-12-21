// Данные пользователей, их аватары, превью, соцсети и информация
const usersData = {
    user1: {
        name: 'Adaman',
        avatar: 'images/Creator_1.jpg',
        info: 'Привет! Я Adaman, рисую персонажей в стиле стикер-арт и аниме.\n\nЛюблю яркие цвета, уютные свитера и милых персонажей.\n\nПо вопросам артов и коллабораций пишите в соцсети.',
        socials: [
            { label: 'VK', url: 'https://vk.com' },
            { label: 'TG', url: 'https://t.me' },
            { label: 'Art', url: '' } // пустая ссылка -> "Ссылка не действительна"
        ],
        works: [
            'https://picsum.photos/500/500?random=1',
            'https://picsum.photos/500/500?random=2',
            'https://picsum.photos/500/500?random=3',
            'https://picsum.photos/500/500?random=4',
            'https://picsum.photos/500/500?random=5',
            'https://picsum.photos/500/500?random=6'
        ]
    },
    user2: {
        name: 'Художник 2',
        avatar: 'images/Creator_2.jpg',
        info: 'Тёмная эстетика, мистика и контрастные цвета.\n\nРисую иллюстрации к авторским историям и комиксам. Открыт(а) к заказам.',
        socials: [
            { label: 'VK', url: '' },
            { label: 'TG', url: 'https://t.me' }
        ],
        works: [
            'https://picsum.photos/500/500?random=7',
            'https://picsum.photos/500/500?random=8',
            'https://picsum.photos/500/500?random=9',
            'https://picsum.photos/500/500?random=10'
        ]
    },
    user3: {
        name: 'Void',
        avatar: 'images/Creator_3.jpg',
        info: 'Персонажи с загадочным взглядом и светлыми волосами.\n\nВ свободное время экспериментирую с цветом и светом.',
        socials: [
            { label: 'TG', url: '' },
            { label: 'Inst', url: '' }
        ],
        works: [
            'https://picsum.photos/500/500?random=11',
            'https://picsum.photos/500/500?random=12',
            'https://picsum.photos/500/500?random=13',
            'https://picsum.photos/500/500?random=14',
            'https://picsum.photos/500/500?random=15'
        ]
    },
    user4: {
        name: 'M4wer',
        avatar: 'images/Creator_4.jpg',
        info: 'Динамичные скетчи, красные акценты и характерные персонажи.\n\nРаботы регулярно обновляются.',
        socials: [
            { label: 'VK', url: 'https://vk.com' },
            { label: 'TG', url: '' }
        ],
        works: [
            'https://picsum.photos/500/500?random=16',
            'https://picsum.photos/500/500?random=17',
            'https://picsum.photos/500/500?random=18',
            'https://picsum.photos/500/500?random=19',
            'https://picsum.photos/500/500?random=20',
            'https://picsum.photos/500/500?random=21'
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
const toast = document.getElementById('toast');

// Показать всплывающее сообщение
let toastTimeout = null;
function showToast(message) {
    toast.textContent = message;
    toast.classList.add('show');
    clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => {
        toast.classList.remove('show');
    }, 2600);
}

// Отрисовка главного экрана с превью (по 3 картинки под аватаром)
function renderUsers() {
    usersGrid.innerHTML = '';

    Object.keys(usersData).forEach(userId => {
        const user = usersData[userId];

        const card = document.createElement('div');
        card.className = 'user-card';
        card.dataset.user = userId;

        // Аватар
        const avatarDiv = document.createElement('div');
        avatarDiv.className = 'user-avatar';
        avatarDiv.title = `Открыть портфолио: ${user.name}`;
        avatarDiv.innerHTML = `<img src="${user.avatar}" alt="${user.name}">`;
        avatarDiv.addEventListener('click', () => openPortfolio(userId));

        // Никнейм
        const nameSpan = document.createElement('span');
        nameSpan.className = 'user-name';
        nameSpan.textContent = user.name;
        nameSpan.addEventListener('click', () => openPortfolio(userId));

        // 3 превью рисунка под иконкой
        const previewsDiv = document.createElement('div');
        previewsDiv.className = 'user-previews';

        user.works.slice(0, 3).forEach((workUrl, idx) => {
            const previewItem = document.createElement('div');
            previewItem.className = 'user-preview-item';
            previewItem.title = `${user.name} — рисунок ${idx + 1}`;
            previewItem.innerHTML = `<img src="${workUrl}" alt="Превью ${idx + 1}">`;
            previewItem.addEventListener('click', () => openPortfolio(userId));
            previewsDiv.appendChild(previewItem);
        });

        card.appendChild(avatarDiv);
        card.appendChild(nameSpan);
        card.appendChild(previewsDiv);
        usersGrid.appendChild(card);
    });
}

// Открытие страницы пользователя (Макет 2)
function openPortfolio(userId) {
    const user = usersData[userId];
    if (!user) return;

    // Шапка: аватар и никнейм
    currentAvatar.src = user.avatar;
    currentAvatar.alt = user.name;
    currentName.textContent = user.name;

    // Соцсети справа сверху
    socialLinks.innerHTML = '';
    user.socials.forEach(social => {
        const btn = document.createElement('button');
        btn.className = 'social-btn';
        btn.textContent = social.label;
        btn.title = social.url ? `Перейти: ${social.label}` : 'Ссылка не действительна';

        btn.addEventListener('click', () => {
            if (!social.url || social.url.trim() === '') {
                showToast('Ссылка не действительна');
            } else {
                window.open(social.url, '_blank', 'noopener,noreferrer');
            }
        });

        socialLinks.appendChild(btn);
    });

    // Галерея рисунков
    portfolioGallery.innerHTML = '';
    user.works.forEach((workUrl, index) => {
        const item = document.createElement('div');
        item.className = 'portfolio-item';
        item.innerHTML = `<img src="${workUrl}" alt="Картинка ${index + 1}">`;

        item.addEventListener('click', () => {
            openImageModal(workUrl, `${user.name} — Рисунок ${index + 1}`);
        });

        portfolioGallery.appendChild(item);
    });

    // Информация от художника справа
    artistInfoContent.textContent = user.info || 'Информация пока не добавлена.';

    // Переход на экран портфолио
    usersScreen.style.transform = 'translateX(-100%)';
    usersScreen.style.opacity = '0';
    portfolioScreen.classList.add('active');
}

// Возврат на главный экран
backButton.addEventListener('click', () => {
    portfolioScreen.classList.remove('active');
    usersScreen.style.transform = 'translateX(0)';
    usersScreen.style.opacity = '1';
});

// Модальное окно для детального просмотра рисунка
function openImageModal(src, caption) {
    modalImage.src = src;
    modalCaption.textContent = caption;
    imageModal.classList.add('active');
}

closeModal.addEventListener('click', () => {
    imageModal.classList.remove('active');
});

imageModal.addEventListener('click', (e) => {
    if (e.target === imageModal) {
        imageModal.classList.remove('active');
    }
});

document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        imageModal.classList.remove('active');
    }
});

// Запуск при загрузке
renderUsers();
