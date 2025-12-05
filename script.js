let slideIndex = 0;
let slideshowInterval;
const transitionTime = 3000;

function showSlides() {
    const slides = document.querySelectorAll('#slideshow-container .monitor-img');
    
    if (slides.length === 0) return;

    slides.forEach(slide => {
        slide.classList.remove('active');
    });
    
    slideIndex++;
    if (slideIndex > slides.length) {
        slideIndex = 1;
    }
    
    slides[slideIndex - 1].classList.add('active');
}

function startSlideshow() {
    if (slideshowInterval) {
        clearInterval(slideshowInterval);
    }
    
    slideIndex = 0;
    showSlides();

    slideshowInterval = setInterval(showSlides, transitionTime);
    
    document.getElementById('monitorizare-resurse').style.border = '2px dashed white';
}

document.addEventListener('DOMContentLoaded', () => {
    const slides = document.querySelectorAll('#slideshow-container .monitor-img');
    if (slides.length > 0) {
        slides[0].classList.add('active');
    }
});