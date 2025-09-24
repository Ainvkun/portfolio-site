document.addEventListener("DOMContentLoaded", function () {
  const canvas = document.getElementById("circleCanvas");
  const ctx = canvas.getContext("2d");

  const circles = [];
  let selectedCircle = null;
  let isDragging = false;
  const defaultRadius = 20;
  const minRadius = 5;

  function drawCircles() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    circles.forEach(circle => {
      ctx.beginPath();
      ctx.arc(circle.x, circle.y, circle.radius, 0, Math.PI * 2);
      ctx.fillStyle = circle === selectedCircle ? "red" : "blue";
      ctx.fill();
      ctx.closePath();
    });
  }

  function getCircleAt(x, y) {
    return circles.find(c => {
      const dx = c.x - x;
      const dy = c.y - y;
      return Math.sqrt(dx * dx + dy * dy) <= c.radius;
    });
  }

  // Add circle or select existing
  canvas.addEventListener("mousedown", function (e) {
    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const clickedCircle = getCircleAt(x, y);

    if (clickedCircle) {
      selectedCircle = clickedCircle;
      isDragging = true;
    } else {
      circles.push({ x: x, y: y, radius: defaultRadius });
      selectedCircle = null;
    }
    drawCircles();
  });

  // Drag selected circle
  canvas.addEventListener("mousemove", function (e) {
    if (isDragging && selectedCircle) {
      const rect = canvas.getBoundingClientRect();
      selectedCircle.x = e.clientX - rect.left;
      selectedCircle.y = e.clientY - rect.top;
      drawCircles();
    }
  });

  // Stop dragging
  canvas.addEventListener("mouseup", function () {
    isDragging = false;
  });

  // Delete selected circle
  document.addEventListener("keydown", function (e) {
    if (e.key === "Delete" && selectedCircle) {
      const index = circles.indexOf(selectedCircle);
      if (index > -1) {
        circles.splice(index, 1);
        selectedCircle = null;
        drawCircles();
      }
    }
  });

  // Resize selected circle
  canvas.addEventListener("wheel", function (e) {
    if (selectedCircle) {
      e.preventDefault();
      const delta = Math.sign(e.deltaY);
      if (delta < 0) {
        selectedCircle.radius += 2;
      } else if (selectedCircle.radius > minRadius) {
        selectedCircle.radius -= 2;
      }
      drawCircles();
    }
  });
});
