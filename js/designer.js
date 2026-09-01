/**
 * Premium Sports Equipment & Cricket Shop
 * Team Kit Customizer Engine & Interactions
 */

document.addEventListener('DOMContentLoaded', () => {
  initJerseyDesigner();
  initSizeGuideTabs();
  initGalleryFilters();
  initPresetLoaders();
});

// Size Guide Section tabs
function initSizeGuideTabs() {
  const tabs = document.querySelectorAll('.select-size-tab');
  const adultTable = document.getElementById('adult-size-table');
  const youthTable = document.getElementById('youth-size-table');

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => t.classList.remove('active', 'active-menu'));
      tab.classList.add('active', 'active-menu');

      const val = tab.dataset.tab;
      if (val === 'adult') {
        if (adultTable) adultTable.style.display = 'table';
        if (youthTable) youthTable.style.display = 'none';
      } else {
        if (adultTable) adultTable.style.display = 'none';
        if (youthTable) youthTable.style.display = 'table';
      }
    });
  });
}

// Gallery Filtering
function initGalleryFilters() {
  const filters = document.querySelectorAll('.select-gallery-filter');
  const items = document.querySelectorAll('.gallery-item');

  filters.forEach(filter => {
    filter.addEventListener('click', () => {
      filters.forEach(f => f.classList.remove('active', 'active-menu'));
      filter.classList.add('active', 'active-menu');

      const cat = filter.dataset.filter;
      items.forEach(item => {
        if (cat === 'all' || item.dataset.category === cat) {
          item.style.display = 'block';
        } else {
          item.style.display = 'none';
        }
      });
    });
  });
}

// Load presets from cards
function initPresetLoaders() {
  const loadBtns = document.querySelectorAll('.load-preset-trigger');
  const sportButtons = document.querySelectorAll('.select-sport-btn');
  const primaryColorInput = document.getElementById('primary-color-input');
  const secondaryColorInput = document.getElementById('secondary-color-input');

  loadBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const preset = btn.dataset.preset;
      
      let sport = 'football';
      let primColor = '#0b0c10';
      let secColor = '#e2f857';

      if (preset === 'cricket-elite') {
        sport = 'cricket';
        primColor = '#1d3557';
        secColor = '#f1faee';
      } else if (preset === 'football-striker') {
        sport = 'football';
        primColor = '#03001e';
        secColor = '#7303c0';
      } else if (preset === 'badminton-aero') {
        sport = 'badminton';
        primColor = '#3a6073';
        secColor = '#ff4800';
      }

      // Trigger change in UI
      sportButtons.forEach(b => {
        if (b.dataset.sport === sport) b.click();
      });

      if (primaryColorInput) {
        primaryColorInput.value = primColor;
        primaryColorInput.dispatchEvent(new Event('input'));
      }
      if (secondaryColorInput) {
        secondaryColorInput.value = secColor;
        secondaryColorInput.dispatchEvent(new Event('input'));
      }

      // Smooth scroll to customizer
      const custSect = document.getElementById('customizer-section');
      if (custSect) {
        window.scrollTo({
          top: custSect.offsetTop - 140,
          behavior: 'smooth'
        });
      }
      window.showToast("Preset loaded successfully!", "success");
    });
  });
}

// Submission trigger for bulk enquiry form
window.triggerMockSuccessOrder = function() {
  const modal = document.getElementById('order-success-modal');
  const refIdSpan = document.getElementById('success-ref-id');
  if (modal) {
    if (refIdSpan) {
      const randRef = 'SA-' + Math.floor(100000 + Math.random() * 900000);
      refIdSpan.textContent = randRef;
    }
    modal.classList.add('active');
  }
};


