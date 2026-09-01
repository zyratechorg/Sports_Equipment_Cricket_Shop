/**
 * Premium Sports Equipment & Cricket Shop
 * Global Scripts & Interactions
 */

// Immediate direction set to prevent layout shifts
(() => {
  const savedDir = localStorage.getItem('dir') || 'ltr';
  document.documentElement.setAttribute('dir', savedDir);
})();

document.addEventListener('DOMContentLoaded', () => {
  // Initialize Core Systems

  initDirectionSystem();
  initThemeSystem();
  initCustomCursor();
  initScrollEffects();
  initMobileNavigation();
  initScrollReveal();
  initButtonRipples();
  initDropdowns();
  initScrollToTop();
  initBulkOrderModal();
  window.miniCart.init();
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

/* --- Theme/Direction System (RTL Persistence) --- */
/* --- Theme/Direction System (RTL Persistence) --- */
function initDirectionSystem() {
  const savedDir = localStorage.getItem('dir') || 'ltr';
  document.documentElement.setAttribute('dir', savedDir);

  const dirToggleBtns = document.querySelectorAll('.dir-toggle-btn');
  const langSelectors = document.querySelectorAll('select[aria-label="Language Selector"]');

  updateDirUI(savedDir);

  dirToggleBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const currentDir = document.documentElement.getAttribute('dir') || 'ltr';
      const newDir = currentDir === 'rtl' ? 'ltr' : 'rtl';
      
      document.documentElement.setAttribute('dir', newDir);
      localStorage.setItem('dir', newDir);
      
      updateDirUI(newDir);
      
      if (window.showToast) {
        window.showToast(newDir === 'rtl' ? 'Switched to RTL Layout (Arabic)' : 'Switched to LTR Layout (English)', 'info');
      }
    });
  });

  langSelectors.forEach(select => {
    select.removeAttribute('onchange');
    select.addEventListener('change', function() {
      const newDir = this.value === 'ar' ? 'rtl' : 'ltr';
      document.documentElement.setAttribute('dir', newDir);
      localStorage.setItem('dir', newDir);
      updateDirUI(newDir);
    });
  });

  function updateDirUI(dir) {
    langSelectors.forEach(select => {
      select.value = dir === 'rtl' ? 'ar' : 'en';
    });
    dirToggleBtns.forEach(btn => {
      if (dir === 'rtl') {
        btn.classList.add('active-rtl');
        btn.setAttribute('title', 'Switch to LTR Layout');
      } else {
        btn.classList.remove('active-rtl');
        btn.setAttribute('title', 'Switch to RTL Layout');
      }
    });
  }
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
      const windowHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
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
  
  init() {
    // 1. Create and inject Cart Drawer and Overlay HTML
    if (!document.querySelector('.cart-drawer')) {
      const overlay = document.createElement('div');
      overlay.className = 'cart-drawer-overlay';
      document.body.appendChild(overlay);
      
      const drawer = document.createElement('div');
      drawer.className = 'cart-drawer';
      drawer.innerHTML = `
        <div class="cart-drawer-header">
          <h3 class="cart-drawer-title">YOUR CART (<span class="cart-drawer-count">0</span>)</h3>
          <button class="cart-drawer-close" aria-label="Close Cart"><i class="bi bi-x-lg"></i></button>
        </div>
        <div class="cart-drawer-body"></div>
        <div class="cart-drawer-footer">
          <div class="cart-drawer-subtotal">
            <span>Subtotal:</span>
            <span class="cart-drawer-total-price">$0.00</span>
          </div>
          <div class="cart-drawer-actions">
            <button class="btn-premium btn-outline-white w-100 justify-content-center btn-clear-cart">Clear Cart</button>
            <button class="btn-premium btn-volt w-100 justify-content-center btn-checkout">Proceed to Checkout <i class="bi bi-arrow-right"></i></button>
          </div>
        </div>
      `;
      document.body.appendChild(drawer);
      
      // 2. Add Event Listeners for closing the cart drawer
      overlay.addEventListener('click', () => this.close());
      drawer.querySelector('.cart-drawer-close').addEventListener('click', () => this.close());
      
      // 3. Clear cart button
      drawer.querySelector('.btn-clear-cart').addEventListener('click', () => this.clear());
      
      // 4. Checkout button
      drawer.querySelector('.btn-checkout').addEventListener('click', () => {
        if (this.items.length === 0) {
          window.showToast('Your cart is empty!', 'error');
          return;
        }
        window.showToast('Order placed successfully! Thank you for shopping.', 'success');
        this.clear();
        this.close();
      });
    }

    // 5. Hijack Open Cart button clicks dynamically
    document.querySelectorAll('[aria-label="Open Cart"]').forEach(btn => {
      btn.removeAttribute('onclick'); // remove inline construction alert
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        this.open();
      });
    });

    this.updateUI();
  },

  addItem(id, name, price, img, quantity = 1) {
    const existing = this.items.find(item => item.id === id);
    if (existing) {
      existing.quantity += quantity;
    } else {
      let imgPath = img || 'assets/images/cricket.png';
      this.items.push({ id, name, price, img: imgPath, quantity });
    }
    this.save();
    this.updateUI();
    window.showToast(`${name} added to cart!`);
    
    // Automatically open cart drawer to show the added item
    this.open();
  },
  
  changeQuantity(id, delta) {
    const item = this.items.find(item => item.id === id);
    if (item) {
      item.quantity += delta;
      if (item.quantity <= 0) {
        this.removeItem(id);
        return;
      }
      this.save();
      this.updateUI();
    }
  },
  
  removeItem(id) {
    const item = this.items.find(item => item.id === id);
    const name = item ? item.name : 'Item';
    this.items = this.items.filter(item => item.id !== id);
    this.save();
    this.updateUI();
    window.showToast(`${name} removed from cart.`, 'info');
  },
  
  clear() {
    this.items = [];
    this.save();
    this.updateUI();
    window.showToast('Cart cleared.', 'info');
  },
  
  open() {
    this.render();
    document.querySelector('.cart-drawer').classList.add('active');
    document.querySelector('.cart-drawer-overlay').classList.add('active');
    document.body.classList.add('no-scroll');
  },
  
  close() {
    document.querySelector('.cart-drawer').classList.remove('active');
    document.querySelector('.cart-drawer-overlay').classList.remove('active');
    document.body.classList.remove('no-scroll');
  },
  
  save() {
    localStorage.setItem('cart_items', JSON.stringify(this.items));
  },
  
  render() {
    const body = document.querySelector('.cart-drawer-body');
    if (!body) return;
    
    if (this.items.length === 0) {
      body.innerHTML = `
        <div class="cart-empty-state">
          <i class="bi bi-bag-x cart-empty-icon"></i>
          <h4>Your Cart is Empty</h4>
          <p class="text-secondary">Explore our shop to add premium athletic gear!</p>
          <a href="shop.html" class="btn-premium btn-volt mt-2">Go to Shop <i class="bi bi-arrow-right"></i></a>
        </div>
      `;
      const goShop = body.querySelector('a');
      if (goShop) {
        goShop.addEventListener('click', () => this.close());
      }
      return;
    }
    
    body.innerHTML = this.items.map(item => `
      <div class="cart-item">
        <div class="cart-item-img-container">
          <img src="${item.img}" alt="${item.name}" class="cart-item-img" onerror="this.src='assets/images/cricket.png'">
        </div>
        <div class="cart-item-info">
          <div>
            <h4 class="cart-item-name">${item.name}</h4>
            <div class="cart-item-price">$${(item.price * item.quantity).toFixed(2)}</div>
          </div>
          <div class="cart-item-controls">
            <div class="cart-qty-selector">
              <button class="cart-qty-btn qty-minus" onclick="window.miniCart.changeQuantity('${item.id}', -1)"><i class="bi bi-dash"></i></button>
              <span class="cart-qty-val">${item.quantity}</span>
              <button class="cart-qty-btn qty-plus" onclick="window.miniCart.changeQuantity('${item.id}', 1)"><i class="bi bi-plus"></i></button>
            </div>
            <button class="cart-item-remove" onclick="window.miniCart.removeItem('${item.id}')" title="Remove Item"><i class="bi bi-trash"></i></button>
          </div>
        </div>
      </div>
    `).join('');
  },
  
  updateUI() {
    const counts = document.querySelectorAll('.cart-count');
    const totalCount = this.items.reduce((acc, item) => acc + item.quantity, 0);
    counts.forEach(count => {
      count.textContent = totalCount;
      count.style.display = totalCount > 0 ? 'flex' : 'none';
    });
    
    const drawerCount = document.querySelector('.cart-drawer-count');
    if (drawerCount) {
      drawerCount.textContent = totalCount;
    }
    
    const totalPrice = document.querySelector('.cart-drawer-total-price');
    if (totalPrice) {
      const sum = this.items.reduce((acc, item) => acc + (item.price * item.quantity), 0);
      totalPrice.textContent = `$${sum.toFixed(2)}`;
    }
    
    const drawer = document.querySelector('.cart-drawer');
    if (drawer && drawer.classList.contains('active')) {
      this.render();
    }
  }
};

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

