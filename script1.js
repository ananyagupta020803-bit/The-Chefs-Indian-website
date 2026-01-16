document.addEventListener("DOMContentLoaded", () => {

  /* =========================
     MOBILE MENU
  ========================= */
  const hamburger = document.querySelector(".hamburger");
  const mobileMenu = document.querySelector(".mobile-menu");

  if (hamburger && mobileMenu) {
    hamburger.addEventListener("click", () => {
      mobileMenu.classList.toggle("active");
    });
  }

  /* =========================
     HERO CAROUSEL
  ========================= */
  const track = document.querySelector(".carousel-track");
  const slides = document.querySelectorAll(".carousel-slide");
  const prevBtn = document.querySelector(".carousel-btn.prev");
  const nextBtn = document.querySelector(".carousel-btn.next");

  if (!track || slides.length === 0) return;

  let index = 0;
  let autoSlideInterval;

  function updateCarousel() {
    track.style.transform = `translateX(-${index * 100}%)`;
  }

  function nextSlide() {
    index = (index + 1) % slides.length;
    updateCarousel();
  }

  function prevSlide() {
    index = (index - 1 + slides.length) % slides.length;
    updateCarousel();
  }

  function startAutoSlide() {
    stopAutoSlide();
    autoSlideInterval = setInterval(nextSlide, 2000); // ✅ 2 seconds
  }

  function stopAutoSlide() {
    if (autoSlideInterval) clearInterval(autoSlideInterval);
  }

  if (nextBtn) {
    nextBtn.addEventListener("click", () => {
      nextSlide();
      startAutoSlide(); // reset timer
    });
  }

  if (prevBtn) {
    prevBtn.addEventListener("click", () => {
      prevSlide();
      startAutoSlide(); // reset timer
    });
  }

  startAutoSlide();
});

document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("newsletter-form");

  if (!form) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const email = form.querySelector("input").value;

    if (email) {
      console.log("Newsletter signup:", email);
      form.reset();
      alert("Thank you for subscribing!");
    }
  });
});

document.addEventListener("DOMContentLoaded", () => {
  const section = document.querySelector(".experience-section");

  const observer = new IntersectionObserver(
    ([entry]) => {
      if (entry.isIntersecting) {
        section.classList.add("visible");
      }
    },
    { threshold: 0.2 }
  );

  observer.observe(section);
});
document.addEventListener("DOMContentLoaded", () => {
  const section = document.querySelector(".experience-section");
  if (!section) return;

  const observer = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
        }
      });
    },
    { threshold: 0.15 }
  );

  observer.observe(section);
});


  document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("reservationForm");
    const dateInput = document.getElementById("resDate");
    const timeInput = document.getElementById("resTime");
    const guestsInput = document.getElementById("resGuests");

    // Disable past dates
    const today = new Date();
    const yyyy = today.getFullYear();
    const mm = String(today.getMonth() + 1).padStart(2, "0");
    const dd = String(today.getDate()).padStart(2, "0");
    dateInput.min = `${yyyy}-${mm}-${dd}`;

    form.addEventListener("submit", (e) => {
      e.preventDefault();

      const date = dateInput.value;
      const time = timeInput.value;
      const guests = guestsInput.value;

      if (!date || !time || !guests) {
        alert("Please select date, time, and number of guests.");
        return;
      }

      alert(
        `Reservation Confirmed!\n\n` +
        `Date: ${date}\n` +
        `Time: ${time}\n` +
        `Guests: ${guests}\n\n` +
        `Thank you for choosing The Chefs Indian Howick.`
      );

      // Optional reset after submission
      form.reset();
    });
  });
let index = 0;
const slides = document.getElementById("slides");
const totalSlides = slides.children.length;

function showSlide() {
  slides.style.transition = "transform 0.8s ease-in-out";
  slides.style.transform = `translateX(-${index * 100}%)`;
}

function nextSlide() {
  index = (index + 1) % totalSlides;
  showSlide();
}

function prevSlide() {
  index = (index - 1 + totalSlides) % totalSlides;
  showSlide();
}

setInterval(nextSlide, 3000);

function toggleMenu() {
  document.getElementById("navLinks").classList.toggle("show");
}

