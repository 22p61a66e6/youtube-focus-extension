const toggle = document.getElementById("toggle");
const statusText = document.getElementById("status");
const startTimer = document.getElementById("startTimer");
const minutesInput = document.getElementById("minutes");
const timerStatus = document.getElementById("timerStatus");

// Load focus mode
chrome.storage.sync.get(["focusMode", "remainingTime"], (data) => {
  toggle.checked = data.focusMode || false;
  statusText.textContent = data.focusMode ? "ON" : "OFF";

  if (data.remainingTime > 0) {
    updateCountdown(data.remainingTime);
  }
});

// Toggle focus mode manually
toggle.addEventListener("change", () => {
  const isOn = toggle.checked;
  chrome.storage.sync.set({ focusMode: isOn });
  statusText.textContent = isOn ? "ON" : "OFF";
});

// Start timer
startTimer.addEventListener("click", () => {
  const minutes = parseInt(minutesInput.value);
  if (!minutes || minutes <= 0) {
    timerStatus.textContent = "Enter valid minutes";
    return;
  }

  chrome.runtime.sendMessage({
    action: "startTimer",
    minutes
  });

  timerStatus.textContent = `Focus started`;
});

// Live countdown
function updateCountdown(seconds) {
  setInterval(() => {
    chrome.storage.sync.get("remainingTime", (data) => {
      if (data.remainingTime <= 0) {
        timerStatus.textContent = "Session ended";
        return;
      }

      const min = Math.floor(data.remainingTime / 60);
      const sec = data.remainingTime % 60;

      timerStatus.textContent =
        `${String(min).padStart(2, "0")}:${String(sec).padStart(2, "0")} ⏳`;
    });
  }, 1000);
}
