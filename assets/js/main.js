/* ============================================================
   الحواسي كارز — main.js
   الملف: assets/js/main.js
   الوصف: الكود المشترك لجميع الصفحات
          (قائمة الموبايل — التمييز التلقائي للرابط النشط)
   ============================================================ */

/* ===== قائمة الموبايل ===== */

// نختار زر القائمة الجانبية وقائمة الروابط
const navToggle = document.getElementById("nav-toggle");
const navList   = document.getElementById("nav-list");

// عند الضغط على زر القائمة الجانبية  → نضيف أو نزيل كلاس "open"
if (navToggle) {
  navToggle.addEventListener("click", function () {
    navList.classList.toggle("open");
  });
}

// عند الضغط على أي رابط → نغلق القائمة
const navLinks = document.querySelectorAll(".nav__link");
navLinks.forEach(function (link) {
  link.addEventListener("click", function () {
    navList.classList.remove("open");
  });
});


/* ===== تمييز الرابط النشط تلقائياً ===== */

// نحصل على اسم الصفحة الحالية من الرابط
const currentPage = window.location.pathname.split("/").pop();

// نمشي على كل رابط ونقارنه باسم الصفحة الحالية
navLinks.forEach(function (link) {
  const linkPage = link.getAttribute("href");
  if (linkPage === currentPage) {
    link.classList.add("active"); // نضيف كلاس التمييز
  }
});
