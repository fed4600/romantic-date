// ======================================
// Текст приглашения
// ======================================

const text =
`Я очень хочу провести
с тобой один особенный вечер.

Просто гулять.
Разговаривать обо всём.
Смеяться.

И создать ещё одно
красивое воспоминание.

Ты согласишься
пойти со мной на свидание?`;

const typewriter = document.getElementById("typewriter");

let index = 0;

function printText() {

    if (index < text.length) {

        typewriter.innerHTML +=
            text.charAt(index) === "\n"
                ? "<br>"
                : text.charAt(index);

        index++;

        setTimeout(printText, 35);

    }

}

window.onload = () => {

    printText();

};

// ================================
// Открытие экрана после "Да"
// ================================

const yesBtn = document.getElementById("yesBtn");
const success = document.getElementById("success");

const meetingDate = document.getElementById("meetingDate");
const meetingTime = document.getElementById("meetingTime");
const meetingPlace = document.getElementById("meetingPlace");
const successTitle = document.getElementById("successTitle");
const successText = document.getElementById("successText");
const music = document.getElementById("music");
const petalsCanvas = document.getElementById("petals");
const musicButton = document.getElementById("musicButton");

let playing = false;


yesBtn.addEventListener("click", () => {

    document.querySelector(".invite-card").style.animation =
        "cardHide .6s ease forwards";

// Запускаем музыку
	music.play().catch(error => {
    console.log("Музыка не запущена:", error);
});

	playing = true;

	musicButton.innerHTML = "🔊";
	petalsCanvas.classList.add("celebration");
	startCelebration();

    setTimeout(()=>{

        success.classList.add("active");
		successTitle.textContent = SUCCESS_TITLE;
		successText.textContent = SUCCESS_TEXT;
		document.querySelector(".invite-card").style.display = "none";

    },600);

    // Данные встречи
	meetingDate.textContent = DATE;
	meetingTime.textContent = TIME;
	meetingPlace.textContent = PLACE;

	setTimeout(() => {
		meetingDate.textContent = "1 августа ❤️";
	}, 700);

		setTimeout(() => {
    meetingTime.textContent = "21:00";	
	}, 1300);		

	setTimeout(() => {
    meetingPlace.textContent = "Ресторан✨";
	}, 1900);


});

// ======================================
// Кнопка "Подумать"
// ======================================

const thinkBtn = document.getElementById("thinkBtn");	
thinkBtn.onclick = () => {

    alert(
`Я понимаю ❤️

Я буду ждать твоего ответа,
сколько потребуется 😊`
    );

};

// ======================================
// Музыка
// ======================================

musicButton.onclick = () => {

    if (!playing) {

        music.play();

        musicButton.innerHTML = "🔊";

    } else {

        music.pause();

        musicButton.innerHTML = "🎵";

    }

    playing = !playing;

};

function fadeOutMusic(){

    let volume = music.volume;

    const fade = setInterval(()=>{

        volume -= 0.05;

        if(volume <= 0){

            music.pause();

            music.volume = 1;

            clearInterval(fade);

            return;

        }

        music.volume = volume;

    },150);

}