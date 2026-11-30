let gauge = document.querySelector('.top-gauge');
let max = 100;
let readings = 10;
let step = max / readings;
let percent = 0.1;

for(let i = 0; i < readings; i++) {
    let reading = gauge.insertAdjacentElement('afterbegin', document.createElement('li'));
    reading.classList.add('reading');
    reading.textContent =  "_______ " + i * step + "%";
}

requestAnimationFrame(() => {
  requestAnimationFrame(() => {
    document.querySelector(".top-red").style.height = 50 + percent * 450 + "px";
  });
});
