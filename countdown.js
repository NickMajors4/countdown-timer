let time = 1500;

displayTimer();


let intervalId = 0;
let isTimerStarted = false;

document.querySelector('.pause-button-js').addEventListener('click', () => {
  pauseTimer();
});

document.querySelector('.start-button-js').addEventListener('click', () => {
  startTimer();
});

document.querySelector('.reset-button-js').addEventListener('click', () => {
  resetTimer();
});

function resetTimer() {
  clearInterval(intervalId);
  time = 1500;
  pauseTimer();
  displayTimer();
}

function pauseTimer() {
  if(isTimerStarted){
    isTimerStarted = false;
    clearInterval(intervalId);
    displayTimer();
  }
}
function startTimer() {
  if(!isTimerStarted) {
    isTimerStarted = true;
    intervalId = setInterval(() => {
      time--;
      displayTimer();
    }, 1000);
  } 
}

function displayTimer () {
  const minute = Math.floor(time/60); 
  const seconds = time%60;
  document.querySelector('.timer-js').innerHTML = `
    ${String(minute).padStart(2,'0')} : ${String(seconds).padStart(2,'0')}
  `
}