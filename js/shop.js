/**
 * Premium Sports Equipment & Cricket Shop
 * Shop Page & Product Details Scripts
 */

document.addEventListener('DOMContentLoaded', () => {
  initShopFilters();
  initQuickView();
  initProductDetailsPage();
});

/* --- 1. Shop Filters & Searching --- */
function initShopFilters() {
  const productsGrid = document.getElementById('shop-products-grid');
  const searchInput = document.getElementById('shop-search');
  const filterInputs = document.querySelectorAll('.filter-checkbox, .filter-select');
  const priceRange = document.getElementById('price-range-slider');
  const priceValue = document.getElementById('price-range-value');
  const gridViewBtn = document.getElementById('grid-view-btn');
  const listViewBtn = document.getElementById('list-view-btn');

  if (!productsGrid) return;

  // View Switcher
  if (gridViewBtn && listViewBtn) {
    gridViewBtn.addEventListener('click', () => {
      productsGrid.className = 'row g-4';
      gridViewBtn.classList.add('active');
      listViewBtn.classList.remove('active');
    });
    listViewBtn.addEventListener('click', () => {
      productsGrid.className = 'row g-4 list-view-active';
      listViewBtn.classList.add('active');
      gridViewBtn.classList.remove('active');
    });
  }

  // Price range slider update
  if (priceRange && priceValue) {
    priceRange.addEventListener('input', (e) => {
      priceValue.textContent = `$${e.target.value}`;
      filterProducts();
    });
  }

  // Bind change handlers
  if (searchInput) {
    searchInput.addEventListener('input', debounce(filterProducts, 300));
  }
  filterInputs.forEach(input => {
    input.addEventListener('change', filterProducts);
  });

  function filterProducts() {
    const query = searchInput ? searchInput.value.toLowerCase().trim() : '';
    const selectedSports = getCheckedValues('.filter-sport');
    const selectedBrands = getCheckedValues('.filter-brand');
    const maxPrice = priceRange ? parseFloat(priceRange.value) : Infinity;
    const sortVal = document.getElementById('sort-products')?.value || 'featured';

    const cards = productsGrid.querySelectorAll('.shop-product-col');
    let visibleCount = 0;

    cards.forEach(card => {
      const name = card.dataset.name.toLowerCase();
      const sport = card.dataset.sport;
      const brand = card.dataset.brand;
      const price = parseFloat(card.dataset.price);

      const matchesSearch = name.includes(query);
      const matchesSport = selectedSports.length === 0 || selectedSports.includes(sport);
      const matchesBrand = selectedBrands.length === 0 || selectedBrands.includes(brand);
      const matchesPrice = price <= maxPrice;

      if (matchesSearch && matchesSport && matchesBrand && matchesPrice) {
        card.style.display = 'block';
        // Add animated entry class
        card.classList.add('fade-in-entry');
        visibleCount++;
      } else {
        card.style.display = 'none';
        card.classList.remove('fade-in-entry');
      }
    });

    // Handle empty state
    let emptyState = document.getElementById('shop-empty-state');
    if (visibleCount === 0) {
      if (!emptyState) {
        emptyState = document.createElement('div');
        emptyState.id = 'shop-empty-state';
        emptyState.className = 'col-12 text-center py-5';
        emptyState.innerHTML = `
          <i class="bi bi-search" style="font-size: 3rem; color: var(--text-muted);"></i>
          <h3 class="mt-3">No Products Found</h3>
          <p class="text-secondary">Try adjusting your filters or search query.</p>
        `;
        productsGrid.appendChild(emptyState);
      }
    } else if (emptyState) {
      emptyState.remove();
    }

    // Sorting (basic sorting logic on DOM elements)
    if (visibleCount > 1) {
      const cols = Array.from(cards);
      cols.sort((a, b) => {
        const priceA = parseFloat(a.dataset.price);
        const priceB = parseFloat(b.dataset.price);
        const ratingA = parseFloat(a.dataset.rating || 0);
        const ratingB = parseFloat(b.dataset.rating || 0);

        if (sortVal === 'price-low') return priceA - priceB;
        if (sortVal === 'price-high') return priceB - priceA;
        if (sortVal === 'rating') return ratingB - ratingA;
        return 0; // default featured / unchanged
      });

      cols.forEach(col => productsGrid.appendChild(col));
    }
  }

  function getCheckedValues(selector) {
    return Array.from(document.querySelectorAll(selector + ':checked')).map(el => el.value);
  }
}

