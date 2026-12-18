/* NRI MAMA'S KITCHEN — shared website JavaScript
   Includes: carousel, gallery lightbox, menu categories and order storage.
*/

/* -------------------- HERO SLIDESHOW -------------------- */
const slides = document.querySelectorAll(".slide");
const slideDots = document.querySelectorAll(".dot");
let slideIndex = 0;

function showNextSlide() {
  if (!slides.length) return;
  slideIndex = (slideIndex + 1) % slides.length;
  slides.forEach(slide => slide.classList.remove("active"));
  slides[slideIndex].classList.add("active");
  slideDots.forEach((dot, index) => {
    dot.classList.toggle("active", index === slideIndex);
    dot.setAttribute("aria-pressed", String(index === slideIndex));
  });
}

if (slides.length && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  window.setInterval(showNextSlide, 5000);
}

function showSlide(index) {
  if (!slides.length || index < 0 || index >= slides.length) return;
  slides.forEach(slide => slide.classList.remove("active"));
  slides[index].classList.add("active");
  slideDots.forEach((dot, dotIndex) => {
    dot.classList.toggle("active", dotIndex === index);
    dot.setAttribute("aria-pressed", String(dotIndex === index));
  });
  slideIndex = index;
}

/* -------------------- GALLERY LIGHTBOX -------------------- */
const galleryImages = Array.from(document.querySelectorAll(".gallery-item img"));
const imageLightbox = document.getElementById("imageLightbox");

if (galleryImages.length && imageLightbox) {
  const preview = imageLightbox.querySelector(".lightbox-image");
  const caption = imageLightbox.querySelector(".lightbox-caption");
  let activeImageIndex = 0;
  let lastImageButton = null;

  function showGalleryImage(index) {
    activeImageIndex = (index + galleryImages.length) % galleryImages.length;
    const source = galleryImages[activeImageIndex];
    preview.src = source.currentSrc || source.src;
    preview.alt = source.alt;
    caption.textContent = `${source.alt} (${activeImageIndex + 1} of ${galleryImages.length})`;
  }

  function closeImageLightbox() {
    imageLightbox.close();
  }

  galleryImages.forEach((image, index) => {
    image.closest(".gallery-item").addEventListener("click", event => {
      lastImageButton = event.currentTarget;
      showGalleryImage(index);
      imageLightbox.showModal();
      imageLightbox.querySelector(".lightbox-close").focus();
    });
  });

  imageLightbox.querySelector(".lightbox-close").addEventListener("click", closeImageLightbox);
  imageLightbox.querySelector(".lightbox-previous").addEventListener("click", () => {
    showGalleryImage(activeImageIndex - 1);
  });
  imageLightbox.querySelector(".lightbox-next").addEventListener("click", () => {
    showGalleryImage(activeImageIndex + 1);
  });
  imageLightbox.addEventListener("click", event => {
    if (event.target === imageLightbox) closeImageLightbox();
  });
  imageLightbox.addEventListener("keydown", event => {
    if (event.key === "ArrowLeft") showGalleryImage(activeImageIndex - 1);
    if (event.key === "ArrowRight") showGalleryImage(activeImageIndex + 1);
  });
  imageLightbox.addEventListener("close", () => {
    if (lastImageButton) lastImageButton.focus();
  });
}


