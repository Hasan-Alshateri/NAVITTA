/* ============================================
   NAVITTA — Interactive JavaScript
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {

  // ── State ──
  let cartCount = 0;
  let currentLang = localStorage.getItem('navitaLang') || 'en';

  // ── DOM Elements ──
  const header        = document.getElementById('header');
  const menuToggle    = document.getElementById('menu-toggle');
  const mobileMenu    = document.getElementById('mobile-menu');
  const searchBtn     = document.getElementById('search-btn');
  const searchOverlay = document.getElementById('search-overlay');
  const searchClose   = document.getElementById('search-close');
  const searchInput   = document.getElementById('search-input');
  const cartCountEl   = document.getElementById('cart-count');
  const toast         = document.getElementById('toast');
  const toastMessage  = document.getElementById('toast-message');
  const newsletterForm = document.getElementById('newsletter-form');
  const filterBtns    = document.querySelectorAll('.filter-btn');
  const productCards  = document.querySelectorAll('.product-card');
  const wishlistBtns  = document.querySelectorAll('.product-wishlist');
  const mobileMenuLinks = document.querySelectorAll('.mobile-menu nav a');
  const langToggle    = document.getElementById('lang-toggle');

  // ════════════════════════════════════════
  // TRANSLATIONS
  // ════════════════════════════════════════
  const i18n = {
    en: {
      'logo': 'NAVITTA',
      'lang-btn': 'عربي',
      'nav-new-arrivals': 'New Arrivals',
      'nav-bags': 'Bags',
      'nav-shoes': 'Shoes',
      'nav-collections': 'Collections',
      'nav-our-story': 'Our Story',
      'search-placeholder': 'Search NAVITTA...',
      'search-popular': 'Popular Searches',
      'nav-bags-link': 'Leather Tote Bags',
      'nav-shoes-link': 'Stiletto Heels',
      'search-spring': 'Spring Collection',
      'search-crossbody': 'Crossbody Bags',
      'hero-eyebrow': 'Spring / Summer 2026',
      'hero-title': 'Sophistication<br>in every <em>step.</em>',
      'hero-subtitle': 'Discover our curated collection of luxury handbags and shoes — where timeless elegance meets contemporary craft.',
      'hero-cta-primary': 'Shop Now',
      'hero-cta-text': 'Explore Collections',
      'cat-eyebrow': 'Shop by Category',
      'cat-title': 'Find Your Style',
      'cat-bags-h3': 'Bags',
      'cat-bags-cta': 'Shop Bags',
      'cat-shoes-h3': 'Shoes',
      'cat-shoes-cta': 'Shop Shoes',
      'arrivals-eyebrow': 'Just In',
      'arrivals-title': 'New Arrivals',
      'arrivals-desc': 'The latest additions to our collection — crafted with precision, designed to inspire.',
      'filter-all': 'All',
      'filter-bags': 'Bags',
      'filter-shoes': 'Shoes',
      'filter-new': 'New In',
      'badge-new': 'New',
      'badge-bestseller': 'Best Seller',
      'p1-name': 'The Ivory Crossbody',
      'p1-cat': 'Crossbody Bag',
      'p1-desc': 'Hand-stitched full-grain leather with polished gold clasp. Day to evening perfection.',
      'p2-name': 'Noir Chain Shoulder',
      'p2-cat': 'Shoulder Bag',
      'p2-desc': 'Italian suede with 18k gold-plated chain. A timeless evening essential.',
      'p3-name': 'Classic Stiletto Pump',
      'p3-cat': 'High Heels',
      'p3-desc': 'Handcrafted in Florence with 10cm stiletto heel and cushioned insole for all-day wear.',
      'p4-name': 'Rose Quilted Mini',
      'p4-cat': 'Mini Bag',
      'p4-desc': 'Diamond-quilted lambskin with velvet lining. Compact and effortlessly chic.',
      'p5-name': 'The Nude Ankle Boot',
      'p5-cat': 'Ankle Boots',
      'p5-desc': 'Full-grain calf leather with stacked wooden heel. Italian-made for the modern woman.',
      'p6-name': 'Cognac Structured Tote',
      'p6-cat': 'Tote Bag',
      'p6-desc': 'Vegetable-tanned leather with architectural silhouette. Fits a 13" laptop with room to spare.',
      'view-product': 'View Product',
      'editorial-eyebrow': 'Exclusive Collection',
      'editorial-title': 'The Art of<br>Understated Luxury',
      'editorial-desc': 'Each piece in our Spring 2026 collection is hand-finished using centuries-old techniques and the finest materials sourced from Italian artisans.',
      'editorial-cta': 'View the Collection',
      'features-auth-title': 'Authenticated',
      'features-auth-desc': 'Every product comes with a certificate of authenticity',
      'features-ship-title': 'Free Shipping',
      'features-ship-desc': 'Complimentary worldwide shipping on all orders',
      'features-return-title': 'Easy Returns',
      'features-return-desc': '30-day hassle-free returns and exchanges',
      'features-craft-title': 'Crafted with Love',
      'features-craft-desc': 'Handmade by master artisans in Italy',
      'story-eyebrow': 'Our Story',
      'story-title': 'Where Elegance<br>Meets Purpose',
      'story-p1': 'Founded in 2020, NAVITTA was born from a simple belief: that luxury should be accessible, sustainable, and timeless. Our founders traveled across Italy, meeting master craftsmen whose families have shaped leather for generations.',
      'story-p2': "Every NAVITTA piece tells a story — from the hand-selected hides to the final stitch. We don't follow trends. We create the pieces you'll carry for decades.",
      'story-cta': 'Read Our Story',
      'newsletter-eyebrow': 'Stay Connected',
      'newsletter-title': 'Join the NAVITTA World',
      'newsletter-desc': 'Be the first to discover new arrivals, exclusive collections, and stories from our atelier.',
      'newsletter-placeholder': 'Enter your email address',
      'newsletter-btn': 'Subscribe',
      'newsletter-note': 'By subscribing, you agree to our Privacy Policy. Unsubscribe anytime.',
      'footer-brand-desc': 'Luxury bags and shoes crafted with timeless Italian artistry. Sophistication in every step.',
      'footer-shop': 'Shop',
      'footer-company': 'Company',
      'footer-support': 'Support',
      'footer-gift-cards': 'Gift Cards',
      'footer-sustainability': 'Sustainability',
      'footer-careers': 'Careers',
      'footer-press': 'Press',
      'footer-contact': 'Contact Us',
      'footer-size-guide': 'Size Guide',
      'footer-shipping': 'Shipping & Returns',
      'footer-faq': 'FAQ',
      'footer-copyright': '© 2026 NAVITTA. All rights reserved.',
      'footer-privacy': 'Privacy Policy',
      'footer-terms': 'Terms of Service',
      'footer-cookies': 'Cookie Settings',
    },
    ar: {
      'logo': 'نافيتا',
      'lang-btn': 'English',
      'nav-new-arrivals': 'وصل حديثاً',
      'nav-bags': 'الحقائب',
      'nav-shoes': 'الأحذية',
      'nav-collections': 'المجموعات',
      'nav-our-story': 'قصتنا',
      'search-placeholder': 'البحث في نافيتا...',
      'search-popular': 'عمليات البحث الشائعة',
      'nav-bags-link': 'حقائب جلدية',
      'nav-shoes-link': 'كعب ستيلتو',
      'search-spring': 'مجموعة الربيع',
      'search-crossbody': 'الحقائب الجانبية',
      'hero-eyebrow': 'ربيع / صيف 2026',
      'hero-title': 'رقيٌّ<br>في كل <em>خطوة.</em>',
      'hero-subtitle': 'اكتشفي مجموعتنا المنتقاة بعناية من الحقائب الفاخرة والأحذية — حيث يلتقي الأناقة الخالدة بالحرفة المعاصرة.',
      'hero-cta-primary': 'تسوق الآن',
      'hero-cta-text': 'استكشفي المجموعات',
      'cat-eyebrow': 'تسوق حسب الفئة',
      'cat-title': 'اكتشفي أسلوبك',
      'cat-bags-h3': 'الحقائب',
      'cat-bags-cta': 'تسوق الحقائب',
      'cat-shoes-h3': 'الأحذية',
      'cat-shoes-cta': 'تسوق الأحذية',
      'arrivals-eyebrow': 'للتو وصل',
      'arrivals-title': 'وصل حديثاً',
      'arrivals-desc': 'أحدث الإضافات لمجموعتنا — مصنوعة بدقة متناهية، مصمَّمة لتُلهم.',
      'filter-all': 'الكل',
      'filter-bags': 'الحقائب',
      'filter-shoes': 'الأحذية',
      'filter-new': 'وصل حديثاً',
      'badge-new': 'جديد',
      'badge-bestseller': 'الأكثر مبيعاً',
      'p1-name': 'الحقيبة الجانبية العاجية',
      'p1-cat': 'حقيبة جانبية',
      'p1-desc': 'جلد طبيعي مخيط يدوياً مع إبزيم ذهبي مصقول. مثالية من النهار إلى المساء.',
      'p2-name': 'الحقيبة الكتفية السوداء بالسلسلة',
      'p2-cat': 'حقيبة كتف',
      'p2-desc': 'سويدي إيطالي مع سلسلة مطلية بالذهب عيار 18. ضرورة أساسية للسهرات.',
      'p3-name': 'حذاء الستيلتو الكلاسيكي',
      'p3-cat': 'كعب عالٍ',
      'p3-desc': 'مصنوع يدوياً في فلورنسا بكعب ستيلتو 10 سم ونعل داخلي مبطن للارتداء طوال اليوم.',
      'p4-name': 'الحقيبة المصغرة الوردية المنقوشة',
      'p4-cat': 'حقيبة مصغرة',
      'p4-desc': 'جلد حمل منقوش على شكل ماسة مع بطانة مخمل. أنيقة وعملية.',
      'p5-name': 'البوت الكاحل البيج الناعم',
      'p5-cat': 'بوت كاحل',
      'p5-desc': 'جلد عجل طبيعي مع كعب خشبي. صناعة إيطالية للمرأة العصرية.',
      'p6-name': 'حقيبة التوت الهيكلية الكونياك',
      'p6-cat': 'حقيبة يد كبيرة',
      'p6-desc': 'جلد طبيعي معالج بالنباتات بشكل معماري. تتسع للابتوب 13 بوصة.',
      'view-product': 'عرض المنتج',
      'editorial-eyebrow': 'مجموعة حصرية',
      'editorial-title': 'فن<br>الفخامة الهادئة',
      'editorial-desc': 'كل قطعة في مجموعة ربيع 2026 مشطَّبة يدوياً باستخدام تقنيات عمرها قرون من أجود المواد الإيطالية.',
      'editorial-cta': 'عرض المجموعة',
      'features-auth-title': 'موثَّق',
      'features-auth-desc': 'كل منتج يأتي مع شهادة أصالة',
      'features-ship-title': 'شحن مجاني',
      'features-ship-desc': 'شحن مجاني حول العالم لجميع الطلبات',
      'features-return-title': 'إرجاع سهل',
      'features-return-desc': '30 يوم إرجاع واستبدال بدون متاعب',
      'features-craft-title': 'مصنوع بحب',
      'features-craft-desc': 'مصنوع يدوياً من قِبل حرفيين إيطاليين محترفين',
      'story-eyebrow': 'قصتنا',
      'story-title': 'حيث تلتقي الأناقة<br>بالغاية',
      'story-p1': 'تأسست نافيتا في عام 2020 من اعتقاد بسيط: أن الفخامة يجب أن تكون في متناول الجميع، ومستدامة وخالدة. سافر مؤسسونا في أرجاء إيطاليا، حيث التقوا بحرفيين محترفين تتعامل عائلاتهم مع الجلود منذ أجيال.',
      'story-p2': 'كل قطعة من نافيتا تحكي قصة — من الجلود المختارة بعناية إلى الغرزة الأخيرة. نحن لا نتبع الموضة. نحن نخلق قطعاً ستحملينها لعقود.',
      'story-cta': 'اقرأي قصتنا',
      'newsletter-eyebrow': 'ابقي على تواصل',
      'newsletter-title': 'انضمي إلى عالم نافيتا',
      'newsletter-desc': 'كوني أول من يكتشف الوصولات الجديدة والمجموعات الحصرية وقصص الأتيليه.',
      'newsletter-placeholder': 'أدخلي بريدك الإلكتروني',
      'newsletter-btn': 'اشتراك',
      'newsletter-note': 'بالاشتراك، أنتِ توافقين على سياسة الخصوصية. إلغاء الاشتراك في أي وقت.',
      'footer-brand-desc': 'حقائب وأحذية فاخرة مصنوعة بحرفية إيطالية خالدة. رقيٌّ في كل خطوة.',
      'footer-shop': 'تسوق',
      'footer-company': 'الشركة',
      'footer-support': 'الدعم',
      'footer-gift-cards': 'بطاقات الهدايا',
      'footer-sustainability': 'الاستدامة',
      'footer-careers': 'الوظائف',
      'footer-press': 'الصحافة',
      'footer-contact': 'اتصلي بنا',
      'footer-size-guide': 'دليل المقاسات',
      'footer-shipping': 'الشحن والإرجاع',
      'footer-faq': 'الأسئلة الشائعة',
      'footer-copyright': '© 2026 نافيتا. جميع الحقوق محفوظة.',
      'footer-privacy': 'سياسة الخصوصية',
      'footer-terms': 'شروط الخدمة',
      'footer-cookies': 'إعدادات الكوكيز',
    }
  };

  // ════════════════════════════════════════
  // APPLY TRANSLATIONS
  // ════════════════════════════════════════
  function applyTranslations(lang) {
    const t = i18n[lang];
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.body.classList.toggle('lang-ar', lang === 'ar');

    // Text content
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.dataset.i18n;
      if (t[key] !== undefined) el.textContent = t[key];
    });

    // HTML content (for elements with <br> or <em>)
    document.querySelectorAll('[data-i18n-html]').forEach(el => {
      const key = el.dataset.i18nHtml;
      if (t[key] !== undefined) el.innerHTML = t[key];
    });

    // Placeholders
    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
      const key = el.dataset.i18nPlaceholder;
      if (t[key] !== undefined) el.placeholder = t[key];
    });

    // Arrow direction for RTL
    document.querySelectorAll('.arrow').forEach(arrow => {
      arrow.textContent = lang === 'ar' ? '←' : '→';
    });
  }

  // ════════════════════════════════════════
  // LANGUAGE TOGGLE
  // ════════════════════════════════════════
  applyTranslations(currentLang);

  if (langToggle) {
    langToggle.addEventListener('click', () => {
      currentLang = currentLang === 'en' ? 'ar' : 'en';
      localStorage.setItem('navitaLang', currentLang);
      applyTranslations(currentLang);

      // Animate button
      langToggle.style.transform = 'scale(0.9)';
      setTimeout(() => langToggle.style.transform = '', 200);
    });
  }

  // ════════════════════════════════════════
  // HEADER SCROLL EFFECT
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
  // PRODUCT FILTER
  // ════════════════════════════════════════
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const filter = btn.dataset.filter;

      productCards.forEach((card, index) => {
        const category = card.dataset.category;
        const sub = card.dataset.categorySub;
        let show = filter === 'all' || (filter === 'new' ? sub === 'new' : category === filter);

        if (show) {
          card.style.display = '';
          card.style.animation = `fadeInUp 0.5s ${index * 0.08}s var(--ease-out) both`;
        } else {
          card.style.display = 'none';
          card.style.animation = '';
        }
      });
    });
  });

  // ════════════════════════════════════════
  // VIEW PRODUCT BUTTONS (replaces Quick Add)
  // ════════════════════════════════════════
  document.querySelectorAll('.view-product-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const card = btn.closest('.product-card');
      const link = card ? card.dataset.link : null;
      if (link) {
        window.location.href = link;
      }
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
  // PRODUCT CARD CLICK
  // ════════════════════════════════════════
  productCards.forEach(card => {
    card.addEventListener('click', () => {
      if (card.id) {
        window.location.href = 'product.html?id=' + card.id;
      }
    });
  });

  // ════════════════════════════════════════
  // CART UPDATE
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
  // TOAST NOTIFICATION
  // ════════════════════════════════════════
  let toastTimeout;
  function showToast(message) {
    clearTimeout(toastTimeout);
    toastMessage.textContent = message;
    toast.classList.add('visible');
    toastTimeout = setTimeout(() => toast.classList.remove('visible'), 2500);
  }

  // ════════════════════════════════════════
  // NEWSLETTER FORM
  // ════════════════════════════════════════
  newsletterForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = document.getElementById('newsletter-email');
    if (email.value.trim()) {
      showToast(currentLang === 'ar' ? 'مرحباً بكِ في عالم نافيتا ✨' : 'Welcome to the NAVITTA world ✨');
      email.value = '';
      const submitBtn = newsletterForm.querySelector('button');
      submitBtn.textContent = currentLang === 'ar' ? '✓ تم الاشتراك' : '✓ Subscribed';
      setTimeout(() => {
        submitBtn.textContent = i18n[currentLang]['newsletter-btn'];
      }, 3000);
    }
  });

  // ════════════════════════════════════════
  // SCROLL REVEAL ANIMATIONS
  // ════════════════════════════════════════
  const revealElements = document.querySelectorAll('.reveal');
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -60px 0px' });

  revealElements.forEach(el => revealObserver.observe(el));

  // ════════════════════════════════════════
  // SMOOTH SCROLL FOR ANCHOR LINKS
  // ════════════════════════════════════════
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;
      const target = document.querySelector(targetId);
      if (target) {
        e.preventDefault();
        const headerOffset = 52;
        const offsetPosition = target.getBoundingClientRect().top + window.pageYOffset - headerOffset - 20;
        window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
      }
    });
  });

  // ════════════════════════════════════════
  // COLOR DOT INTERACTION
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
  // PARALLAX HERO
  // ════════════════════════════════════════
  const heroVisual = document.querySelector('.hero-visual img');
  if (heroVisual && window.innerWidth > 768) {
    window.addEventListener('scroll', () => {
      const scrolled = window.pageYOffset;
      const heroHeight = document.querySelector('.hero').offsetHeight;
      if (scrolled < heroHeight) {
        heroVisual.style.transform = `translateY(${scrolled * 0.15}px)`;
      }
    }, { passive: true });
  }

  // ════════════════════════════════════════
  // CATEGORY CARD TILT
  // ════════════════════════════════════════
  document.querySelectorAll('.category-card').forEach(card => {
    card.addEventListener('mousemove', (e) => {
      if (window.innerWidth < 768) return;
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const rotateX = (y - rect.height / 2) / 40;
      const rotateY = (rect.width / 2 - x) / 40;
      card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.01)`;
    });
    card.addEventListener('mouseleave', () => { card.style.transform = ''; });
  });

});
