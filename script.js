const SECRET_PASSWORD = "bebo"; 
const startDate = new Date("2021-04-04T00:00:00");

const playlist = [
    "https://www.image2url.com/r2/default/audio/1781275862383-a2a6dc4c-692c-4232-ab06-1d6672143add.mp3",
    "https://www.image2url.com/r2/default/audio/1781275922236-77939734-9223-42f2-88d8-9226a6c3d0ce.mp3",
    "https://www.image2url.com/r2/default/audio/1781275956405-3d8e7f0e-3f6e-4ed8-8863-451e85e5f216.mp3",
    "https://www.image2url.com/r2/default/audio/1781275989036-2e6c7639-103a-477d-9014-d516d880a922.mp3"
];

let currentTrackIndex = 0;
const audio = document.getElementById("myAudio");

const romanticText = "ربنا يخليكي ليا ومايحرمنيش منك ابدا يا روح قلبي ويارب العمر كله مع بعض انا بحبك ومقدرش اعيش من غيرك ثانية واحده يا اجمل واغلى واحلى حاجة في الدنيا ❤️";
let typewriterIndex = 0;
let typewriterInterval = null;

function checkCredentials() {
    const inputPassword = document.getElementById("passwordInput").value.trim().toLowerCase();
    const errorMsg = document.getElementById("errorMsg");

    if (inputPassword === SECRET_PASSWORD) {
        document.getElementById("loginScreen").classList.add("hidden");
        document.getElementById("mainContent").classList.remove("hidden");
        initGiftExperience();
    } else {
        errorMsg.style.display = "block";
    }
}

function initGiftExperience() {
    setInterval(updateCounter, 1000);
    updateCounter();

    if (audio) {
        audio.src = playlist[currentTrackIndex];
        audio.onended = function() {
            currentTrackIndex++;
            if (currentTrackIndex < playlist.length) {
                audio.src = playlist[currentTrackIndex];
                audio.play().catch(e => console.log(e));
                updatePlayerUI();
            } else {
                currentTrackIndex = 0;
                audio.src = playlist[currentTrackIndex];
                audio.play().catch(e => console.log(e));
                updatePlayerUI();
            }
        };

        audio.play().then(() => {
            updatePlayerUI();
        }).catch(err => {
            console.log("Auto-play blocked by browser initialization rules:", err);
        });
    }
}

function updatePlayerUI() {
    const btn = document.getElementById("playBtn");
    const status = document.getElementById("trackStatus");
    if (!audio.paused) {
        btn.innerText = "⏸️ إيقاف";
        status.innerText = `يعرض الآن الأغنية (${currentTrackIndex + 1}/4) ❤️`;
    } else {
        btn.innerText = "▶️ تشغيل";
        status.innerText = "متوقف الآن";
    }
}

function togglePlay() {
    if (audio.paused) {
        audio.play();
    } else {
        audio.pause();
    }
    updatePlayerUI();
}

function updateCounter() {
    const now = new Date();
    let years = now.getFullYear() - startDate.getFullYear();
    let months = now.getMonth() - startDate.getMonth();
    let days = now.getDate() - startDate.getDate();
    
    if (days < 0) {
        months--;
        let previousMonth = new Date(now.getFullYear(), now.getMonth(), 0);
        days += previousMonth.getDate();
    }
    if (months < 0) {
        years--;
        months += 12;
    }
    const hours = now.getHours();

    document.getElementById("years").innerText = years;
    document.getElementById("months").innerText = months;
    document.getElementById("days").innerText = days;
    document.getElementById("hours").innerText = hours;
}

function flipCard(card) {
    card.classList.toggle('flipped');
}

function openPopup() {
    const overlay = document.getElementById("popupOverlay");
    const textContainer = document.getElementById("typewriterText");
    
    overlay.classList.add("active");
    textContainer.innerText = ""; 
    typewriterIndex = 0;
    
    if (typewriterInterval) clearInterval(typewriterInterval);
    
    typewriterInterval = setInterval(() => {
        if (typewriterIndex < romanticText.length) {
            textContainer.innerText += romanticText.charAt(typewriterIndex);
            typewriterIndex++;
        } else {
            clearInterval(typewriterInterval);
        }
    }, 70);
}

function closePopup() {
    document.getElementById("popupOverlay").classList.remove("active");
    if (typewriterInterval) clearInterval(typewriterInterval);
}

function createHeart() {
    const container = document.getElementById('heartsContainer');
    if(!container) return;
    
    const heart = document.createElement('div');
    heart.classList.add('heart');
    heart.innerText = '❤️';
    
    heart.style.left = Math.random() * 100 + 'vw';
    heart.style.animationDuration = Math.random() * 3 + 3 + 's';
    heart.style.fontSize = Math.random() * 15 + 15 + 'px';
    
    container.appendChild(heart);
    setTimeout(() => { heart.remove(); }, 6000);
}
setInterval(createHeart, 300);
