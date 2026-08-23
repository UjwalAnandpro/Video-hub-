// Sample Initial Video Catalog (including local file #funnyexpression_1080p60.mp4)
const defaultVideos = [
  {
    id: "vid-1",
    title: "Epic Funny Expressions & Comedy Shorts #funnyexpression",
    category: "funny",
    url: "#funnyexpression_1080p60.mp4",
    thumbnail: "https://images.unsplash.com/photo-1534447677768-be436bb09401?w=800&auto=format&fit=crop&q=60",
    creator: "Ujwal Anand",
    views: "2.4M views",
    date: "3 days ago",
    duration: "0:24",
    likes: 14200,
    liked: false,
    description: "Hilarious moments and top funny expressions captured in 60fps HD! Don't forget to like and share with friends.",
    comments: [
      { author: "Alex", text: "Haha this expression is legendary! 😂" },
      { author: "Priya", text: "Watching on loop! Awesome video quality." }
    ]
  },
  {
    id: "vid-2",
    title: "Building Autonomous AI Agents with Python & LLMs in 2026",
    category: "tech",
    url: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4",
    thumbnail: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800&auto=format&fit=crop&q=60",
    creator: "TechLab Pro",
    views: "850K views",
    date: "1 week ago",
    duration: "9:56",
    likes: 38900,
    liked: false,
    description: "Deep dive into ReAct agents, dynamic tool execution, and vector memory retrieval architectures.",
    comments: [
      { author: "Rahul", text: "Best tech explanation so far. Very clear!" }
    ]
  },
  {
    id: "vid-3",
    title: "Relaxing 4K Nature Walk: Forest Stream & Peaceful Sunset",
    category: "nature",
    url: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4",
    thumbnail: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=800&auto=format&fit=crop&q=60",
    creator: "Earth Explorers",
    views: "1.2M views",
    date: "2 weeks ago",
    duration: "10:53",
    likes: 54100,
    liked: false,
    description: "Experience the tranquility of untouched nature in ultra-high resolution with natural ambient sound.",
    comments: []
  },
  {
    id: "vid-4",
    title: "C Programming Zero to Hero: Mastering Pointers and Memory",
    category: "tutorials",
    url: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4",
    thumbnail: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&auto=format&fit=crop&q=60",
    creator: "Systems Mastery",
    views: "420K views",
    date: "1 month ago",
    duration: "0:15",
    likes: 19800,
    liked: false,
    description: "Master memory allocation, void pointers, dynamic 2D grids, and custom memory leak tracking in C.",
    comments: []
  }
];

let videos = [...defaultVideos];
let currentVideo = null;
let currentCategory = 'all';

// DOM Elements
const videoGrid = document.getElementById('videoGrid');
const videoCountBadge = document.getElementById('videoCountBadge');
const playerView = document.getElementById('playerView');
const gridSection = document.getElementById('gridSection');
const mainVideoPlayer = document.getElementById('mainVideoPlayer');
const playPauseBtn = document.getElementById('playPauseBtn');
const progressContainer = document.getElementById('progressContainer');
const progressBar = document.getElementById('progressBar');
const timeDisplay = document.getElementById('timeDisplay');
const volumeSlider = document.getElementById('volumeSlider');
const muteBtn = document.getElementById('muteBtn');
const speedSelect = document.getElementById('speedSelect');
const pipBtn = document.getElementById('pipBtn');
const fullscreenBtn = document.getElementById('fullscreenBtn');
const forwardBtn = document.getElementById('forwardBtn');
const rewindBtn = document.getElementById('rewindBtn');
const closePlayerBtn = document.getElementById('closePlayerBtn');

