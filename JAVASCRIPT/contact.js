const form = document.getElementById("contactForm");

form.addEventListener("submit", function (event) {
    event.preventDefault();

    const name = document.getElementById("fullName").value;
    const email = document.getElementById("email").value;
    const topic = document.getElementById("topic").value;
    const message = document.getElementById("message").value;

    document.getElementById("nameError").textContent = "";
    document.getElementById("emailError").textContent = "";
    document.getElementById("messageError").textContent = "";
    document.getElementById("formStatus").textContent = "";

    if (name === "") {
        document.getElementById("nameError").textContent = "Please enter your name.";
    } else {
        if (email === "") {
            document.getElementById("emailError").textContent = "Please enter a valid email address.";
        } else {
            if (email.indexOf("@") === -1) {
                document.getElementById("emailError").textContent = "Please enter a valid email address.";
            } else {
                if (message.length < 10) {
                    document.getElementById("messageError").textContent = "Please write at least 10 characters.";
                } else {
                    document.getElementById("formStatus").textContent =
                        "Thanks, " + name + "! Your \"" + topic + "\" message has been received. We'll reply to " + email + " within 24 hours.";
                    document.getElementById("formStatus").classList.add("is-success");
                }
            }
        }
    }
});