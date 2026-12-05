var c = document.getElementById('graph');
var ctx = c.getContext('2d');


ctx.beginPath();
ctx.arc(300, 300, 150, 0, 2 * Math.PI);
ctx.fillStyle = 'yellow';
ctx.fill();


ctx.strokestyle = 'black';
ctx.lineWidth = 12;
ctx.lineCap = 'round';


ctx.beginPath();
ctx.moveTo(220, 260);
ctx.lineTo(275, 260);
ctx.stroke();

ctx.beginPath();
ctx.moveTo(325, 260);
ctx.lineTo(380, 260);
ctx.stroke();


ctx.beginPath();
ctx.moveTo(240, 355);
ctx.lineTo(360, 355);
ctx.stroke();