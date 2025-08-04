const track = document.getElementById("track");
const nextBtn = document.getElementById("next");
const prevBtn = document.getElementById("prev");
const dotsContainer = document.getElementById("dots");
const carousel = document.getElementById("carousel");

const cards = document.querySelectorAll(".carousel-card");
const total = cards.length;
let current = 0;
let interval;

// Create dots
for (let i = 0; i < total; i++) {
  const dot = document.createElement("span");
  dot.classList.add("dot");
  if (i === 0) dot.classList.add("active");
  dot.dataset.index = i;
  dotsContainer.appendChild(dot);
}

const dots = document.querySelectorAll(".dot");

function goToSlide(index) {
  current = (index + total) % total;
  track.style.transform = `translateX(-${current * 100}%)`;
  updateDots();
}

function updateDots() {
  dots.forEach((dot) => dot.classList.remove("active"));
  dots[current].classList.add("active");
}

nextBtn.addEventListener("click", () => {
  goToSlide(current + 1);
});

prevBtn.addEventListener("click", () => {
  goToSlide(current - 1);
});

dots.forEach((dot) => {
  dot.addEventListener("click", () => {
    goToSlide(parseInt(dot.dataset.index));
  });
});

function startAutoSlide() {
  interval = setInterval(() => {
    goToSlide(current + 1);
  }, 4000);
}

function stopAutoSlide() {
  clearInterval(interval);
}

// Auto-slide
startAutoSlide();

// Pause on hover
carousel.addEventListener("mouseenter", stopAutoSlide);
carousel.addEventListener("mouseleave", startAutoSlide);

// Swipe/drag support (mobile)
let startX = 0;

track.addEventListener("touchstart", (e) => {
  startX = e.touches[0].clientX;
  stopAutoSlide();
});

track.addEventListener("touchend", (e) => {
  let endX = e.changedTouches[0].clientX;
  if (startX - endX > 50) {
    goToSlide(current + 1);
  } else if (endX - startX > 50) {
    goToSlide(current - 1);
  }
  startAutoSlide();
});
