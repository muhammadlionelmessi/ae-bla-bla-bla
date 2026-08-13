console.log("JavaScript is successfully connected!"); // Test line


const textElement = document.getElementById("top-banner-text");

const messages = [
  "Complimentary UK Shipping on orders above £300",
  "A/W 2026 Collection Now Available",
  "Complimentary express returns on all orders",
];

let currentIndex = 0;

function rotateText() {
  // 1. Slide old text out to the left
  textElement.classList.add("exit-left");

  setTimeout(() => {
    // 2. Clear old state & place text off-screen right instantly
    textElement.classList.remove("exit-left");
    textElement.classList.add("enter-right");

    // 3. Update text content
    currentIndex = (currentIndex + 1) % messages.length;
    textElement.textContent = messages[currentIndex];

    // 4. FORCE REFLOW: Force browser to calculate (+40px, opacity: 0)
    void textElement.offsetWidth;

    // 5. Remove enter-right to allow CSS to animate back to (0px, opacity: 1)
    textElement.classList.remove("enter-right");
  }, 400); // 0.4s matches CSS duration
}

// Rotate every 3.5 seconds
setInterval(rotateText, 3500);