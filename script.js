const passWord = document.getElementById('input');
const copyBtn = document.getElementById('copy-btn');
const generateBtn = document.getElementById('btn');

const letters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789abcdefghijklmnopqrstuvwxyz!@#$%^&*()-_=+[]{}|;:,.<>?/'
const wordLength = 16;

generateBtn.addEventListener('click', generating);
copyBtn.addEventListener('click', copying);

function generating() {
    let word = '';
    for (let i = 0; i < wordLength; i++) {
        const randomIndex = Math.floor(Math.random() * letters.length);
        word += letters[randomIndex];
    }
    passWord.value = word;
}
function copying() {
    navigator.clipboard.writeText(passWord.value)
    showCopySuccess()
}
function showCopySuccess() {
    copyBtn.classList.remove("fa-regular", "fa-copy");
    copyBtn.classList.add("fa-solid", "fa-check");

    setTimeout (() => {
        copyBtn.classList.remove("fa-solid", "fa-check");
        copyBtn.classList.add("fa-regular", "fa-copy");
    }, 1500)
}
window.addEventListener("DOMContentLoaded", generating);