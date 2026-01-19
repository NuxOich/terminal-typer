const words = ['redhat', 'ubuntu', 'fedora', 'debian', 'suse', 'arch', 'kali', 'start', 'service', 'systemctl', 'grep', 'chmod', 'sudo', 'ping', 'root'];

const currentWord = document.getElementById('current');
const inputWord = document.getElementById('user-word');
const timerCount = document.getElementById('seconds');
const scoreCount = document.getElementById('user-score');
const resetBtn = document.getElementById('reset-btn');

let time = 5;
let score = 0;
isPlaying = false;
let timerId; // Переменная для хранения таймера

function showNewWord(words) {
    const randomWord = Math.floor(Math.random() * words.length);
    currentWord.innerText = words[randomWord];
}

function checkInput() {
    if (inputWord.value.trim().toLowerCase() === currentWord.innerText.trim().toLowerCase()) {
        showNewWord(words);
        inputWord.value = "";
        score++;
        scoreCount.innerText = score;
        time = 6;
    }
}

function countdown() {
    if (time > 0) {
        time--;
        timerCount.innerText = time;
    } else {isPlaying = false;}
}

function checkStatus() {
    if (time === 0 && !isPlaying) {
        currentWord.innerHTML = "Game Over";
        score = -1;
        clearInterval(timeId);
    }
}

function init() {
        // 1. ОСТАНАВЛИВАЕМ старый таймер (если он был запущен)
    clearInterval(timerId);
    showNewWord(words);
    score = 0;
    time = 5;
    isPlaying = false;
    inputWord.value = "";
    scoreCount.innerText = score;
    timerCount.innerText = time;
    
    console.log("Игра готова");
    inputWord.addEventListener('input', checkInput);
    timerId = setInterval(() => {
        countdown();
        checkStatus();
    }, 1000);
}
window.addEventListener('DOMContentLoaded', init);
resetBtn.addEventListener('click', init);



