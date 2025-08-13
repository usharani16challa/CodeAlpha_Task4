const songs = [
  {
    title: "Yem Mayani",
    artist: "racharikam",
    src: "music/song1.mp3"
  },
  {
    title: "ishq sif aaya",
    artist: "uppena",
    src: "music/song2.mp3"
  },
  {
    title: "kani penchina",
    artist: "manam",
    src: "music/song3.mp3"
  }
];

let currentSong = 0;
let isPlaying = false;

const audio = document.getElementById("audio");
const playBtn = document.getElementById("play");
const prevBtn = document.getElementById("prev");
const nextBtn = document.getElementById("next");
const title = document.getElementById("title");
const artist = document.getElementById("artist");
const progress = document.getElementById("progress");
const progressBar = document.querySelector(".progress-bar");
const currentTimeEl = document.getElementById("current-time");
const durationEl = document.getElementById("duration");
const volume = document.getElementById("volume");
const playlistEl = document.getElementById("playlist");

function loadSong(song) {
  title.textContent = song.title;
  artist.textContent = song.artist;
  audio.src = song.src;
}

function playSong() {
  isPlaying = true;
  audio.play();
  playBtn.textContent = "⏸";
}

function pauseSong() {
  isPlaying = false;
  audio.pause();
  playBtn.textContent = "▶";
}

function togglePlay() {
  isPlaying ? pauseSong() : playSong();
}

function prevSong() {
  currentSong = (currentSong - 1 + songs.length) % songs.length;
  loadSong(songs[currentSong]);
  playSong();
}

function nextSong() {
  currentSong = (currentSong + 1) % songs.length;
  loadSong(songs[currentSong]);
  playSong();
}

function updateProgress(e) {
  const { duration, currentTime } = e.srcElement;
  const percent = (currentTime / duration) * 100;
  progress.style.width = `${percent}%`;

  currentTimeEl.textContent = formatTime(currentTime);
  durationEl.textContent = formatTime(duration);
}

function setProgress(e) {
  const width = progressBar.clientWidth;
  const clickX = e.offsetX;
  const duration = audio.duration;

  audio.currentTime = (clickX / width) * duration;
}

function formatTime(sec) {
  const minutes = Math.floor(sec / 60);
  const seconds = Math.floor(sec % 60);
  return `${minutes}:${seconds < 10 ? "0" : ""}${seconds}`;
}

function setVolume() {
  audio.volume = volume.value;
}

function buildPlaylist() {
  songs.forEach((song, index) => {
    const div = document.createElement("div");
    div.textContent = `${song.title} - ${song.artist}`;
    div.addEventListener("click", () => {
      currentSong = index;
      loadSong(songs[currentSong]);
      playSong();
    });
    playlistEl.appendChild(div);
  });
}

// Autoplay next song
audio.addEventListener("ended", nextSong);

// Event Listeners
playBtn.addEventListener("click", togglePlay);
prevBtn.addEventListener("click", prevSong);
nextBtn.addEventListener("click", nextSong);
audio.addEventListener("timeupdate", updateProgress);
progressBar.addEventListener("click", setProgress);
volume.addEventListener("input", setVolume);

// Init
loadSong(songs[currentSong]);
buildPlaylist();