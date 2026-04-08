document.addEventListener('DOMContentLoaded', () => {

  // ── State ──
  let cartCount = 0;
  let currentLang = localStorage.getItem('navitaLang') || 'en';
  let selectedColor = null;
  let selectedSize = null;
  let product = null;

  // ── DOM Elements ──
  const header = document.getElementById('header');
  const menuToggle = document.getElementById('menu-toggle');
  const mobileMenu = document.getElementById('mobile-menu');
  const cartCountEl = document.getElementById('cart-count');
  const langToggle = document.getElementById('lang-toggle');

  const container = document.getElementById('product-container');
  const notFound = document.getElementById('not-found');
  const pdMainImg = document.getElementById('pd-main-img');
  const pdColorOverlay = document.getElementById('pd-color-overlay');
  const pdCatLink = document.getElementById('pd-cat-link');
  const pdCurrentName = document.getElementById('pd-current-name');
  const pdTitle = document.getElementById('pd-title');
  const pdPrice = document.getElementById('pd-price');
  const pdDesc = document.getElementById('pd-desc');
  const pdColors = document.getElementById('pd-colors');
  const selectedColorName = document.getElementById('selected-color-name');
  
  const sizeGroup = document.getElementById('size-group');
  const pdSizes = document.getElementById('pd-sizes');
  const pdAddToBag = document.getElementById('pd-add-to-bag');
  const txtAddBag = document.getElementById('txt-add-bag');

  const modalOverlay = document.getElementById('cart-modal-overlay');
  const btnCheckout = document.getElementById('btn-checkout');
  const btnContinue = document.getElementById('btn-continue');

  // ════════════════════════════════════════
  // GET PRODUCT BY ID
  // ════════════════════════════════════════
  const params = new URLSearchParams(window.location.search);
  const id = params.get('id');

  if (id && catalogData[id]) {
    product = catalogData[id];
    renderProduct();
    container.style.display = 'flex';
  } else {
    notFound.style.display = 'block';
  }

  // ════════════════════════════════════════
  // RENDER PRODUCT
  // ════════════════════════════════════════
  function renderProduct() {
    pdMainImg.src = product.image;
    
    // Build Colors
    pdColors.innerHTML = '';
    product.colors.forEach(c => {
      const btn = document.createElement('button');
      btn.className = 'pd-color-btn';
      btn.style.backgroundColor = c.hex;
      btn.title = currentLang === 'ar' ? c.nameAr : c.nameEn;
      btn.addEventListener('click', () => {
        document.querySelectorAll('.pd-color-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        selectedColor = c.id;
        selectedColorName.textContent = currentLang === 'ar' ? c.nameAr : c.nameEn;
        
        // Change image tint using color overlay
        let isDefaultColor = product.colors.indexOf(c) === 0;
        
        if (isDefaultColor) {
           pdColorOverlay.style.opacity = '0';
        } else {
           pdColorOverlay.style.backgroundColor = c.hex;
           pdColorOverlay.style.opacity = '0.4';
        }

        checkAddButton();
      });
      pdColors.appendChild(btn);
    });

    // Build Sizes
    if (product.sizes && product.sizes.length > 0) {
      sizeGroup.style.display = 'block';
      pdSizes.innerHTML = '';
      product.sizes.forEach(s => {
        const btn = document.createElement('button');
        btn.className = 'pd-size-btn';
        btn.textContent = s;
        btn.addEventListener('click', () => {
          document.querySelectorAll('.pd-size-btn').forEach(b => b.classList.remove('active'));
          btn.classList.add('active');
          selectedSize = s;
          checkAddButton();
        });
        pdSizes.appendChild(btn);
      });
    } else {
      sizeGroup.style.display = 'none';
      selectedSize = 'N/A'; // Automatically satisfied if no sizes
    }
  }

  // ════════════════════════════════════════
  // VALIDATION
  // ════════════════════════════════════════
  function checkAddButton() {
    const isAr = currentLang === 'ar';
    const missingColor = !selectedColor;
    const missingSize = (product.sizes && !selectedSize);

    if (missingColor || missingSize) {
      pdAddToBag.disabled = true;
      if (missingColor && missingSize) {
        txtAddBag.textContent = isAr ? 'الرجاء اختيار اللون والمقاس' : 'Select Color and Size';
      } else if (missingColor) {
        txtAddBag.textContent = isAr ? 'الرجاء اختيار اللون' : 'Select a Color';
      } else if (missingSize) {
        txtAddBag.textContent = isAr ? 'الرجاء اختيار المقاس' : 'Select a Size';
      }
    } else {
      pdAddToBag.disabled = false;
      txtAddBag.textContent = isAr ? 'إضافة إلى السلة' : 'Add to Bag';
    }
  }

  // ════════════════════════════════════════
  // ADD TO BAG CLICK
  // ════════════════════════════════════════
  pdAddToBag.addEventListener('click', () => {
    cartCount++;
    cartCountEl.textContent = cartCount;
    cartCountEl.classList.add('visible');
    
    // Show Modal
    modalOverlay.classList.add('active');
  });

  btnContinue.addEventListener('click', () => {
    modalOverlay.classList.remove('active');
  });

  btnCheckout.addEventListener('click', () => {
    window.location.href = 'checkout.html';
  });

  // ════════════════════════════════════════
  // LANGUAGE TOGGLE & APPLY
  // ════════════════════════════════════════
  function applyLang(lang) {
    const isAr = lang === 'ar';
    document.documentElement.lang = lang;
    document.documentElement.dir = isAr ? 'rtl' : 'ltr';
    document.body.classList.toggle('lang-ar', isAr);

    // Header Links
    const langLabel = langToggle ? langToggle.querySelector('.lang-label') : null;
    if (langLabel) langLabel.textContent = isAr ? 'English' : 'عربي';

    document.querySelectorAll('.arrow').forEach(a => {
      a.textContent = isAr ? '←' : '→';
    });

    const isBag = product && product.category === 'bags';
    const catNameEn = isBag ? 'Bags' : 'Shoes';
    const catNameAr = isBag ? 'الحقائب' : 'الأحذية';
    const catLink = isBag ? 'bags.html' : 'shoes.html';
    
    // Dynamic text
    if (product) {
      pdCatLink.textContent = isAr ? catNameAr : catNameEn;
      pdCatLink.href = catLink;
      pdCurrentName.textContent = isAr ? product.nameAr : product.nameEn;
      pdTitle.textContent = isAr ? product.nameAr : product.nameEn;
      pdDesc.textContent = isAr ? product.descAr : product.descEn;
      pdPrice.textContent = '$' + product.price.toLocaleString();
      
      if (selectedColorName.textContent) {
        // Redraw color name
        const c = product.colors.find(col => col.id === selectedColor);
        if (c) selectedColorName.textContent = isAr ? c.nameAr : c.nameEn;
      }
    }

    // Static text mappings
    document.getElementById('lbl-color').innerHTML = (isAr ? 'اللون ' : 'Color ') + '<span style="color:#e74c3c">*</span>';
    if (document.getElementById('lbl-size')) {
      document.getElementById('lbl-size').innerHTML = (isAr ? 'المقاس ' : 'Size ') + '<span style="color:#e74c3c">*</span>';
    }

    const footerCopyright = document.querySelector('.footer-copyright');
    if (footerCopyright) footerCopyright.textContent = isAr ? '© 2026 نافيتا. جميع الحقوق محفوظة.' : '© 2026 NAVITTA. All rights reserved.';
    
    document.getElementById('nf-title').textContent = isAr ? 'المنتج غير موجود' : 'Product Not Found';
    document.getElementById('nf-home').textContent = isAr ? 'العودة للرئيسية' : 'Return Home';

    document.getElementById('modal-title').textContent = isAr ? 'تمت الإضافة للسلة بنجاح!' : 'Added to Bag successfully!';
    document.getElementById('modal-desc').textContent = isAr ? 'ماذا تودين أن تفعلي الآن؟' : 'What would you like to do next?';
    document.getElementById('btn-checkout').textContent = isAr ? 'إتمام الدفع' : 'Proceed to Checkout';
    document.getElementById('btn-continue').textContent = isAr ? 'متابعة التسوق' : 'Continue Shopping';

    checkAddButton();
  }

  // Initial apply
  applyLang(currentLang);

  if (langToggle) {
    langToggle.addEventListener('click', () => {
      currentLang = currentLang === 'en' ? 'ar' : 'en';
      localStorage.setItem('navitaLang', currentLang);
      applyLang(currentLang);
      langToggle.style.transform = 'scale(0.9)';
      setTimeout(() => langToggle.style.transform = '', 200);
    });
  }

  // ════════════════════════════════════════
  // HEADER SCROLL
  // ════════════════════════════════════════
  window.addEventListener('scroll', () => {
    if (window.pageYOffset > 10) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  }, { passive: true });

  // ════════════════════════════════════════
  // MOBILE MENU
  // ════════════════════════════════════════
  menuToggle.addEventListener('click', () => {
    menuToggle.classList.toggle('active');
    mobileMenu.classList.toggle('active');
    document.body.style.overflow = mobileMenu.classList.contains('active') ? 'hidden' : '';
  });

});
