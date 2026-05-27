document.addEventListener('DOMContentLoaded', () => {

    // 1. Модальне вікно
    const modal = document.getElementById('myModal');
    const openModalBtn = document.getElementById('openModalBtn');
    const closeBtn = document.querySelector('.close-btn');

    openModalBtn.addEventListener('click', () => {
        modal.classList.add('active');
    });

    closeBtn.addEventListener('click', () => {
        modal.classList.remove('active');
    });

    // Закриття по кліку поза вікном
    window.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.classList.remove('active');
        }
    });

    // 2. Інтерактивна галерея (Фільтрація)
    const filterBtns = document.querySelectorAll('.filter-btn');
    const galleryItems = document.querySelectorAll('.gallery-item');

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Зміна активної кнопки
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const filterValue = btn.getAttribute('data-filter');

            // Фільтрація елементів
            galleryItems.forEach(item => {
                if (filterValue === 'all' || item.getAttribute('data-category') === filterValue) {
                    item.style.display = 'block';
                    setTimeout(() => item.style.opacity = '1', 10);
                } else {
                    item.style.opacity = '0';
                    setTimeout(() => item.style.display = 'none', 300); // Чекаємо завершення CSS переходу
                }
            });
        });
    });

    // 3. Кнопка "Вгору"
    const scrollBtn = document.getElementById('scrollToTopBtn');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 300) {
            scrollBtn.style.display = 'block';
        } else {
            scrollBtn.style.display = 'none';
        }
    });

    scrollBtn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    // 4. Валідація форми
    const form = document.getElementById('contactForm');
    const nameInput = document.getElementById('name');
    const emailInput = document.getElementById('email');
    const successMsg = document.getElementById('formSuccess');

    form.addEventListener('submit', (e) => {
        e.preventDefault(); // Зупиняємо стандартну відправку форми
        
        let isValid = true;

        // Перевірка імені
        if (nameInput.value.trim() === '') {
            showError(nameInput, true);
            isValid = false;
        } else {
            showError(nameInput, false);
        }

        // Перевірка email (простий регулярний вираз)
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(emailInput.value.trim())) {
            showError(emailInput, true);
            isValid = false;
        } else {
            showError(emailInput, false);
        }

        // Якщо все ок - показуємо зворотній зв'язок
        if (isValid) {
            successMsg.style.display = 'block';
            form.reset(); // Очищаємо форму
            setTimeout(() => { successMsg.style.display = 'none'; }, 4000); // Ховаємо повідомлення через 4 сек
        }
    });

    // Допоміжна функція для показу помилок
    function showError(inputElement, hasError) {
        const errorText = inputElement.nextElementSibling;
        if (hasError) {
            inputElement.classList.add('error');
            errorText.style.display = 'block';
        } else {
            inputElement.classList.remove('error');
            errorText.style.display = 'none';
        }
    }
});