// Teks typing
const texts = [
    "Halo Atha",
    "Apa kabarr",
    "Aku mau unjuk skill nih",
    "Selamat menikmati yaa",
    "Enjoy"
];

const textElement = document.getElementById("changingText");
let textIndex = 0;
let charIndex = 0;

function typeText() {
    if (charIndex < texts[textIndex].length) {
        textElement.textContent += texts[textIndex][charIndex];
        charIndex++;
        setTimeout(typeText, 100);
    } else {
        setTimeout(deleteText, 1000);
    }
}

function deleteText() {
    if (charIndex > 0) {
        textElement.textContent = texts[textIndex].substring(0, charIndex - 1);
        charIndex--;
        setTimeout(deleteText, 50);
    } else {
        textIndex = (textIndex + 1) % texts.length;
        setTimeout(typeText, 500);
    }
}

typeText();

// Tombol scroll ke page2
const nextBtn = document.getElementById("nextBtn");
nextBtn.addEventListener("click", () => {
    document.getElementById("page2").scrollIntoView({ behavior: "smooth" });
});

// Munculkan tombol setelah 20 detik
setTimeout(() => {
    nextBtn.classList.add("showBtn");
}, 20000);

// Tombol scroll ke page3
const toMusicBtn = document.getElementById("toMusicBtn");
toMusicBtn.addEventListener("click", () => {
    document.getElementById("page3").scrollIntoView({ behavior: "smooth" });
});

// Tombol play/pause lagu
const playBtn = document.getElementById("playBtn");
const audioPlayer = document.getElementById("audioPlayer");

playBtn.addEventListener("click", () => {
    if (audioPlayer.paused) {
        audioPlayer.play();
        playBtn.textContent = "Pause Lagu";
    } else {
        audioPlayer.pause();
        playBtn.textContent = "Play Lagu";
    }
});

// Fade-in saat scroll ke page3
const page3 = document.getElementById("page3");

function checkFadeIn() {
    const rect = page3.getBoundingClientRect();
    const isVisible = rect.top < window.innerHeight && rect.bottom >= 0;
    if (isVisible) {
        page3.classList.add("visible");
        window.removeEventListener("scroll", checkFadeIn);
    }
}

window.addEventListener("scroll", checkFadeIn);