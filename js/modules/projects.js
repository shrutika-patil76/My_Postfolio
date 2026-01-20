// Projects filter and data module
export class ProjectFilter {
    constructor(container) {
        this.container = container;
        this.filterButtons = document.querySelectorAll('.filter-btn');
        this.projects = this.getProjectsData();
        
        this.init();
    }
    
    init() {
        this.renderProjects('all');
        
        this.filterButtons.forEach(btn => {
            btn.addEventListener('click', () => {
                const filter = btn.dataset.filter;
                
                // Update active button
                this.filterButtons.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                
                // Filter projects
                this.renderProjects(filter);
            });
        });
    }
    
    getProjectsData() {
        return [
            {
                title: 'Student Result Management System',
                description: 'A comprehensive Java Swing desktop application for managing student academic results at VIT Pune. Features role-based access for teachers and students, automatic SGPA calculation, PDF transcript generation, and complete CRUD operations with MySQL database integration.',
                category: 'fullstack',
                technologies: ['Java', 'Swing', 'MySQL', 'JDBC', 'iText PDF', 'Database Design'],
                icon: 'fas fa-graduation-cap',
                image: 'images/result.jpg', 
                github: 'https://github.com/shrutika-patil76/student-result-management-system',
                demo: '#'
            },
            {
                title: 'Bonafide Certificate Generation System',
                description: 'A comprehensive web-based application for generating and managing bonafide certificates for educational institutions. Features student application portal, admin dashboard, automated PDF generation using FPDF, email notifications via PHPMailer, and complete application tracking system.',
                category: 'fullstack',
                technologies: ['PHP', 'MySQL', 'HTML/CSS', 'JavaScript', 'FPDF', 'PHPMailer'],
                icon: 'fas fa-certificate',
                image: 'images/student.avif',
                github: 'https://github.com/shrutika-patil76/bonafide-generation-system',
                demo: '#'
            },
            {
                title: 'VocalGuard - AI Voice Deepfake Detection',
                description: 'Advanced AI-powered web application that detects voice deepfakes and synthetic audio with 90-99% accuracy. Features React frontend, Node.js backend, Python ML API with TensorFlow Lite, real-time audio processing, mel spectrogram visualization, and comprehensive analytics dashboard.',
                category: 'fullstack',
                technologies: ['React', 'Node.js', 'Python', 'TensorFlow Lite', 'Flask', 'AI/ML', 'Librosa'],
                icon: 'fas fa-microphone-alt',
                image: 'images/vocalguard.jpg', // Add your project screenshot here
                github: 'https://github.com/shrutika-patil76/VocalGuard',
                demo: '#'
            },
            {
                title: 'AI Movie Recommendation System',
                description: 'Comprehensive machine learning project implementing multiple recommendation algorithms including collaborative filtering, content-based filtering, matrix factorization (SVD), neural collaborative filtering, and hybrid approaches. Built with Flask web interface and trained on MovieLens 100K dataset.',
                category: 'fullstack',
                technologies: ['Python', 'Machine Learning', 'Flask', 'Pandas', 'Scikit-learn', 'Neural Networks', 'SVD'],
                icon: 'fas fa-film',
                image: 'images/movie.png', 
                github: 'https://github.com/shrutika-patil76/ai-movie-recommendation-system',
                demo: '#'
            },
            {
                title: 'IPv6 Migration Tool',
                description: 'Advanced Java GUI application for testing and comparing IPv6 migration strategies in containerized environments. Features Dual-Stack, Tunneling (6to4), and NAT64 implementations with real-time performance metrics, SSH automation, Docker orchestration, and comprehensive network analysis.',
                category: 'fullstack',
                technologies: ['Java', 'Docker', 'SSH', 'Networking', 'IPv6', 'Performance Testing', 'GUI'],
                icon: 'fas fa-network-wired',
                image: 'images/migration.png', 
                github: 'https://github.com/shrutika-patil76/ipv6-migration-tool',
                demo: '#'
            },
            {
                title: 'Personal Portfolio Website',
                description: 'Modern, responsive portfolio website built with vanilla JavaScript and modular architecture. Features dynamic timeline, project filtering, smooth animations, theme toggle, contact form, geometric background effects, and mobile-first responsive design showcasing my development journey and projects.',
                category: 'frontend',
                technologies: ['HTML5', 'CSS3', 'JavaScript', 'Responsive Design', 'Animations', 'Modular JS'],
                icon: 'fas fa-user',
                image: 'images/portfolio.jpg',
                github: 'https://github.com/shrutika-patil76/portfolio',
                demo: 'http://localhost:8000/portfolio.html'
            }
        ];
    }
    
    renderProjects(filter) {
        const filteredProjects = filter === 'all' 
            ? this.projects 
            : this.projects.filter(project => project.category === filter);
        
        this.container.innerHTML = filteredProjects.map(project => `
            <div class="project-card" data-category="${project.category}">
                <div class="project-image">
                    <img src="${project.image}" alt="${project.title}" onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';">
                    <div class="project-icon-fallback" style="display:none;">
                        <i class="${project.icon}"></i>
                    </div>
                </div>
                <div class="project-content">
                    <h3>${project.title}</h3>
                    <p class="project-description">${project.description}</p>
                    <div class="project-tech">
                        ${project.technologies.map(tech => `<span>${tech}</span>`).join('')}
                    </div>
                    <div class="project-links">
                        <a href="${project.demo}" class="project-link">
                            <i class="fas fa-external-link-alt"></i> Live Demo
                        </a>
                        <a href="${project.github}" class="project-link">
                            <i class="fab fa-github"></i> Code
                        </a>
                    </div>
                </div>
            </div>
        `).join('');
    }
}