
const form = document.getElementById("contactForm");
const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const messageInput = document.getElementById("message");

form.addEventListener("submit", function (e) {
  e.preventDefault(); // prevent form submission

  let isValid = true;

  // Name
  if (nameInput.value.trim() === "") {
    showError(nameInput, "Name is required");
    isValid = false;
  } else {
    hideError(nameInput);
  }

  // Email
  if (emailInput.value.trim() === "") {
    showError(emailInput, "Email is required");
    isValid = false;
  } else if (!emailInput.value.includes("@")) {
    showError(emailInput, "Please enter a valid email");
    isValid = false;
  } else {
    hideError(emailInput);
  }

  // Message
  if (messageInput.value.trim() === "") {
    showError(messageInput, "Message is required");
    isValid = false;
  } else {
    hideError(messageInput);
  }

  if (isValid) {
    alert("Your message has been sent successfully ✅");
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