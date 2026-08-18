document.addEventListener("DOMContentLoaded", () => {

    const modal = document.getElementById("quoteModal");
    const quoteBtns = document.querySelectorAll(".cta-btn, .cta-nav");
    const closeBtn = document.querySelector(".close");

    // OPEN MODAL
    quoteBtns.forEach(btn => {
        btn.addEventListener("click", (e) => {
            e.preventDefault();
            modal.style.display = "flex";
        });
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

});