// Video Metadata Elements
const currentVideoTitle = document.getElementById('currentVideoTitle');
const currentCreatorAvatar = document.getElementById('currentCreatorAvatar');
const currentCreatorName = document.getElementById('currentCreatorName');
const currentViews = document.getElementById('currentViews');
const currentDate = document.getElementById('currentDate');
const currentDescription = document.getElementById('currentDescription');
const likeBtn = document.getElementById('likeBtn');
const likeIcon = document.getElementById('likeIcon');
const likeCount = document.getElementById('likeCount');
const commentsCount = document.getElementById('commentsCount');
const commentsList = document.getElementById('commentsList');
const commentForm = document.getElementById('commentForm');
const upNextList = document.getElementById('upNextList');

// Modal Elements
const uploadModal = document.getElementById('uploadModal');
const uploadModalBtn = document.getElementById('uploadModalBtn');
const closeModalBtn = document.getElementById('closeModalBtn');
const cancelUploadBtn = document.getElementById('cancelUploadBtn');
const uploadForm = document.getElementById('uploadForm');
const searchInput = document.getElementById('searchInput');
const searchBtn = document.getElementById('searchBtn');
const categoryPills = document.getElementById('categoryPills');
const sideNavItems = document.querySelectorAll('.side-nav .nav-item');

// Initialize
document.addEventListener('DOMContentLoaded', () => {
  fetchVideos();
  setupEventListeners();
  setupCustomPlayer();
});

function fetchVideos() {
  // Try loading from local API or fallback to default
  fetch('/api/videos')
    .then(res => res.json())
    .then(data => {
      if (Array.isArray(data) && data.length > 0) {
        videos = data;
      }
      renderGrid();
    })
    .catch(() => {
      renderGrid();
    });
}

function renderGrid(filteredList = null) {
  const list = filteredList || getFilteredVideos();
  videoGrid.innerHTML = '';
  videoCountBadge.innerText = `${list.length} video${list.length === 1 ? '' : 's'}`;

  if (list.length === 0) {
    videoGrid.innerHTML = `
      <div style="grid-column: 1/-1; text-align: center; padding: 48px; color: var(--text-secondary);">
        <h3>No videos found</h3>
        <p>Try searching with another keyword or uploading a new video.</p>
      </div>
    `;
    return;
  }

  list.forEach(v => {
    const card = document.createElement('div');
    card.className = 'video-card';
    card.innerHTML = `
      <div class="thumbnail-box">
        <img class="thumbnail-img" src="${v.thumbnail}" alt="${v.title}" loading="lazy">
        <span class="duration-tag">${v.duration || 'HD'}</span>
      </div>
      <div class="card-info">
        <div class="creator-thumb">${v.creator.charAt(0)}</div>
        <div class="card-text">
          <h3 class="card-title">${v.title}</h3>
          <p class="card-creator">${v.creator}</p>
          <p class="card-meta">${v.views} • ${v.date}</p>
        </div>
      </div>
    `;
    card.addEventListener('click', () => openPlayer(v));
    videoGrid.appendChild(card);
  });
}

function getFilteredVideos() {
  let list = videos;
  if (currentCategory !== 'all') {
    list = list.filter(v => v.category === currentCategory);
  }
  const query = searchInput.value.trim().toLowerCase();
  if (query) {
    list = list.filter(v => 
      v.title.toLowerCase().includes(query) ||
      v.creator.toLowerCase().includes(query) ||
      (v.description && v.description.toLowerCase().includes(query))
    );
  }
  return list;
}

function openPlayer(video) {
  currentVideo = video;
  mainVideoPlayer.src = video.url;
  playerView.classList.remove('hidden');
  window.scrollTo({ top: 0, behavior: 'smooth' });

  // Update UI Meta
  currentVideoTitle.innerText = video.title;
  currentCreatorAvatar.innerText = video.creator.charAt(0);
  currentCreatorName.innerText = video.creator;
  currentViews.innerText = video.views;
  currentDate.innerText = video.date;
  currentDescription.innerText = video.description || "No description provided.";
  
  updateLikesUI();
  renderComments();
  renderUpNext();

  mainVideoPlayer.play().catch(() => {});
}

