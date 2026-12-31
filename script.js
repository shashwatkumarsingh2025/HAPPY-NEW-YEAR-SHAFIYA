
const slides = document.querySelectorAll(".slide");

const nextBtn = document.getElementById("next");
const prevBtn = document.getElementById("prev");
const dotsContainer = document.getElementById("dots");

let currentSlide = 0;

// Generate navigation dots
slides.forEach((slide, index) => {
    const dot = document.createElement("button");

    dot.classList.add("dot");
    dot.setAttribute("aria-label", `Slide ${index + 1}`);

    dot.addEventListener("click", () => {
        showSlide(index);
    });

    dotsContainer.appendChild(dot);
});

const dots = document.querySelectorAll(".dot");

// Show slide
function showSlide(index) {

    currentSlide = Math.max(
        0,
        Math.min(index, slides.length - 1)
    );

    slides.forEach((slide, i) => {
        slide.classList.toggle("active", i === currentSlide);
        dots[i].classList.toggle("active", i === currentSlide);
    });

    prevBtn.disabled = currentSlide === 0;
    nextBtn.disabled = currentSlide === slides.length - 1;
}

// Next
nextBtn.addEventListener("click", () => {
    showSlide(currentSlide + 1);
});

// Previous
prevBtn.addEventListener("click", () => {
    showSlide(currentSlide - 1);
});

// Keyboard controls
document.addEventListener("keydown", (event) => {

    if (event.key === "ArrowRight") {
        showSlide(currentSlide + 1);
    }

    if (event.key === "ArrowLeft") {
        showSlide(currentSlide - 1);
    }

});

// Initial slide
showSlide(0);
