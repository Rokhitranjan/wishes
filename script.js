let current = 0;
const cards = document.querySelectorAll(".card");

function nextCard() {
  cards[current].classList.remove("active");
  current++;

  if (current < cards.length) {
    cards[current].classList.add("active");
  }
}

/* Childhood Slideshow */
let childImages = ["child1.jpg", "child2.jpg", "child3.jpg"];
let index = 0;

setInterval(() => {
  index = (index + 1) % childImages.length;
  const slide = document.getElementById("childSlide");
  if (slide) {
    slide.src = childImages[index];
  }
}, 2000);

/* Typewriter Message */
const message = "We may not share the same blood, but we share something stronger — trust, laughter, memories, and support. You’ve been my sister in every way that truly matters. I’m grateful for you today and always. Happy Birthday ❤️";

let i = 0;

function typeEffect() {
  if (i < message.length) {
    document.getElementById("typewriter").innerHTML += message.charAt(i);
    i++;
    setTimeout(typeEffect, 40);
  }
}

typeEffect();

/* Confetti */
function celebrate() {
  confetti({
    particleCount: 200,
    spread: 120,
    origin: { y: 0.6 }
  });
}
