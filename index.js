let gauge = document.querySelector('.top-gauge');
let max = 200;
let readings = 10;
let step = max / readings;
let items = 15;

document.querySelector("#goal-items").innerHTML = max;
document.querySelector("#last-updated").innerHTML = "December 11th, 11:05 AM";

for(let i = 0; i < readings; i++) {
    let reading = gauge.insertAdjacentElement('afterbegin', document.createElement('li'));
    reading.classList.add('reading');
    reading.innerHTML =  "_______&nbsp;&nbsp;" + i * step;
}

gauge.insertAdjacentHTML('afterbegin', `<li class="reading" style="position:absolute; top:-1rem; left:10px;">_______&nbsp;&nbsp;${max}</li>`);

//Colour larping oops i mean lerping
function lerpHexColor(hexA, hexB, t) {
  const amount = Math.max(0, Math.min(1, t));

  const toHsl = hex => {
    const color = parseInt(hex.replace('#', ''), 16);
    const r = ((color >> 16) & 255) / 255;
    const g = ((color >> 8) & 255) / 255;
    const b = (color & 255) / 255;
    const max = Math.max(r, g, b);
    const min = Math.min(r, g, b);
    const lightness = (max + min) / 2;
    let hue = 0;
    let saturation = 0;

    if (max !== min) {
      const delta = max - min;
      saturation = delta / (1 - Math.abs(2 * lightness - 1));
      if (max === r) hue = ((g - b) / delta) % 6;
      else if (max === g) hue = (b - r) / delta + 2;
      else hue = (r - g) / delta + 4;
      hue *= 60;
      if (hue < 0) hue += 360;
    }

    return [hue, saturation, lightness];
  };

  const [hueA, saturationA, lightnessA] = toHsl(hexA);
  const [hueB, saturationB, lightnessB] = toHsl(hexB);
  const hueDelta = ((hueB - hueA + 540) % 360) - 180;
  const hue = (hueA + hueDelta * amount + 360) % 360;
  const saturation = saturationA + (saturationB - saturationA) * amount;
  const lightness = lightnessA + (lightnessB - lightnessA) * amount;
  const chroma = (1 - Math.abs(2 * lightness - 1)) * saturation;
  const x = chroma * (1 - Math.abs((hue / 60) % 2 - 1));
  const match = lightness - chroma / 2;
  let r = 0;
  let g = 0;
  let b = 0;

  if (hue < 60) [r, g, b] = [chroma, x, 0];
  else if (hue < 120) [r, g, b] = [x, chroma, 0];
  else if (hue < 180) [r, g, b] = [0, chroma, x];
  else if (hue < 240) [r, g, b] = [0, x, chroma];
  else if (hue < 300) [r, g, b] = [x, 0, chroma];
  else [r, g, b] = [chroma, 0, x];

  r = Math.round((r + match) * 255);
  g = Math.round((g + match) * 255);
  b = Math.round((b + match) * 255);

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