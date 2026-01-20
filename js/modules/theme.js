// Theme toggle module
export class ThemeToggle {
    constructor() {
        console.log('ThemeToggle constructor called');
        this.themeToggle = document.getElementById('theme-toggle');
        this.body = document.body;
        
        console.log('Theme toggle element:', this.themeToggle);
        console.log('Body element:', this.body);
        
        if (!this.themeToggle) {
            console.error('Theme toggle button not found!');
            return;
        }
        
        console.log('Initializing theme toggle...');
        this.init();
    }
    
    init() {
        // Load saved theme or default to dark
        const savedTheme = localStorage.getItem('theme');
        
        if (savedTheme === 'light') {
            this.body.classList.remove('dark-theme');
            this.updateIcon(false);
        } else {
            // Default to dark theme
            this.body.classList.add('dark-theme');
            this.updateIcon(true);
            if (!savedTheme) {
                localStorage.setItem('theme', 'dark');
            }
        }
        
        // Theme toggle event
        this.themeToggle.addEventListener('click', (e) => {
            e.preventDefault();
            
            const isDark = this.body.classList.contains('dark-theme');
            
            if (isDark) {
                this.body.classList.remove('dark-theme');
                localStorage.setItem('theme', 'light');
                this.updateIcon(false);
            } else {
                this.body.classList.add('dark-theme');
                localStorage.setItem('theme', 'dark');
                this.updateIcon(true);
            }
            
            // Trigger background color update for geometric shapes
            this.updateGeometricBackground();
        });
    }
    
    updateIcon(isDark) {
        const icon = this.themeToggle.querySelector('i');
        if (!icon) return;
        
        if (isDark) {
            icon.className = 'fas fa-sun';
        } else {
            icon.className = 'fas fa-moon';
        }
    }
    
    updateGeometricBackground() {
        // Update geometric background colors when theme changes
        const background = document.getElementById('geometric-background');
        if (!background) return;
        
        const isDark = this.body.classList.contains('dark-theme');
        const shapes = background.querySelectorAll('.floating-shape');
        
        shapes.forEach(shape => {
            if (isDark) {
                shape.style.background = `linear-gradient(45deg, 
                    rgba(99, 102, 241, ${Math.random() * 0.08 + 0.03}), 
                    rgba(139, 92, 246, ${Math.random() * 0.08 + 0.03}))`;
            } else {
                shape.style.background = `linear-gradient(45deg, 
                    rgba(99, 102, 241, ${Math.random() * 0.1 + 0.05}), 
                    rgba(139, 92, 246, ${Math.random() * 0.1 + 0.05}))`;
            }
        });
    }
}