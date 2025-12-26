let currentUser = JSON.parse(localStorage.getItem('artvista_user')) || null;
let currentRole = currentUser?.role || null;
// artworks comes from data.js, so do not redeclare with const/let twice
let artworks;

document.addEventListener('DOMContentLoaded', function () {
  loadArtworks();
});

function loadArtworks() {
  if (localStorage.getItem('artworks')) {
    artworks = JSON.parse(localStorage.getItem('artworks'));
  } else {
    artworks = window.artworks || [];
    localStorage.setItem('artworks', JSON.stringify(artworks));
  }
}

function saveArtworks() {
  localStorage.setItem('artworks', JSON.stringify(artworks));
}

function routeToRole(role) {
  const pages = {
    admin: 'admin.html',
    artist: 'artist.html',
    visitor: 'visitor.html',
    curator: 'curator.html'
  };
  if (pages[role]) {
    window.location.href = pages[role];
  }
}

function renderArtworks(containerSelector, filterFn = () => true) {
  const container = document.querySelector(containerSelector);
  if (!container) return;

  container.innerHTML = artworks
    .filter(filterFn)
    .map(art => `
      <div class="artwork-card" onclick="openTour(${art.id})">
        <div class="artwork-image">
          <img src="${art.image}" alt="${art.title}" loading="lazy">
        </div>
        <div class="artwork-info">
          <div class="artwork-title">${art.title}</div>
          <div style="color: var(--text-soft); margin-bottom: 0.5rem;">by ${art.artist}</div>
          <div style="font-size:1.25rem;font-weight:700;color:var(--accent);">${art.price}</div>
        </div>
      </div>
    `).join('');
}

function openTour(id) {
  const art = artworks.find(a => a.id === id);
  if (!art) return;
  localStorage.setItem('currentArtwork', JSON.stringify(art));
  window.location.href = 'tour.html';
}