// Customizer engine logic
function initJerseyDesigner() {
  const customizerContainer = document.getElementById('kit-customizer-wrapper');
  if (!customizerContainer) return;

  // State Management
  const state = {
    sport: 'football',
    style: 'crew-neck',
    sleeves: 'short',
    pattern: 'solid',
    primaryColor: '#0b0c10',
    secondaryColor: '#e2f857',
    collarColor: '#e2f857',
    logoUrl: '',
    logoPosition: 'chest-left',
    sponsorUrl: '',
    teamName: '',
    playerName: 'ATHLETE',
    playerNumber: '10',
    quantity: 15,
    unitPrice: 45.00,
    fabricPriceModifier: 0
  };

  // DOM Elements
  const sportButtons = document.querySelectorAll('.select-sport-btn');
  const styleButtons = document.querySelectorAll('.select-style-btn');
  const sleeveButtons = document.querySelectorAll('.select-sleeve-btn');
  const patternButtons = document.querySelectorAll('.select-pattern-btn');
  const primaryColorInput = document.getElementById('primary-color-input');
  const secondaryColorInput = document.getElementById('secondary-color-input');
  const collarColorInput = document.getElementById('collar-color-input');
  const fileInput = document.getElementById('logo-upload-input');
  const sponsorInput = document.getElementById('sponsor-upload-input');
  const logoPositionSelect = document.getElementById('logo-position-select');
  const teamNameInput = document.getElementById('team-name-input');
  const nameInput = document.getElementById('player-name-input');
  const numberInput = document.getElementById('player-number-input');
  const quantityInput = document.getElementById('team-qty-input');
  const fabricSelect = document.getElementById('fabric-select');
  
  // Customizer Jersey Visualizer Elements
  const jerseyFrontBody = document.getElementById('jersey-front-body');
  const jerseyFrontSleeves = document.getElementById('jersey-front-sleeves');
  const jerseyFrontSleevesRight = document.getElementById('jersey-front-sleeves-right');
  
  const jerseyCollar = document.getElementById('jersey-collar');
  const jerseyPatternSolid = document.getElementById('jersey-pattern-solid');
  const jerseyPatternStripes = document.getElementById('jersey-pattern-stripes');
  const jerseyPatternGradient = document.getElementById('jersey-pattern-gradient');
  const jerseyPatternChevron = document.getElementById('jersey-pattern-chevron');
  const jerseyLogoImage = document.getElementById('jersey-logo-image');
  const jerseySponsorImage = document.getElementById('jersey-sponsor-image');
  const jerseyTeamNameText = document.getElementById('jersey-team-name-text');

  // Back Visuals
  const backPlayerNameText = document.getElementById('back-player-name');
  const backPlayerNumberText = document.getElementById('back-player-number');
  const jerseyBackBody = document.getElementById('jersey-back-body');
  const jerseyBackCollar = document.getElementById('jersey-back-collar');
  const jerseyBackSleevesLeft = document.getElementById('jersey-back-sleeves-left');
  const jerseyBackSleevesRight = document.getElementById('jersey-back-sleeves-right');

  // Long Sleeve paths
  const lSleeveLeft = document.getElementById('jersey-left-sleeve-long');
  const lSleeveRight = document.getElementById('jersey-right-sleeve-long');
  const lSleeveBackLeft = document.getElementById('jersey-back-left-sleeve-long');
  const lSleeveBackRight = document.getElementById('jersey-back-right-sleeve-long');

  // 3D rotation structures
  const rotateBtn = document.querySelector('.btn-rotate-360');
  const jersey3dCard = document.getElementById('jersey-3d-card');
  const viewToggleBtns = document.querySelectorAll('.view-toggle-btn');

  // Sizing Table elements
  const addRowBtn = document.getElementById('add-sizing-row');
  const sizingBody = document.getElementById('sizing-table-body');

  /* --- 1. Sport Selector Triggers --- */
  sportButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      sportButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      state.sport = btn.dataset.sport;
      updateJerseyVisuals();
    });
  });

  // Links in Category Cards that scroll & trigger sport choice
  const sportLinks = document.querySelectorAll('.select-sport-trigger');
  sportLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const sport = link.dataset.sport;
      sportButtons.forEach(b => {
        if (b.dataset.sport === sport) b.click();
      });
      const custSect = document.getElementById('customizer-section');
      if (custSect) {
        window.scrollTo({
          top: custSect.offsetTop - 140,
          behavior: 'smooth'
        });
      }
    });
  });

  /* --- 2. 3D Rotation & Views Toggles --- */
  if (rotateBtn && jersey3dCard) {
    rotateBtn.addEventListener('click', () => {
      jersey3dCard.classList.toggle('flipped');
      // Update active menu highlights for front/back views
      viewToggleBtns.forEach(b => b.classList.remove('active'));
      if (jersey3dCard.classList.contains('flipped')) {
        document.querySelector('.view-toggle-btn[data-view="back"]').classList.add('active');
      } else {
        document.querySelector('.view-toggle-btn[data-view="front"]').classList.add('active');
      }
    });
  }

  const visualizerFront = document.getElementById('jersey-visualizer-front');
  const visualizerBack = document.getElementById('jersey-visualizer-back');

  viewToggleBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      viewToggleBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      
      const view = btn.dataset.view;
      if (view === 'front') {
        if (jersey3dCard) jersey3dCard.classList.remove('flipped');
        if (visualizerFront) visualizerFront.style.display = 'block';
        if (visualizerBack) visualizerBack.style.display = 'none';
      } else {
        if (jersey3dCard) jersey3dCard.classList.add('flipped');
        if (visualizerFront) visualizerFront.style.display = 'none';
        if (visualizerBack) visualizerBack.style.display = 'block';
      }
    });
  });

  /* --- 3. Sleeve Cut Styles --- */
  sleeveButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      sleeveButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      state.sleeves = btn.dataset.sleeves;
      updateSleeveVisuals();
    });
  });

  function updateSleeveVisuals() {
    const isLong = state.sleeves === 'long';
    if (lSleeveLeft) lSleeveLeft.style.display = isLong ? 'block' : 'none';
    if (lSleeveRight) lSleeveRight.style.display = isLong ? 'block' : 'none';
    if (lSleeveBackLeft) lSleeveBackLeft.style.display = isLong ? 'block' : 'none';
    if (lSleeveBackRight) lSleeveBackRight.style.display = isLong ? 'block' : 'none';
  }

  /* --- 4. Color pickers --- */
  if (primaryColorInput) {
    primaryColorInput.addEventListener('input', (e) => {
      state.primaryColor = e.target.value;
      updateJerseyVisuals();
    });
  }
  if (secondaryColorInput) {
    secondaryColorInput.addEventListener('input', (e) => {
      state.secondaryColor = e.target.value;
      updateJerseyVisuals();
    });
  }
  if (collarColorInput) {
    collarColorInput.addEventListener('input', (e) => {
      state.collarColor = e.target.value;
      updateJerseyVisuals();
    });
  }

  /* --- 5. Neck Collar Styles --- */
  styleButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      styleButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      state.style = btn.dataset.style;
      updateCollarVisuals();
    });
  });

  function updateCollarVisuals() {
    if (!jerseyCollar) return;
    if (state.style === 'v-neck') {
      jerseyCollar.setAttribute('d', 'M165,100 L200,140 L235,100');
      jerseyCollar.style.strokeWidth = '8';
    } else if (state.style === 'polo') {
      jerseyCollar.setAttribute('d', 'M160,100 L185,145 L200,105 L215,145 L240,100');
      jerseyCollar.style.strokeWidth = '6';
    } else {
      // crew-neck
      jerseyCollar.setAttribute('d', 'M165,100 Q200,132 235,100');
      jerseyCollar.style.strokeWidth = '7';
    }
  }

  /* --- 6. Graphics Patterns --- */
  patternButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      patternButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      state.pattern = btn.dataset.pattern;
      updateJerseyVisuals();
    });
  });

  /* --- 7. Logo & Sponsor uploads --- */
  if (fileInput) {
    fileInput.addEventListener('change', (e) => {
      const file = e.target.files[0];
      if (file) {
        const reader = new FileReader();
        reader.onload = (event) => {
          state.logoUrl = event.target.result;
          if (jerseyLogoImage) {
            jerseyLogoImage.setAttribute('href', state.logoUrl);
            jerseyLogoImage.style.display = 'block';
          }
          window.showToast("Crest uploaded successfully!");
        };
        reader.readAsDataURL(file);
      }
    });
  }

  if (sponsorInput) {
    sponsorInput.addEventListener('change', (e) => {
      const file = e.target.files[0];
      if (file) {
        const reader = new FileReader();
        reader.onload = (event) => {
          state.sponsorUrl = event.target.result;
          if (jerseySponsorImage) {
            jerseySponsorImage.setAttribute('href', state.sponsorUrl);
            jerseySponsorImage.style.display = 'block';
          }
          window.showToast("Sponsor logo uploaded!");
        };
        reader.readAsDataURL(file);
      }
    });
  }

  if (logoPositionSelect) {
    logoPositionSelect.addEventListener('change', (e) => {
      state.logoPosition = e.target.value;
      updateLogoPosition();
    });
  }

  function updateLogoPosition() {
    if (!jerseyLogoImage) return;
    
    if (state.logoPosition === 'chest-left') {
      jerseyLogoImage.setAttribute('x', '150');
      jerseyLogoImage.setAttribute('y', '120');
      jerseyLogoImage.setAttribute('width', '35');
      jerseyLogoImage.setAttribute('height', '35');
    } else if (state.logoPosition === 'chest-right') {
      jerseyLogoImage.setAttribute('x', '215');
      jerseyLogoImage.setAttribute('y', '120');
      jerseyLogoImage.setAttribute('width', '35');
      jerseyLogoImage.setAttribute('height', '35');
    } else {
      // chest-center
      jerseyLogoImage.setAttribute('x', '180');
      jerseyLogoImage.setAttribute('y', '135');
      jerseyLogoImage.setAttribute('width', '40');
      jerseyLogoImage.setAttribute('height', '40');
    }
  }

  /* --- 8. Fabric Blends --- */
  if (fabricSelect) {
    fabricSelect.addEventListener('change', (e) => {
      const selectedOpt = fabricSelect.options[fabricSelect.selectedIndex];
      state.fabricPriceModifier = parseFloat(selectedOpt.dataset.price) || 0;
      updatePriceCalculator();
    });
  }

  /* --- 9. Typography Labels --- */
  if (teamNameInput) {
    teamNameInput.addEventListener('input', (e) => {
      state.teamName = e.target.value.toUpperCase();
      if (jerseyTeamNameText) {
        jerseyTeamNameText.textContent = state.teamName;
        jerseyTeamNameText.style.display = state.teamName ? 'block' : 'none';
      }
    });
  }

  if (nameInput) {
    nameInput.addEventListener('input', (e) => {
      state.playerName = e.target.value.toUpperCase() || 'PLAYER';
      if (backPlayerNameText) backPlayerNameText.textContent = state.playerName;
    });
  }
  if (numberInput) {
    numberInput.addEventListener('input', (e) => {
      state.playerNumber = e.target.value || '00';
      if (backPlayerNumberText) backPlayerNumberText.textContent = state.playerNumber;
    });
  }

  /* --- 10. Pricing & Sizing Rows --- */
  if (quantityInput) {
    quantityInput.addEventListener('input', (e) => {
      state.quantity = parseInt(e.target.value) || 1;
      updatePriceCalculator();
    });
  }

  function updatePriceCalculator() {
    let pricePerUnit = state.unitPrice + state.fabricPriceModifier;
    
    // Volume discounting
    if (state.quantity >= 100) {
      pricePerUnit *= 0.70; // 30% discount
    } else if (state.quantity >= 50) {
      pricePerUnit *= 0.80; // 20% discount
    } else if (state.quantity >= 20) {
      pricePerUnit *= 0.90; // 10% discount
    }

    const total = pricePerUnit * state.quantity;
    
    const unitPriceEl = document.getElementById('calc-unit-price');
    const totalEl = document.getElementById('calc-total');
    const discountBadge = document.getElementById('calc-discount-badge');

    if (unitPriceEl) unitPriceEl.textContent = `$${pricePerUnit.toFixed(2)}`;
    if (totalEl) totalEl.textContent = `$${total.toFixed(2)}`;
    if (discountBadge) {
      const discountPercent = Math.round((1 - (pricePerUnit / (state.unitPrice + state.fabricPriceModifier))) * 100);
      if (discountPercent > 0) {
        discountBadge.textContent = `${discountPercent}% Volume Discount Applied`;
        discountBadge.style.display = 'inline-block';
      } else {
        discountBadge.style.display = 'none';
      }
    }
  }

  /* --- 11. Sizing Rows Addition --- */
  if (addRowBtn && sizingBody) {
    addRowBtn.addEventListener('click', () => {
      const rowCount = sizingBody.querySelectorAll('tr').length + 1;
      const tr = document.createElement('tr');
      tr.innerHTML = `
        <td><input type="text" class="form-control-premium text-center p-2" placeholder="Player ${rowCount}" value="Player ${rowCount}"></td>
        <td><input type="number" class="form-control-premium text-center p-2" placeholder="${10 + rowCount}" value="${10 + rowCount}"></td>
        <td>
          <select class="form-control-premium p-2 text-center select-size-table">
            <option value="S">S</option>
            <option value="M" selected>M</option>
            <option value="L">L</option>
            <option value="XL">XL</option>
            <option value="XXL">XXL</option>
          </select>
        </td>
        <td>
          <button type="button" class="btn-action remove-size-row" style="width: 30px; height: 30px; font-size: 0.8rem; background: transparent; border: 1px solid var(--border-color); color:var(--text-secondary); border-radius:4px;">
            <i class="bi bi-trash"></i>
          </button>
        </td>
      `;
      sizingBody.appendChild(tr);

      // Increment total quantity count to sync math
      if (quantityInput) {
        quantityInput.value = parseInt(quantityInput.value) + 1;
        state.quantity = parseInt(quantityInput.value);
        updatePriceCalculator();
      }
    });

    sizingBody.addEventListener('click', (e) => {
      const removeBtn = e.target.closest('.remove-size-row');
      if (removeBtn) {
        removeBtn.closest('tr').remove();
        if (quantityInput && parseInt(quantityInput.value) > 1) {
          quantityInput.value = parseInt(quantityInput.value) - 1;
          state.quantity = parseInt(quantityInput.value);
          updatePriceCalculator();
        }
      }
    });
  }

  /* --- 12. Main Update Canvas Render --- */
  function updateJerseyVisuals() {
    // Colors
    if (jerseyFrontBody) jerseyFrontBody.style.fill = state.primaryColor;
    if (jerseyFrontSleeves) jerseyFrontSleeves.style.fill = state.primaryColor;
    if (jerseyFrontSleevesRight) jerseyFrontSleevesRight.style.fill = state.primaryColor;
    
    if (lSleeveLeft) lSleeveLeft.style.fill = state.primaryColor;
    if (lSleeveRight) lSleeveRight.style.fill = state.primaryColor;

    if (jerseyBackBody) jerseyBackBody.style.fill = state.primaryColor;
    if (jerseyBackSleevesLeft) jerseyBackSleevesLeft.style.fill = state.primaryColor;
    if (jerseyBackSleevesRight) jerseyBackSleevesRight.style.fill = state.primaryColor;
    
    if (lSleeveBackLeft) lSleeveBackLeft.style.fill = state.primaryColor;
    if (lSleeveBackRight) lSleeveBackRight.style.fill = state.primaryColor;

    if (jerseyCollar) jerseyCollar.style.fill = state.collarColor;
    if (jerseyBackCollar) jerseyBackCollar.style.fill = state.collarColor;

    // Patterns
    if (jerseyPatternSolid) jerseyPatternSolid.style.display = state.pattern === 'solid' ? 'block' : 'none';
    
    if (jerseyPatternStripes) {
      jerseyPatternStripes.style.display = state.pattern === 'stripes' ? 'block' : 'none';
      const lines = jerseyPatternStripes.querySelectorAll('line');
      lines.forEach(l => l.style.stroke = state.secondaryColor);
    }
    
    if (jerseyPatternChevron) {
      jerseyPatternChevron.style.display = state.pattern === 'chevron' ? 'block' : 'none';
      const paths = jerseyPatternChevron.querySelectorAll('path');
      paths.forEach(p => p.style.stroke = state.secondaryColor);
    }
    
    if (jerseyPatternGradient) {
      jerseyPatternGradient.style.display = state.pattern === 'gradient' ? 'block' : 'none';
      const gradStops = document.querySelectorAll('.gradient-pattern-stop');
      if (gradStops.length >= 2) {
        gradStops[0].setAttribute('stop-color', state.primaryColor);
        gradStops[1].setAttribute('stop-color', state.secondaryColor);
      }
    }
  }

  // Cart submission mock
  const submitCustomizer = document.getElementById('btn-submit-kit-order');
  if (submitCustomizer) {
    submitCustomizer.addEventListener('click', () => {
      submitCustomizer.classList.add('loading');
      submitCustomizer.disabled = true;
      submitCustomizer.innerHTML = `<span class="spinner-border spinner-border-sm" role="status" aria-hidden="true"></span> Processing Customizer...`;
      
      setTimeout(() => {
        submitCustomizer.classList.remove('loading');
        submitCustomizer.disabled = false;
        submitCustomizer.innerHTML = `Add Team Order to Cart <i class="bi bi-cart-plus-fill"></i>`;
        
        const finalPrice = (state.unitPrice + state.fabricPriceModifier) * (state.quantity >= 100 ? 0.7 : state.quantity >= 50 ? 0.8 : state.quantity >= 20 ? 0.9 : 1);

        window.miniCart.addItem(
          'custom-kit-' + Date.now(), 
          `Customized Team Uniform (${state.quantity} pcs - ${state.sport.toUpperCase()})`, 
          finalPrice, 
          'assets/images/cricket.png', 
          state.quantity
        );
      }, 1500);
    });
  }

  // Initial runs
  updateJerseyVisuals();
  updateCollarVisuals();
  updateSleeveVisuals();
  updateLogoPosition();
  updatePriceCalculator();
}
