// Navbar Scroll Effect
window.addEventListener('scroll', () => {
    const navbar = document.getElementById('navbar');
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Scroll Reveal
const reveal = () => {
    const reveals = document.querySelectorAll('.fade-up, .reveal');
    reveals.forEach(el => {
        const windowHeight = window.innerHeight;
        const revealTop = el.getBoundingClientRect().top;
        const revealPoint = 100;

        if (revealTop < windowHeight - revealPoint) {
            el.classList.add('active');
        }
    });
}

window.addEventListener('scroll', reveal);
window.addEventListener('load', reveal);

// WhatsApp Form Handler
const form = document.getElementById('callRequestForm');
if (form) {
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const name = document.getElementById('userName').value;
        const phone = document.getElementById('userPhone').value;
        const message = document.getElementById('userMessage').value;
        
        const waNumber = "919393127259";
        const text = `*New Call Request from Website*%0A%0A*Name:* ${name}%0A*Phone:* ${phone}%0A*Message:* ${message || 'No additional message'}`;
        
        const waUrl = `https://wa.me/${waNumber}?text=${text}`;
        
        window.open(waUrl, '_blank');
        
        // Success feedback
        form.innerHTML = `<div style="text-align:center; padding: 20px;">
            <i class="fas fa-check-circle" style="font-size: 50px; color: #25D366; margin-bottom: 20px;"></i>
            <h3 style="color: #333;">Request Sent!</h3>
            <p style="color: #666;">Opening WhatsApp to complete your request...</p>
        </div>`;
    });
}

// Mobile Menu
const mobileToggle = document.getElementById('mobile-menu');
const navLinks = document.querySelector('.nav-links');

if (mobileToggle) {
    mobileToggle.addEventListener('click', () => {
        navLinks.style.display = navLinks.style.display === 'flex' ? 'none' : 'flex';
    });
}
