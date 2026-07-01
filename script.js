// 1. Плавный скролл к секциям с учетом высоты липкого хедера
document.querySelectorAll('nav a, .cta-btn').forEach(link => {
    link.addEventListener('click', function(e) {
        const href = this.getAttribute('href');
        
        if (href.startsWith('#')) {
            e.preventDefault();
            const target = document.querySelector(href);
            
            if (target) {
                const headerHeight = document.querySelector('header').offsetHeight;
                const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - headerHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        }
    });
});

// 2. Scroll Reveal: Плавное появление элементов при прокрутке страницы
const revealElements = () => {
    const reveals = document.querySelectorAll('.project-card, .skill-card, .section-title, .hero');
    
    reveals.forEach(element => {
        // Добавляем класс разметки, если его еще нет
        if (!element.classList.contains('reveal')) {
            element.classList.add('reveal');
        }
        
        const windowHeight = window.innerHeight;
        const elementTop = element.getBoundingClientRect().top;
        const elementVisible = 100; // Элемент проявится, когда его край покажется на 100px
        
        if (elementTop < windowHeight - elementVisible) {
            element.classList.add('active');
        }
    });
};

// Запуск при загрузке и скролле
window.addEventListener('scroll', revealElements);
window.addEventListener('DOMContentLoaded', revealElements);