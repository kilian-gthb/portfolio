const themeBtn = document.getElementById("theme-btn");

function applySavedTheme() {
    const savedTheme = localStorage.getItem("theme");
    if (savedTheme === "dark") {
        document.body.classList.add("dark-mode");
        themeBtn.textContent = "Passer au thème clair";
    }
}

function toggleTheme() {
    document.body.classList.toggle("dark-mode");
    const isDark = document.body.classList.contains("dark-mode");

    themeBtn.textContent = isDark ? "Passer au thème clair" : "Passer au thème sombre";
    localStorage.setItem("theme", isDark ? "dark" : "light");
}

themeBtn.addEventListener("click", toggleTheme);
applySavedTheme();