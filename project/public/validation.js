const email = document.querySelector('input[type="email"]');
const emailError = document.querySelector("#emailError");
const password = document.querySelector("#password");
const passwordError = document.querySelector("#passwordError");
const confirmPassword = document.querySelector("#confirmPassword");
const confirmPasswordError = document.querySelector("#confirmPasswordError");
const form = document.querySelector("form");

//Функція перевірки емейла
function checkEmail() {
    if (!email.validity.valid) {
        emailError.textContent = "Введіть коректну пошту";
        email.style.borderColor = "red";
        return false;
    } else {
        emailError.textContent = "";
        email.style.borderColor = "";
        return true;
    }
}

//Функція перевірки пароля
function checkPassword() {
    const valid = password.value.length >= 8;
    if (!valid) {
        passwordError.textContent = "Використовуйте не менше 8 символів";
        password.style.borderColor = "red";
    } else {
        passwordError.textContent = "";
        password.style.borderColor = "";
    }
    if (confirmPassword !== null && confirmPassword.value !== "") {
        checkConfirmPassword();
    }
    return valid;
}

//Функція перевірки збігу паролів
function checkConfirmPassword() {
    if (confirmPassword.value === "" || password.value !== confirmPassword.value) {
        confirmPasswordError.textContent = "Паролі не збігаються";
        confirmPassword.style.borderColor = "red";
        return false;
    } else {
        confirmPasswordError.textContent = "";
        confirmPassword.style.borderColor = "";
        return true;
    }
}

email.addEventListener("blur", checkEmail);
password.addEventListener("blur", checkPassword);

if (confirmPassword !== null) {
    confirmPassword.addEventListener("blur", checkConfirmPassword);
}
form.addEventListener("submit", function(event) {
    const validEmail = checkEmail();
    const validPassword = checkPassword();
    const validConfirm = confirmPassword === null || checkConfirmPassword();
    if (!validEmail || !validPassword || !validConfirm) {
        event.preventDefault();
    }
});