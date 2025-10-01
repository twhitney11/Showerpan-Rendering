var w = 72; // width
var h = 72; // height
var lh = 46; // little height
var lw = 46; // little width

var t = 36;
var l = 36;

var drain_size = 4;
var multiplier = 6;
var padding = 10;
var color = "#23A9E1";

drain_size = drain_size * multiplier;

var canvas = document.getElementById("myCanvas");
var ctx = canvas.getContext("2d");

function drain(){
  ctx.beginPath();
  ctx.arc(l * multiplier + padding, t * multiplier + padding, drain_size, 0, 2*Math.PI);
  ctx.stroke();
  //ctx.fillStyle = "#56585A";
  ctx.fillStyle = "#000";
  ctx.fill();
  ctx.closePath();
}

function rectangle(){
  ctx.fillStyle = color;
  ctx.fillRect(padding, padding, w * multiplier, h * multiplier);
  ctx.lineWidth = 0.5;
  ctx.strokeRect(padding, padding, w * multiplier, h * multiplier);
  drain();
}

function neo() {
    ctx.beginPath();
    ctx.fillStyle = color;
    ctx.moveTo(padding, padding);
    ctx.lineTo(w * multiplier + padding, padding);
    ctx.lineTo(w * multiplier + padding, lh * multiplier - padding);
    ctx.lineTo(lw * multiplier, h * multiplier + padding);
    ctx.lineTo(padding, h * multiplier + padding);
    ctx.lineTo(padding, padding);
    ctx.stroke();
    ctx.fill();
    drain();
}

function el() {
    ctx.beginPath();
    ctx.fillStyle = color;
    ctx.moveTo(padding, padding);
    ctx.lineTo(w * multiplier + padding, padding);
    ctx.lineTo(w * multiplier + padding, lh * multiplier - padding);
    ctx.lineTo(lw * multiplier, lh * multiplier - padding);
    ctx.lineTo(lw * multiplier, h * multiplier + padding);
    ctx.lineTo(padding, h * multiplier + padding);
    ctx.lineTo(padding, padding);
    ctx.stroke();
    ctx.fill();
    drain();
}

function d_shaped() {
    ctx.beginPath();
    ctx.fillStyle = color;
    ctx.moveTo(padding, padding);
    ctx.lineTo(w * multiplier + padding, padding);
    ctx.lineTo(w * multiplier + padding, h * multiplier + padding);
    ctx.arc((w * multiplier) / 2 + padding, h * multiplier + padding, (w * multiplier) / 2, 0, Math.PI);
    ctx.lineTo(padding, padding);
    ctx.stroke();
    ctx.fill();
    drain();
}

//rectangle();
//neo();
//el();
d_shaped();