/* --- Bulk Order Enquiry Modal System --- */
function initBulkOrderModal() {
  if (document.getElementById('bulkOrderModal')) return;

  const modalHtml = `
  <div class="modal fade" id="bulkOrderModal" tabindex="-1" aria-labelledby="bulkOrderModalLabel" aria-hidden="true" style="backdrop-filter: blur(8px); z-index: 1055;">
    <div class="modal-dialog modal-dialog-centered modal-lg">
      <div class="modal-content bulk-modal-content">
        <div class="modal-header bulk-modal-header d-flex justify-content-between align-items-center">
          <div>
            <h5 class="modal-title bulk-modal-title h4 mb-1" id="bulkOrderModalLabel">
              <i class="bi bi-box-seam-fill me-2" style="color: var(--accent-secondary);"></i> BULK ORDER ENQUIRY
            </h5>
            <p class="text-secondary small mb-0">Get exclusive volume discounts, custom team printing & wholesale B2B pricing.</p>
          </div>
          <button type="button" class="bulk-modal-close" aria-label="Close" onclick="window.closeBulkOrderModal()">
            <i class="bi bi-x-lg"></i>
          </button>
        </div>
        <div class="modal-body p-4">
          <form id="bulkOrderForm">
            <div class="row g-3">
              <div class="col-md-6">
                <label class="form-label text-uppercase small text-secondary fw-bold mb-1">Full Name *</label>
                <input type="text" class="form-control bg-dark border-secondary text-white p-2" placeholder="e.g. Rahul Sharma" required>
              </div>
              <div class="col-md-6">
                <label class="form-label text-uppercase small text-secondary fw-bold mb-1">Business Email *</label>
                <input type="email" class="form-control bg-dark border-secondary text-white p-2" placeholder="name@club.com" required>
              </div>
              <div class="col-md-6">
                <label class="form-label text-uppercase small text-secondary fw-bold mb-1">Phone / WhatsApp *</label>
                <input type="tel" class="form-control bg-dark border-secondary text-white p-2" placeholder="+91 98765 43210" required>
              </div>
              <div class="col-md-6">
                <label class="form-label text-uppercase small text-secondary fw-bold mb-1">Club / Organization Name</label>
                <input type="text" class="form-control bg-dark border-secondary text-white p-2" placeholder="e.g. Apex Sports Academy">
              </div>
              <div class="col-md-6">
                <label class="form-label text-uppercase small text-secondary fw-bold mb-1">Equipment Category *</label>
                <select class="form-select bg-dark border-secondary text-white p-2" required>
                  <option value="" selected disabled>Select Category</option>
                  <option value="Cricket Bats & Protective Gear">Cricket Bats & Protective Gear</option>
                  <option value="Custom Team Jerseys & Apparel">Custom Team Jerseys & Apparel</option>
                  <option value="Training & Fitness Equipment">Training & Fitness Equipment</option>
                  <option value="Sports Balls & Match Supplies">Sports Balls & Match Supplies</option>
                  <option value="Complete Academy Kit Combo">Complete Academy Kit Combo</option>
                </select>
              </div>
              <div class="col-md-6">
                <label class="form-label text-uppercase small text-secondary fw-bold mb-1">Estimated Quantity *</label>
                <select class="form-select bg-dark border-secondary text-white p-2" required>
                  <option value="10 - 25 units">10 - 25 units</option>
                  <option value="25 - 50 units">25 - 50 units</option>
                  <option value="50 - 100 units">50 - 100 units</option>
                  <option value="100+ units">100+ Bulk Units</option>
                </select>
              </div>
              <div class="col-12">
                <label class="form-label text-uppercase small text-secondary fw-bold mb-1">Requirements & Order Notes</label>
                <textarea class="form-control bg-dark border-secondary text-white p-2" rows="3" placeholder="Specify sizes, custom logo printing, target delivery date, or brand preferences..."></textarea>
              </div>
              <div class="col-12 mt-4 text-end">
                <button type="button" class="btn btn-outline-light me-2 px-4" onclick="window.closeBulkOrderModal()">Cancel</button>
                <button type="submit" class="btn-bulk-enquiry px-4 py-2" style="font-size: 0.9rem;">
                  Submit Enquiry <i class="bi bi-send-fill ms-1"></i>
                </button>
              </div>
            </div>
          </form>
        </div>
      </div>
    </div>
  </div>`;

  document.body.insertAdjacentHTML('beforeend', modalHtml);

  const form = document.getElementById('bulkOrderForm');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const submitBtn = form.querySelector('button[type="submit"]');
      const originalText = submitBtn.innerHTML;
      submitBtn.disabled = true;
      submitBtn.innerHTML = '<span class="spinner-border spinner-border-sm me-2" role="status"></span>Submitting...';

      setTimeout(() => {
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalText;
        window.closeBulkOrderModal();
        if (window.showToast) {
          window.showToast('Bulk enquiry submitted successfully! Our B2B sports specialist will contact you within 24 hours.', 'success');
        } else {
          alert('Bulk enquiry submitted successfully! Our B2B sports specialist will contact you within 24 hours.');
        }
        form.reset();
      }, 900);
    });
  }
}

