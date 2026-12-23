* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

html,
body {
    width: 100%;
    min-height: 100%;
}

body {
    font-family: 'Arial', sans-serif;
    background-color: #ffffff;
    color: #111;
    min-height: 100vh;
    overflow-x: hidden;
    overflow-y: auto;
}

body.modal-open,
body.portfolio-open {
    overflow: hidden;
}

/* ================= ГЛАВНЫЙ ЭКРАН (Макет 1) ================= */
.users-screen {
    width: 100%;
    min-height: 100vh;
    display: flex;
    flex-direction: column;
    align-items: stretch;
    justify-content: flex-start;
    transition: transform 0.6s ease, opacity 0.6s ease;
    will-change: transform;
}

/* Верхняя полупрозрачная панель в стиле portfolio-header */
.users-header {
    position: sticky;
    top: 0;
    z-index: 50;
    width: 100%;
    background-color: rgba(204, 204, 204, 0.55);
    backdrop-filter: blur(8px);
    -webkit-backdrop-filter: blur(8px);
    border-bottom: 3px solid rgba(17, 17, 17, 0.55);
    padding: 18px 30px;
    display: flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
}

.users-header h1 {
    /* Текст полностью непрозрачный, несмотря на полупрозрачную панель */
    opacity: 1;
    color: #111;
    font-size: 2.5rem;
    font-weight: 700;
    text-align: center;
    line-height: 1.15;
}

.users-content {
    width: 100%;
    padding: 55px 20px 90px;
    display: flex;
    flex-direction: column;
    align-items: center;
}

.users-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 60px 45px;
    max-width: 1100px;
    width: 100%;
}

.user-card {
    display: flex;
    flex-direction: column;
    align-items: center;
}

.user-avatar {
    width: 135px;
    height: 135px;
    border-radius: 50%;
    border: 3px solid #111;
    overflow: hidden;
    cursor: pointer;
    transition: transform 0.25s ease, box-shadow 0.25s ease;
    background: #f0f0f0;
    flex-shrink: 0;
}

.user-avatar:hover {
    transform: scale(1.07);
    box-shadow: 0 8px 20px rgba(0, 0, 0, 0.18);
}

.user-avatar img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    display: block;
}

.user-name {
    margin-top: 12px;
    font-size: 1.25rem;
    font-weight: 700;
    cursor: pointer;
    transition: color 0.2s;
    text-align: center;
}

.user-name:hover {
    text-decoration: underline;
}

/* 3 вертикальных превью рисунка под иконкой (как на Макете 1) */
.user-previews {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 8px;
    margin-top: 18px;
    width: 100%;
    max-width: 240px;
}

.user-preview-item {
    aspect-ratio: 2 / 3;
    border: 2px solid #111;
    overflow: hidden;
    cursor: pointer;
    background: #fafafa;
    transition: transform 0.2s ease;
}

.user-preview-item:hover {
    transform: translateY(-3px);
}

.user-preview-item img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    display: block;
}

/* ================= ОКОШКО С КОНТАКТАМИ ВНИЗУ ================= */
.contact-box {
    margin-top: 80px;
    width: 100%;
    max-width: 520px;
    border: 3px solid #111;
    background: #fafafa;
    padding: 25px 30px;
    text-align: center;
    display: flex;
    flex-direction: column;
    gap: 12px;
}

.contact-box h2 {
    font-size: 1.3rem;
    padding-bottom: 10px;
    border-bottom: 2px solid #111;
}

.contact-email {
    font-size: 1.15rem;
    font-weight: 700;
    color: #111;
    text-decoration: underline;
    transition: opacity 0.2s;
}

.contact-email:hover {
    opacity: 0.65;
}

/* ================= ЭКРАН ПОРТФОЛИО (Макет 2) ================= */
.portfolio-screen {
    position: fixed;
    inset: 0;
    background: #ffffff;
    transform: translateX(100%);
    transition: transform 0.55s ease;
    display: flex;
    flex-direction: column;
    z-index: 100;
}

.portfolio-screen.active {
    transform: translateX(0);
}

/* Верхняя серая панель */
.portfolio-header {
    background-color: #cccccc;
    border-bottom: 3px solid #111;
    padding: 12px 30px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 20px;
    flex-shrink: 0;
}

.back-button {
    background: #ffffff;
    border: 2px solid #111;
    padding: 8px 18px;
    font-size: 1rem;
    font-weight: 700;
    cursor: pointer;
    border-radius: 25px;
    transition: background 0.2s, transform 0.2s;
    white-space: nowrap;
}

.back-button:hover {
    background: #f0f0f0;
    transform: translateX(-3px);
}

.current-user {
    display: flex;
    align-items: center;
    gap: 16px;
    margin-left: auto;
    margin-right: auto;
}

.current-user-avatar {
    width: 65px;
    height: 65px;
    border-radius: 50%;
    border: 3px solid #111;
    overflow: hidden;
    background: #fff;
    flex-shrink: 0;
}

.current-user-avatar img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    display: block;
}

.current-user-name {
    font-size: 1.4rem;
    font-weight: 700;
    color: #111;
}

/* Иконки соцсетей справа сверху */
.social-links {
    display: flex;
    gap: 12px;
    align-items: center;
}

