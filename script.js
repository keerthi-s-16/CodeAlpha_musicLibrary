const songs = [

  
  {
    title: "Kan Moodi Thirakumbothu",
    artist: "Devi Sri Prasad",
    src: "./songs/songs 1.mp3"
  },

  {
    title: "Nenjukkul Peidhidum",
    artist: "Harris Jayaraj",
    src: "./songs/songs 2.mp3"
  },


  {
    title: "Leo Theme",
    artist: "Anirudh",
    src: "./songs/songs 3.mp3"
  }

];

const audio = document.getElementById("audio");

const playBtn = document.getElementById("play");

const nextBtn = document.getElementById("next");

const prevBtn = document.getElementById("prev");

const progress = document.getElementById("progress");

const volume = document.getElementById("volume");

const title = document.getElementById("title");

const artist = document.getElementById("artist");

const currentTime = document.getElementById("currentTime");

const duration = document.getElementById("duration");

let songIndex = 0;

let isPlaying = false;

function loadSong(song){

  title.textContent = song.title;

  artist.textContent = song.artist;

  audio.src = song.src;
}

loadSong(songs[songIndex]);

playBtn.addEventListener("click", () => {

  if(isPlaying){

    audio.pause();

    playBtn.textContent = "▶";

  }

  else{

    audio.play();

    playBtn.textContent = "⏸";

  }

  isPlaying = !isPlaying;

});

nextBtn.addEventListener("click", () => {

  songIndex++;

  if(songIndex >= songs.length){

    songIndex = 0;
  }

  loadSong(songs[songIndex]);

  audio.play();

  playBtn.textContent = "⏸";

  isPlaying = true;

});

prevBtn.addEventListener("click", () => {

  songIndex--;

  if(songIndex < 0){

    songIndex = songs.length - 1;
  }

  loadSong(songs[songIndex]);

  audio.play();

  playBtn.textContent = "⏸";

  isPlaying = true;

});

audio.addEventListener("timeupdate", () => {

  progress.max = audio.duration;

  progress.value = audio.currentTime;

  let currentMinutes = Math.floor(audio.currentTime / 60);

  let currentSeconds = Math.floor(audio.currentTime % 60);

  if(currentSeconds < 10){

    currentSeconds = "0" + currentSeconds;
  }

  currentTime.textContent = currentMinutes + ":" + currentSeconds;

  let durationMinutes = Math.floor(audio.duration / 60);

  let durationSeconds = Math.floor(audio.duration % 60);

  if(durationSeconds < 10){

    durationSeconds = "0" + durationSeconds;
  }

  duration.textContent = durationMinutes + ":" + durationSeconds;

});

progress.addEventListener("input", () => {

  audio.currentTime = progress.value;

});

volume.addEventListener("input", () => {

  audio.volume = volume.value;

});

audio.addEventListener("ended", () => {

  songIndex++;

  if(songIndex >= songs.length){

    songIndex = 0;
  }

  loadSong(songs[songIndex]);

  audio.play();

});