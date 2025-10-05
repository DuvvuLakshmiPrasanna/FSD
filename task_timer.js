
let time = 600;

const minEl = document.querySelector('.min');
const secEl = document.querySelector('.sec');

function updateTimer() {
  let min = parseInt(time / 60);
  let sec = time % 60;

  minEl.textContent = min.toString().padStart(2, '0');
  secEl.textContent = sec.toString().padStart(2, '0');

  if (time <= 0) {
    clearInterval(timerInterval);
    minEl.textContent = "00";
    secEl.textContent = "00";
    alert("Time's up!");
  } else {
    time--;
  }
}
updateTimer();
const timerInterval = setInterval(updateTimer, 1000);

