    function toggleSidebar() {
      const sidebar = document.getElementById('sidebar');
      const isOpen = sidebar.classList.contains('open');

      if (isOpen) {
        sidebar.classList.remove('open');
      } else {
        sidebar.classList.add('open');

        // إعادة تشغيل الأنيميشن للعناصر داخل السايد بار
        const items = sidebar.querySelectorAll('li');
        items.forEach((item, index) => {
          item.style.animation = 'none';
          item.offsetHeight; // إعادة الحساب
          item.style.animation = `slideInItem 0.5s ease forwards`;
          item.style.animationDelay = `${0.2 + index * 0.2}s`;
        });
      }
    }
    
    // تأثير التمرير على الهيدر
    window.addEventListener('scroll', function() {
      const header = document.getElementById('header');
      const backToTop = document.getElementById('backToTop');
      
      if (window.scrollY > 50) {
        header.classList.add('scrolled');
      } else {
        header.classList.remove('scrolled');
      }
      
      // إظهار أو إخفاء زر العودة للأعلى
      if (window.scrollY > 500) {
        backToTop.classList.add('active');
      } else {
        backToTop.classList.remove('active');
      }
    });
    
    // العودة إلى الأعلى عند النقر على الزر
    document.getElementById('backToTop').addEventListener('click', function() {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    });





    // إضافة هذه الدوال إلى ملف script.js

// تأثير الكشف عند التمرير
function revealElements() {
  const reveals = document.querySelectorAll('.reveal');
  
  reveals.forEach(element => {
    const windowHeight = window.innerHeight;
    const elementTop = element.getBoundingClientRect().top;
    const elementVisible = 150;
    
    if (elementTop < windowHeight - elementVisible) {
      element.classList.add('active');
    }
  });
}

window.addEventListener('scroll', revealElements);
// تشغيل مرة أولية عند التحميل
window.addEventListener('load', revealElements);

// إغلاق الشريط الجانبي عند النقر على رابط
document.querySelectorAll('.sidebar a').forEach(link => {
  link.addEventListener('click', () => {
    document.getElementById('sidebar').classList.remove('open');
  });
});

// التنقل السلس عند النقر على روابط القائمة
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    e.preventDefault();
    
    const targetId = this.getAttribute('href');
    if (targetId === '#') return;
    
    const targetElement = document.querySelector(targetId);
    if (targetElement) {
      window.scrollTo({
        top: targetElement.offsetTop - 100,
        behavior: 'smooth'
      });
    }
  });
});

// إرسال نموذج الاتصال (وهمي للعرض)
document.querySelector('.contact-form form')?.addEventListener('submit', function(e) {
  e.preventDefault();
  alert('شكراً على رسالتك! سنعود إليك قريباً.');
  this.reset();
});




// script.js - إضافة دالة للتنقل السلس بين الأقسام

function toggleSidebar() {
  const sidebar = document.getElementById('sidebar');
  const isOpen = sidebar.classList.contains('open');

  if (isOpen) {
    sidebar.classList.remove('open');
  } else {
    sidebar.classList.add('open');

    // إعادة تشغيل الأنيميشن للعناصر داخل السايد بار
    const items = sidebar.querySelectorAll('li');
    items.forEach((item, index) => {
      item.style.animation = 'none';
      item.offsetHeight; // إعادة الحساب
      item.style.animation = `slideInItem 0.5s ease forwards`;
      item.style.animationDelay = `${0.2 + index * 0.2}s`;
    });
  }
}

// تأثير التمرير على الهيدر
window.addEventListener('scroll', function() {
  const header = document.getElementById('header');
  const backToTop = document.getElementById('backToTop');
  
  if (window.scrollY > 50) {
    header.classList.add('scrolled');
  } else {
    header.classList.remove('scrolled');
  }
  
  // إظهار أو إخفاء زر العودة للأعلى
  if (window.scrollY > 500) {
    backToTop.classList.add('active');
  } else {
    backToTop.classList.remove('active');
  }
});

// العودة إلى الأعلى عند النقر على الزر
document.getElementById('backToTop').addEventListener('click', function() {
  window.scrollTo({
    top: 0,
    behavior: 'smooth'
  });
});

// تأثير الكشف عند التمرير
function revealElements() {
  const reveals = document.querySelectorAll('.reveal');
  
  reveals.forEach(element => {
    const windowHeight = window.innerHeight;
    const elementTop = element.getBoundingClientRect().top;
    const elementVisible = 150;
    
    if (elementTop < windowHeight - elementVisible) {
      element.classList.add('active');
    }
  });
}

window.addEventListener('scroll', revealElements);
// تشغيل مرة أولية عند التحميل
window.addEventListener('load', revealElements);

// إغلاق الشريط الجانبي عند النقر على رابط
document.querySelectorAll('.sidebar a').forEach(link => {
  link.addEventListener('click', () => {
    document.getElementById('sidebar').classList.remove('open');
  });
});

// التنقل السلس عند النقر على روابط القائمة
document.querySelectorAll('.nav-link').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    // إذا كان الرابط يشير إلى صفحة خارجية (مثل news.html) لا نمنع السلوك الافتراضي
    if (this.getAttribute('href').includes('.html')) {
      return;
    }
    
    e.preventDefault();
    
    const targetId = this.getAttribute('href');
    if (targetId === '#') return;
    
    const targetElement = document.querySelector(targetId);
    if (targetElement) {
      window.scrollTo({
        top: targetElement.offsetTop - 100,
        behavior: 'smooth'
      });
    }
  });
});

// إرسال نموذج الاتصال (وهمي للعرض)
document.querySelector('.contact-form form')?.addEventListener('submit', function(e) {
  e.preventDefault();
  alert('شكراً على رسالتك! سنعود إليك قريباً.');
  this.reset();
});