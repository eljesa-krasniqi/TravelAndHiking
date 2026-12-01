document.addEventListener("DOMContentLoaded", () => {
    const navbar = document.getElementById("navbar");

    window.addEventListener("scroll", () => {
        if (!navbar) return;
        if (window.scrollY > 40) {
            navbar.classList.add("is-scrolled");
        } else {
            navbar.classList.remove("is-scrolled");
        }
    });

    const cookieBanner = document.getElementById("cookieBanner");
    const customizeBtn = document.getElementById("cookieCustomize");
    const essentialBtn = document.getElementById("cookieEssential");
    const acceptBtn = document.getElementById("cookieAccept");

    function hideBanner(choice) {
        if (!cookieBanner) return;
        cookieBanner.classList.add("is-hidden");
        console.log("Cookie preference selected:", choice);
    }

    if (acceptBtn) {
        acceptBtn.addEventListener("click", () => hideBanner("all"));
    }

    if (essentialBtn) {
        essentialBtn.addEventListener("click", () => hideBanner("essential"));
    }

    if (customizeBtn) {
        customizeBtn.addEventListener("click", () => {
            const allowAnalytics = confirm(
                "Allow analytics and trail recommendation cookies?\nOK = Allow, Cancel = Essential only"
            );
            hideBanner(allowAnalytics ? "custom-analytics" : "essential");
        });
    }

    const saveButtons = document.querySelectorAll(".save-btn");
    saveButtons.forEach((btn) => {
        btn.addEventListener("click", (event) => {
            event.stopPropagation();
            btn.classList.toggle("is-saved");
            const isSaved = btn.classList.contains("is-saved");
            btn.innerHTML = isSaved ? "&#9829;" : "&#9825;";
        });
    });

    const shareBtn = document.querySelector(".phone-share");
    if (shareBtn) {
        shareBtn.addEventListener("click", () => {
            alert("Trail recap link copied: Moraine Lake via South Sister!");
        });
    }
});