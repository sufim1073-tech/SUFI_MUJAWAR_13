let currentIndex = 0;
const images = document.querySelectorAll('.carousel-image');

function showslide(index) {
    images.forEach((img, i) => {
        img.classList.remove('active');
        if (i === index) {
            img.classList.add('active');
        }
    });
}

function nextslide() {
    currentIndex = (currentIndex + 1) % images.length;
    showslide(currentIndex);
}

function prevslide() {
    currentIndex = (currentIndex -1 + images.length) % images.length;
showslide(currentIndex);
}

//Add Event Listners
document.querySelector ('.next').addEventListener('click',nextslide);
document.querySelector ('.prev').addEventListener('click',prevslide);

//setInterval(nextslide, 2000);