/* ============================================================
   الحواسي كارز — welcome.js
   الملف: assets/js/welcome.js
   الوصف: عرض اسم المستخدم في صفحة الترحيب
          (نستخرجه من localStorage إذا كان محفوظاً)
   ============================================================ */

/* ===== عرض اسم المستخدم ===== */

// نختار العنصر الذي سيظهر فيه الاسم
const userNameEl = document.getElementById("user-name");

// نحاول قراءة الاسم من التخزين المحلي
const savedName = localStorage.getItem("hawasi_user_name");

if (userNameEl && savedName) {
  // إذا وُجد الاسم → نعرضه
  userNameEl.textContent = savedName;
} else {
  // وإلا نعرض نصاً افتراضياً
  userNameEl.textContent = "بك";
}
