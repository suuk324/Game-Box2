/**
 * GAME BOX - 游戏加载器
 * 提供加载进度条、模拟加载等功能
 */
const GameLoader = {
  // 配置
  config: {
    minDuration: 800,      // 最小加载时间(ms)，避免进度条闪烁
    progressSteps: [0, 15, 35, 55, 75, 90, 100],  // 进度节点
    stepDuration: 150      // 每个进度节点间隔
  },

  // 状态
  state: {
    isLoading: false,
    currentProgress: 0,
    startTime: 0,
    animationId: null
  },

  /**
   * 显示加载进度条
   * @param {HTMLElement} container - 容器元素
   * @returns {object} 控制器
   */
  show(container) {
    this.state.isLoading = true;
    this.state.startTime = Date.now();
    
    // 创建加载UI
    const loaderEl = document.createElement('div');
    loaderEl.id = 'game-loader';
    loaderEl.className = 'absolute inset-0 flex flex-col items-center justify-center bg-surface-dim/95 backdrop-blur-md z-30 transition-opacity duration-300';
    loaderEl.innerHTML = this._getLoaderTemplate();
    container.appendChild(loaderEl);

    // 开始进度动画
    this._animateProgress();

    return {
      setProgress: (p) => this._setProgress(p),
      complete: () => this._complete(),
      error: (msg) => this._showError(msg),
      hide: () => this._hide()
    };
  },

  /**
   * 获取加载器模板
   */
  _getLoaderTemplate() {
    return `
      <div class="flex flex-col items-center gap-6 w-full max-w-xs px-8">
        <div class="text-center">
          <span class="text-4xl font-black italic text-primary-container neon-text-glow">GAME BOX</span>
        </div>
        
        <!-- 进度条容器 -->
        <div class="w-full">
          <!-- 进度百分比 -->
          <div class="flex justify-between items-center mb-2">
            <span class="text-sm font-label-bold text-on-surface-variant uppercase tracking-wider">Loading</span>
            <span id="loader-percent" class="text-sm font-label-bold text-primary-container">0%</span>
          </div>
          
          <!-- 进度条轨道 -->
          <div class="h-2 bg-surface-container-high rounded-full overflow-hidden shadow-inner">
            <!-- 进度条填充 -->
            <div id="loader-progress" class="h-full bg-gradient-to-r from-primary-container via-primary to-primary-fixed-dim rounded-full transition-all duration-200 ease-out relative" style="width: 0%">
              <!-- 发光效果 -->
              <div class="absolute right-0 top-0 bottom-0 w-8 bg-gradient-to-r from-transparent to-white/50 blur-sm"></div>
            </div>
          </div>
          
          <!-- 加载状态文字 -->
          <div id="loader-status" class="mt-3 text-center">
            <span class="text-xs text-on-surface-variant">正在加载游戏资源...</span>
          </div>
        </div>

        <!-- 装饰元素 -->
        <div class="flex items-center gap-3 mt-4">
          <div class="w-2 h-2 bg-primary-container rounded-full animate-pulse"></div>
          <div class="w-2 h-2 bg-primary rounded-full animate-pulse" style="animation-delay: 0.2s"></div>
          <div class="w-2 h-2 bg-primary-fixed-dim rounded-full animate-pulse" style="animation-delay: 0.4s"></div>
        </div>
      </div>
    `;
  },

  /**
   * 动画进度条
   */
  _animateProgress() {
    const steps = this.config.progressSteps;
    let stepIndex = 0;

    const animate = () => {
      if (!this.state.isLoading) return;
      
      if (stepIndex < steps.length) {
        this._setProgress(steps[stepIndex]);
        stepIndex++;
        
        if (stepIndex < steps.length) {
          // 后续节点间隔更短
          const duration = stepIndex < 3 ? this.config.stepDuration : this.config.stepDuration * 0.5;
          this.state.animationId = setTimeout(animate, duration + Math.random() * 100);
        }
      }
    };

    animate();
  },

  /**
   * 设置进度
   */
  _setProgress(progress) {
    if (progress > 100) progress = 100;
    this.state.currentProgress = progress;
    
    const progressBar = document.getElementById('loader-progress');
    const percentText = document.getElementById('loader-percent');
    
    if (progressBar) {
      progressBar.style.width = `${progress}%`;
    }
    if (percentText) {
      percentText.textContent = `${Math.round(progress)}%`;
    }
  },

  /**
   * 完成加载
   */
  _complete() {
    // 确保达到100%
    this._setProgress(100);
    
    // 短暂停留后隐藏
    setTimeout(() => {
      this._hide();
      this.state.isLoading = false;
    }, 300);
  },

  /**
   * 显示错误
   */
  _showError(message) {
    this.state.isLoading = false;
    
    const status = document.getElementById('loader-status');
    const progressBar = document.getElementById('loader-progress');
    
    if (progressBar) {
      progressBar.classList.remove('bg-gradient-to-r', 'from-primary-container', 'via-primary', 'to-primary-fixed-dim');
      progressBar.classList.add('bg-error');
    }
    
    if (status) {
      status.innerHTML = `
        <span class="text-error flex items-center gap-2">
          <span class="material-symbols-outlined text-base">error</span>
          ${message}
        </span>
      `;
    }
  },

  /**
   * 隐藏加载器
   */
  _hide() {
    const loader = document.getElementById('game-loader');
    if (loader) {
      loader.classList.add('opacity-0');
      setTimeout(() => loader.remove(), 300);
    }
    
    if (this.state.animationId) {
      clearTimeout(this.state.animationId);
    }
  }
};
