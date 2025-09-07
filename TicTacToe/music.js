const musicToggle = document.getElementById("music-toggle");
const volumeSlider = document.getElementById("volume-slider");

let isMuted = false;
 
musicToggle.addEventListener("click", () => {
  isMuted = !isMuted;
  if (isMuted) {
    bgMusic.pause();
    musicToggle.textContent = "🔇";
  } else {
    bgMusic.play().catch(() => {
      console.log("Waiting for user interaction to resume background music...");
    });
    musicToggle.textContent = "🔊";
  }
});

volumeSlider.addEventListener("input", (e) => {
  let vol = e.target.value;
  bgMusic.volume = vol;
  winMusic.volume = Math.min(1, vol*1.2); 
  clickSound.volume = Math.min(1, vol*1.2);
});
