let time = 1500;

displayTimer();

function startTimer() {
  setInterval(() => {
    time--;
    displayTimer();
  }, 1000);
}


document.querySelector('.start-button-js').addEventListener('click', () => {
  startTimer();
});


function displayTimer () {
  const minute = Math.floor(time/60); 
  const seconds = time%60;
  document.querySelector('.timer-js').innerHTML = `
    ${String(minute).padStart(2,'0')} : ${String(seconds).padStart(2,'0')}
  `
}