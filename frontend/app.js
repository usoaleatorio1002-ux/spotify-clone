// API Configuration
const API_BASE_URL = 'http://localhost:3000';
let authToken = localStorage.getItem('token');
let currentUser = localStorage.getItem('user') ? JSON.parse(localStorage.getItem('user')) : null;

// DOM Elements
const authSection = document.getElementById('authSection');
const appSection = document.getElementById('appSection');
const loginForm = document.getElementById('loginForm');
const registerForm = document.getElementById('registerForm');
const profileLink = document.getElementById('profileLink');
const logoutBtn = document.getElementById('logoutBtn');
const tabBtns = document.querySelectorAll('.tab-btn');
const postBtn = document.getElementById('postBtn');
const postContent = document.getElementById('postContent');
const audioList = document.getElementById('audioList');
const feedList = document.getElementById('feedList');
const likedList = document.getElementById('likedList');

// Initialize
document.addEventListener('DOMContentLoaded', () => {
  if (authToken && currentUser) {
    showApp();
    loadFeed();
    loadAudios();
  } else {
    showAuth();
  }

  setupEventListeners();
});

// Event Listeners
function setupEventListeners() {
  // Auth tabs
  tabBtns.forEach((btn) => {
    btn.addEventListener('click', (e) => {
      if (e.target.closest('.auth-tabs')) {
        handleAuthTab(e.target);
      } else {
        handleSectionTab(e.target);
      }
    });
  });

  // Auth forms
  loginForm.addEventListener('submit', handleLogin);
  registerForm.addEventListener('submit', handleRegister);

  // Post
  if (postBtn) {
    postBtn.addEventListener('click', handleCreatePost);
  }

  // Logout
  if (logoutBtn) {
    logoutBtn.addEventListener('click', handleLogout);
  }

  // Filter buttons
  document.querySelectorAll('.filter-btn').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      document.querySelectorAll('.filter-btn').forEach((b) => b.classList.remove('active'));
      e.target.classList.add('active');
      loadAudios(e.target.dataset.type);
    });
  });
}

function handleAuthTab(btn) {
  if (!btn.classList.contains('tab-btn')) return;

  document.querySelectorAll('.tab-btn').forEach((b) => b.classList.remove('active'));
  btn.classList.add('active');

  const tab = btn.dataset.tab;
  document.querySelectorAll('.auth-form').forEach((form) => form.classList.remove('active'));
  document.getElementById(`${tab}Form`).classList.add('active');
}

function handleSectionTab(btn) {
  if (!btn.classList.contains('tab-btn') || !btn.dataset.section) return;

  document.querySelectorAll('.tabs .tab-btn').forEach((b) => b.classList.remove('active'));
  btn.classList.add('active');

  document.querySelectorAll('.section').forEach((section) => section.classList.remove('active'));
  document.getElementById(`${btn.dataset.section}Section`).classList.add('active');
}

// Auth Functions
async function handleLogin(e) {
  e.preventDefault();

  const email = document.getElementById('loginEmail').value;
  const password = document.getElementById('loginPassword').value;

  try {
    const response = await fetch(`${API_BASE_URL}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password }),
    });

    const data = await response.json();

    if (response.ok) {
      authToken = data.token;
      currentUser = data.user;
      localStorage.setItem('token', authToken);
      localStorage.setItem('user', JSON.stringify(currentUser));
      showApp();
      loadFeed();
      loadAudios();
    } else {
      alert(data.error || 'Erro ao fazer login');
    }
  } catch (error) {
    console.error('Login error:', error);
    alert('Erro ao fazer login. Tente novamente.');
  }
}

async function handleRegister(e) {
  e.preventDefault();

  const username = document.getElementById('registerUsername').value;
  const email = document.getElementById('registerEmail').value;
  const password = document.getElementById('registerPassword').value;

  try {
    const response = await fetch(`${API_BASE_URL}/auth/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, email, password }),
    });

    const data = await response.json();

    if (response.ok) {
      authToken = data.token;
      currentUser = data.user;
      localStorage.setItem('token', authToken);
      localStorage.setItem('user', JSON.stringify(currentUser));
      showApp();
      loadFeed();
      loadAudios();
    } else {
      alert(data.error || 'Erro ao cadastrar');
    }
  } catch (error) {
    console.error('Register error:', error);
    alert('Erro ao cadastrar. Tente novamente.');
  }
}

