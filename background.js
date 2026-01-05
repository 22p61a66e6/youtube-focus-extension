let timerInterval = null;

chrome.runtime.onMessage.addListener((message) => {
  if (message.action === "startTimer") {
    let remainingTime = message.minutes * 60;

    chrome.storage.sync.set({
      focusMode: true,
      remainingTime: remainingTime
    });

    if (timerInterval) clearInterval(timerInterval);

    timerInterval = setInterval(() => {
      remainingTime--;

      chrome.storage.sync.set({ remainingTime });

      if (remainingTime <= 0) {
        clearInterval(timerInterval);
        chrome.storage.sync.set({
          focusMode: false,
          remainingTime: 0
        });

        chrome.notifications.create({
          type: "basic",
          iconUrl: "icon.png",
          title: "Focus Mode",
          message: "Focus session completed!"
        });
      }
    }, 1000);
  }
});
