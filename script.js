/**
 * Скрипт для сайта "Учитель начальных классов | Историческая память"
 * Обеспечивает фильтрацию материалов и обработку формы обратной связи
 */

// Ждем полной загрузки DOM перед выполнением скриптов
document.addEventListener('DOMContentLoaded', function() {
    
    // ========== ФИЛЬТРАЦИЯ МАТЕРИАЛОВ ==========
    const filterTabs = document.querySelectorAll('.theme-tab');
    const materialCards = document.querySelectorAll('.material-card');
    
    if (filterTabs.length > 0) {
        filterTabs.forEach(tab => {
            tab.addEventListener('click', function(e) {
                const category = this.dataset.category;
                
                // Убираем активный класс у всех табов
                filterTabs.forEach(t => t.classList.remove('active'));
                
                // Добавляем активный класс текущему табу
                this.classList.add('active');
                
                // Фильтруем карточки материалов
                materialCards.forEach(card => {
                    if (category === 'all' || card.dataset.category === category) {
                        card.style.display = 'flex';
                    } else {
                        card.style.display = 'none';
                    }
                });
            });
        });
    }
    
    // ========== ПЛАВНАЯ ПРОКРУТКА К РАЗДЕЛАМ ==========
    const navLinks = document.querySelectorAll('.nav-links a, .section-card a[href^="#"]');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            // Проверяем, что ссылка ведет на якорь на этой же странице
            const href = this.getAttribute('href');
            if (href && href.startsWith('#')) {
                e.preventDefault();
                
                const targetId = href.substring(1); // убираем #
                const targetElement = document.getElementById(targetId);
                
                if (targetElement) {
                    window.scrollTo({
                        top: targetElement.offsetTop - 80, // отступ для учета фиксированной навигации
                        behavior: 'smooth'
                    });
                }
            }
        });
    });
    
    // ========== ОБРАБОТКА ФОРМЫ ОБРАТНОЙ СВЯЗИ ==========
    const feedbackForm = document.getElementById('feedbackForm');
    
    if (feedbackForm) {
        feedbackForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Собираем данные формы
            const formData = {
                name: document.getElementById('name').value,
                email: document.getElementById('email').value,
                role: document.getElementById('role').value,
                message: document.getElementById('message').value
            };
            
            // Валидация (простая проверка)
            if (!formData.name || !formData.email || !formData.message) {
                alert('Пожалуйста, заполните все обязательные поля');
                return;
            }
            
            if (!isValidEmail(formData.email)) {
                alert('Пожалуйста, введите корректный email адрес');
                return;
            }
            
            // Здесь в реальном проекте была бы отправка на сервер
            console.log('Данные формы:', formData);
            
            // Показываем сообщение об успешной отправке
            alert('Спасибо за обратную связь! Мы ответим вам в ближайшее время.');
            
            // Очищаем форму
            feedbackForm.reset();
        });
    }
    
    // ========== ВСПОМОГАТЕЛЬНЫЕ ФУНКЦИИ ==========
    
    /**
     * Проверка корректности email адреса
     * @param {string} email - проверяемый email
     * @returns {boolean} - результат проверки
     */
    function isValidEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }
    
    // ========== ПОДСВЕТКА АКТИВНОГО ПУНКТА МЕНЮ ==========
    // Опционально: подсвечивать пункт меню при прокрутке
    
    // Функция для определения видимого раздела
    function getCurrentSection() {
        const sections = document.querySelectorAll('section[id]');
        const scrollPosition = window.scrollY + 100; // небольшой отступ
        
        for (const section of sections) {
            const sectionTop = section.offsetTop;
            const sectionBottom = sectionTop + section.offsetHeight;
            
            if (scrollPosition >= sectionTop && scrollPosition < sectionBottom) {
                return section.getAttribute('id');
            }
        }
        return null;
    }
    
    // Функция для обновления активного пункта меню
    function updateActiveNavLink() {
        const currentSection = getCurrentSection();
        if (!currentSection) return;
        
        navLinks.forEach(link => {
            const href = link.getAttribute('href');
            if (href === `#${currentSection}`) {
                link.style.backgroundColor = '#2e4e6e';
                link.style.color = 'white';
            } else {
                link.style.backgroundColor = '';
                link.style.color = '#ecf0f1';
            }
        });
    }
    
    // Добавляем обработчик события прокрутки (с небольшим debounce для производительности)
    let scrollTimeout;
    window.addEventListener('scroll', function() {
        clearTimeout(scrollTimeout);
        scrollTimeout = setTimeout(updateActiveNavLink, 100);
    });
    
    // ========== ЗАГРУЗКА ДОПОЛНИТЕЛЬНЫХ МАТЕРИАЛОВ ==========
    // Здесь можно добавить функционал для динамической загрузки 
    // сценариев классных часов, презентаций и т.д.
    
    console.log('Сайт успешно загружен и готов к работе!');
});