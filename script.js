// Простые интерактивные эффекты
document.addEventListener('DOMContentLoaded', function() {
    // Функция для скрытия интерфейса при клике на имя
    const nameElement = document.getElementById('name-click');
    const profileElement = document.querySelector('.profile');
    const containerElement = document.querySelector('.container');
    const volumeControlElement = document.querySelector('.volume-control');
    
    nameElement.addEventListener('click', function() {
        // Скрываем весь контейнер и панель управления звуком
        containerElement.style.transition = 'opacity 0.5s ease';
        containerElement.style.opacity = '0';
        volumeControlElement.style.transition = 'opacity 0.5s ease';
        volumeControlElement.style.opacity = '0';
        
        // Через 3 секунды возвращаем обратно
        setTimeout(() => {
            containerElement.style.opacity = '1';
            volumeControlElement.style.opacity = '1';
        }, 3000);
    });
    
    // Функция копирования в буфер обмена для ellivine
    const copyableText = document.getElementById('copyable-text');
    const notification = document.getElementById('copy-notification');
    
    copyableText.addEventListener('click', async function() {
        try {
            await navigator.clipboard.writeText('ellivine');
            showNotification();
        } catch (err) {
            // Fallback для старых браузеров
            const textArea = document.createElement('textarea');
            textArea.value = 'ellivine';
            document.body.appendChild(textArea);
            textArea.select();
            document.execCommand('copy');
            document.body.removeChild(textArea);
            showNotification();
        }
    });
    
    // Функция копирования Discord
    const discordLink = document.getElementById('discord-copy');
    
    discordLink.addEventListener('click', async function() {
        try {
            await navigator.clipboard.writeText('ellivine.');
            showNotification();
        } catch (err) {
            // Fallback для старых браузеров
            const textArea = document.createElement('textarea');
            textArea.value = 'ellivine.';
            document.body.appendChild(textArea);
            textArea.select();
            document.execCommand('copy');
            document.body.removeChild(textArea);
            showNotification();
        }
    });
    
    function showNotification() {
        notification.classList.add('show');
        
        // Убираем класс show через 2.5 секунды для плавного исчезновения
        setTimeout(() => {
            notification.classList.remove('show');
        }, 2500);
    }
    
    // Анимация для ссылок
    const links = document.querySelectorAll('.link');
    
    links.forEach(link => {
        link.addEventListener('mouseenter', function() {
            this.style.transform = 'translateX(5px) scale(1.02)';
        });
        
        link.addEventListener('mouseleave', function() {
            this.style.transform = 'translateX(0) scale(1)';
        });
    });
    
    // Эффект для аватара (только анимация, ссылка обрабатывается HTML)
    const avatarImg = document.querySelector('.avatar-img');
    const avatarPlaceholder = document.querySelector('.avatar-placeholder');
    
    // Обработчик для изображения аватара (только анимация при клике)
    if (avatarImg && avatarImg.style.display !== 'none') {
        avatarImg.addEventListener('click', function(e) {
            // Анимация перед переходом
            this.style.transform = 'rotate(360deg) scale(1.2)';
            setTimeout(() => {
                this.style.transform = ''; // Сбрасываем transform полностью
            }, 300);
        });
        avatarImg.style.transition = 'all 0.5s ease';
    }
    
    // Обработчик для placeholder аватара
    if (avatarPlaceholder) {
        avatarPlaceholder.addEventListener('click', function(e) {
            this.style.transform = 'rotate(360deg) scale(1.2)';
            setTimeout(() => {
                this.style.transform = ''; // Сбрасываем transform полностью
            }, 300);
        });
        avatarPlaceholder.style.transition = 'all 0.5s ease';
    }
    
    // Эффект печатания для bio (опционально)
    const bioText = document.querySelector('.bio');
    if (bioText) {
        bioText.style.opacity = '0';
        setTimeout(() => {
            bioText.style.transition = 'opacity 1s ease';
            bioText.style.opacity = '1';
        }, 500);
    }
});
    // Управление громкостью видео
    const video = document.getElementById('background-video');
    const volumeSlider = document.getElementById('volume-slider');
    const volumeMutedOverlay = document.getElementById('volume-muted-overlay');
    const volumeIcon = document.querySelector('.volume-icon');
    const sliderContainer = document.querySelector('.slider-container');
    
    // Устанавливаем начальную громкость 10% и мут
    video.volume = 0.10;
    video.muted = true;
    volumeSlider.value = 10;
    
    let isMuted = true; // Изначально замучено
    
    // Устанавливаем начальное состояние
    volumeIcon.innerHTML = '🔇';
    volumeSlider.classList.add('muted');
    volumeMutedOverlay.classList.remove('hidden');
    sliderContainer.style.display = 'none'; // Скрываем слайдер изначально
    volumeIcon.style.display = 'none'; // Скрываем иконку изначально
    
    function updateMuteState(muted) {
        if (muted) {
            // Показываем только overlay "Muted"
            volumeIcon.style.display = 'none';
            sliderContainer.style.display = 'none';
            volumeMutedOverlay.classList.remove('hidden');
            volumeSlider.classList.add('muted');
            isMuted = true;
        } else {
            // Показываем иконку и слайдер, скрываем overlay
            volumeIcon.style.display = 'block';
            sliderContainer.style.display = 'block';
            volumeMutedOverlay.classList.add('hidden');
            volumeSlider.classList.remove('muted');
            volumeIcon.innerHTML = '🔊';
            isMuted = false;
        }
    }
    
    // Клик по overlay "Muted" - показывает слайдер и иконку
    volumeMutedOverlay.addEventListener('click', function() {
        if (isMuted) {
            video.muted = false;
            updateMuteState(false);
        }
    });
    
    // Клик по иконке громкости - возвращает к состоянию "Muted"
    volumeIcon.addEventListener('click', function() {
        video.muted = true;
        updateMuteState(true);
    });
    
    // Обработчик изменения громкости
    volumeSlider.addEventListener('input', function() {
        video.volume = this.value / 100;
        // Слайдер не меняет состояние мута автоматически
    });