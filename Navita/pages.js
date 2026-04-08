/* ============================================
   NAVITTA — Catalog Pages JavaScript (bags & shoes)
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {

  // ── State ──
  let cartCount = 0;
  let currentLang = localStorage.getItem('navitaLang') || 'en';

  // ── DOM Elements ──
  const header = document.getElementById('header');
  const menuToggle = document.getElementById('menu-toggle');
  const mobileMenu = document.getElementById('mobile-menu');
  const searchBtn = document.getElementById('search-btn');
  const searchOverlay = document.getElementById('search-overlay');
  const searchClose = document.getElementById('search-close');
  const searchInput = document.getElementById('search-input');
  const cartCountEl = document.getElementById('cart-count');
  const toast = document.getElementById('toast');
  const toastMessage = document.getElementById('toast-message');
  const quickAddBtns = document.querySelectorAll('.quick-add');
  const wishlistBtns = document.querySelectorAll('.product-wishlist');
  const mobileMenuLinks = document.querySelectorAll('.mobile-menu nav a');
  const catalogSidebar = document.getElementById('catalog-sidebar');
  const mobileFilterBtn = document.getElementById('mobile-filter-btn');
  const filterGroupToggles = document.querySelectorAll('.filter-group-toggle');
  const sizeBtns = document.querySelectorAll('.size-btn');
  const langToggle = document.getElementById('lang-toggle');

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

  mobileMenuLinks.forEach(link => {
    link.addEventListener('click', () => {
      menuToggle.classList.remove('active');
      mobileMenu.classList.remove('active');
      document.body.style.overflow = '';
    });
  });

  // ════════════════════════════════════════
  // SEARCH OVERLAY
  // ════════════════════════════════════════
  searchBtn.addEventListener('click', () => {
    searchOverlay.classList.add('active');
    document.body.style.overflow = 'hidden';
    setTimeout(() => searchInput.focus(), 300);
  });

  searchClose.addEventListener('click', closeSearch);

  searchOverlay.addEventListener('click', (e) => {
    if (e.target === searchOverlay) closeSearch();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeSearch();
      closeMobileFilter();
      if (mobileMenu.classList.contains('active')) {
        menuToggle.classList.remove('active');
        mobileMenu.classList.remove('active');
        document.body.style.overflow = '';
      }
    }
  });

  function closeSearch() {
    searchOverlay.classList.remove('active');
    document.body.style.overflow = '';
    searchInput.value = '';
  }

  // ════════════════════════════════════════
  // SIDEBAR FILTER TOGGLES
  // ════════════════════════════════════════
  filterGroupToggles.forEach(toggle => {
    toggle.addEventListener('click', () => {
      toggle.classList.toggle('active');
      const options = toggle.nextElementSibling;
      options.classList.toggle('active');
    });
  });

  // ════════════════════════════════════════
  // MOBILE FILTER SIDEBAR
  // ════════════════════════════════════════
  let sidebarOverlay;

  if (mobileFilterBtn) {
    // Create overlay
    sidebarOverlay = document.createElement('div');
    sidebarOverlay.className = 'sidebar-overlay';
    document.body.appendChild(sidebarOverlay);

    mobileFilterBtn.addEventListener('click', () => {
      catalogSidebar.classList.add('active');
      sidebarOverlay.classList.add('active');
      document.body.style.overflow = 'hidden';
    });

    sidebarOverlay.addEventListener('click', closeMobileFilter);
  }

  function closeMobileFilter() {
    if (catalogSidebar) catalogSidebar.classList.remove('active');
    if (sidebarOverlay) sidebarOverlay.classList.remove('active');
    document.body.style.overflow = '';
  }

  // ════════════════════════════════════════
  // SIZE BUTTONS
  // ════════════════════════════════════════
  sizeBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      sizeBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
    });
  });

  // ════════════════════════════════════════
  // QUICK ADD TO BAG
  // ════════════════════════════════════════
  quickAddBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      cartCount++;
      updateCart();

      const productName = btn.closest('.product-card').querySelector('.product-name').textContent;
      showToast(currentLang === 'ar' ? `تمت إضافة ${productName} للحقيبة` : `${productName} added to bag`);

      btn.textContent = currentLang === 'ar' ? '✓ تمت الإضافة' : '✓ Added';
      btn.style.background = 'var(--jet-black)';
      btn.style.color = 'var(--white)';

      setTimeout(() => {
        btn.textContent = currentLang === 'ar' ? 'أضيفي للحقيبة' : 'Add to Bag';
        btn.style.background = '';
        btn.style.color = '';
      }, 2000);
    });
  });

  // ════════════════════════════════════════
  // WISHLIST TOGGLE
  // ════════════════════════════════════════
  wishlistBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      btn.classList.toggle('liked');

      if (btn.classList.contains('liked')) {
        showToast(currentLang === 'ar' ? 'تمت الإضافة إلى المفضلة ♥' : 'Added to wishlist ♥');
        btn.style.transform = 'scale(1.3)';
        setTimeout(() => btn.style.transform = 'scale(1)', 200);
      } else {
        showToast(currentLang === 'ar' ? 'تمت الإزالة من المفضلة' : 'Removed from wishlist');
      }
    });
  });

  // ════════════════════════════════════════
  // LANGUAGE TOGGLE
  // ════════════════════════════════════════
  function applyLang(lang) {
    const isAr = lang === 'ar';

    document.documentElement.lang = lang;
    document.documentElement.dir = isAr ? 'rtl' : 'ltr';
    document.body.classList.toggle('lang-ar', isAr);

    const langLabel = langToggle ? langToggle.querySelector('.lang-label') : null;
    if (langLabel) langLabel.textContent = isAr ? 'English' : 'عربي';

    document.querySelectorAll('.arrow').forEach(a => {
      a.textContent = isAr ? '←' : '→';
    });

    document.querySelectorAll('.quick-add').forEach(btn => {
      if (!btn.style.background) {
        btn.textContent = isAr ? 'أضيفي للحقيبة' : 'Add to Bag';
      }
    });

    const resultsNum = document.getElementById('results-num');
    const resultsCount = document.querySelector('.results-count');
    if (resultsCount && resultsNum) {
      resultsCount.innerHTML = isAr
        ? `<span id="results-num">${resultsNum.textContent}</span> منتج`
        : `<span id="results-num">${resultsNum.textContent}</span> products`;
    }

    const mFilterBtn = document.getElementById('mobile-filter-btn');
    if (mFilterBtn) {
      const svgEl = mFilterBtn.querySelector('svg');
      const svgHTML = svgEl ? svgEl.outerHTML : '';
      mFilterBtn.innerHTML = svgHTML + (isAr ? ' الفلاتر' : ' Filters');
    }

    const pageHeroTitle = document.querySelector('.page-hero-title');
    if (pageHeroTitle) {
      const isBagsPage = document.title.includes('Bags') || window.location.href.includes('bags');
      if (isBagsPage) {
        pageHeroTitle.textContent = isAr ? 'الحقائب' : 'Bags';
        const desc = document.querySelector('.page-hero-desc');
        if (desc) desc.textContent = isAr
          ? 'تصاميم خالدة مصنوعة من أجود الجلود الإيطالية. كل حقيبة قطعة فنية.'
          : 'Timeless silhouettes crafted from the finest Italian leather. Each bag is a statement piece.';
      } else {
        pageHeroTitle.textContent = isAr ? 'الأحذية' : 'Shoes';
        const desc = document.querySelector('.page-hero-desc');
        if (desc) desc.textContent = isAr
          ? 'امشي بثقة. كل زوج مشطَّب يدوياً من قِبل حرفيين إيطاليين محترفين.'
          : 'Walk with confidence. Every pair is hand-finished by master Italian cobblers.';
      }
    }

    const breadcrumbCurrent = document.querySelector('.breadcrumb-current');
    if (breadcrumbCurrent) {
      const isBagsPage = window.location.href.includes('bags');
      breadcrumbCurrent.textContent = isAr ? (isBagsPage ? 'الحقائب' : 'الأحذية') : (isBagsPage ? 'Bags' : 'Shoes');
    }

    const sidebarH3 = document.querySelector('.sidebar-header h3');
    if (sidebarH3) sidebarH3.textContent = isAr ? 'الفلاتر' : 'Filters';
    const clearBtn = document.getElementById('clear-filters');
    if (clearBtn) clearBtn.textContent = isAr ? 'مسح الكل' : 'Clear All';

    const footerCopyright = document.querySelector('.footer-bottom p');
    if (footerCopyright) footerCopyright.textContent = isAr ? '© 2026 نافيتا. جميع الحقوق محفوظة.' : '© 2026 NAVITTA. All rights reserved.';
  }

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
  // CART
  // ════════════════════════════════════════
  function updateCart() {
    cartCountEl.textContent = cartCount;
    if (cartCount > 0) {
      cartCountEl.classList.add('visible');
      const cartBtn = document.getElementById('cart-btn');
      cartBtn.style.transform = 'scale(1.2)';
      setTimeout(() => cartBtn.style.transform = 'scale(1)', 200);
    } else {
      cartCountEl.classList.remove('visible');
    }
  }

  // ════════════════════════════════════════
  // TOAST
  // ════════════════════════════════════════
  let toastTimeout;

  function showToast(message) {
    clearTimeout(toastTimeout);
    toastMessage.textContent = message;
    toast.classList.add('visible');
    toastTimeout = setTimeout(() => {
      toast.classList.remove('visible');
    }, 2500);
  }

  // ════════════════════════════════════════
  // SCROLL REVEAL
  // ════════════════════════════════════════
  const revealElements = document.querySelectorAll('.reveal');

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        revealObserver.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.05,
    rootMargin: '0px 0px -40px 0px'
  });

  revealElements.forEach(el => revealObserver.observe(el));

  // ════════════════════════════════════════
  // COLOR DOTS
  // ════════════════════════════════════════
  document.querySelectorAll('.color-dot').forEach(dot => {
    dot.addEventListener('click', (e) => {
      e.stopPropagation();
      const parent = dot.closest('.product-colors');
      parent.querySelectorAll('.color-dot').forEach(d => d.style.borderColor = '');
      dot.style.borderColor = 'var(--jet-black)';
    });
  });

  // ════════════════════════════════════════
  // PRODUCT CARD CLICK
  // ════════════════════════════════════════
  document.querySelectorAll('.product-card').forEach(card => {
    card.addEventListener('click', () => {
      if (card.id) {
        window.location.href = 'product.html?id=' + card.id;
      }
    });
  });

  // ════════════════════════════════════════
  // SORT SELECT
  // ════════════════════════════════════════
  const sortSelect = document.getElementById('sort-select');
  if (sortSelect) {
    sortSelect.addEventListener('change', () => {
      const grid = document.getElementById('product-grid');
      const cards = Array.from(grid.querySelectorAll('.product-card'));

      cards.sort((a, b) => {
        const priceA = parseInt(a.querySelector('.product-price').textContent.replace(/[^0-9]/g, ''));
        const priceB = parseInt(b.querySelector('.product-price').textContent.replace(/[^0-9]/g, ''));

        switch (sortSelect.value) {
          case 'price-low':
            return priceA - priceB;
          case 'price-high':
            return priceB - priceA;
          case 'newest':
            // Prioritize items with "New" badge
            const aNew = a.querySelector('.product-badge')?.textContent === 'New' ? 0 : 1;
            const bNew = b.querySelector('.product-badge')?.textContent === 'New' ? 0 : 1;
            return aNew - bNew;
          default:
            return 0;
        }
      });

      // Re-append sorted cards with staggered animation
      cards.forEach((card, i) => {
        card.style.animation = 'none';
        card.offsetHeight; // trigger reflow
        card.style.animation = `fadeInUp 0.4s ${i * 0.04}s var(--ease-out) both`;
        grid.appendChild(card);
      });
    });
  }

});
