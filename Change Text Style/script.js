// Select DOM Elements
let Text = document.getElementById('target-text');
let fontFamilySelect = document.getElementById('font-family');
let fontSizeSelect = document.getElementById('font-size');
let fontColorSelect = document.getElementById('font-color');

// Define the Function to Apply Styles
function updateTextStyle() {
    Text.style.fontFamily = fontFamilySelect.value;
    Text.style.fontSize = fontSizeSelect.value;
    Text.style.color = fontColorSelect.value;
}

// Attach Event Listeners to Detect Changes
fontFamilySelect.addEventListener('change', updateTextStyle);
fontSizeSelect.addEventListener('change', updateTextStyle);
fontColorSelect.addEventListener('change', updateTextStyle);

updateTextStyle();
