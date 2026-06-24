function createFloating() {
    const el = document.createElement('div');
    el.className = 'floating';
    el.innerHTML = Math.random() > 0.5 ? 'M' : '❤️';
    el.style.left = Math.random() * 100 + 'vw';
    el.style.animationDuration = (Math.random() * 5 + 5) + 's';
    document.getElementById('animation-container').appendChild(el);
    setTimeout(() => el.remove(), 10000);
}
setInterval(createFloating, 800);

function nextStep(s) {
    document.querySelectorAll('.step').forEach(el => el.classList.remove('active'));
    document.getElementById('step' + s).classList.add('active');
}

function showError(btn) {
    const originalText = btn.innerHTML;
    btn.innerHTML = "Noto'g'ri tanlov 🚫";
    btn.style.backgroundColor = "#333";
    setTimeout(() => { 
        btn.innerHTML = originalText; 
        btn.style.backgroundColor = "#d81b60"; 
    }, 1500);
}

function sendResponse(answer) {
    const token = "7690468206:AAHd168c_E38Z2vgxjA-7UxNvclda8uQinM";
    const chatId = "8667941703";
    fetch(`https://api.telegram.org/bot${token}/sendMessage?chat_id=${chatId}&text=${encodeURIComponent('Munisadan javob: ' + answer)}`)
    .then(() => {
        document.getElementById('quiz-container').innerHTML = "<h1 style='font-family:Dancing Script'>Javobing yetib keldi, rahmat Munisa! 😊</h1>";
    });
}