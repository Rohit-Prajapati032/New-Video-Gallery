const API_KEY = "RSs5arrnUtsHiRZy6rq4vTTJStwGfP2MG9i4Hcx5ur7gR7h8Ubl29v4q";
const videoContainer = document.getElementById("videoContainer");
const searchInput = document.getElementById("searchInput");
const searchBtn = document.getElementById("searchBtn");
const modal = document.getElementById("videoModal");
const modalVideo = document.getElementById("modalVideo");
const closeModal = document.getElementById("closeModal");

// Fetch videos from Pexels API
async function fetchVideos(query = "nature") {
  videoContainer.innerHTML = "<p>Loading videos...</p>";
  try {
    const res = await fetch(`https://api.pexels.com/videos/search?query=${query}&per_page=30`, {
      headers: { Authorization: API_KEY }
    });
    const data = await res.json();
    displayVideos(data.videos);
  } catch (error) {
    console.error("Error:", error);
    videoContainer.innerHTML = "<p>⚠️ Error fetching videos. Try again later.</p>";
  }
}

// Display videos in grid
function displayVideos(videos) {
  videoContainer.innerHTML = "";
  videos.forEach(video => {
    const thumbnail = video.image;
    const videoUrl = video.video_files[0].link;
    const div = document.createElement("div");
    div.classList.add("video-card");
    div.innerHTML = `<img src="${thumbnail}" alt="Video Thumbnail">`;
    div.addEventListener("click", () => openModal(videoUrl));
    videoContainer.appendChild(div);
  });
}

// Open video modal
function openModal(videoUrl) {
  modal.style.display = "flex";
  modalVideo.src = videoUrl;
}

// Close modal
closeModal.addEventListener("click", () => {
  modal.style.display = "none";
  modalVideo.pause();
});

// Search button click
searchBtn.addEventListener("click", () => {
  const query = searchInput.value.trim();
  if (query) fetchVideos(query);
});

// Default videos
fetchVideos();
