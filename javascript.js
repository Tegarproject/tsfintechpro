// Navbar scroll effect
window.addEventListener('scroll', function() {
  const navbar = document.querySelector('.navbar');
  if (window.scrollY > 50) {
    navbar.style.background = 'rgba(0, 0, 0, 0.98)';
    navbar.style.boxShadow = '0 5px 20px rgba(0, 0, 0, 0.3)';
  } else {
    navbar.style.background = 'rgba(0, 0, 0, 0.95)';
    navbar.style.boxShadow = 'none';
  }
});

// Smooth scroll untuk navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      target.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
      
      // Close mobile menu after click
      const navbarCollapse = document.querySelector('.navbar-collapse');
      if (navbarCollapse.classList.contains('show')) {
        navbarCollapse.classList.remove('show');
      }
    }
  });
});

// Active navigation highlight
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-link');

window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(section => {
    const sectionTop = section.offsetTop;
    const sectionHeight = section.clientHeight;
    if (scrollY >= (sectionTop - 100)) {
      current = section.getAttribute('id');
    }
  });

  navLinks.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === `#${current}`) {
      link.classList.add('active');
    }
  });
});

// Intersection Observer untuk animasi scroll
const observerOptions = {
  threshold: 0.1,
  rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
    }
  });
}, observerOptions);

// Observasi semua elements yang perlu animasi fade-in/slide-up
document.querySelectorAll('.stat-card, .fade-in-up, .animate-on-scroll').forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(20px)';
  el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
  observer.observe(el);
});

// Observe semua elemen yang perlu animasi
document.querySelectorAll('.service-card, .portfolio-card, .stat-card').forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(30px)';
  el.style.transition = 'all 0.6s ease-out';
  observer.observe(el);
});

// Parallax effect untuk hero section
window.addEventListener('scroll', () => {
  const scrolled = window.scrollY;
  const heroContent = document.querySelector('.hero-content');
  const profileImg = document.querySelector('.profile-img');
  
  if (heroContent && window.innerWidth > 768) {
    heroContent.style.transform = `translateY(${scrolled * 0.3}px)`;
  }
  
  if (profileImg && window.innerWidth > 768) {
    profileImg.style.transform = `translateY(${scrolled * 0.2}px)`;
  }
});

// Typing effect untuk hero title
const heroTitle = document.querySelector('.hero-title');
if (heroTitle) {
  const text = heroTitle.textContent;
  heroTitle.textContent = '';
  heroTitle.style.opacity = '1';
  
  let i = 0;
  const typeWriter = () => {
    if (i < text.length) {
      heroTitle.textContent += text.charAt(i);
      i++;
      setTimeout(typeWriter, 50);
    }
  };
  
  setTimeout(typeWriter, 500);
}

// Form submission handler dengan animasi
const contactForm = document.querySelector('form[name="contact-form"]');
const btnKirim = document.querySelector('.btn-kirim');
const btnLoading = document.querySelector('.btn-loading');
const myAlert = document.querySelector('.my-alert');

if (contactForm) {
  contactForm.addEventListener('submit', function(e) {
    e.preventDefault();
    
    // Show loading button
    btnKirim.classList.add('d-none');
    btnLoading.classList.remove('d-none');
    
    // Get form data
    const formData = new FormData(contactForm);
    const scriptURL = 'https://script.google.com/macros/s/AKfycbwb2Jmcc3jXa3HkLWS8lqfLr9mmkTKkBbhMLiGSFBaIRaUuoL6kQXMoTCpfH5qo3FGq/exec';
    
    fetch(scriptURL, { method: 'POST', body: formData })
      .then(response => {
        // Show success alert
        btnKirim.classList.remove('d-none');
        btnLoading.classList.add('d-none');
        myAlert.classList.remove('d-none');
        
        // Reset form
        contactForm.reset();
        
        // Hide alert after 5 seconds
        setTimeout(() => {
          myAlert.classList.add('d-none');
        }, 5000);
        
        // Smooth scroll to alert
        myAlert.scrollIntoView({ behavior: 'smooth', block: 'center' });
      })
      .catch(error => {
        console.error('Error!', error.message);
        btnKirim.classList.remove('d-none');
        btnLoading.classList.add('d-none');
        alert('Maaf, terjadi kesalahan. Silakan coba lagi.');
      });
  });
}

