
const clips = [
  "assets/videos/01-mountains.mp4",
  "assets/videos/02-lake.mp4",
  "assets/videos/03-forest.mp4",
  "assets/videos/04-summit.mp4"
];

const videoA = document.getElementById("shotA");
const videoB = document.getElementById("shotB");
const progress = document.getElementById("progressBar");
const counter = document.getElementById("shotCounter");
const muteButton = document.getElementById("muteButton");
const muteLabel = document.getElementById("muteLabel");

const FADE_DURATION = 1800;
const FADE_BEFORE_END = 2;

let currentIndex = 0;
let front = videoA;
let back = videoB;
let switching = false;
let soundEnabled = false;
let transitionTimer;

function loadClip(video, index) {
  video.pause();
  video.src = clips[index];
  video.load();
}

function updateCounter() {
  counter.textContent =
    `SEQUENCE ${String(currentIndex + 1).padStart(2, "0")} — ${String(clips.length).padStart(2, "0")}`;
}

function startSequence() {
  videoA.muted = true;
  videoB.muted = true;

  videoA.playsInline = true;
  videoB.playsInline = true;

  videoA.preload = "auto";
  videoB.preload = "auto";

  loadClip(front, currentIndex);
  loadClip(back, (currentIndex + 1) % clips.length);

  front.classList.add("active");

  front.play().catch(() => {
    console.log("Press play or refresh if autoplay is blocked.");
  });

  updateCounter();
}

function crossfade() {
  if (switching || clips.length < 2) return;

  switching = true;

  const nextIndex = (currentIndex + 1) % clips.length;

  back.currentTime = 0;
  back.muted = !soundEnabled;

  back.play().then(() => {
    back.classList.add("active");
    front.classList.remove("active");

    const oldFront = front;
    front = back;
    back = oldFront;

    currentIndex = nextIndex;
    updateCounter();

    progress.style.width = "0%";

    clearTimeout(transitionTimer);

    transitionTimer = setTimeout(() => {
      back.pause();
      loadClip(back, (currentIndex + 1) % clips.length);
      switching = false;
    }, FADE_DURATION);

  }).catch(() => {
    switching = false;
    console.error("The next video could not be played.");
  });
}

// Monitor whichever video is currently visible.
[videoA, videoB].forEach(video => {
  video.addEventListener("timeupdate", () => {
    if (video !== front || switching) return;

    if (!video.duration || !Number.isFinite(video.duration)) return;

    const percentage = (video.currentTime / video.duration) * 100;
    progress.style.width = `${percentage}%`;

    const remaining = video.duration - video.currentTime;

    if (remaining <= FADE_BEFORE_END) {
      crossfade();
    }
  });

  video.addEventListener("ended", () => {
    if (video === front) crossfade();
  });

  video.addEventListener("error", () => {
    console.error("Could not load video:", video.src);
  });
});

// Sound control.
muteButton.addEventListener("click", () => {
  soundEnabled = !soundEnabled;

  front.muted = !soundEnabled;
  back.muted = !soundEnabled;

  muteButton.setAttribute("aria-pressed", String(soundEnabled));
  muteLabel.textContent = soundEnabled ? "SOUND ON" : "SOUND OFF";
});

startSequence();
