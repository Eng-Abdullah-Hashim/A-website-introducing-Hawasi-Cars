/* ============================================================
   الحواسي كارز — signup.js
   الملف: assets/js/signup.js
   الوصف: التحقق من نموذج التسجيل + شريط قوة كلمة المرور
   ============================================================ */

/* ===== شريط قوة كلمة المرور ===== */

const passInput     = document.getElementById("password");
const strengthFill  = document.getElementById("strength-fill");
const strengthLabel = document.getElementById("strength-label");

// نقيّم قوة كلمة المرور عند كل ضغطة حرف
if (passInput) {
  passInput.addEventListener("input", function () {
    const val = passInput.value;
    let score = 0; // النقاط من 0 إلى 3

    if (val.length >= 6)              score++; // طول كافٍ
    if (/[A-Z]/.test(val))           score++; // حرف كبير
    if (/[0-9]/.test(val))           score++; // رقم

    // نضبط العرض واللون بناءً على النقاط
    if (score === 0) {
      strengthFill.style.width = "0%";
      strengthLabel.textContent = "";
    } else if (score === 1) {
      strengthFill.style.width      = "33%";
      strengthFill.style.background = "#e74c3c"; // أحمر = ضعيفة
      strengthLabel.textContent     = "ضعيفة";
      strengthLabel.style.color     = "#e74c3c";
    } else if (score === 2) {
      strengthFill.style.width      = "66%";
      strengthFill.style.background = "#f39c12"; // برتقالي = متوسطة
      strengthLabel.textContent     = "متوسطة";
      strengthLabel.style.color     = "#f39c12";
    } else {
      strengthFill.style.width      = "100%";
      strengthFill.style.background = "#27ae60"; // أخضر = قوية
      strengthLabel.textContent     = "قوية ✓";
      strengthLabel.style.color     = "#27ae60";
    }
  });
}


/* ===== التحقق من النموذج ===== */

const signupForm  = document.getElementById("signup-form");
const nameInput   = document.getElementById("fullname");
const emailInput  = document.getElementById("email");
const phoneInput  = document.getElementById("phone");
const nameError   = document.getElementById("name-error");
const emailError  = document.getElementById("email-error");
const phoneError  = document.getElementById("phone-error");
const passError   = document.getElementById("pass-error");
const formMessage = document.getElementById("form-message");

if (signupForm) {
  signupForm.addEventListener("submit", function (e) {
    e.preventDefault();

    let isValid = true;

    // --- التحقق من الاسم ---
    if (!nameInput.value.trim()) {
      nameError.textContent = "الاسم الكامل مطلوب";
      isValid = false;
    } else {
      nameError.textContent = "";
    }

    // --- التحقق من البريد ---
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailInput.value.trim()) {
      emailError.textContent = "البريد الإلكتروني مطلوب";
      isValid = false;
    } else if (!emailRegex.test(emailInput.value.trim())) {
      emailError.textContent = "صيغة البريد غير صحيحة";
      isValid = false;
    } else {
      emailError.textContent = "";
    }

    // --- التحقق من رقم الجوال ---
    const phoneRegex = /^05\d{8}$/; // يبدأ بـ 05 ومكون من 10 أرقام
    if (!phoneInput.value.trim()) {
      phoneError.textContent = "رقم الجوال مطلوب";
      isValid = false;
    } else if (!phoneRegex.test(phoneInput.value.trim())) {
      phoneError.textContent = "يجب أن يبدأ بـ 05 ويتكون من 10 أرقام";
      isValid = false;
    } else {
      phoneError.textContent = "";
    }

    // --- التحقق من كلمة المرور ---
    if (!passInput.value.trim()) {
      passError.textContent = "كلمة المرور مطلوبة";
      isValid = false;
    } else if (passInput.value.trim().length < 6) {
      passError.textContent = "يجب أن تكون 6 أحرف على الأقل";
      isValid = false;
    } else {
      passError.textContent = "";
    }

    // --- إذا كل شيء صحيح ===
    if (isValid) {
      formMessage.className = "form-message success";
      formMessage.textContent = "🎉 تم إنشاء الحساب بنجاح! جارٍ التحويل...";

      // ننتقل لصفحة الترحيب بعد ثانيتين
      setTimeout(function () {
        window.location.href = "welcome.html";
      }, 2000);
    } else {
      formMessage.className = "form-message error";
      formMessage.textContent = "❌ يرجى تصحيح الأخطاء أعلاه";
    }
  });
}
