const input = document.getElementById('photoInput');
const nameInput = document.getElementById('nameInput');
const slideshow = document.getElementById('slideshow');
const birthdayMessage = document.getElementById('birthdayMessage');
const fireworks = document.getElementById('fireworks');
const music = document.getElementById('birthdayMusic');

let slideshowImages = [];
let currentSlide = 0;

input.addEventListener('change', function () {
  slideshow.innerHTML = '';
  slideshowImages = [];
  currentSlide = 0;
  birthdayMessage.classList.add('hidden');

  const files = Array.from(input.files);
  const name = nameInput.value.trim();

  if (!name) {
    alert("Please enter the birthday person's name!");
    return;
  }

  if (files.length !== 5) {
    alert('Please upload exactly 5 photos!');
    return;
  }

  
  files.forEach((file, index) => {
    const reader = new FileReader();
    reader.onload = function (e) {
      const img = document.createElement('img');
      img.src = e.target.result;
      if (index === 0) img.classList.add('active');
      slideshow.appendChild(img);
      slideshowImages.push(img);

      if (slideshowImages.length === 5) {
        startSlideshow();
      }
    };
    reader.readAsDataURL(file);
  });


  setTimeout(() => {
    birthdayMessage.textContent = `🎉 Happy Birthday, ${name}! 🎂`;
    birthdayMessage.classList.remove('hidden');
    fireworks.classList.add('fireworks');
    music.play();
    launchConfetti();
    slideshow.classList.remove('hidden');
  }, 1000);
});

function startSlideshow() {
  setInterval(() => {
    slideshowImages[currentSlide].classList.remove('active');
    currentSlide = (currentSlide + 1) % slideshowImages.length;
    slideshowImages[currentSlide].classList.add('active');
  }, 3000);
}

function launchConfetti() {
  const duration = 10 * 1000;
  const end = Date.now() + duration;

  (function frame() {
    confetti({
      particleCount: 5,
      angle: 60,
      spread: 55,
      origin: { x: 0 },
      colors: ['#ff0', '#f0f', '#0ff', '#fff']
    });
    confetti({
      particleCount: 5,
      angle: 120,
      spread: 55,
      origin: { x: 1 },
      colors: ['#ff0', '#f0f', '#0ff', '#fff']
    });

    if (Date.now() < end) {
      requestAnimationFrame(frame);
    }
  })();
}
