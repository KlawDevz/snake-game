class SnakeLeaderboard {
  constructor() {
    this.statusEl = document.getElementById('leaderboard-status');
    this.listEl = document.getElementById('leaderboard-list');
    this.localKey = 'snakeLocalTop10';

    this.status('Mode local ✅ (sans base de données)');
    this.renderLocal();
  }

  status(message) {
    if (this.statusEl) this.statusEl.textContent = message;
  }

  sanitizeName(name) {
    const value = (name || 'Player').trim().slice(0, 24);
    return value || 'Player';
  }

  getLocalScores() {
    try {
      return JSON.parse(localStorage.getItem(this.localKey) || '[]');
    } catch {
      return [];
    }
  }

  setLocalScores(scores) {
    localStorage.setItem(this.localKey, JSON.stringify(scores));
  }

  addLocal(score, player = 'Player') {
    const scores = this.getLocalScores();
    scores.push({ player: this.sanitizeName(player), score, created_at: new Date().toISOString() });
    scores.sort((a, b) => b.score - a.score);
    this.setLocalScores(scores.slice(0, 10));
    this.renderLocal();
  }

  render(items) {
    if (!this.listEl) return;
    this.listEl.innerHTML = '';

    if (!items || !items.length) {
      const li = document.createElement('li');
      li.textContent = 'Aucun score pour l’instant';
      this.listEl.appendChild(li);
      return;
    }

    items.forEach((item, idx) => {
      const li = document.createElement('li');
      li.innerHTML = `<span>#${idx + 1} ${item.player || 'Player'}</span><strong>${item.score}</strong>`;
      this.listEl.appendChild(li);
    });
  }

  renderLocal() {
    this.render(this.getLocalScores());
  }

  submit(score, player = 'Player') {
    if (!Number.isFinite(score) || score <= 0) return;
    this.addLocal(score, player);
  }
}

window.snakeLeaderboard = new SnakeLeaderboard();