function updateLikesUI() {
  if (!currentVideo) return;
  likeCount.innerText = currentVideo.likes.toLocaleString();
  likeIcon.innerText = currentVideo.liked ? '❤️' : '👍';
}

function renderComments() {
  if (!currentVideo) return;
  const list = currentVideo.comments || [];
  commentsCount.innerText = list.length;
  commentsList.innerHTML = '';

  if (list.length === 0) {
    commentsList.innerHTML = `<p style="color: var(--text-secondary); font-size: 13px;">No comments yet. Be the first to comment!</p>`;
    return;
  }

  list.forEach(c => {
    const item = document.createElement('div');
    item.className = 'comment-item';
    item.innerHTML = `
      <span class="comment-avatar">@${c.author}:</span>
      <span class="comment-content">${c.text}</span>
    `;
    commentsList.appendChild(item);
  });
}

function renderUpNext() {
  upNextList.innerHTML = '';
  const others = videos.filter(v => v.id !== currentVideo.id);

  others.forEach(v => {
    const card = document.createElement('div');
    card.className = 'up-next-card';
    card.innerHTML = `
      <img class="up-next-thumb" src="${v.thumbnail}" alt="${v.title}">
      <div class="up-next-info">
        <h4>${v.title}</h4>
        <span>${v.creator}</span>
        <span>${v.views}</span>
      </div>
    `;
    card.addEventListener('click', () => openPlayer(v));
    upNextList.appendChild(card);
  });
}

function setupCustomPlayer() {
  playPauseBtn.addEventListener('click', togglePlay);
  mainVideoPlayer.addEventListener('click', togglePlay);

  mainVideoPlayer.addEventListener('play', () => { playPauseBtn.innerText = '⏸'; });
  mainVideoPlayer.addEventListener('pause', () => { playPauseBtn.innerText = '▶'; });

  mainVideoPlayer.addEventListener('timeupdate', () => {
    if (mainVideoPlayer.duration) {
      const pct = (mainVideoPlayer.currentTime / mainVideoPlayer.duration) * 100;
      progressBar.style.width = `${pct}%`;
      timeDisplay.innerText = `${formatTime(mainVideoPlayer.currentTime)} / ${formatTime(mainVideoPlayer.duration)}`;
    }
  });

  progressContainer.addEventListener('click', (e) => {
    const rect = progressContainer.getBoundingClientRect();
    const pos = (e.clientX - rect.left) / rect.width;
    mainVideoPlayer.currentTime = pos * mainVideoPlayer.duration;
  });

  volumeSlider.addEventListener('input', (e) => {
    mainVideoPlayer.volume = e.target.value;
    muteBtn.innerText = mainVideoPlayer.volume === 0 ? '🔇' : '🔊';
  });

  muteBtn.addEventListener('click', () => {
    mainVideoPlayer.muted = !mainVideoPlayer.muted;
    muteBtn.innerText = mainVideoPlayer.muted ? '🔇' : '🔊';
  });

  speedSelect.addEventListener('change', (e) => {
    mainVideoPlayer.playbackRate = parseFloat(e.target.value);
  });

  forwardBtn.addEventListener('click', () => { mainVideoPlayer.currentTime += 10; });
  rewindBtn.addEventListener('click', () => { mainVideoPlayer.currentTime -= 10; });

  pipBtn.addEventListener('click', async () => {
    if (document.pictureInPictureElement) {
      document.exitPictureInPicture();
    } else if (document.pictureInPictureEnabled) {
      mainVideoPlayer.requestPictureInPicture();
    }
  });

  fullscreenBtn.addEventListener('click', () => {
    const wrapper = mainVideoPlayer.parentElement;
    if (!document.fullscreenElement) {
      wrapper.requestFullscreen().catch(() => {});
    } else {
      document.exitFullscreen();
    }
  });

  closePlayerBtn.addEventListener('click', () => {
    mainVideoPlayer.pause();
    playerView.classList.add('hidden');
  });

  // Keyboard Shortcuts
  document.addEventListener('keydown', (e) => {
    if (['input', 'textarea', 'select'].includes(document.activeElement.tagName.toLowerCase())) return;
    if (e.code === 'Space' || e.key === 'k') {
      e.preventDefault();
      togglePlay();
    } else if (e.key === 'f') {
      fullscreenBtn.click();
    } else if (e.key === 'm') {
      muteBtn.click();
    } else if (e.key === 'ArrowRight') {
      mainVideoPlayer.currentTime += 5;
    } else if (e.key === 'ArrowLeft') {
      mainVideoPlayer.currentTime -= 5;
    }
  });
}

