const words =["Water", "House", "Apple", "JavaScript", "Computer", "Programming", "OpenAI", "Developer", "Function", "Variable"];

let selectedWord = "";
let displayWord = []
let mistakes = [];
let tries = 0;
const maxMistakes = 6;

const hiddenWordEl = document.getElementById("hiddenWord");
const triesEl = document.getElementById("tries");
const mistakesEl = document.getElementById("mistakes");
const letterInput = document.getElementById("letterInput");
const randomBtn = document.getElementById("randomBtn");
const messageEl = document.getElementById("message");

function pickRandomWord() {
  selectedWord = words[Math.floor(Math.random() * words.length)].toUpperCase();
  displayWord = Array(selectedWord.length).fill('_');
  mistakes = [];
  tries = 0;
  updateDisplay();
  messageEl.textContent = '';
  letterInput.value = '';
  letterInput.disabled = false;
  letterInput.focus();
}

function updateDisplay() {
  hiddenWordEl.innerHTML = displayWord
    .map(char => `<span class="letter-box">${char}</span>`)
    .join('');
  triesEl.textContent = `${tries}/${maxMistakes}`;
  mistakesEl.textContent = mistakes.join(', ');
}

function checkLetter(input) {
    input = input.toUpperCase().trim();
    if (!input.match(/^[A-Z]+$/)) return;

    if (input.length > 1) {
        let foundAny = false;
        for (let i = 0; i < input.length; i++) {
            let letter = input[i];
            if (selectedWord.includes(letter)) {
                for (let j = 0; j < selectedWord.length; j++) {
                    if (selectedWord[j] == letter) {
                        displayWord[j] = letter;
                        foundAny = true;
          }
        }
      } else if (!mistakes.includes(letter)) {
        mistakes.push(letter);
        tries++;
      }
    }
    updateDisplay();
    checkGameStatus();
    return;
  }

  let letter = input;
  if (displayWord.includes(letter) || mistakes.includes(letter)) return;

  let found = false;
  for (let i = 0; i < selectedWord.length; i++) {
    if (selectedWord[i] === letter) {
      displayWord[i] = letter;
      found = true;
    }
  }
  if (!found) {
    mistakes.push(letter);
    tries++;
  }
  updateDisplay();
  checkGameStatus();
}
function checkGameStatus() {
  if (!displayWord.includes('_')) {
    messageEl.innerHTML = '<span class="win">Ganaste!</span>';
    letterInput.disabled = true;
   } else if (tries >= maxMistakes) { 
    messageEl.innerHTML = '<span class="lose">Game Over</span>';
    letterInput.disabled = true;
  }
}

letterInput.addEventListener('keyup', function(e) {
  if (e.key === 'Enter' || e.keyCode === 13) {
    if (!letterInput.disabled && letterInput.value.trim() !== '') {
      checkLetter(letterInput.value.trim());
      letterInput.value = '';
    }
  }
});

randomBtn.addEventListener('click', pickRandomWord);
pickRandomWord();