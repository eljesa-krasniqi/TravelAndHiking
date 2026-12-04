const f = document.getElementById("contactForm");
const a = document.getElementById("fullName");
const b = document.getElementById("email");
const c = document.getElementById("topic");
const d = document.getElementById("message");

const ea = document.getElementById("nameError");
const eb = document.getElementById("emailError");
const ed = document.getElementById("messageError");
const s = document.getElementById("formStatus");

f.addEventListener("submit", function (e) {
    e.preventDefault();

    ea.textContent = "";
    eb.textContent = "";
    ed.textContent = "";
    s.textContent = "";

    const x1 = a.value;
    const x2 = b.value;
    const x3 = c.value;
    const x4 = d.value;

    if (x1 == "") {
        ea.textContent = "Please enter your name.";
        return;
    }

    if (x2 == "") {
        eb.textContent = "Please enter a valid email address.";
        return;
    }
    if (x2.indexOf("@") == -1) {
        eb.textContent = "Please enter a valid email address.";
        return;
    }

    if (x4.length < 10) {
        ed.textContent = "Please write at least 10 characters.";
        return;
    }

    s.textContent = "Thanks, " + x1 + "! Your \"" + x3 + "\" message has been received. We'll reply to " + x2 + " within 24 hours.";
    s.classList.add("is-success");
});