document.addEventListener("DOMContentLoaded", function () {
    var signupForm = document.getElementById("signupForm");
    var nameInput = document.getElementById("signupName");
    var emailInput = document.getElementById("signupEmail");
    var passwordInput = document.getElementById("signupPassword");
    var confirmPasswordInput = document.getElementById("signupConfirmPassword");
    var feedback = document.getElementById("signupFeedback");
    var submitBtn = signupForm ? signupForm.querySelector(".btn-primary") : null;

    if (!signupForm) return;

    signupForm.addEventListener("submit", function (event) {
        event.preventDefault();

        var name = nameInput ? nameInput.value.trim() : "";
        var email = emailInput ? emailInput.value.trim() : "";
        var password = passwordInput ? passwordInput.value : "";
        var confirmPassword = confirmPasswordInput ? confirmPasswordInput.value : "";
        

        feedback.className = "form-feedback";
        feedback.textContent = "";

        if (!name || !email || !password || !confirmPassword) {
            feedback.textContent = "Please fill in your name, email, and password.";
            feedback.classList.add("is-error");
            return;
        }
        
        if (password !== confirmPassword) {
            feedback.textContent = "Passwords do not match.";
            feedback.classList.add("is-error");
            return;
        } 

        feedback.textContent = "Welcome to Edge, " + name + "! Redirecting...";
        feedback.classList.add("is-success");
        

        if (submitBtn) {
            submitBtn.disabled = true;
            submitBtn.textContent = "Welcome!";
        }

        setTimeout(function () {
            window.location.href = "index.html";
        }, 4000);
    });
});