const form = document.getElementById("contactForm");
const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const messageInput = document.getElementById("message");

form.addEventListener("submit", function (e) {
  e.preventDefault(); // يمنع الإرسال

  let isValid = true;

  // الاسم
  if (nameInput.value.trim() === "") {
    showError(nameInput, "الاسم مطلوب");
    isValid = false;
  } else {
    hideError(nameInput);
  }

  // البريد الإلكتروني
  if (emailInput.value.trim() === "") {
    showError(emailInput, "البريد الإلكتروني مطلوب");
    isValid = false;
  } else if (!emailInput.value.includes("@")) {
    showError(emailInput, "بريد إلكتروني غير صحيح");
    isValid = false;
  } else {
    hideError(emailInput);
  }

  // الرسالة
  if (messageInput.value.trim() === "") {
    showError(messageInput, "الرسالة مطلوبة");
    isValid = false;
  } else {
    hideError(messageInput);
  }

  if (isValid) {
    alert("تم إرسال رسالتك بنجاح ✅");
    form.reset();
  }
});

function showError(input, message) {
  const error = input.parentElement.querySelector(".error-message");
  error.innerText = message;
  error.style.display = "block";
  input.classList.add("error");
}

function hideError(input) {
  const error = input.parentElement.querySelector(".error-message");
  error.innerText = "";
  error.style.display = "none";
  input.classList.remove("error");
}