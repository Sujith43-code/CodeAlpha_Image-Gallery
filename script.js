const filterButtons = document.querySelectorAll(".filter-btn");
const galleryItems = document.querySelectorAll(".gallery-item");

filterButtons.forEach(button => {
    button.addEventListener("click", () => {
        document.querySelector(".filter-btn.active").classList.remove("active");
        button.classList.add("active");

        const category = button.getAttribute("data-category");

        galleryItems.forEach(item => {
            if (category === "all" || item.getAttribute("data-category") === category) {
                item.style.display = "block";
            } else {
                item.style.display = "none";
            }
        });
    });
});

const lightbox = document.querySelector(".lightbox");
const lightboxImage = document.querySelector(".lightbox-image");
const closeBtn = document.querySelector(".close");
const nextBtn = document.querySelector(".next");
const prevBtn = document.querySelector(".prev");

let currentIndex = 0;
let images = Array.from(document.querySelectorAll(".gallery-item img"));

function showLightbox(index) {
    lightbox.style.display = "flex";
    lightboxImage.src = images[index].src;
    currentIndex = index;
}

images.forEach((img, index) => {
    img.addEventListener("click", () => showLightbox(index));
});

closeBtn.addEventListener("click", () => lightbox.style.display = "none");

nextBtn.addEventListener("click", () => {
    currentIndex = (currentIndex + 1) % images.length;
    showLightbox(currentIndex);
});
prevBtn.addEventListener("click", () => {
    currentIndex = (currentIndex - 1 + images.length) % images.length;
    showLightbox(currentIndex);
});

document.addEventListener("keydown", (e) => {
    if (lightbox.style.display === "flex") {
        if (e.key === "ArrowRight") {
            currentIndex = (currentIndex + 1) % images.length;
            showLightbox(currentIndex);
        } else if (e.key === "ArrowLeft") {
            currentIndex = (currentIndex - 1 + images.length) % images.length;
            showLightbox(currentIndex);
        } else if (e.key === "Escape") {
            lightbox.style.display = "none";
        }
    }
});
