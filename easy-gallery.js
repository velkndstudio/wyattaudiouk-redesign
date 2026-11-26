let currentIndex = 0;

function moveSlide(direction) {
  const slider = document.getElementById('slider');
  const slides = document.querySelectorAll('.slide');
  const totalSlides = slides.length;

  // Update index with loop-around logic
  currentIndex = (currentIndex + direction + totalSlides) % totalSlides;
  
  // Shift the slider horizontally
  slider.style.transform = `translateX(-${currentIndex * 100}%)`;
}
