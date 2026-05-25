const hiddenElements = document.querySelectorAll(".hidden");

window.addEventListener("scroll", () => {

  hiddenElements.forEach((el) => {

    const position = el.getBoundingClientRect().top;

    const screenPosition = window.innerHeight / 1.3;

    if(position < screenPosition){
      el.classList.add("show");
    }

  });

});
window.addEventListener("load", () => {

  const loader = document.getElementById("loader");

  loader.style.opacity = "0";

  setTimeout(() => {
    loader.style.display = "none";
  }, 1000);

});
const text = "Modern solutions for modern businesses.";

let index = 0;

function typeText(){

  if(index < text.length){

    document.getElementById("typing").innerHTML += text.charAt(index);

    index++;

    setTimeout(typeText, 100);

  }

}

typeText();
const cards = document.querySelectorAll(".card");

window.addEventListener("scroll", () => {

  cards.forEach((card) => {

    const cardTop = card.getBoundingClientRect().top;

    if(cardTop < window.innerHeight - 100){

      card.classList.add("show");

    }

  });

});
const themeBtn = document.getElementById("theme-btn");

themeBtn.addEventListener("click", () => {

  document.body.classList.toggle("light-mode");

});
document.addEventListener("mousemove", (e) => {

  const trail = document.createElement("div");

  trail.classList.add("trail");

  document.body.appendChild(trail);

  trail.style.left = e.pageX + "px";

  trail.style.top = e.pageY + "px";

  setTimeout(() => {

    trail.remove();

  }, 800);

});
const counters = document.querySelectorAll(".counter");

counters.forEach((counter) => {

  counter.innerText = "0";

  const updateCounter = () => {

    const target = +counter.getAttribute("data-target");

    const current = +counter.innerText;

    const increment = target / 100;

    if(current < target){

      counter.innerText = Math.ceil(current + increment);

      setTimeout(updateCounter, 30);

    }else{

      counter.innerText = target;

    }

  };

  updateCounter();

});
const topBtn = document.getElementById("topBtn");

window.addEventListener("scroll", () => {

  if(window.scrollY > 300){

    topBtn.style.display = "block";

  }else{

    topBtn.style.display = "none";

  }

});

topBtn.addEventListener("click", () => {

  window.scrollTo({

    top:0,

    behavior:"smooth"

  });

});
const popup = document.getElementById("popup");

const getStartedBtn = document.querySelector(".hero button");

const closePopup = document.getElementById("closePopup");

getStartedBtn.addEventListener("click", () => {

  popup.style.display = "flex";

});

closePopup.addEventListener("click", () => {

  popup.style.display = "none";

});