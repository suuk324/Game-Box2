/**
 * GAME BOX - 本地存储管理
 * 管理收藏、历史记录、最高分等数据
 */
const Storage = {
  // 存储键名
  KEYS: {
    FAVORITES: 'gamebox_favorites',
    HISTORY: 'gamebox_history',
    SCORES: 'gamebox_scores',
    SETTINGS: 'gamebox_settings'
  },

  // 获取数据
  get(key) {
    try {
      const data = localStorage.getItem(key);
      return data ? JSON.parse(data) : null;
    } catch (e) {
      console.error('Storage get error:', e);
      return null;
    }
  },

  // 设置数据
  set(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
      return true;
    } catch (e) {
      console.error('Storage set error:', e);
      return false;
    }
  },

  // 移除数据
  remove(key) {
    try {
      localStorage.removeItem(key);
      return true;
    } catch (e) {
      console.error('Storage remove error:', e);
      return false;
    }
  },

  // ========== 收藏功能 ==========

  // 获取收藏列表
  getFavorites() {
    return this.get(this.KEYS.FAVORITES) || [];
  },

  // 添加收藏
  addFavorite(gameId) {
    const favorites = this.getFavorites();
    if (!favorites.includes(gameId)) {
      favorites.push(gameId);
      this.set(this.KEYS.FAVORITES, favorites);
    }
    return favorites;
  },

  // 移除收藏
  removeFavorite(gameId) {
    const favorites = this.getFavorites().filter(id => id !== gameId);
    this.set(this.KEYS.FAVORITES, favorites);
    return favorites;
  },

  // 检查是否已收藏
  isFavorite(gameId) {
    return this.getFavorites().includes(gameId);
  },

  // ========== 历史记录功能 ==========

  // 获取历史记录
  getHistory() {
    return this.get(this.KEYS.HISTORY) || [];
  },

  // 添加历史记录
  addToHistory(gameId) {
    let history = this.getHistory();
    // 移除重复项
    history = history.filter(id => id !== gameId);
    // 添加到最前面
    history.unshift(gameId);
    // 最多保留20条
    history = history.slice(0, 20);
    this.set(this.KEYS.HISTORY, history);
    return history;
  },

  // 清空历史记录
  clearHistory() {
    this.remove(this.KEYS.HISTORY);
  },

  // ========== 分数功能 ==========

  // 获取所有分数
  getAllScores() {
    return this.get(this.KEYS.SCORES) || {};
  },

  // 获取单个游戏的最高分
  getHighScore(gameId) {
    const scores = this.getAllScores();
    return scores[gameId] || 0;
  },

  // 更新最高分（仅当新分数更高时）
  updateHighScore(gameId, score) {
    const scores = this.getAllScores();
    if (!scores[gameId] || score > scores[gameId]) {
      scores[gameId] = score;
      this.set(this.KEYS.SCORES, scores);
      return true; // 新纪录
    }
    return false;
  },

  // 设置分数
  setScore(gameId, score) {
    const scores = this.getAllScores();
    scores[gameId] = score;
    this.set(this.KEYS.SCORES, scores);
  },

  // ========== 设置功能 ==========

  // 获取设置
  getSettings() {
    return this.get(this.KEYS.SETTINGS) || {
      sound: true,
      music: true,
      vibration: true,
      quality: 'high'
    };
  },

  // 更新设置
  updateSettings(newSettings) {
    const settings = this.getSettings();
    this.set(this.KEYS.SETTINGS, { ...settings, ...newSettings });
    return this.getSettings();
  }
};
