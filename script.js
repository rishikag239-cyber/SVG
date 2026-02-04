let currentLine = null;
const canvas = document.getElementById("canvas");

let drawing = false;

// Mouse down → start drawing
canvas.addEventListener("mousedown", () => {
  drawing = true;

  currentLine = document.createElementNS(
    "http://www.w3.org/2000/svg",
    "polyline"
  );

  canvas.appendChild(currentLine);
});

// Mouse up → stop drawing
canvas.addEventListener("mouseup", () => {
  drawing = false;
  currentLine = null;
});

// Mouse move → draw line
canvas.addEventListener("mousemove", (event) => {
  if (!drawing || !currentLine) return;

  let points = currentLine.getAttribute("points") || "";
  points += `${event.clientX},${event.clientY - 80} `;
  currentLine.setAttribute("points", points);
});

// Clear canvas
document.getElementById("clear").addEventListener("click", () => {
  canvas.innerHTML = "";
});
