
document.addEventListener("DOMContentLoaded", function () {
  document.querySelectorAll(".year").forEach(function(el) {
    el.textContent = new Date().getFullYear();
  });

  const toggle = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".main-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      const opened = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(opened));
      toggle.textContent = opened ? "×" : "☰";
    });
  }

  const form = document.getElementById("enquiryForm");
  if (form) {
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      const data = new FormData(form);
      const checkin = data.get("checkin");
      const checkout = data.get("checkout");
      if (checkout <= checkin) {
        alert("Check-out date must be after check-in date.");
        return;
      }
      const message = [
        "Hello, I would like to enquire about Dabai Pani Moktan Homestay.",
        "Name: " + data.get("name"),
        "Check-in: " + checkin,
        "Check-out: " + checkout,
        "Adults: " + data.get("adults"),
        "Children: " + (data.get("children") || "0"),
        "Rooms: " + data.get("rooms"),
        "Message: " + (data.get("message") || "Not specified")
      ].join("\n");
      window.open("https://wa.me/919330699413?text=" + encodeURIComponent(message), "_blank", "noopener");
    });
  }

  // GALLERY LIGHTBOX

  const galleryImages = document.querySelectorAll(".lightbox-image");
  const lightbox = document.getElementById("lightbox");
  const lightboxImage = document.getElementById("lightboxImage");
  const closeButton = document.getElementById("lightboxClose");
  const nextButton = document.getElementById("lightboxNext");
  const prevButton = document.getElementById("lightboxPrev");

  let currentIndex = 0;

  function showImage(index) {
    currentIndex = (index + galleryImages.length) % galleryImages.length;
    lightboxImage.src = galleryImages[currentIndex].src;
  }

  function openImage(index) {
    showImage(index);
    lightbox.classList.add("open");
    document.body.style.overflow = "hidden";
  }

  function closeImage() {
    lightbox.classList.remove("open");
    document.body.style.overflow = "";
  }

  galleryImages.forEach((img, index) => {
    img.addEventListener("click", () => openImage(index));
  });

  if (closeButton) {
    closeButton.addEventListener("click", closeImage);
  }

  if (nextButton) {
    nextButton.addEventListener("click", () => {
      showImage(currentIndex + 1);
    });
  }

  if (prevButton) {
    prevButton.addEventListener("click", () => {
      showImage(currentIndex - 1);
    });
  }

  if (lightbox) {
    lightbox.addEventListener("click", function(event) {
      if (event.target === lightbox) closeImage();
    });
  }

  document.addEventListener("keydown", function(event) {
    if (!lightbox || !lightbox.classList.contains("open")) return;

    if (event.key === "Escape") closeImage();
    if (event.key === "ArrowRight") showImage(currentIndex + 1);
    if (event.key === "ArrowLeft") showImage(currentIndex - 1);
  });

});
