
let slideIndex = 1;
showSlide(slideIndex);

function plusSlide(n) {
    showSlide(slideIndex += n);
}

function showSlide(n) {
    let slides = document.getElementsByClassName("slide");

    if (n > slides.length) { slideIndex = 1 }
    if (n < 1) { slideIndex = slides.length }

    for (let i = 0; i < slides.length; i++) {
        slides[i].style.display = "none";
    }

    slides[slideIndex - 1].style.display = "block";
}








let galleryImages = document.querySelectorAll(".gallery-item");
let slider = document.getElementById("gallery-slider");
let sliderImg = document.getElementById("slide-image");
let closeSlider = document.getElementById("close-slider");
let nextSlide = document.getElementById("next-slide");
let prevSlide = document.getElementById("prev-slide");

let currentIndex = 0;

// فتح السلايدر
function openSlider(i) {
    currentIndex = i;
    sliderImg.src = galleryImages[currentIndex].src;
    slider.style.display = "flex";
}

// عند الضغط على أي صورة
galleryImages.forEach(img => {
    img.addEventListener("click", () => {
        openSlider(parseInt(img.dataset.index));
    });
});

// إغلاق
closeSlider.addEventListener("click", () => {
    slider.style.display = "none";
});

// التالي
nextSlide.addEventListener("click", () => {
    currentIndex = (currentIndex + 1) % galleryImages.length;
    sliderImg.src = galleryImages[currentIndex].src;
});

// السابق
prevSlide.addEventListener("click", () => {
    currentIndex = (currentIndex - 1 + galleryImages.length) % galleryImages.length;
    sliderImg.src = galleryImages[currentIndex].src;
});
