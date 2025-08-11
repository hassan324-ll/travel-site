// Testimonial slider
document.addEventListener("DOMContentLoaded", function () {
  const track = document.getElementById("testimonial-track");
  const testimonials = document.querySelectorAll(
    "#testimonial-track .testimonial"
  );
  const prevBtn = document.getElementById("testimonial-prev");
  const nextBtn = document.getElementById("testimonial-next");
  const dotsContainer = document.getElementById("testimonial-dots");
  let current = 0;

  // Create dots
  testimonials.forEach((_, idx) => {
    const dot = document.createElement("button");
    dot.classList.add("testimonial-dot");
    if (idx === 0) dot.classList.add("active");
    dot.addEventListener("click", () => goToSlide(idx));
    dotsContainer.appendChild(dot);
  });
  const dots = dotsContainer.querySelectorAll("button");

  function updateSlider() {
    track.style.transform = `translateX(-${current * 100}%)`;
    dots.forEach((dot, idx) => {
      dot.classList.toggle("active", idx === current);
    });
  }

  function goToSlide(idx) {
    current = idx;
    updateSlider();
  }

  prevBtn.addEventListener("click", () => {
    current = (current - 1 + testimonials.length) % testimonials.length;
    updateSlider();
  });

  nextBtn.addEventListener("click", () => {
    current = (current + 1) % testimonials.length;
    updateSlider();
  });

  // Optional: auto-slide every 6 seconds
  setInterval(() => {
    current = (current + 1) % testimonials.length;
    updateSlider();
  }, 6000);
});
// Header mobile toggle
document.addEventListener("DOMContentLoaded", function () {
  // Hamburger menu toggle
  const navToggle = document.getElementById("nav-toggle");
  const navMenu = document.getElementById("nav-menu");
  if (navToggle && navMenu) {
    navToggle.addEventListener("click", function () {
      navMenu.classList.toggle("active");
      navToggle.classList.toggle("open");
    });

    // Close menu when a link is clicked (mobile UX)
    navMenu.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navMenu.classList.remove("active");
        navToggle.classList.remove("open");
      });
    });
  }

  // Smooth scroll for header links
  document.querySelectorAll("header .mid ul li a").forEach((link) => {
    link.addEventListener("click", function (e) {
      const text = this.textContent.trim().toLowerCase();
      let targetId = "";
      if (text === "home") targetId = "container-1";
      else if (text === "destination") targetId = "hero-section";
      else if (text === "packages") targetId = "container-2";
      else if (text === "contact") targetId = "contact-section";
      if (targetId) {
        e.preventDefault();
        const section =
          document.getElementById(targetId) ||
          document.querySelector(`.${targetId}`);
        if (section) {
          section.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      }
    });
  });

  // Testimonial slider (already present, keep as is)
  const track = document.getElementById("testimonial-track");
  const testimonials = document.querySelectorAll(
    "#testimonial-track .testimonial"
  );
  const prevBtn = document.getElementById("testimonial-prev");
  const nextBtn = document.getElementById("testimonial-next");
  const dotsContainer = document.getElementById("testimonial-dots");
  let current = 0;

  if (track && testimonials.length) {
    // Create dots
    testimonials.forEach((_, idx) => {
      const dot = document.createElement("button");
      dot.classList.add("testimonial-dot");
      if (idx === 0) dot.classList.add("active");
      dot.addEventListener("click", () => goToSlide(idx));
      dotsContainer.appendChild(dot);
    });
    const dots = dotsContainer.querySelectorAll("button");

    function updateSlider() {
      track.style.transform = `translateX(-${current * 100}%)`;
      dots.forEach((dot, idx) => {
        dot.classList.toggle("active", idx === current);
      });
    }

    function goToSlide(idx) {
      current = idx;
      updateSlider();
    }

    prevBtn.addEventListener("click", () => {
      current = (current - 1 + testimonials.length) % testimonials.length;
      updateSlider();
    });

    nextBtn.addEventListener("click", () => {
      current = (current + 1) % testimonials.length;
      updateSlider();
    });

    // Optional: auto-slide every 6 seconds
    setInterval(() => {
      current = (current + 1) % testimonials.length;
      updateSlider();
    }, 6000);
  }
});
