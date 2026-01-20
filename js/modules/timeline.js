// Timeline module for experience section
export class Timeline {
    constructor(container) {
        this.container = container;
        this.experiences = this.getExperienceData();
        
        this.init();
    }
    
    init() {
        this.renderTimeline();
    }
    
    getExperienceData() {
        return [
            {
                title: 'Diploma in Computer Engineering',
                company: 'Maharashtra State Board Of Education, Mumbai',
                location: 'Government Polytechnic Miraj',
                duration: '2021-2024',
                type: 'Diploma Education',
                description: 'Completed Diploma in Computer Engineering with exceptional academic performance, achieving 94.57% aggregate. Gained comprehensive knowledge in programming, software development, and computer systems with hands-on practical experience.',
                achievements: [
                    'Achieved outstanding 94.57% aggregate score',
                    'Completed comprehensive curriculum in computer engineering',
                    'Developed strong foundation in programming and software development',
                    'Gained practical experience through laboratory work and projects',
                    'Excelled in core subjects including programming, databases, and system design'
                ],
                technologies: ['Java', 'Python', 'C++', 'Data Structures', 'Web Development', 'Software Engineering']
            },
            {
                title: 'Machine Learning Intern',
                company: 'Softron',
                location: 'Kolhapur,Maharashtra',
                duration: 'June 2022 - July 2022',
                type: 'Internship',
                description: 'Comprehensive Machine Learning internship using Python, working in-depth from problem definition to data preprocessing and model building through evaluation. Built a real-time Facial Recognition system to capture and recognize human faces using OpenCV and Machine Learning algorithms.',
                achievements: [
                    'Developed real-time Facial Recognition system using OpenCV',
                    'Gained hands-on experience in complete ML pipeline from data preprocessing to model evaluation',
                    'Implemented computer vision algorithms for face detection and recognition',
                    'Worked with Python libraries for machine learning and image processing',
                    'Applied problem-solving skills to real-world ML challenges'
                ],
                technologies: ['Python', 'Machine Learning', 'OpenCV', 'Computer Vision']
            },
            {
                title: 'Bachelor of Technology in Computer Science',
                company: 'Vishwakarma Institute Of Technology,Pune.',
                location: 'Pune, Maharashtra',
                duration: '2024 - 2027',
                type: 'Bachelor Education',
                description: 'Currently pursuing Bachelor of Technology in Computer Science with focus on advanced programming, software engineering, and emerging technologies. Building upon strong foundation from diploma to explore cutting-edge areas like AI, machine learning, and full-stack development.',
                achievements: [
                    'Maintaining excellent academic performance(CGPA-9.11)',
                    'Actively participating in coding competitions',
                    'Working on advanced projects in AI and web development',
                    'Contributing to open-source projects and building portfolio',
                    'Developing expertise in modern software development practices'
                ],
                technologies: ['Advanced Java', 'Python', 'JavaScript', 'React', 'Node.js', 'AI/ML', 'Data Science', 'Cloud Computing', 'DevOps', 'System Design']
            }
        ];
    }
    
    renderTimeline() {
        this.container.innerHTML = this.experiences.map(exp => `
            <div class="timeline-item">
                <div class="timeline-marker"></div>
                <div class="timeline-content">
                    <div class="timeline-header">
                        <h3>${exp.title}</h3>
                        <span class="company">${exp.company}</span>
                        <span class="duration">${exp.duration}</span>
                    </div>
                    <p>${exp.description}</p>
                    <div class="timeline-skills">
                        ${exp.technologies.map(tech => `<span>${tech}</span>`).join('')}
                    </div>
                </div>
            </div>
        `).join('');
    }
}