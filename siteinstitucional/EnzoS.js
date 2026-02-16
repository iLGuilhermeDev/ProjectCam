  const track = document.querySelector('.track');
const slides = document.querySelectorAll('.slide');
const next = document.querySelector('.next');
const prev = document.querySelector('.prev');
const caption = document.getElementById('carousel-caption');

let index = 0;

function updateCarousel(){
  if(!slides.length) return;

  track.style.transform = `translateX(-${index * 100}%)`;

  const currentImg = slides[index].querySelector('img');

  caption.style.opacity = 0;
  caption.style.transform = "translateY(5px)";

  setTimeout(()=>{
    caption.textContent = currentImg.alt;
    caption.style.opacity = 1;
    caption.style.transform = "translateY(0)";
  },150);
}

next.onclick = ()=>{
  index = (index + 1) % slides.length;
  updateCarousel();
};

prev.onclick = ()=>{
  index = (index - 1 + slides.length) % slides.length;
  updateCarousel();
};

/* Auto-play */
setInterval(()=>{
  index = (index + 1) % slides.length;
  updateCarousel();
},5000);
updateCarousel();

const toggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

toggle.addEventListener("click", () => {
  navLinks.classList.toggle("active");
});


/* ===== arrastar por touch ===== */

let startX = 0;
let endX = 0;

track.addEventListener("touchstart", (e) => {
  startX = e.touches[0].clientX;
});

track.addEventListener("touchend", (e) => {
  endX = e.changedTouches[0].clientX;
  handleSwipe();
});

function handleSwipe() {
  const diff = startX - endX;

  if (diff > 50) {
    // Swipe para esquerda → próxima imagem
    index = (index + 1) % slides.length;
    updateCarousel();
  } 
  else if (diff < -50) {
    // Swipe para direita → imagem anterior
    index = (index - 1 + slides.length) % slides.length;
    updateCarousel();
  }
}

