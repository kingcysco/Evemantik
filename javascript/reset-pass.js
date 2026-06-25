const togglePassword = document.getElementById("togglePassword");
const passwordInput = document.getElementById("password");

togglePassword.addEventListener("click", () => {

    const isPassword =
        passwordInput.getAttribute("type") === "password";

    passwordInput.setAttribute(
        "type",
        isPassword ? "text" : "password"
    );

    togglePassword.innerHTML = isPassword
        ? '<i class="fa-solid fa-eye"></i>'
        : '<i class="fa-solid fa-eye-slash"></i>';
});