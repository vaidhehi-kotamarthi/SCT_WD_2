var timer = null;
var seconds = 0;
var lapCount = 0;

function formatTime(num) {
  return (num < 10 ? "0" : "") + num;
}

function updateDisplay() {
  var hrs = formatTime(Math.floor(seconds / 3600));
  var mins = formatTime(Math.floor((seconds % 3600) / 60));
  var secs = formatTime(seconds % 60);
  var display = document.getElementById("display");
  display.innerHTML = hrs + ":" + mins + ":" + secs;

  display.className = "updated";
  setTimeout(function() {
    display.className = "";
  }, 200);
}

function start() {
  if (timer === null) {
    timer = setInterval(function() {
      seconds++;
      updateDisplay();
    }, 1000);
  }
}

function pause() {
  clearInterval(timer);
  timer = null;
}

function reset() {
  pause();
  seconds = 0;
  lapCount = 0;
  updateDisplay();
  document.getElementById("laps").innerHTML = "";
}

function lap() {
  if (seconds > 0) {
    lapCount++;
    var lapsList = document.getElementById("laps");
    var li = document.createElement("li");
    li.innerHTML = "Lap " + lapCount + ": " + document.getElementById("display").innerHTML;
    lapsList.appendChild(li);
  }
}