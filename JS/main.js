/**
 * Typed.js Initialization
 */
const options = {
  // الكلمات التي ستظهر في الأنيميشن
  strings: [
    'Transforming ideas into elegant web experiences.',
    'Building fast, responsive, and beautiful websites.',
    'A Frontend Developer with a passion for clean code.'
  ],
  typeSpeed: 60,    // سرعة الكتابة
  backSpeed: 50,    // سرعة الحذف
  loop: true,       // التكرار بشكل لا نهائي
  showCursor: true, // إظهار مؤشر الكتابة
  cursorChar: '|'   // شكل المؤشر
};

// هذا السطر يبحث عن العنصر الذي يحمل id="typed-element" ويطبق عليه الأنيميشن
const typed = new Typed('#typed-element', options);


// --- Navbar Scroll Effect --- //

// 1. نختار عنصر الـ Navbar من الـ HTML
const nav = document.querySelector('.navbar');

// 2. نضيف "مستمع" يراقب حركة التمرير في الصفحة
window.addEventListener('scroll', function () {
    // 3. نتحقق من مدى التمرير لأسفل
    if (window.scrollY > 50) {
        // إذا كان التمرير أكبر من 50 بكسل، نضيف الكلاس
        nav.classList.add('nav-scrolled');
    } else {
        // إذا كان أقل، نزيل الكلاس ليعود شفافاً
        nav.classList.remove('nav-scrolled');
    }
});