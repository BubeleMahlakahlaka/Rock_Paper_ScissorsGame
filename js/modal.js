// Selecting DOM Elements references
const openBtn = document.getElementById("openOptionsBtn");
const closeBtn = document.getElementById("closeOptionsBtn");
const saveBtn = document.getElementById("saveOptionsBtn");
const modalOverlay = document.getElementById("optionsModal");

// Settings Input Node Elements reference
const soundFxCheckbox = document.getElementById("soundFx");
const volumeSlider = document.getElementById("volumeSlider");

// Toggle State Show Visibility Helper functions
function openModal() {
  modalOverlay.classList.add("active");
}

function closeModal() {
  modalOverlay.classList.remove("active");
}

// Logic Function to Extract and Apply Options
function saveSettings() {
  const gameSettings = {
    volume: volumeSlider.value,
    sound: soundFxCheckbox.checked,
  };

  if (gameSettings.sound === false) {
    console.log("soundFx=off");
  }

  console.log("Game options saved securely:", gameSettings);

  // Closer handling trigger utility path execution
  closeModal();
}

// Interaction Event Listeners attachment pipelines
openBtn.addEventListener("click", openModal);
closeBtn.addEventListener("click", closeModal);
saveBtn.addEventListener("click", saveSettings);

// Global window event click tracker to capture exterior modal bounds targets clicks
window.addEventListener("click", (event) => {
  if (event.target === modalOverlay) {
    closeModal();
  }
});
