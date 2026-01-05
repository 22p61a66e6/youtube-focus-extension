function removeDistractions() {
  const related = document.getElementById("related");
  const comments = document.getElementById("comments");
  const homeFeed = document.querySelector("ytd-rich-grid-renderer");

  if (related) related.style.display = "none";
  if (comments) comments.style.display = "none";
  if (homeFeed) homeFeed.style.display = "none";
}

function restoreDistractions() {
  const related = document.getElementById("related");
  const comments = document.getElementById("comments");
  const homeFeed = document.querySelector("ytd-rich-grid-renderer");

  if (related) related.style.display = "";
  if (comments) comments.style.display = "";
  if (homeFeed) homeFeed.style.display = "";
}

chrome.storage.sync.get("focusMode", ({ focusMode }) => {
  if (focusMode) {
    removeDistractions();
    setInterval(removeDistractions, 2000);
  } else {
    restoreDistractions();
  }
})
function blockShorts() {
  // Home & search shorts
  document.querySelectorAll("ytd-rich-section-renderer").forEach(el => {
    if (el.innerText.includes("Shorts")) {
      el.style.display = "none";
    }
  });

  // Shorts shelf
  document.querySelectorAll("ytd-reel-shelf-renderer").forEach(el => {
    el.style.display = "none";
  });

  // Shorts video page
  if (window.location.pathname.startsWith("/shorts")) {
    window.location.replace("https://www.youtube.com");
  }
}