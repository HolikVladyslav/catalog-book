const email = document.querySelector('input[type="email"]');
const emailError = document.querySelector("#emailError");
const password = document.querySelector("#password");
const passwordError = document.querySelector("#passwordError");
const confirmPassword = document.querySelector("#confirmPassword");
const confirmPasswordError = document.querySelector("#confirmPasswordError");

//Функція перевірки емейла
function checkEmail() {
    if (!email.validity.valid) {
        emailError.textContent = "Введіть коректну пошту";
        email.style.borderColor = "red";
    } else {
        emailError.textContent = "";
        email.style.borderColor = "";
    }
}

//Функція перевірки пароля
function checkPassword() {
    if (password.value.length < 8) {
        passwordError.textContent = "Використовуйте не менше 8 символів";
        password.style.borderColor = "red";
    } else {
        passwordError.textContent = "";
        password.style.borderColor = "";
    }
    if (confirmPassword !== null && confirmPassword.value !== "") {
        checkConfirmPassword();
    }
}

//Функція перевірки збігу паролів
function checkConfirmPassword() {
    if (confirmPassword.value === "" || password.value !== confirmPassword.value) {
        confirmPasswordError.textContent = "Паролі не збігаються";
        confirmPassword.style.borderColor = "red";
    } else {
        confirmPasswordError.textContent = "";
        confirmPassword.style.borderColor = "";
    }
}

email.addEventListener("blur", checkEmail);
password.addEventListener("blur", checkPassword);
if (confirmPassword !== null) {
    confirmPassword.addEventListener("blur", checkConfirmPassword);
}