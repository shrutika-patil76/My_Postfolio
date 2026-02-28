// Main JavaScript file - Entry point
import { Navigation } from './modules/navigation.js';
import { TypingAnimation } from './modules/typing.js';
import { ScrollProgress } from './modules/scroll.js';
import { ThemeToggle } from './modules/theme.js';
import { ProjectFilter } from './modules/projects.js';
import { Timeline } from './modules/timeline.js';
import { ContactForm } from './modules/contact.js';
import { SmoothScroll } from './modules/smoothScroll.js';
import { CertificationLightbox } from './modules/certifications.js';

// Initialize all modules when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    console.log('DOM loaded, initializing modules...');
    
    // Initialize core functionality
    new Navigation();
    new ScrollProgress();
    // Disabled module-based theme toggle - using inline version
    // new ThemeToggle();
    new SmoothScroll();
    
    // Initialize geometric background effects
    initGeometricBackground();
    
    // Initialize typing animation
    const typingElement = document.getElementById('typing-text');
    if (typingElement) {
        new TypingAnimation(typingElement, [
            'Computer Science Student',
            'Aspiring Developer', 
            'Tech Enthusiast',
            'Problem Solver'
        ]);
    }
    
    // Initialize timeline
    const timelineElement = document.getElementById('timeline');
    if (timelineElement) {
        new Timeline(timelineElement);
    }
    
    // Initialize project filter
    const projectsGrid = document.getElementById('projects-grid');
    if (projectsGrid) {
        new ProjectFilter(projectsGrid);
    }
    
    // Initialize contact form
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        new ContactForm(contactForm);
    }
    
    // Initialize certification lightbox
    const certModal = document.getElementById('cert-modal');
    if (certModal) {
        new CertificationLightbox();
    }
    
    // Add scroll animations
    initScrollAnimations();
});

// Initialize geometric background with enhanced animations
function initGeometricBackground() {
    const background = document.getElementById('geometric-background');
    if (!background) return;
    
    // Add floating geometric shapes
    for (let i = 0; i < 6; i++) {
        const shape = document.createElement('div');
        shape.className = 'floating-shape';
        shape.style.cssText = `
            position: absolute;
            width: ${Math.random() * 100 + 50}px;
            height: ${Math.random() * 100 + 50}px;
            background: linear-gradient(45deg, 
                rgba(99, 102, 241, ${Math.random() * 0.1 + 0.05}), 
                rgba(139, 92, 246, ${Math.random() * 0.1 + 0.05}));
            border-radius: ${Math.random() > 0.5 ? '50%' : '20%'};
            top: ${Math.random() * 100}%;
            left: ${Math.random() * 100}%;
            animation: floatShape ${Math.random() * 20 + 15}s ease-in-out infinite;
            animation-delay: ${Math.random() * 5}s;
            pointer-events: none;
        `;
        background.appendChild(shape);
    }
    
    // Add mouse interaction
    let mouseX = 0, mouseY = 0;
    
    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX / window.innerWidth;
        mouseY = e.clientY / window.innerHeight;
        
        background.style.transform = `translate(${mouseX * 20}px, ${mouseY * 20}px)`;
    });
    
    // Theme-aware color updates
    const updateBackgroundColors = () => {
        const isDark = document.body.classList.contains('dark-theme');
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
    };
    
    // Listen for theme changes
    const observer = new MutationObserver(updateBackgroundColors);
    observer.observe(document.body, { attributes: true, attributeFilter: ['class'] });
}

// Scroll animations using Intersection Observer
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in');
            }
        });
    }, observerOptions);
    
    // Observe all sections and cards
    document.querySelectorAll('section, .project-card, .timeline-item, .highlight-item').forEach(el => {
        observer.observe(el);
    });
}