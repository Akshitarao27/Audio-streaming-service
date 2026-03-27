const audio = document.getElementById("audioPlayer");
const playBtn = document.getElementById("playBtn");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");
const progressBar = document.getElementById("progressBar");
const volume = document.getElementById("volume");

const title = document.getElementById("songTitle");
const artist = document.getElementById("songArtist");
const albumImg = document.getElementById("albumImg");

const cards = document.querySelectorAll(".card");
const currentTime = document.getElementById("currentTime");
const totalTime = document.getElementById("totalTime");
let songs = [];
let currentIndex = 0;
let isPlaying = false;


cards.forEach((card, index) => {
    songs.push({
        src: card.dataset.song,
        title: card.dataset.title,
        artist: card.dataset.artist,
        img: card.querySelector("img").src
    });

    card.addEventListener("click", () => {
        currentIndex = index;
        loadSong(currentIndex);
        playSong();
    });
});


function loadSong(index) {
    audio.src = songs[index].src;
    title.innerText = songs[index].title;
    artist.innerText = songs[index].artist;
    albumImg.src = songs[index].img;
}

function playSong() {
    audio.play();
    isPlaying = true;
    playBtn.classList.remove("fa-play");
    playBtn.classList.add("fa-pause");
}

function pauseSong() {
    audio.pause();
    isPlaying = false;
    playBtn.classList.remove("fa-pause");
    playBtn.classList.add("fa-play");
}


playBtn.addEventListener("click", () => {
    if (isPlaying) pauseSong();
    else playSong();
});


nextBtn.addEventListener("click", () => {
    currentIndex = (currentIndex + 1) % songs.length;
    loadSong(currentIndex);
    playSong();
});


prevBtn.addEventListener("click", () => {
    currentIndex = (currentIndex - 1 + songs.length) % songs.length;
    loadSong(currentIndex);
    playSong();
});
audio.addEventListener("timeupdate", () => {
    if (isNaN(audio.duration)) return;

    let progress = (audio.currentTime / audio.duration) * 100;

    progressBar.value = progress;

    
    progressBar.style.setProperty('--progress', progress + '%');

   
    currentTime.innerText = formatTime(audio.currentTime);
});

audio.addEventListener("loadedmetadata", () => {
    totalTime.innerText = formatTime(audio.duration);
});


progressBar.addEventListener("input", () => {
    audio.currentTime = (progressBar.value / 100) * audio.duration;
});


volume.addEventListener("input", () => {
    audio.volume = volume.value;
});


function formatTime(time) {
    if (isNaN(time)) return "00:00";
    let min = Math.floor(time / 60);
    let sec = Math.floor(time % 60);
    if (sec < 10) sec = "0" + sec;
    return `${min}:${sec}`;
}


audio.addEventListener("ended", () => {
    nextBtn.click();
});
loadSong(0);
const likeBtn = document.getElementById("likeBtn");

likeBtn.addEventListener("click", () => {
    likeBtn.classList.toggle("fa-solid");
    likeBtn.classList.toggle("fa-regular");
});