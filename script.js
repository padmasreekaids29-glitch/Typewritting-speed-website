const textEl = document.getElementById('text');
const inputEl = document.getElementById('input');
const timeEl = document.getElementById('time');
const wordsEl = document.getElementById('words');
const accuracyEl = document.getElementById('accuracy');
const resetBtn = document.getElementById('reset');

let time = 60;
let timer;
let started = false;

inputEl.addEventListener('input', () => {
    if (!started) startTimer();
    const typed = inputEl.value;
    const sampleText = textEl.textContent;

    // Word count
    const wordCount = typed.trim() === "" ? 0 : typed.trim().split(/\s+/).length;
    wordsEl.textContent = wordCount;

    // Accuracy calculation
    let correct = 0;
    for (let i = 0; i < typed.length; i++) {
        if (typed[i] === sampleText[i]) correct++;
    }
    const accuracy = typed.length === 0 ? 100 : Math.round((correct / typed.length) * 100);
    accuracyEl.textContent = accuracy;

    // Save results for result page
    localStorage.setItem('words', wordCount);
    localStorage.setItem('accuracy', accuracy);
    localStorage.setItem('wpm', Math.round((wordCount / (60 - time)) * 60) || 0);
});

function startTimer() {
    started = true;
    timer = setInterval(() => {
        if (time > 0) {
            time--;
            timeEl.textContent = time;
        } else {
            clearInterval(timer);
            inputEl.disabled = true;
            window.location.href = "result.html"; // Go to result page
        }
    }, 1000);
}

resetBtn.addEventListener('click', () => {
    clearInterval(timer);
    time = 60;
    timeEl.textContent = time;
    wordsEl.textContent = 0;
    accuracyEl.textContent = 100;
    inputEl.value = "";
    inputEl.disabled = false;
    started = false;
});