function handleLogout() {
  authToken = null;
  currentUser = null;
  localStorage.removeItem('token');
  localStorage.removeItem('user');
  showAuth();
}

// UI Functions
function showAuth() {
  authSection.style.display = 'flex';
  appSection.style.display = 'none';
}

function showApp() {
  authSection.style.display = 'none';
  appSection.style.display = 'flex';
}

// Feed Functions
async function loadFeed() {
  try {
    const response = await fetch(`${API_BASE_URL}/posts/feed?skip=0&take=20`);
    const posts = await response.json();

    feedList.innerHTML = posts
      .map(
        (post) => `
      <div class="post">
        <div class="post-header">
          <div class="post-avatar"></div>
          <div class="post-user-info">
            <div class="post-username">${post.user.username}</div>
            <div class="post-date">${new Date(post.createdAt).toLocaleDateString()}</div>
          </div>
        </div>
        <div class="post-content">${post.content}</div>
        <div class="post-actions">
          <button class="post-action-btn" onclick="handleLikePost('${post.id}')">❤️ ${post._count.likes}</button>
          <button class="post-action-btn">💬 ${post._count.comments}</button>
        </div>
      </div>
    `
      )
      .join('');
  } catch (error) {
    console.error('Error loading feed:', error);
  }
}

async function handleCreatePost() {
  if (!postContent.value.trim()) {
    alert('Escreva algo para postar!');
    return;
  }

  try {
    const response = await fetch(`${API_BASE_URL}/posts`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${authToken}`,
      },
      body: JSON.stringify({ content: postContent.value }),
    });

    if (response.ok) {
      postContent.value = '';
      loadFeed();
    } else {
      alert('Erro ao criar post');
    }
  } catch (error) {
    console.error('Error creating post:', error);
    alert('Erro ao criar post. Tente novamente.');
  }
}

async function handleLikePost(postId) {
  try {
    const response = await fetch(`${API_BASE_URL}/posts/${postId}/like`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${authToken}`,
      },
    });

    if (response.ok) {
      loadFeed();
    }
  } catch (error) {
    console.error('Error liking post:', error);
  }
}

// Audio Functions
async function loadAudios(type = 'all') {
  try {
    let url = `${API_BASE_URL}/audio`;

    if (type && type !== 'all') {
      url = `${API_BASE_URL}/audio/type/${type}`;
    }

    const response = await fetch(`${url}?skip=0&take=20`);
    const audios = await response.json();

    audioList.innerHTML = audios
      .map(
        (audio) => `
      <div class="audio-card">
        <div class="audio-cover" style="background: linear-gradient(135deg, #1db954, #1ed760);">
          🎵
        </div>
        <div class="audio-title">${audio.title}</div>
        <div class="audio-artist">${audio.artist}</div>
        <div class="audio-actions">
          <button onclick="handlePlayAudio('${audio.id}', '${audio.title}', '${audio.artist}')">▶ Play</button>
          <button onclick="handleLikeAudio('${audio.id}')">❤️</button>
        </div>
      </div>
    `
      )
      .join('');
  } catch (error) {
    console.error('Error loading audios:', error);
  }
}

function handlePlayAudio(audioId, title, artist) {
  const trackTitle = document.querySelector('.track-title');
  const trackArtist = document.querySelector('.track-artist');
  const playBtn = document.querySelector('.play-btn');

  trackTitle.textContent = title;
  trackArtist.textContent = artist;
  playBtn.textContent = '⏸';
}

async function handleLikeAudio(audioId) {
  try {
    const response = await fetch(`${API_BASE_URL}/audio/${audioId}/like`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${authToken}`,
      },
    });

    if (response.ok) {
      alert('Adicionado aos favoritos!');
    }
  } catch (error) {
    console.error('Error liking audio:', error);
  }
}