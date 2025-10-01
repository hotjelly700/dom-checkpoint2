document.addEventListener("DOMContentLoaded", function () {
  const colorBox = document.getElementById("color-box");
  const changeBtn = document.getElementById("change-color-btn");

  // Function that generates a random RGB color
  function getRandomColor() {
    const r = Math.floor(Math.random() * 256); // red
    const g = Math.floor(Math.random() * 256); // green
    const b = Math.floor(Math.random() * 256); // blue
    return `rgb(${r}, ${g}, ${b})`;
  }

  // Event: when button is clicked, change background
  changeBtn.onclick = function () {
    colorBox.style.backgroundColor = getRandomColor();
  };
});
