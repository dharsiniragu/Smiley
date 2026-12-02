# Ex07 Smiley Drawing using HTML5 Canvas
## Date:9.12.2026
## AIM:
To design a web application to draw a smiley face using HTML5 Canvas and JavaScript.
## DESIGN STEPS:
### Step 1:
Create an HTML5 web page with a Canvas element for drawing the smiley face.

### Step 2:
Set the width and height of the Canvas and define its drawing area.

### Step 3:
Use JavaScript to obtain the Canvas context and draw the circular face using the arc() method.

### Step 4:
Use different colors and drawing methods to create the face, eyes, nose and smiling mouth.

### Step 5:
Use CSS to create an attractive webpage and properly align the Canvas.

### Step 6:
Validate the HTML and CSS code and execute the web application in Localhost.

## PROGRAM
```
index.html
<html>
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>DHARSINI - Blushing Smiley Canvas</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>

  <canvas id="emojiCanvas" width="320" height="360" title="Click me!"></canvas>

  <script src="script.js"></script>
</body>
</html>

style.css
* {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

body {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
  background-color: #ffffff;
}

canvas {
  cursor: pointer;
  user-select: none;
}

script.js
const canvas = document.getElementById('emojiCanvas');
const ctx = canvas.getContext('2d');

let scale = 1;
let isAnimating = false;
let animFrame = 0;

function drawScene() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  ctx.save();
  // Center emoji at (160, 150) and apply click bounce scale
  ctx.translate(160, 150);
  ctx.scale(scale, scale);

  // 1. Main Yellow-Orange Sphere
  const bgGrad = ctx.createRadialGradient(0, -45, 10, 0, 0, 120);
  bgGrad.addColorStop(0, '#fff066');
  bgGrad.addColorStop(0.45, '#ffcf33');
  bgGrad.addColorStop(0.88, '#f79d16');
  bgGrad.addColorStop(1, '#e07600');

  ctx.beginPath();
  ctx.arc(0, 0, 120, 0, Math.PI * 2);
  ctx.fillStyle = bgGrad;
  ctx.shadowColor = 'rgba(0, 0, 0, 0.18)';
  ctx.shadowBlur = 18;
  ctx.shadowOffsetY = 10;
  ctx.fill();

  // Reset shadow for inner details
  ctx.shadowColor = 'transparent';
  ctx.shadowBlur = 0;
  ctx.shadowOffsetY = 0;

  // 2. Top Glossy Highlight
  const glossGrad = ctx.createLinearGradient(0, -110, 0, -25);
  glossGrad.addColorStop(0, 'rgba(255, 255, 255, 0.6)');
  glossGrad.addColorStop(1, 'rgba(255, 255, 255, 0)');

  ctx.beginPath();
  ctx.ellipse(0, -68, 82, 40, 0, 0, Math.PI * 2);
  ctx.fillStyle = glossGrad;
  ctx.fill();

  // 3. Rosy Cheeks
  function drawCheek(x, y) {
    const cheekGrad = ctx.createRadialGradient(x, y, 2, x, y, 30);
    cheekGrad.addColorStop(0, 'rgba(235, 80, 15, 0.7)');
    cheekGrad.addColorStop(1, 'rgba(235, 80, 15, 0)');
    ctx.beginPath();
    ctx.arc(x, y, 30, 0, Math.PI * 2);
    ctx.fillStyle = cheekGrad;
    ctx.fill();
  }
  drawCheek(-72, 16);
  drawCheek(72, 16);

  // 4. Happy Curved Eyes
  ctx.strokeStyle = '#6b3e08';
  ctx.lineWidth = 11;
  ctx.lineCap = 'round';

  // Left Eye
  ctx.beginPath();
  ctx.arc(-40, -16, 20, Math.PI * 1.12, Math.PI * 1.88);
  ctx.stroke();

  // Right Eye
  ctx.beginPath();
  ctx.arc(40, -16, 20, Math.PI * 1.12, Math.PI * 1.88);
  ctx.stroke();

  // 5. Smiling Mouth
  ctx.beginPath();
  ctx.arc(0, 14, 62, Math.PI * 0.16, Math.PI * 0.84);
  ctx.stroke();

  ctx.restore();

  // 6. Your Name: DHARSINI
  ctx.font = 'bold 28px "Segoe UI", Arial, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillStyle = '#6b3e08';
  ctx.fillText('DHARSINI', 160, 325);
}

// Bounce animation loop on click
function animate() {
  if (!isAnimating) return;
  animFrame++;
  
  // Smooth spring bounce math
  scale = 1 + Math.sin(animFrame * 0.35) * 0.12 * Math.exp(-animFrame * 0.08);
  drawScene();

  if (animFrame > 45) {
    isAnimating = false;
    scale = 1;
    drawScene();
  } else {
    requestAnimationFrame(animate);
  }
}

canvas.addEventListener('click', () => {
  animFrame = 0;
  isAnimating = true;
  animate();
});

// Initial draw
drawScene();


```


## OUTPUT

![alt text](<Screenshot (41).png>)

## RESULT
Thus the program for creating Smiley using HTML5 Canvas graphics is successfully executed.
