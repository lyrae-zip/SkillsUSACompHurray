const navToggle = document.getElementById("hamburgerMenu");
const nav = document.getElementById("NAV");

if (navToggle && nav) {
    navToggle.addEventListener("click", () => {
        nav.hidden = !nav.hidden;
        navToggle.setAttribute("aria-expanded", String(!nav.hidden));
    });
}

