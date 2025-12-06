
// Form 1: Text input to change headline text
const textInput = document.getElementById("textInput");
const headline = document.getElementById("headline");

textInput.addEventListener("input", function () {
    headline.textContent = textInput.value || "Welcome!";
});

// Form 2: Button to randomly change background color
const colorBtn = document.getElementById("colorBtn");

// Function to make a random hex color
function randomColor() {
    return "#" + Math.floor(Math.random() * 16777215).toString(16);
}

colorBtn.addEventListener("click", function () {
    document.body.style.backgroundColor = randomColor();
});

// Form 3: Range slider to change headline font size
const rangeSlider = document.getElementById("rangeSlider");

rangeSlider.addEventListener("input", function () {
    headline.style.fontSize = rangeSlider.value + "px";
});