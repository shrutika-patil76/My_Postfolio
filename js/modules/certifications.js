// Certifications lightbox module
export class CertificationLightbox {
    constructor() {
        this.modal = document.getElementById('cert-modal');
        this.modalImg = document.getElementById('cert-modal-img');
        this.captionText = document.getElementById('cert-caption');
        this.closeBtn = document.querySelector('.cert-modal-close');
        
        this.init();
    }
    
    init() {
        // Add click event to all certification cards
        const certCards = document.querySelectorAll('.certification-card');
        
        certCards.forEach(card => {
            card.addEventListener('click', () => {
                const imgSrc = card.dataset.certImage;
                const title = card.querySelector('h3').textContent;
                const issuer = card.querySelector('.cert-issuer').textContent;
                
                this.openModal(imgSrc, `${title} - ${issuer}`);
            });
        });
        
        // Close modal on close button click
        if (this.closeBtn) {
            this.closeBtn.addEventListener('click', () => {
                this.closeModal();
            });
        }
        
        // Close modal on outside click
        if (this.modal) {
            this.modal.addEventListener('click', (e) => {
                if (e.target === this.modal) {
                    this.closeModal();
                }
            });
        }
        
        // Close modal on ESC key
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && this.modal.style.display === 'block') {
                this.closeModal();
            }
        });
    }
    
    openModal(imgSrc, caption) {
        if (this.modal && this.modalImg && this.captionText) {
            this.modal.style.display = 'block';
            this.modalImg.src = imgSrc;
            this.captionText.textContent = caption;
            document.body.style.overflow = 'hidden'; // Prevent background scrolling
        }
    }
    
    closeModal() {
        if (this.modal) {
            this.modal.style.display = 'none';
            document.body.style.overflow = 'auto'; // Restore scrolling
        }
    }
}
