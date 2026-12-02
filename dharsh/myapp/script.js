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
