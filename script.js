let min = 0, sec = 0, centi = 0;
let timerRunning = false;
let timerInterval;
let lapCounter = 0;          
const laps = document.getElementById("laps");
const colon = document.getElementById("colon");
const beep = document.getElementById("beep");

function startTimer() {
    if (!timerRunning) {
        timerRunning = true;
        timerInterval = setInterval(updateTimer, 10);
        colon.classList.add("blink");  // blinkng colon start
    }
}

function  stopTimer() {
    if(timerRunning) {
        timerRunning = false;
        clearInterval(timerInterval);
        colon.classList.remove("blink");   // blinking stop
        updateDisplay.classList.remove("running")
        beep.currentTime = 0; // reset audio to start
        beep.play(); // play beep sound 
    }
}

function resetTimer() {
    stopTimer();
    min = sec = centi = 0;
    lapCounter = 0; 
    updateDisplay();
    laps.innerHTML = "";
}

function updateTimer() {
    centi++;
    if (centi >= 100) {
        centi = 0;
        sec++;
        if (sec >= 60) {
            sec = 0;
            min++;
        }
    }
    updateDisplay();
}

function addLap() {
  if (timerRunning) {
    lapCounter++; // count the laps
    const li = document.createElement("li");
    li.textContent = `Lap ${lapCounter}: ${formatTime(min)}:${formatTime(sec)}:${formatTime(centi)}`;
    laps.appendChild(li);
  }
}

function updateDisplay() {
    document.getElementById("minutes").textContent = formatTime(min);
    document.getElementById("seconds").textContent = formatTime(sec);
    document.getElementById("centis").textContent = formatTime(centi);
}

function formatTime(num) {
    return num < 10 ? "0" + num : num;
}

function addLap() {
  if (timerRunning) {
    lapCounter++; // increment lap number
    const li = document.createElement("li");
    li.textContent = `Lap ${lapCounter}: ${formatTime(min)}:${formatTime(sec)}:${formatTime(centi)}`;
    laps.appendChild(li);
  }
}

document.getElementById("startBtn").onclick = startTimer;
document.getElementById("stopBtn").onclick = stopTimer;
document.getElementById("resetBtn").onclick = resetTimer;
document.getElementById("lapBtn").onclick = addLap;