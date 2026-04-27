/**
 * GAME BOX - 游戏控制器
 * 处理游戏加载、控制、状态管理
 */
const GameController = {
  // 当前游戏状态
  state: 'idle', // idle | loading | playing | paused | ended
  currentGame: null,
  iframe: null,
  gameContainer: null,
  loader: null,

  /**
   * 初始化游戏控制器
   * @param {string} containerId - 游戏容器ID
   */
  init(containerId = 'game-container') {
    this.gameContainer = document.getElementById(containerId);
    if (!this.gameContainer) {
      console.error('Game container not found');
      return;
    }
    
    // 创建iframe
    this.createIframe();
    
    // 绑定事件
    this.bindEvents();
  },

  /**
   * 创建游戏iframe
   */
  createIframe() {
    this.iframe = document.createElement('iframe');
    this.iframe.id = 'game-iframe';
    this.iframe.className = 'w-full h-full absolute inset-0';
    this.iframe.setAttribute('frameborder', '0');
    this.iframe.setAttribute('allow', 'gamepad; fullscreen; autoplay');
    this.iframe.setAttribute('tabindex', '0');
    this.iframe.style.display = 'none';
    this.iframe.style.zIndex = '5';
  },

  /**
   * 设置游戏容器比例
   * @param {string} ratio - 比例值，如 "16/9", "1/1", "3/4"
   */
  applyAspectRatio(ratio) {
    if (!this.gameContainer) return;
    
    // 移除所有现有的 aspect-ratio 类
    this.gameContainer.className = this.gameContainer.className
      .replace(/aspect-\[.*?\]/g, '')
      .replace(/aspect-video/g, '')
      .replace(/aspect-square/g, '')
      .trim();
    
    // 解析比例
    if (ratio) {
      const [w, h] = ratio.split('/').map(Number);
      const calculatedRatio = w / h;
      this.gameContainer.style.aspectRatio = calculatedRatio;
    } else {
      // 默认16:9
      this.gameContainer.classList.add('aspect-video');
      this.gameContainer.style.aspectRatio = '';
    }
  },

  /**
   * 加载游戏
   * @param {object} game - 游戏配置对象
   */
  loadGame(game) {
    if (!game || !game.gamePath) {
      console.error('Invalid game config');
      return;
    }

    this.state = 'loading';
    this.currentGame = game;
    
    // 设置游戏容器比例
    this.applyAspectRatio(game.aspectRatio);

    // 显示加载进度条
    this.loader = this.showLoading();

    // 模拟渐进式加载
    let progress = 0;
    const progressInterval = setInterval(() => {
      progress += Math.random() * 15;
      if (progress >= 90) {
        clearInterval(progressInterval);
        progress = 90;
      }
      this.loader.setProgress(progress);
    }, 200);

    // 设置iframe src
    this.iframe.src = game.gamePath;
    
    // iframe加载完成后显示
    this.iframe.onload = () => {
      // 完成剩余进度
      clearInterval(progressInterval);
      this.loader.complete();
      
      this.iframe.style.display = 'block';
      this.state = 'playing';
      
      // 尝试将焦点设置到iframe，确保游戏能接收键盘事件
      setTimeout(() => {
        this.iframe.focus();
      }, 100);
      
      // 记录到历史
      Storage.addToHistory(game.id);
    };

    this.iframe.onerror = () => {
      clearInterval(progressInterval);
      this.loader.error('游戏加载失败，请检查网络后重试');
      // 显示详细错误
      GameErrorHandler?.showInGameContainer('无法加载游戏 ' + game.title, this.gameContainer);
    };

    // 添加到容器
    if (!this.gameContainer.contains(this.iframe)) {
      this.gameContainer.appendChild(this.iframe);
    }
  },

  /**
   * 卸载游戏
   */
  unloadGame() {
    if (this.iframe) {
      this.iframe.src = 'about:blank';
      this.iframe.style.display = 'none';
    }
    this.currentGame = null;
    this.state = 'idle';
  },

  /**
   * 全屏模式
   */
  toggleFullscreen() {
    if (!this.iframe) return;

    if (!document.fullscreenElement) {
      this.iframe.requestFullscreen?.() || 
      this.iframe.webkitRequestFullscreen?.() ||
      this.gameContainer?.requestFullscreen?.();
    } else {
      document.exitFullscreen?.() || 
      document.webkitExitFullscreen?.();
    }
  },

  /**
   * 暂停游戏
   */
  pauseGame() {
    if (this.state === 'playing') {
      this.state = 'paused';
      // 通知游戏iframe暂停
      this.iframe?.contentWindow?.postMessage?.({ type: 'pause' }, '*');
    }
  },

  /**
   * 恢复游戏
   */
  resumeGame() {
    if (this.state === 'paused') {
      this.state = 'playing';
      this.iframe?.contentWindow?.postMessage?.({ type: 'resume' }, '*');
    }
  },

  /**
   * 重新开始游戏
   */
  restartGame() {
    if (this.currentGame) {
      this.loadGame(this.currentGame);
    }
  },

  /**
   * 显示加载状态
   * @returns {object} 加载控制器
   */
  showLoading() {
    return GameLoader.show(this.gameContainer);
  },

  /**
   * 显示错误信息
   */
  showError(message) {
    if (this.loader) {
      this.loader.error(message);
    } else {
      this.showOverlay(message, 'error', true);
    }
  },

  /**
   * 显示覆盖层
   */
  showOverlay(text, icon = '', showButton = false) {
    let overlay = document.getElementById('game-overlay');
    if (!overlay) {
      overlay = document.createElement('div');
      overlay.id = 'game-overlay';
      overlay.className = 'absolute inset-0 flex flex-col items-center justify-center bg-black/60 backdrop-blur-sm z-20';
      this.gameContainer?.appendChild(overlay);
    }

    overlay.innerHTML = `
      <span class="material-symbols-outlined text-6xl text-primary-container mb-4 animate-spin" style="font-variation-settings: 'FILL' 1;">
        ${icon}
      </span>
      <p class="text-xl text-white">${text}</p>
      ${showButton ? '<button onclick="GameController.hideOverlay()" class="mt-4 px-6 py-2 bg-primary-container text-on-primary-container rounded-full">关闭</button>' : ''}
    `;
    overlay.style.display = 'flex';
  },

  /**
   * 隐藏覆盖层
   */
  hideOverlay() {
    const overlay = document.getElementById('game-overlay');
    if (overlay) {
      overlay.style.display = 'none';
    }
  },

  /**
   * 绑定事件
   */
  bindEvents() {
    // 监听重试事件
    window.addEventListener('game:retry', () => {
      if (this.currentGame) {
        this.loadGame(this.currentGame);
      }
    });

    // 监听来自游戏的消息
    window.addEventListener('message', (event) => {
      if (!this.currentGame) return;

      const { type, score, data } = event.data || {};

      switch (type) {
        case 'score':
          // 更新分数
          Storage.updateHighScore(this.currentGame.id, score);
          break;
        case 'gameover':
          // 游戏结束
          this.state = 'ended';
          Storage.updateHighScore(this.currentGame.id, score);
          break;
        case 'complete':
          // 游戏完成
          this.state = 'ended';
          break;
      }
    });

    // ESC键退出全屏
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && document.fullscreenElement) {
        // 游戏可以在这里处理ESC键
        this.iframe?.contentWindow?.postMessage?.({ type: 'escape' }, '*');
      }
    });

    // 当游戏在播放时，将键盘事件转发到 iframe
    document.addEventListener('keydown', (e) => {
      // 调试信息
      if (e.key === 'w' || e.key === 'ArrowUp') {
        console.log('GameController state:', this.state, 'iframe:', !!this.iframe, 'contentWindow:', !!this.iframe?.contentWindow);
      }
      
      if (this.state === 'playing' && this.iframe?.contentWindow) {
        // 转发键盘事件到游戏 iframe
        try {
          this.iframe.contentWindow.postMessage({
            type: 'gameKeydown',
            key: e.key,
            code: e.code,
            ctrlKey: e.ctrlKey,
            shiftKey: e.shiftKey,
            altKey: e.altKey
          }, '*');
        } catch (err) {
          console.warn('Failed to forward key:', err);
        }
      }
    });
  },

  /**
   * 获取当前游戏信息
   */
  getCurrentGameInfo() {
    if (!this.currentGame) return null;
    return {
      ...this.currentGame,
      highScore: Storage.getHighScore(this.currentGame.id)
    };
  }
};