.social-btn {
    width: 52px;
    height: 52px;
    border-radius: 50%;
    border: 3px solid #111;
    background: #e6e6e6;
    display: flex;
    align-items: center;
    justify-content: center;
    font-weight: 700;
    font-size: 0.85rem;
    cursor: pointer;
    transition: transform 0.2s ease, box-shadow 0.2s ease, opacity 0.2s ease;
    color: #111;
    user-select: none;
    padding: 0;
    overflow: hidden;
    flex-shrink: 0;
}

.social-btn:hover {
    transform: scale(1.08);
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.25);
}

/* Картинка внутри круглой иконки соцсети */
.social-btn img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    border-radius: 50%;
    display: block;
}

/* Тело портфолио: галерея + инфо справа */
.portfolio-body {
    flex: 1;
    display: grid;
    grid-template-columns: 2fr 1fr;
    gap: 30px;
    padding: 30px 40px;
    overflow: hidden;
}

/* Сетка картинок слева (2 колонки) */
.portfolio-gallery {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 25px;
    align-content: start;
    overflow-y: auto;
    padding-right: 10px;
    padding-bottom: 20px;
}

.portfolio-item {
    aspect-ratio: 1 / 1;
    border: 3px solid #111;
    overflow: hidden;
    cursor: pointer;
    background: #f9f9f9;
    transition: transform 0.25s ease, box-shadow 0.25s ease;
}

.portfolio-item:hover {
    transform: scale(1.02);
    box-shadow: 0 8px 20px rgba(0, 0, 0, 0.15);
}

.portfolio-item img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    display: block;
}

/* Окошко "Информация от художника" справа */
.artist-info {
    border: 3px solid #111;
    padding: 25px;
    overflow-y: auto;
    background: #fafafa;
    display: flex;
    flex-direction: column;
}

.artist-info h2 {
    font-size: 1.3rem;
    margin-bottom: 18px;
    padding-bottom: 10px;
    border-bottom: 2px solid #111;
    text-align: center;
}

.artist-info-content {
    font-size: 1rem;
    line-height: 1.6;
    white-space: pre-line;
}

/* ================= МОДАЛЬНОЕ ОКНО ПРОСМОТРА ================= */
.modal {
    display: none;
    position: fixed;
    inset: 0;
    z-index: 1000;
    background: rgba(0, 0, 0, 0.88);
    backdrop-filter: blur(6px);
}

.modal.active {
    display: flex;
    align-items: center;
    justify-content: center;
    flex-direction: column;
    padding: 20px;
}

.modal-content {
    max-width: 90%;
    max-height: 80vh;
    object-fit: contain;
    border: 3px solid #fff;
    background: #111;
    animation: zoomIn 0.25s ease;
}

@keyframes zoomIn {
    from {
        transform: scale(0.85);
        opacity: 0;
    }

    to {
        transform: scale(1);
        opacity: 1;
    }
}

.close {
    position: absolute;
    top: 20px;
    right: 40px;
    color: #fff;
    font-size: 46px;
    font-weight: bold;
    cursor: pointer;
    line-height: 1;
    transition: color 0.2s;
}

.close:hover {
    color: #ff6b6b;
}

.modal-caption {
    color: #fff;
    font-size: 1.1rem;
    margin-top: 15px;
    text-align: center;
}

/* ================= ВСПЛЫВАЮЩЕЕ СООБЩЕНИЕ ================= */
.toast {
    position: fixed;
    bottom: 30px;
    left: 50%;
    transform: translateX(-50%) translateY(20px);
    background: #111;
    color: #fff;
    padding: 12px 24px;
    border-radius: 8px;
    font-size: 1rem;
    font-weight: 700;
    opacity: 0;
    pointer-events: none;
    transition: opacity 0.3s ease, transform 0.3s ease;
    z-index: 2000;
    box-shadow: 0 5px 20px rgba(0, 0, 0, 0.3);
}

.toast.show {
    opacity: 1;
    transform: translateX(-50%) translateY(0);
}

/* ================= АДАПТИВНОСТЬ ================= */
@media (max-width: 900px) {
    .users-grid {
        grid-template-columns: repeat(2, 1fr);
        gap: 45px 30px;
    }

    .users-header {
        padding: 14px 20px;
    }

    .users-header h1 {
        font-size: 2rem;
    }

    .portfolio-body {
        grid-template-columns: 1fr;
        overflow-y: auto;
        padding: 20px;
    }

    .portfolio-gallery {
        overflow-y: visible;
        padding-right: 0;
    }

    .artist-info {
        max-height: none;
        overflow-y: visible;
    }

    .portfolio-header {
        flex-wrap: wrap;
        padding: 12px 15px;
    }

    .current-user {
        order: 3;
        width: 100%;
        justify-content: center;
        margin-top: 5px;
    }
}

@media (max-width: 560px) {
    .users-content {
        padding: 35px 15px 60px;
    }

    .users-header {
        padding: 12px 15px;
    }

    .users-header h1 {
        font-size: 1.6rem;
    }

    .users-grid {
        grid-template-columns: 1fr;
        gap: 45px;
        max-width: 320px;
    }

    .contact-box {
        margin-top: 55px;
        padding: 20px;
    }

    .portfolio-gallery {
        grid-template-columns: 1fr;
    }

    .social-btn {
        width: 44px;
        height: 44px;
        border-width: 2px;
    }
}
