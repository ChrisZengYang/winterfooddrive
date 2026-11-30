let gauge = document.querySelector('.top-gauge');
let max = 200;
let readings = 8;
let step = max / readings;
let items = 0;

document.querySelector("#goal-items").innerHTML = max;

for(let i = 0; i < readings; i++) {
    let reading = gauge.insertAdjacentElement('afterbegin', document.createElement('li'));
    reading.classList.add('reading');
    reading.innerHTML =  "_______&nbsp;&nbsp;&nbsp;" + i * step;
}

gauge.insertAdjacentHTML('afterbegin', `<li class="reading" style="position:absolute; top:-1rem; left:10px;">_______&nbsp;&nbsp;&nbsp;${max}</li>`);

//Colour larping oops i mean lerping
function lerpHexColor(hexA, hexB, t) {
  const amount = Math.max(0, Math.min(1, t));

  const c1 = parseInt(hexA.replace('#', ''), 16);
  const c2 = parseInt(hexB.replace('#', ''), 16);

  const r1 = (c1 >> 16) & 255;
  const g1 = (c1 >> 8) & 255;
  const b1 = c1 & 255;

  const r2 = (c2 >> 16) & 255;
  const g2 = (c2 >> 8) & 255;
  const b2 = c2 & 255;

  const r = Math.round(r1 + (r2 - r1) * amount);
  const g = Math.round(g1 + (g2 - g1) * amount);
  const b = Math.round(b1 + (b2 - b1) * amount);

  return `#${((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1)}`;
}


const offset = document.querySelector(".bottom-outline").offsetHeight/2;

let itemCount = 0;

function updateGauge() {
    document.querySelector(".top-red").style.height = Math.min(offset + items/max * (document.querySelector(".top-empty").clientHeight-offset), document.querySelector(".top-empty").clientHeight) + "px";
    document.querySelector(".top-red").style.backgroundColor = `${lerpHexColor("#00d0ff", "#ff0000", items/max)}`;
    document.querySelector(".bottom-fill").style.backgroundColor = `${lerpHexColor("#00d0ff", "#ff0000", items/max)}`;
};

function updateItemCount() {
  itemCount += (items-itemCount)/30;
  document.querySelector("#current").innerHTML = Math.round(itemCount);
  requestAnimationFrame(updateItemCount);
}

function update(count) {
  items = count;
  updateItemCount();
  updateGauge();
};

updateItemCount();

requestAnimationFrame(() => {
  requestAnimationFrame(() => {
    updateGauge();
  });
});