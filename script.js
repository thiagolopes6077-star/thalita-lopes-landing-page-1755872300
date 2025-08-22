// Aguarda o carregamento completo da página
document.addEventListener('DOMContentLoaded', function() {
    
    // Header scroll effect
    const header = document.querySelector('.header');
    let lastScrollTop = 0;
    
    window.addEventListener('scroll', function() {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        
        if (scrollTop > 100) {
            header.style.background = 'rgba(255, 255, 255, 0.95)';
            header.style.backdropFilter = 'blur(10px)';
        } else {
            header.style.background = '#ffffff';
            header.style.backdropFilter = 'none';
        }
        
        lastScrollTop = scrollTop;
    });
    
    // Smooth scroll para links internos
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
    
    // Animação de entrada para elementos
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    // Observa elementos para animação
    const animatedElements = document.querySelectorAll('.benefit-item, .step, .audience-item, .testimonial');
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
    
    // Efeito de hover nos botões CTA
    const ctaButtons = document.querySelectorAll('.cta-button');
    ctaButtons.forEach(button => {
        button.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-3px) scale(1.05)';
        });
        
        button.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });
    
    // Contador de urgência
    const urgencyElements = document.querySelectorAll('.urgency');
    urgencyElements.forEach(element => {
        setInterval(() => {
            element.style.opacity = element.style.opacity === '0.7' ? '1' : '0.7';
        }, 1000);
    });
    
    // Efeito parallax suave no hero
    const heroBackground = document.querySelector('.hero-bg-image');
    if (heroBackground) {
        window.addEventListener('scroll', function() {
            const scrolled = window.pageYOffset;
            const rate = scrolled * -0.5;
            heroBackground.style.transform = `translateY(${rate}px)`;
        });
    }
    
    // Animação das estrelas nos depoimentos
    const stars = document.querySelectorAll('.testimonial-stars i');
    stars.forEach((star, index) => {
        star.addEventListener('mouseenter', function() {
            // Anima todas as estrelas até a atual
            for (let i = 0; i <= index; i++) {
                stars[i].style.transform = 'scale(1.2)';
                stars[i].style.color = '#ffd700';
            }
        });
        
        star.addEventListener('mouseleave', function() {
            // Volta ao estado normal
            stars.forEach(s => {
                s.style.transform = 'scale(1)';
                s.style.color = '#d4af37';
            });
        });
    });
    
    // Efeito de digitação no título principal
    const heroTitle = document.querySelector('.hero-title');
    if (heroTitle) {
        const text = heroTitle.textContent;
        heroTitle.textContent = '';
        heroTitle.style.borderRight = '2px solid #4a7c59';
        
        let i = 0;
        const typeWriter = () => {
            if (i < text.length) {
                heroTitle.textContent += text.charAt(i);
                i++;
                setTimeout(typeWriter, 50);
            } else {
                // Remove o cursor após terminar
                setTimeout(() => {
                    heroTitle.style.borderRight = 'none';
                }, 1000);
            }
        };
        
        // Inicia a animação após um pequeno delay
        setTimeout(typeWriter, 1000);
    }
    
    // Tracking de cliques nos CTAs para analytics (simulado)
    const trackCTAClick = (buttonText) => {
        console.log(`CTA clicked: ${buttonText}`);
        // Aqui você pode adicionar código para Google Analytics, Facebook Pixel, etc.
        // gtag('event', 'click', { 'event_category': 'CTA', 'event_label': buttonText });
    };
    
    ctaButtons.forEach(button => {
        button.addEventListener('click', function() {
            trackCTAClick(this.textContent.trim());
        });
    });
    

    // Efeito de shake no botão flutuante do WhatsApp
    const floatingWhatsApp = document.querySelector('.floating-whatsapp');
    if (floatingWhatsApp) {
        setInterval(() => {
            floatingWhatsApp.style.animation = 'none';
            setTimeout(() => {
                floatingWhatsApp.style.animation = 'bounce 2s infinite';
            }, 100);
        }, 10000); // Shake a cada 10 segundos
    }
    
    // Prevenção de spam nos botões CTA
    let lastClickTime = 0;
    const clickCooldown = 2000; // 2 segundos
    
    ctaButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            const now = Date.now();
            if (now - lastClickTime < clickCooldown) {
                e.preventDefault();
                return false;
            }
            lastClickTime = now;
        });
    });
    
    // Adiciona classe para elementos visíveis
    const addVisibleClass = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, { threshold: 0.1 });
    
    document.querySelectorAll('section').forEach(section => {
        addVisibleClass.observe(section);
    });
});

// Função para mostrar loading nos botões CTA
function showButtonLoading(button) {
    const originalText = button.innerHTML;
    button.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Redirecionando...';
    button.style.pointerEvents = 'none';
    
    setTimeout(() => {
        button.innerHTML = originalText;
        button.style.pointerEvents = 'auto';
    }, 2000);
}

// Event listener para mostrar loading nos CTAs
document.addEventListener('DOMContentLoaded', function() {
    const ctaButtons = document.querySelectorAll('.cta-button, .contact-button');
    ctaButtons.forEach(button => {
        button.addEventListener('click', function() {
            showButtonLoading(this);
        });
    });
});

