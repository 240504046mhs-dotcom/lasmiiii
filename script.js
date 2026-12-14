
// Menampilkan tahun secara otomatis
document.getElementById("year").textContent =
    new Date().getFullYear();

// Animasi saat halaman dibuka
document.addEventListener("DOMContentLoaded", function () {
    const cards = document.querySelectorAll(".interest-card");

    const observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
            if (entry.isIntersecting) {
                entry.target.classList.add("show");
            }
        });
    }, {
        threshold: 0.15
    });

    cards.forEach(function (card) {
        observer.observe(card);
    });
});
