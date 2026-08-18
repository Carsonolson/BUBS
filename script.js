// OPEN MODAL
const modal = document.getElementById("quoteModal");
const quoteBtn = document.querySelector(".cta-btn");
const closeBtn = document.querySelector(".close");

quoteBtn.addEventListener("click", (e) => {
    e.preventDefault(); // prevents jumping to #contact
    modal.style.display = "flex";
});

// CLOSE MODAL
closeBtn.addEventListener("click", () => {
    modal.style.display = "none";
});

// CLOSE WHEN CLICKING OUTSIDE BOX
window.addEventListener("click", (e) => {
    if (e.target === modal) {
        modal.style.display = "none";
    }
});
