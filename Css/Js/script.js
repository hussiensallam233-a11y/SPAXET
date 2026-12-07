// ==============================
// دوال عامة لرسائل الخطأ
// ==============================

function showError(input, errorElement, message) {
  errorElement.textContent = message;
  input.parentElement.classList.add("input-error");
}

function clearError(input, errorElement) {
  errorElement.textContent = "";
  input.parentElement.classList.remove("input-error");
}

// ==============================
// صفحات تسجيل الاشتراك والمنيو
// ==============================

const form = document.querySelector(".subscribe-form.minimal-signup");

if (form) {
  const username = document.getElementById("signup-name");
  const phonenumber = document.getElementById("signup-phone");
  const email = document.getElementById("signup-email");

  const nameError = document.getElementById("name-error");
  const phoneError = document.getElementById("phone-error");
  const emailError = document.getElementById("email-error");

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const name = username.value.trim();
    const phone = phonenumber.value.trim();
    const emailValue = email.value.trim();

    if (name === "") {
      showError(username, nameError, "من فضلك اكتب اسمك بالكامل");
      username.focus();
      return;
    }

    clearError(username, nameError);

    if (phone === "") {
      showError(phonenumber, phoneError, "من فضلك أدخل رقم الهاتف");
      phonenumber.focus();
      return;
    }

    if (!/^\d{8,15}$/.test(phone)) {
      showError(phonenumber, phoneError, "رقم الهاتف غير صحيح");
      phonenumber.focus();
      return;
    }

    clearError(phonenumber, phoneError);

    if (emailValue === "") {
      showError(email, emailError, "من فضلك أدخل البريد الإلكتروني");
      email.focus();
      return;
    }

    if (!email.checkValidity()) {
      showError(email, emailError, "البريد الإلكتروني غير صحيح");
      email.focus();
      return;
    }

    clearError(email, emailError);

    alert("تم تسجيل بياناتك بنجاح!");
  });

  username.addEventListener("input", () => {
    clearError(username, nameError);
  });

  phonenumber.addEventListener("input", () => {
    clearError(phonenumber, phoneError);
  });

  email.addEventListener("input", () => {
    clearError(email, emailError);
  });
}

// ==============================
// صفحة تسجيل الدخول
// ==============================

const loginForm = document.querySelector('form[data-form="login"]');

if (loginForm) {
  const loginEmail = document.getElementById("f-email");
  const loginPassword = document.getElementById("f-password");

  const loginEmailError = document.getElementById("login-email-error");
  const loginPasswordError = document.getElementById("login-password-error");

  loginForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const emailValue = loginEmail.value.trim();
    const passwordValue = loginPassword.value.trim();

    if (emailValue === "") {
      showError(
        loginEmail,
        loginEmailError,
        "من فضلك أدخل البريد الإلكتروني أو رقم الهاتف",
      );
      loginEmail.focus();
      return;
    }

    clearError(loginEmail, loginEmailError);

    if (passwordValue === "") {
      showError(loginPassword, loginPasswordError, "من فضلك أدخل كلمة المرور");
      loginPassword.focus();
      return;
    }

    clearError(loginPassword, loginPasswordError);

    alert("تم التحقق من إدخال البيانات بنجاح!");
  });

  loginEmail.addEventListener("input", () => {
    clearError(loginEmail, loginEmailError);
  });

  loginPassword.addEventListener("input", () => {
    clearError(loginPassword, loginPasswordError);
  });
}
