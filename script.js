document.addEventListener("DOMContentLoaded", function () {

    const themeButton = document.getElementById("theme-toggle");

    if (!themeButton) {
        console.log("Theme button not found!");
        return;
    }

    themeButton.addEventListener("click", function () {

        document.body.classList.toggle("light-mode");

        if (document.body.classList.contains("light-mode")) {
            themeButton.textContent = "🌙 Dark Mode";
        } else {
            themeButton.textContent = "☀️ Light Mode";
        }

    });

    const welcomeText = "WELCOME TO MY PORTFOLIO";
let letterIndex = 0;

function typeWelcome() {
    const heading = document.getElementById("welcome-text");

    if (!heading) return;

    if (letterIndex < welcomeText.length) {
        heading.textContent += welcomeText.charAt(letterIndex);
        letterIndex++;

        setTimeout(typeWelcome, 120);
    }
}

typeWelcome();
});
