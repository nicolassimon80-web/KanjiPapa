let data = [];
let current = 0;
let correct = 0;

async function start() {
  const res = await fetch("kanji_papa_vocabulaire.json");
  data = await res.json();
  current = 0;
  correct = 0;
  document.querySelector("#flashcard").style.display = "block";
  showQuestion();
}

function showQuestion() {
  const item = data[current];
  document.querySelector("#question").innerText = item.francais;
  document.querySelector("#answer").value = "";
  document.querySelector("#correction").innerText = "";
  updateProgress();
}

function showAnswer() {
  const item = data[current];
  document.querySelector("#correction").innerText = item.hiragana + " / " + (item.kanji || "");
}

function mark(isCorrect) {
  if (isCorrect) correct++;
  current++;
  if (current < data.length) {
    showQuestion();
  } else {
    document.querySelector("#question").innerText = "Terminé !";
    document.querySelector("#flashcard").style.display = "none";
  }
}

function updateProgress() {
  const percent = Math.round((current / data.length) * 100);
  document.querySelector("#progress").innerText = `Progression : ${percent}% | Score : ${correct}/${data.length}`;
}
