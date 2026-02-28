const ball = document.getElementById('ball');
const answerDisplay = document.getElementById('answer');
const shakeBtn = document.getElementById('shake-btn');

const responses = [
    "Yes, definitely!",
    "Ask again later.",
    "Outlook not so good.",
    "Without a doubt.",
    "Better not tell you now.",
    "My sources say no.",
    "Signs point to yes.",
    "Don't count on it."
];

shakeBtn.addEventListener('click', () => {
    ball.classList.add('shake');
    answerDisplay.style.opacity = '0';

    setTimeout(() => {
        ball.classList.remove('shake');
        
        const randomIndex = Math.floor(Math.random() * responses.length);
        answerDisplay.innerText = responses[randomIndex];
        answerDisplay.style.opacity = '1';
    }, 500);
});