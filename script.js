let currentSlide = 0;
const slides = document.querySelectorAll('.slide');
const totalSlides = slides.length;

function showSlide(index) {
    slides.forEach(slide => slide.classList.remove('active'));
    slides[index].classList.add('active');
}

function changeSlide(direction) {
    currentSlide += direction;
    if (currentSlide < 0) {
        currentSlide = totalSlides - 1;
    } else if (currentSlide >= totalSlides) {
        currentSlide = 0;
    }
    showSlide(currentSlide);

    // Jika sudah di slide terakhir, tampilkan pesan
    if (currentSlide === totalSlides - 1) {
        setTimeout(() => {
            document.getElementById('message').style.display = 'block';
        }, 1000); // Tunggu 1 detik setelah slide terakhir
    } else {
        document.getElementById('message').style.display = 'none';
    }
}

// Tampilkan slide pertama
showSlide(currentSlide);

// Auto slide setiap 3 detik (opsional, bisa dihapus jika ingin manual saja)
setInterval(() => {
    changeSlide(1);
}, 3000);