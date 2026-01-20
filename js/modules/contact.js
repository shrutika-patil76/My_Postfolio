// Contact form module with EmailJS integration and debugging
export class ContactForm {
    constructor(form) {
        this.form = form;
        // EmailJS configuration (matches working test configuration)
        this.emailjsConfig = {
            serviceId: 'service_vd49k3g', // Updated service ID
            templateId: 'template_qdf8tc9', // Working template ID
            publicKey: 'GTKLxQBDS4H9pC8Di' // Working public key
        };
        this.init();
    }
    
    init() {
        // Debug: Check if EmailJS is loaded
        console.log('EmailJS loaded:', typeof emailjs !== 'undefined');
        
        // Initialize EmailJS
        if (typeof emailjs !== 'undefined') {
            emailjs.init(this.emailjsConfig.publicKey);
            console.log('EmailJS initialized with public key:', this.emailjsConfig.publicKey);
        } else {
            console.error('EmailJS not loaded! Check if the script is included.');
        }
        
        this.form.addEventListener('submit', (e) => {
            e.preventDefault();
            this.handleSubmit();
        });
    }
    
    async handleSubmit() {
        const formData = new FormData(this.form);
        const data = Object.fromEntries(formData);
        
        // Debug: Log form data
        console.log('Form data:', data);
        
        // Get submit button
        const submitBtn = this.form.querySelector('button[type="submit"]');
        const originalText = submitBtn.innerHTML;
        
        // Show loading state
        submitBtn.innerHTML = '<span>Sending...</span><i class="fas fa-spinner fa-spin"></i>';
        submitBtn.disabled = true;
        
        try {
            // Send email using EmailJS
            if (typeof emailjs !== 'undefined') {
                console.log('Attempting to send email with config:', this.emailjsConfig);
                
                const templateParams = {
                    from_name: data.name,
                    from_email: data.email,
                    subject: data.subject,
                    budget: data.budget || 'Not specified',
                    message: data.message,
                    to_email: 'shrutikapatil726@gmail.com'
                };
                
                console.log('Template parameters:', templateParams);
                
                const result = await emailjs.send(
                    this.emailjsConfig.serviceId,
                    this.emailjsConfig.templateId,
                    templateParams
                );
                
                console.log('EmailJS response:', result);
                
                // Show success message
                this.showMessage('Thank you for your message! I\'ll get back to you soon.', 'success');
                this.form.reset();
            } else {
                throw new Error('EmailJS not loaded');
            }
            
        } catch (error) {
            console.error('Email sending failed:', error);
            console.error('Error details:', error.text || error.message);
            
            // Show detailed error message
            let errorMessage = 'Failed to send message. ';
            if (error.text) {
                errorMessage += `Error: ${error.text}`;
            } else if (error.message) {
                errorMessage += `Error: ${error.message}`;
            }
            errorMessage += ' Please try again or email me directly at shrutikapatil726@gmail.com';
            
            this.showMessage(errorMessage, 'error');
        } finally {
            // Reset button
            submitBtn.innerHTML = originalText;
            submitBtn.disabled = false;
        }
    }
    
    showMessage(message, type) {
        // Create message element
        const messageEl = document.createElement('div');
        messageEl.className = `form-message ${type}`;
        messageEl.textContent = message;
        
        // Style the message
        messageEl.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            padding: 1rem 1.5rem;
            border-radius: 8px;
            color: white;
            font-weight: 500;
            z-index: 10000;
            animation: slideIn 0.3s ease;
            background: ${type === 'success' ? '#10b981' : '#ef4444'};
            box-shadow: 0 4px 12px rgba(0,0,0,0.15);
            max-width: 400px;
            word-wrap: break-word;
        `;
        
        // Add to page
        document.body.appendChild(messageEl);
        
        // Remove after 8 seconds (longer for error messages)
        setTimeout(() => {
            messageEl.style.animation = 'slideOut 0.3s ease';
            setTimeout(() => {
                if (document.body.contains(messageEl)) {
                    document.body.removeChild(messageEl);
                }
            }, 300);
        }, type === 'error' ? 8000 : 5000);
    }
}