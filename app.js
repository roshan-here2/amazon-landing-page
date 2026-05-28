const menuBtn = document.getElementById('menuBtn');
const navLinks = document.getElementById('navLinks');

menuBtn.addEventListener('click', () => {
  navLinks.classList.toggle('active');
});

const slides = document.getElementById('slides');
let index = 0;

function autoSlide(){
  index++;
  if(index > 2){
    index = 0;
  }
  slides.style.transform = `translateX(-${index * 100}vw)`;
}
setInterval(autoSlide, 4000);

const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  if(window.scrollY > 10){
    navbar.style.boxShadow = "0 5px 20px rgba(0,0,0,0.3)";
  } else {
    navbar.style.boxShadow = "none";
  }
});

function searchProducts() {
  const input = document.getElementById("searchInput").value.toLowerCase();
  const products = document.querySelectorAll(".product-card");

  products.forEach((product) => {
    const title = product.querySelector("h3").innerText.toLowerCase();
    if(title.includes(input)){
      product.style.display = "block";
    } else {
      product.style.display = "none";
    }
  });
}

const cartButtons = document.querySelectorAll(".cart-btn");
const popup = document.getElementById("popup");

cartButtons.forEach((button) => {
  button.addEventListener("click", () => {
    popup.classList.add("show");
    setTimeout(() => {
      popup.classList.remove("show");
    }, 2000);
  });
});