window.openBulkOrderModal = function() {
  const modalEl = document.getElementById('bulkOrderModal');
  if (!modalEl) return;
  if (window.bootstrap && window.bootstrap.Modal) {
    const modal = window.bootstrap.Modal.getOrCreateInstance(modalEl);
    modal.show();
  } else {
    modalEl.classList.add('show');
    modalEl.style.display = 'block';
    document.body.classList.add('modal-open');
    let backdrop = document.querySelector('.modal-backdrop');
    if (!backdrop) {
      backdrop = document.createElement('div');
      backdrop.className = 'modal-backdrop fade show';
      document.body.appendChild(backdrop);
    }
  }
};

window.closeBulkOrderModal = function() {
  const modalEl = document.getElementById('bulkOrderModal');
  if (!modalEl) return;
  if (window.bootstrap && window.bootstrap.Modal) {
    const modal = window.bootstrap.Modal.getInstance(modalEl);
    if (modal) modal.hide();
    else modalEl.classList.remove('show'), modalEl.style.display = 'none';
  }
  modalEl.classList.remove('show');
  modalEl.style.display = 'none';
  document.body.classList.remove('modal-open');
  const backdrop = document.querySelector('.modal-backdrop');
  if (backdrop) backdrop.remove();
};

window.changeHome1JerseyColor = function(color) {
  const jerseyBody = document.getElementById('home1-jersey-body');
  if (jerseyBody) {
    jerseyBody.style.fill = color;
  }
};
