let SongName = document.getElementById("currentSongName")
let gif = document.querySelector("#musicAnimation");
let currentTime = document.querySelector(".currentTime");
let totalDuration = document.querySelector(".durationTime");

let songTitle = [
    "Love Me Like You Do",
    "7 Rings",
    "Gangsta",
    "Baby",
    "Women"
];

let songs = [
    "Lady Jane_7 Rings.wav",
    "Lady Jane_baby.wav",
    "Lady Jane_Gangsta.wav",
    "Lady Jane_love me like you Do.wav",
    "Lady Jane_Women.wav"
];

let currentsongsIndex = 0;

let audio = new Audio(songs[currentsongsIndex]);


let pauseButton = document.querySelector("#Pause")


pauseButton.addEventListener("click", () => {
    console.log("music start playing")
    if (audio.paused) {
        audio.play();
        button.classList.remove("fa-circle-play")
        button.classList.add("fa-circle-pause")
    }
    else {
        audio.pause();
        button.classList.remove("fa-circle-pause")
        button.classList.add("fa-circle-play")
    }
})

let forwardButton = document.querySelector("#forward");

forwardButton.addEventListener("click", () => {
    console.log("play next song")
    if (currentsongsIndex === songs.length - 1) {
        currentsongsIndex = 0;
    }
    else {
        currentsongsIndex++;
    }
    audio.src = songs[currentsongsIndex];
    SongName.innerText = songTitle[currentsongsIndex];

    audio.play();

})


let previousButton = document.querySelector("#Previous");

previousButton.addEventListener("click", () => {
    console.log("play previous song");
    if (currentsongsIndex === 0) {
        currentsongsIndex = songs.length - 1
    }
    else {
        currentsongsIndex--;
    }

    audio.src = songs[currentsongsIndex];
    SongName.innerText = songTitle[currentsongsIndex];
    audio.play();
})

let progressBar = document.querySelector(".progress-bar input");

audio.addEventListener("timeupdate", () => {
    let progress = (audio.currentTime / audio.duration) * 100;
    progressBar.value = progress;
});


progressBar.addEventListener("input", () => {
    audio.currentTime = (progressBar.value / 100) * audio.duration;
});

let playButton = document.querySelectorAll(".fa-circle-play");

playButton.forEach((button, index) => {
    button.addEventListener("click", () => {
        console.log("muisc start");


        if (currentsongsIndex === index) {

            SongName.innerText = songTitle[currentsongsIndex];
            if (audio.paused) {
                audio.play();
                button.classList.remove("fa-circle-play");
                button.classList.add("fa-circle-pause");

            }
            else {
                audio.pause();
                button.classList.remove("fa-circle-pause");
                button.classList.add("fa-circle-play");

            }

        }
        else {
            playButton.forEach((btn) => {
                btn.classList.remove("fa-circle-pause");
                btn.classList.add("fa-circle-play");


            })
            currentsongsIndex = index;
            audio.src = songs[currentsongsIndex];
            SongName.innerText = songTitle[currentsongsIndex];
            audio.play();
            // button.className="fa-regular fa-circle-pause"
            button.classList.remove("fa-circle-play");
            button.classList.add("fa-circle-pause");

        }
    })
})

audio.addEventListener("play", () => {
    gif.play();
});

audio.addEventListener("pause", () => {
    gif.pause();
});

function formatTime(time) {
    let min = Math.floor(time / 60);
    // Math.floor remove decimal 1.36 =1 min 
    // time=83/60=1.38 min
    // converting seconds to minute
    let sec = Math.floor(time % 60);
    // convertin bacha hua time % sign of remainder used for this 23sec 

    if (sec < 10) {
        sec = "0" + sec;
        // agar time 10 sec se kam ho toh usme 0 add kardo example 5 sec= 05 sec 
    }

    return min + ":" + sec;
    // plus kar do min+:+sec example 1:23
}


audio.addEventListener("timeupdate", () => {

    currentTime.innerText = formatTime(audio.currentTime);
    totalDuration.innerText = formatTime(audio.duration);

});

