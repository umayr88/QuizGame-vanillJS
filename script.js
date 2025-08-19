const header = document.getElementsByClassName('header')[0];
const gameplay = document.getElementsByClassName('gameplay')[0];
const endscreen = document.getElementsByClassName('endscreen')[0];
const startGameBtn = document.getElementById('startgame');

startGameBtn.addEventListener('click', () => {
    header.style.display = 'none';
    gameplay.style.display = 'block';
});
