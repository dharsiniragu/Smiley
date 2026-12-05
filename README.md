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
 <title>smiley emoji</title>
  <link rel="stylesheet" href="style.css">
  <style>
    canvas
    {
      border: 6px solid brown;
    }
  </style>
</head>
<body>
  <center>
<h1>DHARSINI R (26005256)</h1>
  <canvas id="graph" width="500" height="500"></canvas>
  </center>
  <script src="script.js"></script>
</body>
</html>

style.css

* {
  box-sizing: border-box;
  margin: 5;
  padding: 5;
}

body {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
  background-color:antiquewhite;
}

canvas {
  cursor: pointer;
  user-select: none;
}
script.js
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

```


## OUTPUT
![alt text](image.png)


## RESULT
Thus the program for creating Smiley using HTML5 Canvas graphics is successfully executed.
