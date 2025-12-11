// Language switching functionality
let currentLang = 'en';

document.querySelectorAll('.lang-btn:not(.others-btn)').forEach(btn => {
  btn.addEventListener('click', function() {
    // Remove active class from all buttons except Others
    document.querySelectorAll('.lang-btn:not(.others-btn)').forEach(b => b.classList.remove('active'));
    // Add active class to clicked button
    this.classList.add('active');
    
    // Close dropdown if open
    const dropdown = document.getElementById('languageDropdown');
    if (dropdown) {
      dropdown.classList.remove('show');
    }
    
    // Update language
    currentLang = this.getAttribute('data-lang');
    updateLanguage(currentLang);
  });
});

// Others button dropdown toggle
const othersBtn = document.getElementById('othersBtn');
const languageDropdown = document.getElementById('languageDropdown');

if (othersBtn && languageDropdown) {
  othersBtn.addEventListener('click', function(e) {
    e.stopPropagation();
    languageDropdown.classList.toggle('show');
  });

  // Close dropdown when clicking outside
  document.addEventListener('click', function(e) {
    if (!othersBtn.contains(e.target) && !languageDropdown.contains(e.target)) {
      languageDropdown.classList.remove('show');
    }
  });

  // Handle language selection from dropdown
  languageDropdown.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', function(e) {
      e.preventDefault();
      const lang = this.getAttribute('data-lang');
      currentLang = lang;
      updateLanguage(lang);
      languageDropdown.classList.remove('show');
      
      // Remove active from English, make Others active
      document.querySelectorAll('.lang-btn:not(.others-btn)').forEach(b => b.classList.remove('active'));
      othersBtn.classList.add('active');
    });
  });
}

function updateLanguage(lang) {
  // Update all elements with data-en and data-tr attributes
  document.querySelectorAll('[data-en]').forEach(element => {
    const enText = element.getAttribute('data-en');
    const trText = element.getAttribute('data-tr');
    
    if (lang === 'tr' && trText) {
      if (element.tagName === 'INPUT' && element.hasAttribute('data-en-placeholder')) {
        element.placeholder = element.getAttribute('data-tr-placeholder');
      } else {
        element.textContent = trText;
      }
    } else if (lang === 'en' && enText) {
      if (element.tagName === 'INPUT' && element.hasAttribute('data-en-placeholder')) {
        element.placeholder = element.getAttribute('data-en-placeholder');
      } else {
        element.textContent = enText;
      }
    }
  });
}

// Smooth scroll for navigation links
document.querySelectorAll('.nav-link, .country-btn, .footer-section a').forEach(link => {
  link.addEventListener('click', function(e) {
    const href = this.getAttribute('href');
    if (href && href.startsWith('#')) {
      e.preventDefault();
      const targetId = href.substring(1);
      const targetElement = document.getElementById(targetId);
      if (targetElement) {
        targetElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  });
});

// Add animation on scroll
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

// Observe all cards for animation
document.addEventListener('DOMContentLoaded', function() {
  const cards = document.querySelectorAll('.travel-card, .video-card, .place-card, .guide-card, .city-card, .feature-card');
  cards.forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(20px)';
    card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(card);
  });
});

// Video play button handlers
document.querySelectorAll('.play-button').forEach(btn => {
  btn.addEventListener('click', function() {
    const videoTitle = this.closest('.video-card').querySelector('h3').textContent;
    alert('Playing: ' + videoTitle);
    // You can implement video modal or navigation here
  });
});

// Photo upload functionality
function handlePhotoUpload(input, previewId) {
  const file = input.files[0];
  if (file) {
    const reader = new FileReader();
    reader.onload = function(e) {
      const preview = document.getElementById(previewId);
      const label = input.closest('.photo-upload-placeholder').querySelector('.photo-upload-label');
      preview.src = e.target.result;
      preview.style.display = 'block';
      label.style.display = 'none';
    };
    reader.readAsDataURL(file);
  }
}
