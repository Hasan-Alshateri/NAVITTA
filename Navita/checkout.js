document.addEventListener('DOMContentLoaded', () => {

  const checkoutForm = document.getElementById('checkout-form');
  const successModal = document.getElementById('success-modal');
  const langToggle = document.getElementById('lang-toggle');
  
  let currentLang = localStorage.getItem('navitaLang') || 'en';

  // ════════════════════════════════════════
  // FORM HANDLING
  // ════════════════════════════════════════
  
  // Fake card formatting
  const cardInput = document.getElementById('card');
  cardInput.addEventListener('input', (e) => {
    let v = e.target.value.replace(/\s+/g, '').replace(/[^0-9]/gi, '');
    let matches = v.match(/\d{4,16}/g);
    let match = matches && matches[0] || '';
    let parts = [];
    for (let i=0; i<match.length; i+=4) {
      parts.push(match.substring(i, i+4));
    }
    if (parts.length) e.target.value = parts.join(' ');
  });

  const expInput = document.getElementById('exp');
  expInput.addEventListener('input', (e) => {
    let v = e.target.value.replace(/\s+/g, '').replace(/[^0-9]/gi, '');
    if (v.length >= 2) {
      e.target.value = v.substring(0,2) + '/' + v.substring(2,4);
    } else {
      e.target.value = v;
    }
  });

  checkoutForm.addEventListener('submit', (e) => {
    e.preventDefault();
    // Show success modal
    successModal.classList.add('active');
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

    // Static text mappings
    document.getElementById('co-title').textContent = isAr ? 'الدفع الآمن' : 'Secure Checkout';
    document.getElementById('sec-shipping').textContent = isAr ? '1. معلومات الشحن' : '1. Shipping Information';
    document.getElementById('sec-payment').textContent = isAr ? '2. تفاصيل الدفع' : '2. Payment Details';
    document.getElementById('sec-summary').textContent = isAr ? 'ملخص الطلب' : 'Order Summary';
    
    document.getElementById('lbl-fname').textContent = isAr ? 'الاسم الأول' : 'First Name';
    document.getElementById('fname').placeholder = isAr ? 'سارة' : 'Jane';
    
    document.getElementById('lbl-lname').textContent = isAr ? 'الاسم الأخير' : 'Last Name';
    document.getElementById('lname').placeholder = isAr ? 'أحمد' : 'Doe';
    
    document.getElementById('lbl-address').textContent = isAr ? 'العنوان' : 'Address';
    document.getElementById('address').placeholder = isAr ? '١٢٣ شارع الفخامة' : '123 Luxury Ave';
    
    document.getElementById('lbl-city').textContent = isAr ? 'المدينة' : 'City';
    document.getElementById('city').placeholder = isAr ? 'الرياض' : 'New York';
    
    document.getElementById('lbl-zip').textContent = isAr ? 'الرمز البريدي' : 'Postal Code';
    document.getElementById('zip').placeholder = isAr ? '١٠٠٠١' : '10001';
    
    document.getElementById('lbl-card').textContent = isAr ? 'رقم البطاقة' : 'Card Number';
    document.getElementById('lbl-exp').textContent = isAr ? 'تاريخ الانتهاء' : 'Expiry Date';
    document.getElementById('lbl-cvv').textContent = isAr ? 'رمز الأمان (CVV)' : 'Security Code (CVV)';

    document.getElementById('btn-pay').textContent = isAr ? 'ادفع الآن' : 'Pay Now';
    
    document.getElementById('sum-name').textContent = isAr ? 'مجموعة نافيتا الفاخرة' : 'NAVITTA Collection';
    document.getElementById('sum-meta').textContent = isAr ? 'الكمية: ١' : 'Qty: 1';
    
    document.getElementById('txt-subtotal').textContent = isAr ? 'المجموع الفرعي' : 'Subtotal';
    document.getElementById('txt-shipping').textContent = isAr ? 'الشحن' : 'Shipping';
    document.getElementById('txt-free').textContent = isAr ? 'مجاني' : 'Free';
    document.getElementById('txt-taxes').textContent = isAr ? 'الضرائب المقدرة' : 'Estimated Taxes';
    document.getElementById('txt-total').textContent = isAr ? 'الإجمالي' : 'Total';

    document.getElementById('success-title').textContent = isAr ? 'تم تأكيد الطلب' : 'Order Confirmed';
    document.getElementById('success-desc').textContent = isAr ? 'شكرًا لتسوقك معنا. لقد تلقينا طلبك وسنبدأ في معالجته قريبًا.' : 'Thank you for your purchase. We have received your order and will begin processing it shortly.';
    document.getElementById('btn-home').textContent = isAr ? 'العودة للرئيسية' : 'Return to Home';
  }

  // Initial apply
  applyLang(currentLang);

  if (langToggle) {
    langToggle.addEventListener('click', () => {
      currentLang = currentLang === 'en' ? 'ar' : 'en';
      localStorage.setItem('navitaLang', currentLang);
      applyLang(currentLang);
    });
  }

});
