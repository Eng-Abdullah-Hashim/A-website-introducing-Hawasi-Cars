/* ============================================================
   الحواسي كارز — index.js
   الملف: assets/js/index.js
   الوصف: كود الصفحة الرئيسية فقط
          (تأثير عداد الأرقام عند ظهور القسم)
   ============================================================ */

/* ===== تأثير عداد الأرقام ===== */

// نختار جميع عناصر الأرقام
const counters = document.querySelectorAll(".stats__num");

// دالة تحرك الرقم من 0 إلى القيمة المستهدفة
function animateCounter(el) {
  // نستخرج الرقم من النص (نحذف الرموز +)
  const target = parseInt(el.textContent.replace(/\D/g, ""), 10);
  const prefix = el.textContent.includes("+") ? "+" : "";
  let current  = 0;
  const step   = Math.ceil(target / 60); // خطوة الزيادة في كل إطار

  const timer = setInterval(function () {
    current += step;
    if (current >= target) {
      current = target;
      clearInterval(timer); // نوقف العداد عند الوصول للهدف
    }
    el.textContent = prefix + current.toLocaleString("ar");
  }, 30); // كل 30 مللي ثانية
}

// نراقب متى يدخل قسم الإحصائيات في مجال الرؤية
const statsSection = document.querySelector(".stats");

const observer = new IntersectionObserver(function (entries) {
  entries.forEach(function (entry) {
    if (entry.isIntersecting) {
      // نشغّل العداد لكل رقم
      counters.forEach(animateCounter);
      observer.disconnect(); // نوقف المراقبة بعد التشغيل
    }
  });
}, { threshold: 0.4 });

if (statsSection) {
  observer.observe(statsSection);
}
