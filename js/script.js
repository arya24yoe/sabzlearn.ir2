let shopBag = document.querySelector('.shop')
let shopBag1 = document.querySelector('#shop1')
let modal = document.querySelector('.modal-shop')
let $ = document

function toggleMenu() {
  document.getElementById("mainMenu").classList.toggle("show");
}

function toggleSubmenu(item) {
  if (window.innerWidth <= 768) {    
    event.stopPropagation();
    item.classList.toggle("active");
  }
}


shopBag1.addEventListener('click' , () => {
  modal.style.display = 'block'

  setTimeout(  () => {
    modal.style.display = 'none'
}, 2000)
})


let totalSeconds = (2 * 3600) + (16 * 60) + 40;

function updateTimer() {
  let days = Math.floor(totalSeconds / 86400);
  let hours = Math.floor((totalSeconds % 86400) / 3600);
  let minutes = Math.floor((totalSeconds % 3600) / 60);
  let seconds = totalSeconds % 60;

  document.getElementById("days").textContent = days;
  document.getElementById("hours").textContent = hours;
  document.getElementById("minutes").textContent = minutes;
  document.getElementById("seconds").textContent = seconds;

  if (totalSeconds > 0) {
    totalSeconds--;
    setTimeout(updateTimer, 1000);
  }
}

updateTimer();


document.getElementById("menu-toggle").addEventListener("click", function() {
  document.getElementById("mainMenu").classList.toggle("active");
});



shopBag.addEventListener('click' , () => {
    modal.style.display = 'block'


    setTimeout(  () => {
      modal.style.display = 'none'
  }, 2000)
})

var swiper = new Swiper(".slide-container", {
  slidesPerView: 4,
  spaceBetween: 20,
  sliderPerGroup: 4,
  loop: true,
  
  centerSlide: "true",
  fade: "true",
  grabCursor: "true",
  pagination: {
    el: ".swiper-pagination",
    clickable: true,
    dynamicBullets: true,
  },
  navigation: {
    nextEl: ".swiper-button-next",
    prevEl: ".swiper-button-prev",
  },
  autoplay: {
    delay: 2000, 
    disableOnInteraction: false, 
  },
  breakpoints: {
    0: {      
      slidesPerView: 1,
    },
    520: {
      slidesPerView: 2,
    },
    768: {
      slidesPerView: 3,
    },
    1000: {
      slidesPerView: 4,
    },
    
  },
  
  
});


const switchElement = document.querySelector('.switch')

switchElement.addEventListener('click', function () {

  document.body.classList.toggle('dark') ;

  if (document.body.className.includes('dark')) {
    localStorage.setItem('theme', 'dark')
  } else
  localStorage.setItem('theme', 'light')
   
})


window.onload = function () {
  let localStorageTheme = localStorage .getItem('theme')
  
  if (localStorageTheme === 'dark') {
    document.body.classList.add('dark')
  }
}                                 

let paragrofH = $.querySelector('#para-hidden') 
let btnH = $.querySelector('.btn-more') 


btnH.addEventListener('click' , () => {
    paragrofH.style.display = 'block' 
    btnH.innerHTML = 'مشاهده کمتر'
})