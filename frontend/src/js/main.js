// IMPORTS  
import '../scss/style.scss'
import './formulari.js'
import './carret.js'


// EVENT: MENÚ HAMBURGUESA (mòbil)
const toggle = document.querySelector('.menu-toggle')
const menu = document.getElementById('menu-principal')

if (toggle && menu) {
    toggle.addEventListener('click', () => {
        const obert = menu.classList.toggle('is-open') // afegeix o treu la classe i diu si ara està obert

        // Si el menú està obert es mostra la creu, sinó les tres ratlles
        if (obert) {
            toggle.querySelector('i').className = 'fa-solid fa-xmark'
        } else {
            toggle.querySelector('i').className = 'fa-solid fa-bars'
        }

        toggle.setAttribute('aria-expanded', obert)
    })
}

// Tema clar/fosc
const html = document.documentElement;
const themeButton = document.querySelector("#theme-toggle");

function applyTheme(theme) {
    html.setAttribute("data-theme", theme);
    if (themeButton) {
        themeButton.innerHTML = theme === "dark"
            ? '<i class="fa-regular fa-sun" aria-hidden="true"></i>'
            : '<i class="fa-regular fa-moon" aria-hidden="true"></i>';
        themeButton.setAttribute("aria-pressed", theme === "dark" ? "true" : "false");
        themeButton.setAttribute("aria-label", theme === "dark" ? "Canviar a tema clar" : "Canviar a tema fosc");
    }
    try { localStorage.setItem("theme", theme); } catch { /* si falla, el tema no es guarda */ }
}

const savedTheme = (function () {
    try { return localStorage.getItem("theme"); } catch { return null; }
})() || html.getAttribute("data-theme") || "dark";

applyTheme(savedTheme);

if (themeButton) {
    themeButton.addEventListener("click", () => {
        const currentTheme = html.getAttribute("data-theme");
        const newTheme = currentTheme === "dark" ? "light" : "dark";
        applyTheme(newTheme);
    });
}