// Hover effect untuk service cards
document.querySelectorAll('.service-card').forEach(card => {
  card.addEventListener('mouseenter', function() {
    this.style.background = 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)';
    this.querySelectorAll('.service-title, .service-description').forEach(el => {
      el.style.color = 'white';
    });
    const icon = this.querySelector('.service-icon');
    icon.style.background = 'white';
    icon.style.color = '#667eea';
  });
  
  card.addEventListener('mouseleave', function() {
    this.style.background = 'white';
    this.querySelectorAll('.service-title').forEach(el => {
      el.style.color = '#333';
    });
    this.querySelectorAll('.service-description').forEach(el => {
      el.style.color = '#666';
    });
    const icon = this.querySelector('.service-icon');
    icon.style.background = 'linear-gradient(45deg, #00d4ff, #0066ff)';
    icon.style.color = 'white';
  });
});

// Portfolio card tilt effect
document.querySelectorAll('.portfolio-card').forEach(card => {
  card.addEventListener('mousemove', function(e) {
    if (window.innerWidth > 768) {
      const rect = this.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      
      const rotateX = (y - centerY) / 20;
      const rotateY = (centerX - x) / 20;
      
      this.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-10px)`;
    }
  });
  
  card.addEventListener('mouseleave', function() {
    this.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateY(0)';
  });
});

// Add ripple effect to buttons
document.querySelectorAll('.btn-primary-custom, .btn-outline-custom').forEach(button => {
  button.addEventListener('click', function(e) {
    const ripple = document.createElement('span');
    const rect = this.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    const x = e.clientX - rect.left - size / 2;
    const y = e.clientY - rect.top - size / 2;
    
    ripple.style.width = ripple.style.height = size + 'px';
    ripple.style.left = x + 'px';
    ripple.style.top = y + 'px';
    ripple.classList.add('ripple');
    
    this.appendChild(ripple);
    
    setTimeout(() => ripple.remove(), 600);
  });
});

// Add ripple CSS
const style = document.createElement('style');
style.textContent = `
  .ripple {
    position: absolute;
    border-radius: 50%;
    background: rgba(255, 255, 255, 0.5);
    transform: scale(0);
    animation: ripple-animation 0.6s ease-out;
    pointer-events: none;
  }
  
  @keyframes ripple-animation {
    to {
      transform: scale(4);
      opacity: 0;
    }
  }
  
  .nav-link.active {
    color: #00d4ff !important;
  }
  
  .service-card, .portfolio-card {
    transition: all 0.3s ease;
  }
`;
document.head.appendChild(style);

// Lazy loading untuk gambar (jika ada)
if ('IntersectionObserver' in window) {
  const imageObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const img = entry.target;
        img.src = img.dataset.src;
        img.classList.add('loaded');
        observer.unobserve(img);
      }
    });
  });
  
  document.querySelectorAll('img[data-src]').forEach(img => {
    imageObserver.observe(img);
  });
}

// Add scroll to top button
const scrollTopBtn = document.createElement('button');
scrollTopBtn.innerHTML = '<i class="bi bi-arrow-up"></i>';
scrollTopBtn.className = 'scroll-to-top';
scrollTopBtn.style.cssText = `
  position: fixed;
  bottom: 30px;
  right: 30px;
  width: 50px;
  height: 50px;
  border-radius: 50%;
  background: linear-gradient(45deg, #00d4ff, #0066ff);
  border: none;
  color: white;
  font-size: 1.5rem;
  cursor: pointer;
  opacity: 0;
  transition: all 0.3s ease;
  z-index: 1000;
  box-shadow: 0 5px 20px rgba(0, 212, 255, 0.3);
`;

document.body.appendChild(scrollTopBtn);

window.addEventListener('scroll', () => {
  if (window.scrollY > 300) {
    scrollTopBtn.style.opacity = '1';
    scrollTopBtn.style.pointerEvents = 'auto';
  } else {
    scrollTopBtn.style.opacity = '0';
    scrollTopBtn.style.pointerEvents = 'none';
  }
});

scrollTopBtn.addEventListener('click', () => {
  window.scrollTo({
    top: 0,
    behavior: 'smooth'
  });
});

scrollTopBtn.addEventListener('mouseenter', function() {
  this.style.transform = 'translateY(-5px)';
  this.style.boxShadow = '0 10px 30px rgba(0, 212, 255, 0.4)';
});

scrollTopBtn.addEventListener('mouseleave', function() {
  this.style.transform = 'translateY(0)';
  this.style.boxShadow = '0 5px 20px rgba(0, 212, 255, 0.3)';
});

// Console message
console.log('%c👋 Halo! Terima kasih telah mengunjungi website saya!', 'color: #00d4ff; font-size: 20px; font-weight: bold;');
console.log('%cJika Anda tertarik untuk berkolaborasi, jangan ragu untuk menghubungi saya!', 'color: #666; font-size: 14px;');