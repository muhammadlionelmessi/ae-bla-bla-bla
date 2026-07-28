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
    // 2. Prepare new text off-screen to the right (no transition)
    textElement.classList.remove("exit-left");
    textElement.classList.add("enter-right");

    // 3. Update message content
    currentIndex = (currentIndex + 1) % messages.length;
    textElement.textContent = messages[currentIndex];

    // 4. FORCE REFLOW: Forces browser to render the text at +40px right BEFORE removing enter-right
    void textElement.offsetWidth;

    // 5. Remove enter-right class so it smoothly glides from +40px to 0
    textElement.classList.remove("enter-right");
  }, 400); // Matches the 0.4s exit transition time
}

// Rotate every 3.5 seconds
setInterval(rotateText, 3500);