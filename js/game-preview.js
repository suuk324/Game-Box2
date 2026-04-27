/**
 * GAME BOX - 游戏预览控制器
 * 处理游戏卡片的hover预览动图功能
 */
const GamePreview = {
  // 当前预览的元素
  currentPreview: null,
  previewTimer: null,
  isHovering: false,

  /**
   * 初始化预览系统
   * @param {string} containerSelector - 容器选择器
   */
  init(containerSelector = '#games-grid') {
    const container = document.querySelector(containerSelector);
    if (!container) return;

    // 使用事件委托
    container.addEventListener('mouseenter', (e) => this._handleMouseEnter(e), { passive: true });
    container.addEventListener('mouseleave', (e) => this._handleMouseLeave(e), { passive: true });
  },

  /**
   * 处理鼠标进入
   */
  _handleMouseEnter(e) {
    const card = e.target.closest('[data-game-preview]');
    if (!card) return;

    const previewUrl = card.dataset.gamePreview;
    if (!previewUrl) return;

    this.isHovering = true;
    const img = card.querySelector('img');
    if (!img || img.dataset.prevewing === 'true') return;

    // 延迟加载预览，避免快速滑过也触发
    this.previewTimer = setTimeout(() => {
      if (!this.isHovering) return;
      this._playPreview(img, previewUrl);
    }, 300);
  },

  /**
   * 处理鼠标离开
   */
  _handleMouseLeave(e) {
    const card = e.target.closest('[data-game-preview]');
    if (!card) return;

    this.isHovering = false;
    if (this.previewTimer) {
      clearTimeout(this.previewTimer);
      this.previewTimer = null;
    }

    const img = card.querySelector('img');
    if (!img) return;

    // 恢复缩略图
    this._stopPreview(img);
  },

  /**
   * 播放预览动图
   */
  _playPreview(img, previewUrl) {
    if (!img) return;

    // 保存原缩略图
    img.dataset.originalSrc = img.src;
    img.dataset.prevewing = 'true';

    // 预加载预览图
    const preloadImg = new Image();
    preloadImg.onload = () => {
      if (!this.isHovering) return;
      
      img.style.transition = 'opacity 0.3s ease';
      img.style.opacity = '0';
      
      setTimeout(() => {
        img.src = previewUrl;
        img.classList.add('preview-active');
        img.style.opacity = '1';
      }, 300);
    };
    preloadImg.onerror = () => {
      img.dataset.prevewing = 'false';
    };
    preloadImg.src = previewUrl;
  },

  /**
   * 停止预览，恢复缩略图
   */
  _stopPreview(img) {
    if (!img || img.dataset.prevewing !== 'true') return;

    const originalSrc = img.dataset.originalSrc;
    if (!originalSrc) return;

    img.style.transition = 'opacity 0.3s ease';
    img.style.opacity = '0';

    setTimeout(() => {
      img.src = originalSrc;
      img.classList.remove('preview-active');
      img.style.opacity = '1';
      img.dataset.prevewing = 'false';
    }, 300);
  },

  /**
   * 为单个卡片启用预览（备用方法）
   */
  enableForCard(card) {
    const previewUrl = card.dataset.gamePreview;
    if (!previewUrl) return;

    const img = card.querySelector('img');
    if (!img) return;

    card.addEventListener('mouseenter', () => {
      if (this.previewTimer) clearTimeout(this.previewTimer);
      this.previewTimer = setTimeout(() => this._playPreview(img, previewUrl), 300);
    });

    card.addEventListener('mouseleave', () => {
      this.isHovering = false;
      if (this.previewTimer) {
        clearTimeout(this.previewTimer);
        this.previewTimer = null;
      }
      this._stopPreview(img);
    });
  }
};
