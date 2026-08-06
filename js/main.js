/**
 * Premium Sports Equipment & Cricket Shop
 * Global Scripts & Interactions
 */

document.addEventListener('DOMContentLoaded', () => {
  // Initialize Core Systems

  initThemeSystem();
  initCustomCursor();
  initScrollEffects();
  initMobileNavigation();
  initScrollReveal();
  initButtonRipples();
  initDropdowns();
  initScrollToTop();
});

/* --- 1. Dropdown Menus --- */
function initDropdowns() {
  const dropdownToggles = document.querySelectorAll('.nav-item.dropdown > a');
  
  dropdownToggles.forEach(toggle => {
    toggle.addEventListener('click', function(e) {
      e.preventDefault();
      const parent = this.closest('.dropdown');
      const menu = parent.querySelector('.dropdown-menu');
      
      // Close other open menus
      document.querySelectorAll('.dropdown-menu.show').forEach(openMenu => {
        if (openMenu !== menu) openMenu.classList.remove('show');
      });
      
      menu.classList.toggle('show');
    });
  });

  // Close dropdown when clicking outside
  document.addEventListener('click', function(e) {
    if (!e.target.closest('.dropdown')) {
      document.querySelectorAll('.dropdown-menu.show').forEach(menu => {
        menu.classList.remove('show');
      });
    }
  });
}

/* --- 2. Dark & Light Theme Switcher --- */
function initThemeSystem() {
  const themeToggles = document.querySelectorAll('.theme-toggle-btn');
  if (themeToggles.length === 0) return;

  // Check saved theme or default to dark
  const savedTheme = localStorage.getItem('theme') || 'dark';
  document.body.setAttribute('data-theme', savedTheme);

  themeToggles.forEach(themeToggle => {
    themeToggle.addEventListener('click', () => {
      const currentTheme = document.body.getAttribute('data-theme');
      const newTheme = currentTheme === 'light' ? 'dark' : 'light';
      
      document.body.setAttribute('data-theme', newTheme);
      localStorage.setItem('theme', newTheme);
    });
  });
}

/* --- 3. Custom Cursor (Desktop Only) --- */
function initCustomCursor() {
  // Check if it's a touch device
  if ('ontouchstart' in window || navigator.maxTouchPoints > 0) return;

  const cursor = document.createElement('div');
  cursor.className = 'custom-cursor';
  const cursorRing = document.createElement('div');
  cursorRing.className = 'custom-cursor-ring';

  document.body.appendChild(cursor);
  document.body.appendChild(cursorRing);

  let mouseX = 0, mouseY = 0;
  let ringX = 0, ringY = 0;

  document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    
    cursor.style.left = mouseX + 'px';
    cursor.style.top = mouseY + 'px';
  });

  // Smooth lagging effect for the cursor outer ring
  function animateRing() {
    ringX += (mouseX - ringX) * 0.12;
    ringY += (mouseY - ringY) * 0.12;
    
    cursorRing.style.left = ringX + 'px';
    cursorRing.style.top = ringY + 'px';
    
    requestAnimationFrame(animateRing);
  }
  animateRing();

  // Hover states using event delegation (covers dynamically added elements as well)
  document.addEventListener('mouseover', (e) => {
    const interactive = e.target.closest('a, button, select, input, textarea, .sport-card, .product-card, [role="button"]');
    if (interactive) {
      cursor.classList.add('hover');
      cursorRing.classList.add('hover');
    }
  });
  
  document.addEventListener('mouseout', (e) => {
    const interactive = e.target.closest('a, button, select, input, textarea, .sport-card, .product-card, [role="button"]');
    if (interactive) {
      cursor.classList.remove('hover');
      cursorRing.classList.remove('hover');
    }
  });
}

/* --- 4. Scroll Progress & Sticky Shrinking Header --- */
function initScrollEffects() {
  const header = document.querySelector('.header-main');
  const progressBar = document.querySelector('.scroll-progress-bar');
  let lastScrollY = window.scrollY;

  window.addEventListener('scroll', () => {
    const currentScrollY = window.scrollY;
    
    // 1. Sticky Header
    if (header) {
      if (currentScrollY > 50) {
        header.classList.add('sticky');
      } else {
        header.classList.remove('sticky');
      }
      

    }

    // 2. Scroll Progress indicator
    if (progressBar) {
      const windowHeight = document.documentElement.scrollHeight - window.documentElement.clientHeight;
      const scrollPercentage = (currentScrollY / windowHeight) * 100;
      progressBar.style.width = scrollPercentage + '%';
    }

    lastScrollY = currentScrollY;
  }, { passive: true });
}

