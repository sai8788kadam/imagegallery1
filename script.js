let currentIndex = 0;
let images = [];

function openLightbox(src) {
  const allImages = document.querySelectorAll(".gallery img");
  images = Array.from(allImages);
  currentIndex = images.findIndex(img => img.src === src);

  document.getElementById("lightbox-img").src = src;
  document.getElementById("lightbox").style.display = "block";
}

function closeLightbox() {
  document.getElementById("lightbox").style.display = "none";
}

function navigate(direction) {
  currentIndex += direction;
  if (currentIndex < 0) currentIndex = images.length - 1;
  if (currentIndex >= images.length) currentIndex = 0;

  document.getElementById("lightbox-img").src = images[currentIndex].src;
}

function filterImages(category) {
  const allBoxes = document.querySelectorAll(".image-box");
  allBoxes.forEach(box => {
    if (category === 'all' || box.classList.contains(category)) {
      box.style.display = "block";
    } else {
      box.style.display = "none";
    }
  });
}