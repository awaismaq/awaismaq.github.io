const hamburger = document.getElementById("hamburger");
const navMenu = document.getElementById("navMenu");

hamburger.addEventListener("click", () => {
  navMenu.classList.toggle("active");
  document.body.classList.toggle("menu-open");
  hamburger.classList.toggle("active");
});

document.querySelectorAll(".nav-center a").forEach(link => {
  link.addEventListener("click", () => {
    navMenu.classList.remove("active");
    document.body.classList.remove("menu-open");
    hamburger.classList.remove("active");
  });
});

function openLightbox(img){
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightbox-img");

  lightbox.style.display = "flex";
  lightboxImg.src = img.src;
}

function closeLightbox(){
  document.getElementById("lightbox").style.display = "none";
}

// Close when clicking outside the image
document.addEventListener("DOMContentLoaded", function(){

  const lightbox = document.getElementById("lightbox");

  lightbox.addEventListener("click", function(e){
    if(e.target === lightbox){
      closeLightbox();
    }
  });

});