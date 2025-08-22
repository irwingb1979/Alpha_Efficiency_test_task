document.addEventListener('DOMContentLoaded', () => {

  function startCountdown(targetDate) {
    const countdown = setInterval(() => {
      const now = new Date().getTime();
      const distance = targetDate - now;

      // Time calculations for days, hours, minutes and seconds
      const days = Math.floor(distance / (1000 * 60 * 60 * 24));
      const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((distance % (1000 * 60)) / 1000);

      // Display the result in the corresponding elements
      document.getElementById("days").textContent = days;
      document.getElementById("hours").textContent = hours;
      document.getElementById("minutes").textContent = minutes;
      document.getElementById("seconds").textContent = seconds;

      // If the countdown is over, stop the timer
      if (distance < 0) {
        clearInterval(countdown);
        document.getElementById("countdown").innerHTML = "EXPIRED";
      }
    }, 1000);
  }

  // Set the target date (e.g., December 31, 2025)
  const targetDate = new Date("Dec 31, 2025 23:59:59").getTime();

  // Start the countdown
  startCountdown(targetDate);



  /// Accordion

  const accordionHeaders = document.querySelectorAll('.accordion-header');

  accordionHeaders.forEach(header => {
    header.addEventListener('click', () => {
      const contentId = header.dataset.collapse;
      const content = document.getElementById(contentId);
      const icon = header.querySelector('span');

      const isExpanded = content.classList.contains('max-h-[500px]'); // Check for the expanded class

      if (isExpanded) {
        content.classList.remove('max-h-[500px]');
        content.classList.add('max-h-0');
        icon.classList.remove('rotate-180');
      } else {
        // First, close any other open accordion items
        document.querySelectorAll('.accordion-content').forEach(item => {
          item.classList.remove('max-h-[500px]');
          item.classList.add('max-h-0');
        });
        document.querySelectorAll('.accordion-header span').forEach(item => {
          item.classList.remove('rotate-180');
        });

        // Then, open the current one
        content.classList.remove('max-h-0');
        content.classList.add('max-h-[500px]');
        icon.classList.add('rotate-180');
      }
    });
  });

  // Mobile Menu
  let toggle = document.querySelector('.toggle-button');
  let mobileMenu = document.getElementById('mobile-menu');
  let mobileMenuClose = document.getElementById('mobile-menu-close');

  toggle.addEventListener('click', () => {
    mobileMenu.classList.remove('-translate-x-full');
    mobileMenu.classList.add('translate-x-0');
  });

  mobileMenuClose.addEventListener('click', () => {
    mobileMenu.classList.remove('translate-x-0');
    mobileMenu.classList.add('-translate-x-full');
  });

});