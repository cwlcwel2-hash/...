// Losowa wiadomość miłosna
function showMessage() {
    const messages = [
        "Jesteś moim sercem ❤️",
        "Nie ma mnie bez Ciebie 💕",
        "Kocham Cię bardziej niż wczoraj, mniej niż jutro 💖",
        "Z Tobą każdy dzień jest piękny 🌹",
        "Ty + Ja = Na zawsze 💞",
        "Twoje oczy świecą jaśniej niż gwiazdy ✨",
        "Jesteś moim światem 🌍",
        "Twoje szczęście jest moim szczęściem 💗",
        "Kiedy jesteś obok, czas znika ⏳",
        "Moje serce bije tylko dla Ciebie 💓",
        "Ty jesteś moim domem 🏡",
        "Bez Ciebie jestem tylko pół ❤️",
        "Twój uśmiech rozświetla mój dzień ☀️",
        "Każdy pocałunek jest jak magia ✨",
        "Jesteś moim najlepszym przyjacielem i miłością w jednym 💍",
        "Kiedy myślę o przyszłości, widzę tylko Ciebie 🛤️",
        "Twoje imię jest najpiękniejszym słowem, jakie znam 📝",
        "Jesteś moją codzienną inspiracją 💡",
        "Nigdy nie przestanę Cię kochać ♾️",
        "Twoje serce jest moim domem ❤️🏡",
        "Każda chwila bez Ciebie jest wiecznością ⏰",
        "Uwielbiam Cię za wszystko, czym jesteś 💐",
        "Jesteś moją bajką bez końca 📖",
        "Moje serce wybiera Ciebie każdego dnia 💘",
        "Gubię się w Twoich oczach 🌊",
        "Twoje dłonie pasują do moich idealnie 🤝",
        "Dzięki Tobie wiem, czym jest prawdziwe szczęście 😊",
        "Jesteś moją gwiazdą na nocnym niebie 🌌",
        "Każdy oddech jest pełen Ciebie 🌬️",
        "Bez Ciebie nie ma mnie 💔",
        "Ty jesteś początkiem i końcem mojej historii 🖋️",
        "Z Tobą czuję się bezpiecznie 🔐",
        "Twoje spojrzenie zatrzymuje czas ⏳",
        "Jesteś najpiękniejszym cudem mojego życia ✨",
        "Moje serce bije w rytmie Twojego 💓",
        "Nie potrzebuję niczego, oprócz Ciebie 💗",
        "Ty jesteś moim szczęściem 🍀",
        "Jesteś moim marzeniem, które stało się prawdą 🌠",
        "Dzięki Tobie wierzę w miłość ❤️",
        "Każdy dzień z Tobą jest prezentem 🎁"
    ];
    
    const randomMessage = messages[Math.floor(Math.random() * messages.length)];
    document.getElementById("loveMessage").innerText = randomMessage;
}


// Tworzenie spadających serduszek
function createHeart() {
    const heart = document.createElement("div");
    heart.classList.add("heart");
    heart.innerHTML = "❤️";
    heart.style.left = Math.random() * 100 + "vw";
    heart.style.fontSize = (Math.random() * 20 + 10) + "px";
    heart.style.animationDuration = (Math.random() * 3 + 2) + "s";
    document.getElementById("hearts-container").appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 5000);
}

setInterval(createHeart, 300);
