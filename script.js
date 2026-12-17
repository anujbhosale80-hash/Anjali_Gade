
// ====================================
// NETLEARN PRO - MAIN JAVASCRIPT
// ====================================

document.addEventListener("DOMContentLoaded", () => {

    // 1. CURRENT YEAR
    document.getElementById("year").textContent =
        new Date().getFullYear();


    // 2. DARK / LIGHT MODE
    const themeToggle = document.getElementById("themeToggle");

    // Load previously saved theme
    const savedTheme = localStorage.getItem("netlearn-theme");

    if (savedTheme === "light") {
        document.body.classList.add("light-mode");
    }

    function updateThemeButton() {
        const isLight =
            document.body.classList.contains("light-mode");

        themeToggle.textContent = isLight
            ? "🌙 Dark Mode"
            : "☀️ Light Mode";
    }

    updateThemeButton();

    themeToggle.addEventListener("click", () => {

        document.body.classList.toggle("light-mode");

        const theme = document.body.classList.contains("light-mode")
            ? "light"
            : "dark";

        localStorage.setItem("netlearn-theme", theme);

        updateThemeButton();
    });


    // 3. COURSE SEARCH
    const searchInput = document.getElementById("searchInput");

    const courseCards = document.querySelectorAll(".course-card");

    const courseCount = document.getElementById("courseCount");

    const noResults = document.getElementById("noResults");

    searchInput.addEventListener("input", () => {

        const searchText = searchInput.value.toLowerCase().trim();

        let visibleCount = 0;

        courseCards.forEach(card => {

            const courseText = card.textContent.toLowerCase();

            const matches = courseText.includes(searchText);

            card.style.display = matches ? "block" : "none";

            if (matches) {
                visibleCount++;
            }
        });

        courseCount.textContent =
            visibleCount + " courses";

        noResults.hidden = visibleCount !== 0;

    });


    // 4. SIDEBAR ACTIVE NAVIGATION
    const navLinks = document.querySelectorAll(".nav-link");

    navLinks.forEach(link => {

        link.addEventListener("click", () => {

            navLinks.forEach(item => {
                item.classList.remove("active");
            });

            link.classList.add("active");

        });

    });


    console.log("NetLearn Pro dashboard initialized!");
});