/* --- 5. Mobile Navigation Menu Toggle --- */
function initMobileNavigation() {
  const toggle = document.querySelector('.mobile-nav-toggle');
  const menu = document.querySelector('.nav-menu');
  const header = document.querySelector('.header-main');
  
  if (!toggle || !menu) return;

  toggle.addEventListener('click', () => {
    const isActive = menu.classList.toggle('active');
    toggle.classList.toggle('bi-x'); // Toggle close icon (assuming bootstrap icons)
    toggle.classList.toggle('bi-list');
    
    if (header) {
      if (isActive) {
        header.classList.add('active-menu');
      } else {
        header.classList.remove('active-menu');
      }
    }
  });

  // Close menu when links are clicked
  const navLinks = document.querySelectorAll('.nav-link');
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      if (link.closest('.dropdown')) return;
      menu.classList.remove('active');
      toggle.classList.add('bi-list');
      toggle.classList.remove('bi-x');
      if (header) header.classList.remove('active-menu');
    });
  });
}

/* --- 6. Scroll Reveal Observer --- */
function initScrollReveal() {
  // Detect animation support
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const revealElements = document.querySelectorAll('.reveal, .typography-reveal');
  
  const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.15 // Trigger when 15% is visible
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        
        // Stagger container child reveal triggers
        if (entry.target.classList.contains('stagger-container')) {
          const children = entry.target.querySelectorAll('.reveal');
          children.forEach(child => child.classList.add('active'));
        }
        
        // Stop observing once animation triggers (runs once per section)
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  revealElements.forEach(element => {
    observer.observe(element);
  });
}

/* --- 7. Button Ripples & Hover Elevate --- */
function initButtonRipples() {
  const buttons = document.querySelectorAll('.btn-premium, .btn-action');
  
  buttons.forEach(button => {
    button.addEventListener('click', function(e) {
      // Find relative click positions
      const x = e.clientX - e.target.getBoundingClientRect().left;
      const y = e.clientY - e.target.getBoundingClientRect().top;
      
      const ripple = document.createElement('span');
      ripple.className = 'ripple';
      ripple.style.left = `${x}px`;
      ripple.style.top = `${y}px`;
      
      this.appendChild(ripple);
      
      setTimeout(() => {
        ripple.remove();
      }, 600);
    });
  });
}

/* --- Global Helpers --- */

// Custom Alert System
window.showToast = function(message, type = 'success') {
  const alertBox = document.createElement('div');
  alertBox.className = `custom-alert ${type}`;
  
  let iconHtml = '<i class="bi bi-check-circle-fill"></i>';
  if (type === 'info') {
    iconHtml = '<i class="bi bi-info-circle-fill"></i>';
  } else if (type === 'error') {
    iconHtml = '<i class="bi bi-exclamation-triangle-fill"></i>';
  }
  
  alertBox.innerHTML = `
    ${iconHtml}
    <div>
      <p style="margin: 0; font-family: var(--font-display); font-weight: 700; font-size: 0.9rem;">${message}</p>
    </div>
  `;
  
  document.body.appendChild(alertBox);
  
  // Stagger entry
  setTimeout(() => {
    alertBox.classList.add('active');
  }, 100);
  
  // Stagger removal
  setTimeout(() => {
    alertBox.classList.remove('active');
    setTimeout(() => {
      alertBox.remove();
    }, 500);
  }, 3500);
};

// Global simple cart tracking helper
window.miniCart = {
  items: JSON.parse(localStorage.getItem('cart_items')) || [],
  
  addItem(id, name, price, img, quantity = 1) {
    const existing = this.items.find(item => item.id === id);
    if (existing) {
      existing.quantity += quantity;
    } else {
      this.items.push({ id, name, price, img, quantity });
    }
    this.save();
    this.updateUI();
    window.showToast(`${name} added to cart!`);
  },
  
  save() {
    localStorage.setItem('cart_items', JSON.stringify(this.items));
  },
  
  updateUI() {
    const counts = document.querySelectorAll('.cart-count');
    const totalCount = this.items.reduce((acc, item) => acc + item.quantity, 0);
    counts.forEach(count => {
      count.textContent = totalCount;
      count.style.display = totalCount > 0 ? 'flex' : 'none';
    });
  }
};

// Initialize minicart UI counters
window.addEventListener('load', () => {
  window.miniCart.updateUI();
});

/* --- Scroll To Top Button --- */
function initScrollToTop() {
  const scrollBtn = document.createElement('button');
  scrollBtn.innerHTML = '<i class="bi bi-arrow-up"></i>';
  scrollBtn.className = 'scroll-top-btn';
  // Check if body exists before appending
  if (document.body) {
    document.body.appendChild(scrollBtn);
  } else {
    document.addEventListener('DOMContentLoaded', () => {
      document.body.appendChild(scrollBtn);
    });
  }

  window.addEventListener('scroll', () => {
    if (window.scrollY > 300) {
      scrollBtn.classList.add('active');
    } else {
      scrollBtn.classList.remove('active');
    }
  });

  scrollBtn.addEventListener('click', () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });
}