/* --- 2. Quick View Modal System --- */
function initQuickView() {
  const modal = document.querySelector('.modal-premium');
  const closeBtn = document.querySelector('.modal-close');
  const overlay = document.querySelector('.modal-overlay');

  if (!modal) return;

  // Delegate clicks on quick view buttons
  document.addEventListener('click', (e) => {
    const quickViewBtn = e.target.closest('.quick-view-trigger');
    if (!quickViewBtn) return;

    e.preventDefault();
    const productId = quickViewBtn.dataset.id;
    const productName = quickViewBtn.dataset.name;
    const productPrice = quickViewBtn.dataset.price;
    const productImage = quickViewBtn.dataset.img;
    const productCategory = quickViewBtn.dataset.category;
    const productRating = quickViewBtn.dataset.rating;

    // Load data into modal fields
    modal.querySelector('.modal-product-name').textContent = productName;
    modal.querySelector('.price-current').textContent = `$${productPrice}`;
    modal.querySelector('.modal-product-category').textContent = productCategory;
    modal.querySelector('.modal-product-img').src = productImage;
    
    // Star generator
    const ratingDiv = modal.querySelector('.product-rating');
    if (ratingDiv) {
      let starsHtml = '';
      const r = parseFloat(productRating);
      for (let i = 1; i <= 5; i++) {
        if (i <= r) {
          starsHtml += '<i class="bi bi-star-fill"></i>';
        } else if (i - 0.5 <= r) {
          starsHtml += '<i class="bi bi-star-half"></i>';
        } else {
          starsHtml += '<i class="bi bi-star"></i>';
        }
      }
      starsHtml += ` <span>(${productRating})</span>`;
      ratingDiv.innerHTML = starsHtml;
    }

    // Set interactive dynamic add-to-cart in modal
    const modalAddBtn = modal.querySelector('.modal-add-to-cart');
    if (modalAddBtn) {
      modalAddBtn.onclick = () => {
        const qty = parseInt(modal.querySelector('.quantity-input')?.value || 1);
        window.miniCart.addItem(productId, productName, parseFloat(productPrice), productImage, qty);
        closeModal();
      };
    }

    openModal();
  });

  if (closeBtn) closeBtn.addEventListener('click', closeModal);
  if (overlay) overlay.addEventListener('click', closeModal);

  // Close on ESC
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeModal();
  });

  function openModal() {
    modal.classList.add('active');
    document.body.classList.add('no-scroll');
  }

  function closeModal() {
    modal.classList.remove('active');
    document.body.classList.remove('no-scroll');
  }
}

/* --- 3. Single Product Details Page Interactions --- */
function initProductDetailsPage() {
  const mainImage = document.getElementById('details-main-img');
  const thumbs = document.querySelectorAll('.details-thumb');
  const tabBtns = document.querySelectorAll('.tab-nav-btn');
  const tabPanes = document.querySelectorAll('.details-tab-pane');

  if (!mainImage) return;

  // Thumbnail swapper
  thumbs.forEach(thumb => {
    thumb.addEventListener('click', () => {
      thumbs.forEach(t => t.classList.remove('active'));
      thumb.classList.add('active');
      mainImage.src = thumb.dataset.src;
    });
  });

  // Dynamic Image Zoom Lens effect
  const zoomContainer = document.querySelector('.details-img-zoom-container');
  if (zoomContainer) {
    zoomContainer.addEventListener('mousemove', (e) => {
      const rect = e.currentTarget.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      
      const xPercent = (x / rect.width) * 100;
      const yPercent = (y / rect.height) * 100;
      
      mainImage.style.transformOrigin = `${xPercent}% ${yPercent}%`;
      mainImage.style.transform = 'scale(1.8)';
    });

    zoomContainer.addEventListener('mouseleave', () => {
      mainImage.style.transformOrigin = 'center center';
      mainImage.style.transform = 'scale(1)';
    });
  }

  // Quantity controllers
  const qtyInput = document.querySelector('.quantity-input');
  const qtyMinus = document.querySelector('.quantity-minus');
  const qtyPlus = document.querySelector('.quantity-plus');

  if (qtyInput && qtyMinus && qtyPlus) {
    qtyMinus.addEventListener('click', () => {
      const val = parseInt(qtyInput.value);
      if (val > 1) qtyInput.value = val - 1;
    });
    qtyPlus.addEventListener('click', () => {
      const val = parseInt(qtyInput.value);
      qtyInput.value = val + 1;
    });
  }

  // Tabs switcher
  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const target = btn.dataset.tab;
      
      tabBtns.forEach(b => b.classList.remove('active'));
      tabPanes.forEach(p => p.classList.remove('active'));
      
      btn.classList.add('active');
      document.getElementById(`tab-${target}`)?.classList.add('active');
    });
  });

  // Action links highlights
  const sizeBtns = document.querySelectorAll('.size-select-btn');
  sizeBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      sizeBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
    });
  });

  const colorBtns = document.querySelectorAll('.color-select-btn');
  colorBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      colorBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
    });
  });
}

// Helper: Debounce function for inputs
function debounce(func, wait) {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
}
