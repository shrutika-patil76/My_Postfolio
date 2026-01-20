// Smooth scroll module
export class SmoothScroll {
    constructor() {
        this.init();
    }
    
    getNavbarHeight() {
        // Get actual navbar height dynamically
        const navbar = document.querySelector('.navbar');
        return navbar ? navbar.offsetHeight : (window.innerWidth <= 768 ? 70 : 80);
    }
    
    init() {
        // Smooth scrolling for navigation links
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', (e) => {
                e.preventDefault();
                const targetId = anchor.getAttribute('href');
                const target = document.querySelector(targetId);
                
                if (target) {
                    const navbarHeight = this.getNavbarHeight();
                    const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - navbarHeight;
                    
                    window.scrollTo({
                        top: targetPosition,
                        behavior: 'smooth'
                    });
                }
            });
        });
    }
}