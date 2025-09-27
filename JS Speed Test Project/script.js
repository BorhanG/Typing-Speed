//Timer function
const theTimer = document.querySelector(".timer");

var timer = [0, 0, 0, 0];

var timerRunnig = false;

function leadingZero(timer) {
  if (timer <= 9) {
    timer = "0" + timer;
  }
  return timer;
}

function runTimer() {
  let currentTime =
    leadingZero(timer[0]) +
    ":" +
    leadingZero(timer[1]) +
    ":" +
    leadingZero(timer[2]);

  theTimer.innerHTML = currentTime;

  timer[3]++;

  timer[0] = Math.floor(timer[3] / 100 / 60);
  timer[1] = Math.floor(timer[3] / 100) - timer[0] * 60;
  timer[2] = Math.floor(timer[3] - timer[1] * 100 - timer[0] * 6000);
}

//Type event function

const testArea = document.querySelector("#test-area");

function start() {
  let textEnteredLength = testArea.value.length;

  if (textEnteredLength == 0 && !timerRunnig) {
    timerRunnig = true;
    interval = setInterval(runTimer, 10);
  }
}

//Comparing Users text and the Box text
var interval;

const testWrapper = document.querySelector(".test-wrapper");

const originText = document.querySelector("#origin-text p");

//const originTextReset = document.querySelector("#origin-text p");

function spellCheck() {
  let textEntered = testArea.value;
  let originTextMatch = originText.textContent.substring(0, textEntered.length);

  if (textEntered == originText.textContent) {
    testWrapper.style.borderColor = "green";
    clearInterval(interval);
  } else {
    if (textEntered == originTextMatch) {
      testWrapper.style.borderColor = "yellow";
    } else {
      testWrapper.style.borderColor = "red";
    }
  }
}

//Reset function
const resetButton = document.querySelector("#reset");

const sampleTexts = [
  "The quick brown fox jumps over the lazy dog.",
  "Typing speed tests are a fun way to practice.",
  "JavaScript makes interactive web pages possible.",
  "A fast mind and quick fingers can type with ease.",
  "Coding every day improves your problem solving skills.",
  "Short texts help users stay focused during the test.",
  "Practice makes perfect, so keep typing daily.",
  "Learning to type fast saves time in every task.",
  "Errors are part of learning, just keep improving.",
  "The internet connects people all around the world.",
  "Clear communication starts with accurate typing."
];


function Reset() {
  clearInterval(interval);
  interval = null;
  timer = [0, 0, 0, 0];
  timerRunnig = false;

  testArea.value = "";
  theTimer.innerHTML = "00:00:00";
  testWrapper.style.borderColor = "grey";

  let randomIndex = Math.floor(Math.random() * sampleTexts.length);
  originText.innerHTML = sampleTexts[randomIndex];
}

testArea.addEventListener("keypress", start);
testArea.addEventListener("keyup", spellCheck);
resetButton.addEventListener("click", Reset);
