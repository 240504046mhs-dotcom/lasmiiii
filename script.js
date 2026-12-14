
/* =========================
   PERSONAL BRANDING LASMI
   JAVASCRIPT
========================= */

// Menampilkan tahun secara otomatis
const yearElement = document.getElementById("year");

if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
}

// Animasi ketika elemen muncul di layar
const observer = new IntersectionObserver((entries) => {

    entries.forEach((entry) => {

        if (entry.isIntersecting) {

            entry.target.classList.add("show");

            observer.unobserve(entry.target);
        }

    });

}, {
    threshold: 0.15
});

// Elemen yang akan diberikan animasi
const animatedElements = document.querySelectorAll(
    ".section-heading, .about-content, .interest-card, .social-card, .philosophy"
);

animatedElements.forEach((element) => {
    element.classList.add("reveal");
    observer.observe(element);
});

// Pesan di console
console.log("Welcome to Lasmi Hidayah Personal Branding Website!");
