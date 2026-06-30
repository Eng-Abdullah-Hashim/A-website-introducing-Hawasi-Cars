/* ============================================================
   الحواسي كارز — services.js
   الملف: assets/js/services.js
   الوصف: تأثيرات صفحة الخدمات
          (ظهور الكروت عند التمرير — Scroll Reveal)
   ============================================================ */

/* ===== ظهور الكروت عند التمرير ===== */

// نختار جميع كروت الخدمات
const cards = document.querySelectorAll(".service-card");

// نضيف ستايل أولي: الكرت مخفي تحت الشاشة
cards.forEach(function (card) {
  card.style.opacity   = "0";
  card.style.transform = "translateY(30px)";
  card.style.transition = "opacity 0.5s ease, transform 0.5s ease";
});

// دالة تتحقق هل الكرت ظهر في مجال رؤية المستخدم
function revealCards() {
  cards.forEach(function (card) {
    // getBoundingClientRect تعطينا موقع العنصر بالنسبة للشاشة
    const top = card.getBoundingClientRect().top;

    // إذا كان الكرت على بُعد أقل من 90% من ارتفاع الشاشة → نظهره
    if (top < window.innerHeight * 0.9) {
      card.style.opacity   = "1";
      card.style.transform = "translateY(0)";
    }
  });
}

// نشغّل الدالة عند التمرير وعند تحميل الصفحة
window.addEventListener("scroll", revealCards);
revealCards(); // نشغّلها مرة أولى عند التحميل
