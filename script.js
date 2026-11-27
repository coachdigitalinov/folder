// JavaScript for My First Website.
// This file makes the Counter section work.

// 1. Find the parts of the page we need, using their id from index.html
const countDisplay = document.getElementById("count");        // the number
const increaseButton = document.getElementById("increase-btn"); // "Increase" button
const resetButton = document.getElementById("reset-btn");       // "Reset" button

// 2. Keep track of the current number. It starts at 0.
let count = 0;

// 3. Show the current number on the page
function updateDisplay() {
  countDisplay.textContent = count;
}

// 4. When "Increase" is clicked, add 1 and show the new number
increaseButton.addEventListener("click", function () {
  count = count + 1;
  updateDisplay();
});

// 5. When "Reset" is clicked, go back to 0 and show it
resetButton.addEventListener("click", function () {
  count = 0;
  updateDisplay();
});