function togglePlay() {
  if (mainVideoPlayer.paused) {
    mainVideoPlayer.play();
  } else {
    mainVideoPlayer.pause();
  }
}

function formatTime(seconds) {
  const m = Math.floor(seconds / 60);
  const s = Math.floor(seconds % 60);
  return `${m}:${s < 10 ? '0' : ''}${s}`;
}

function setupEventListeners() {
  // Category Pills
  categoryPills.querySelectorAll('.pill').forEach(pill => {
    pill.addEventListener('click', () => {
      categoryPills.querySelectorAll('.pill').forEach(p => p.classList.remove('active'));
      pill.classList.add('active');
      currentCategory = pill.getAttribute('data-category');
      renderGrid();
    });
  });

  // Sidebar Nav Items
  sideNavItems.forEach(item => {
    item.addEventListener('click', (e) => {
      e.preventDefault();
      sideNavItems.forEach(i => i.classList.remove('active'));
      item.classList.add('active');
      const cat = item.getAttribute('data-category');
      if (cat) {
        currentCategory = cat;
        // sync pill
        categoryPills.querySelectorAll('.pill').forEach(p => {
          p.classList.toggle('active', p.getAttribute('data-category') === cat);
        });
        renderGrid();
      }
    });
  });

  // Search input
  searchInput.addEventListener('input', () => renderGrid());
  searchBtn.addEventListener('click', () => renderGrid());

  // Like Button
  likeBtn.addEventListener('click', () => {
    if (!currentVideo) return;
    currentVideo.liked = !currentVideo.liked;
    currentVideo.likes += currentVideo.liked ? 1 : -1;
    updateLikesUI();
  });

  // Add Comment
  commentForm.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!currentVideo) return;
    const author = document.getElementById('commentAuthor').value.trim();
    const text = document.getElementById('commentText').value.trim();
    if (author && text) {
      currentVideo.comments.unshift({ author, text });
      renderComments();
      commentForm.reset();
    }
  });

  // Upload Modal
  uploadModalBtn.addEventListener('click', () => uploadModal.classList.remove('hidden'));
  closeModalBtn.addEventListener('click', () => uploadModal.classList.add('hidden'));
  cancelUploadBtn.addEventListener('click', () => uploadModal.classList.add('hidden'));
  document.getElementById('modalBackdrop').addEventListener('click', () => uploadModal.classList.add('hidden'));

  uploadForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const newVid = {
      id: `vid-${Date.now()}`,
      title: document.getElementById('uploadTitle').value.trim(),
      category: document.getElementById('uploadCategory').value,
      url: document.getElementById('uploadUrl').value.trim(),
      thumbnail: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&auto=format&fit=crop&q=60",
      creator: "Ujwal Anand",
      views: "1 view",
      date: "Just now",
      duration: "HD",
      likes: 0,
      liked: false,
      description: document.getElementById('uploadDesc').value.trim(),
      comments: []
    };
    videos.unshift(newVid);
    renderGrid();
    uploadModal.classList.add('hidden');
    uploadForm.reset();
    openPlayer(newVid);
  });
}
