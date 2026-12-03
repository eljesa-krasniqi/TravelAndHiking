document.addEventListener("DOMContentLoaded", function () {
    var loginForm = document.getElementById("loginForm");
    var emailInput = document.getElementById("loginEmail");
    var passwordInput = document.getElementById("loginPassword");
    var feedback = document.getElementById("loginFeedback");
    var submitBtn = loginForm ? loginForm.querySelector(".btn-primary") : null;

    if (!loginForm) return;

    loginForm.addEventListener("submit", function (event) {
        event.preventDefault();

        var email = emailInput ? emailInput.value.trim() : "";
        var password = passwordInput ? passwordInput.value : "";

        feedback.className = "form-feedback";
        feedback.textContent = "";

        if (!email || !password) {
            feedback.textContent = "Please fill in both your email and password.";
            feedback.classList.add("is-error");
            return;
        }

        feedback.textContent = "Welcome back! Redirecting to Edge...";
        feedback.classList.add("is-success");

        if (submitBtn) {
            submitBtn.disabled = true;
            submitBtn.textContent = "Welcome back!";
        }

        setTimeout(function () {
            window.location.href = "index.html";
        }, 4000);
    });
});