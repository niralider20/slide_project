/* ══════════════════════════════
1. SLIDE DATA ARRAY
   ══════════════════════════════ */
const slides = [
  {
    id: 1,
    image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1200&q=80",
    title: "Above the Clouds",
    text: "Where the horizon meets silence — mountain peaks wrapped in morning mist."
  },
  {
    id: 2,
    image: "https://images.unsplash.com/photo-1501854140801-50d01698950b?w=1200&q=80",
    title: "Emerald Wilderness",
    text: "Dense canopies whisper ancient stories of rain and root."
  },
  {
    id: 3,
    image: "https://images.unsplash.com/photo-1519681393784-d120267933ba?w=1200&q=80",
    title: "Starlit Solitude",
    text: "A billion suns remind you how vast — and how beautiful — the unknown is."
  },
  {
    id: 4,
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1200&q=80",
    title: "Endless Shore",
    text: "Waves erasing footprints — the ocean keeps no secrets, only rhythm."
  },
  {
    id: 5,
    image: "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=1200&q=80",
    title: "Golden Passage",
    text: "Light carved by canyon walls — every shadow is a story waiting to be read."
  }
];

/* ══════════════════════════════
2. DOM REFERENCES
   ══════════════════════════════ */
const slidesTrack   = document.getElementById('slidesTrack');
const dotsWrapper   = document.getElementById('dotsWrapper');
const prevBtn       = document.getElementById('prevBtn');
const nextBtn       = document.getElementById('nextBtn');
const captionIndex  = document.getElementById('captionIndex');
const captionTitle  = document.getElementById('captionTitle');
const captionText   = document.getElementById('captionText');
const slideCaption  = document.getElementById('slideCaption');
const progressBar   = document.getElementById('progressBar');
const sliderContainer = document.getElementById('sliderContainer');

/* ══════════════════════════════
3. STATE VARIABLES
   ══════════════════════════════ */
let currentIndex   = 0;      
let autoSlideTimer = null;    
let progressAnim   = null;    
const AUTO_DELAY   = 3000;    

/* ══════════════════════════════
4. BUILD SLIDES DYNAMICALLY
   ══════════════════════════════ */
slides.forEach((slide, index) => {
  
  const slideEl = document.createElement('div');
  slideEl.classList.add('slide');
  if (index === 0) slideEl.classList.add('active'); 

  
  const bgEl = document.createElement('div');
  bgEl.classList.add('slide-bg');
  bgEl.style.backgroundImage = `url('${slide.image}')`;
  bgEl.setAttribute('aria-label', slide.title);

  
  slideEl.appendChild(bgEl);
  slidesTrack.appendChild(slideEl);


  const dot = document.createElement('button');
  dot.classList.add('dot');
  dot.setAttribute('aria-label', `Go to slide ${index + 1}`);
  if (index === 0) dot.classList.add('active');

  dot.addEventListener('click', () => goToSlide(index));
  dotsWrapper.appendChild(dot);
});

/* ══════════════════════════════
5. UPDATE SLIDER UI
   ══════════════════════════════ */
function updateSlider(newIndex, direction = 'next') {
  const allSlides = slidesTrack.querySelectorAll('.slide');
  const allDots   = dotsWrapper.querySelectorAll('.dot');


  slidesTrack.style.transform = `translateX(-${newIndex * 100}%)`;

  allSlides.forEach((slide, i) => {
    slide.classList.toggle('active', i === newIndex);
  });


  allDots.forEach((dot, i) => {
    dot.classList.toggle('active', i === newIndex);
  });


  slideCaption.classList.remove('visible');

  setTimeout(() => {
  
    captionIndex.textContent = `${String(newIndex + 1).padStart(2, '0')} / ${String(slides.length).padStart(2, '0')}`;
    captionTitle.textContent  = slides[newIndex].title;
    captionText.textContent   = slides[newIndex].text;

  
    slideCaption.classList.add('visible');
  }, 150);


  currentIndex = newIndex;
}

/* ══════════════════════════════
6. NAVIGATION FUNCTIONS
   ══════════════════════════════ */


function goToSlide(index) {

  if (index < 0) {
    index = slides.length - 1;
  } else if (index >= slides.length) {
    index = 0;
  }

  updateSlider(index);
  resetAutoSlide();    
}

function nextSlide() {
  goToSlide(currentIndex + 1);
}


function prevSlide() {
  goToSlide(currentIndex - 1);
}

/* ══════════════════════════════
7. AUTO-SLIDE + PROGRESS BAR
   ══════════════════════════════ */

function startProgressBar() {

  progressBar.style.transition = 'none';
  progressBar.style.width = '0%';


  void progressBar.offsetWidth;


  progressBar.style.transition = `width ${AUTO_DELAY}ms linear`;
  progressBar.style.width = '100%';
}


function startAutoSlide() {
  startProgressBar();

  autoSlideTimer = setInterval(() => {
    nextSlide();
    startProgressBar();   
  }, AUTO_DELAY);
}


function stopAutoSlide() {
  clearInterval(autoSlideTimer);
  autoSlideTimer = null;

  
  const computedWidth = getComputedStyle(progressBar).width;
  progressBar.style.transition = 'none';
  progressBar.style.width = computedWidth;
}


function resetAutoSlide() {
  stopAutoSlide();
  startAutoSlide();
}

/* ══════════════════════════════
8. EVENT LISTENERS
   ══════════════════════════════ */


prevBtn.addEventListener('click', () => goToSlide(currentIndex - 1));
nextBtn.addEventListener('click', () => goToSlide(currentIndex + 1));


sliderContainer.addEventListener('mouseenter', stopAutoSlide);
sliderContainer.addEventListener('mouseleave', startAutoSlide);


document.addEventListener('keydown', (e) => {
  if (e.key === 'ArrowLeft')  prevSlide();
  if (e.key === 'ArrowRight') nextSlide();
});


let touchStartX = 0;
let touchEndX   = 0;

sliderContainer.addEventListener('touchstart', (e) => {
  touchStartX = e.changedTouches[0].screenX;
}, { passive: true });

sliderContainer.addEventListener('touchend', (e) => {
  touchEndX = e.changedTouches[0].screenX;
  const diff = touchStartX - touchEndX;

  if (Math.abs(diff) > 40) {  
    if (diff > 0) {
      nextSlide();    
    } else {
      prevSlide();    
    }
  }
});

/* ══════════════════════════════
9. INITIALISE
   ══════════════════════════════ */
updateSlider(0);    
startAutoSlide();   
