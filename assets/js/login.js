/* ============================================================
   الحواسي كارز — login.js
   الملف: assets/js/login.js
   الوصف: التحقق من نموذج تسجيل الدخول وإظهار/إخفاء كلمة المرور
   ============================================================ */

/* ===== إظهار / إخفاء كلمة المرور ===== */

const toggleBtn = document.getElementById("toggle-pass");
const passInput = document.getElementById("password");
const eyeIcon   = document.getElementById("eye-icon");

if (toggleBtn) {
  toggleBtn.addEventListener("click", function () {
    // إذا كان النوع password → نغيره لـ text (يظهر)
    if (passInput.type === "password") {
      passInput.type = "text";
      eyeIcon.className = "bx bx-hide"; // أيقونة الإخفاء
    } else {
      passInput.type = "password";
      eyeIcon.className = "bx bx-show"; // أيقونة الإظهار
    }
  });
}


/* ===== التحقق من صحة النموذج عند الإرسال ===== */

const loginForm    = document.getElementById("login-form");
const emailInput   = document.getElementById("email");
const emailError   = document.getElementById("email-error");
const passError    = document.getElementById("pass-error");
const formMessage  = document.getElementById("form-message");

if (loginForm) {
  loginForm.addEventListener("submit", function (e) {
    e.preventDefault(); // نوقف الإرسال الافتراضي للنموذج

    let isValid = true;

    // --- التحقق من البريد ---
    const emailVal = emailInput.value.trim();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/; // نمط البريد الصحيح

    if (!emailVal) {
      emailError.textContent = "البريد الإلكتروني مطلوب";
      isValid = false;
    } else if (!emailRegex.test(emailVal)) {
      emailError.textContent = "صيغة البريد الإلكتروني غير صحيحة";
      isValid = false;
    } else {
      emailError.textContent = ""; // نمسح الخطأ إذا كان صحيحاً
    }

    // --- التحقق من كلمة المرور ---
    const passVal = passInput.value.trim();

    if (!passVal) {
      passError.textContent = "كلمة المرور مطلوبة";
      isValid = false;
    } else if (passVal.length < 6) {
      passError.textContent = "كلمة المرور يجب أن تكون 6 أحرف على الأقل";
      isValid = false;
    } else {
      passError.textContent = "";
    }

    // --- إذا كل شيء صحيح → نحاكي تسجيل الدخول ---
    if (isValid) {
      formMessage.className = "form-message success";
      formMessage.textContent = "✅ تم تسجيل الدخول بنجاح! جارٍ التحويل...";

      // بعد ثانيتين ننتقل لصفحة الترحيب
      setTimeout(function () {
        window.location.href = "welcome.html";
      }, 2000);
    } else {
      formMessage.className = "form-message error";
      formMessage.textContent = "❌ يرجى تصحيح الأخطاء أعلاه";
    }
  });
}
