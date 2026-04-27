/**
 * GAME BOX - 错误处理模块
 * 统一处理游戏加载失败、网络错误等场景
 */
const ErrorHandler = {
  // 错误类型
  ERROR_TYPES: {
    GAME_NOT_FOUND: 'game_not_found',
    LOAD_FAILED: 'load_failed',
    NETWORK_ERROR: 'network_error',
    GAME_ERROR: 'game_error',
    UNKNOWN: 'unknown'
  },

  // 错误消息配置
  messages: {
    [ErrorHandler?.ERROR_TYPES?.GAME_NOT_FOUND || 'game_not_found']: {
      title: '游戏未找到',
      message: '抱歉，找不到您要玩的游戏',
      icon: 'search_off',
      action: '返回首页'
    },
    [ErrorHandler?.ERROR_TYPES?.LOAD_FAILED || 'load_failed']: {
      title: '加载失败',
      message: '游戏加载失败，请检查网络后重试',
      icon: 'cloud_off',
      action: '重试'
    },
    [ErrorHandler?.ERROR_TYPES?.NETWORK_ERROR || 'network_error']: {
      title: '网络错误',
      message: '网络连接出现问题',
      icon: 'wifi_off',
      action: '重试'
    },
    [ErrorHandler?.ERROR_TYPES?.GAME_ERROR || 'game_error']: {
      title: '游戏出错',
      message: '游戏运行时发生错误',
      icon: 'bug_report',
      action: '返回游戏'
    },
    default: {
      title: '出错了',
      message: '发生了未知错误',
      icon: 'error',
      action: '返回首页'
    }
  },

  /**
   * 显示错误页面
   * @param {string|object} error - 错误类型或错误对象
   * @param {HTMLElement} container - 错误显示容器
   */
  show(error, container = document.body) {
    const errorInfo = typeof error === 'string' 
      ? this.messages[error] || this.messages.default
      : this._parseError(error);

    const errorPage = this._createErrorPage(errorInfo);
    container.innerHTML = '';
    container.appendChild(errorPage);
  },

  /**
   * 在游戏容器中显示错误
   * @param {string} message - 错误消息
   * @param {HTMLElement} container - 游戏容器
   */
  showInGameContainer(message, container) {
    const overlay = document.getElementById('game-error-overlay');
    if (overlay) overlay.remove();

    const errorDiv = document.createElement('div');
    errorDiv.id = 'game-error-overlay';
    errorDiv.className = 'absolute inset-0 flex flex-col items-center justify-center bg-surface-dim/95 backdrop-blur-md z-50';
    errorDiv.innerHTML = this._getErrorTemplate({
      title: '加载失败',
      message: message,
      icon: 'cloud_off',
      action: '重试'
    });

    // 添加重试按钮事件
    errorDiv.querySelector('[data-action]').addEventListener('click', () => {
      errorDiv.remove();
      // 触发重试
      window.dispatchEvent(new CustomEvent('game:retry'));
    });

    container.appendChild(errorDiv);
  },

  /**
   * 创建错误页面元素
   */
  _createErrorPage(info) {
    const section = document.createElement('section');
    section.className = 'min-h-[80vh] flex items-center justify-center px-4';
    section.innerHTML = this._getErrorTemplate(info);
    
    // 添加按钮事件
    section.querySelector('[data-action]')?.addEventListener('click', () => {
      if (info.action === '返回首页') {
        window.location.href = 'home.html';
      } else if (info.action === '重试') {
        window.location.reload();
      } else {
        history.back();
      }
    });

    return section;
  },

  /**
   * 获取错误模板
   */
  _getErrorTemplate(info) {
    return `
      <div class="text-center max-w-md">
        <div class="mb-8">
          <span class="material-symbols-outlined text-8xl text-error/50">${info.icon}</span>
        </div>
        <h1 class="font-display-xl text-display-xl text-primary mb-4">${info.title}</h1>
        <p class="font-body-lg text-body-lg text-on-surface-variant mb-8">${info.message}</p>
        <button data-action class="bg-primary-container text-on-primary-container font-label-bold px-8 py-3 rounded-full hover:scale-105 transition-transform neon-glow-primary">
          ${info.action}
        </button>
        <div class="mt-6">
          <a href="home.html" class="text-on-surface-variant hover:text-primary-container transition-colors text-sm">
            ← 返回首页
          </a>
        </div>
      </div>
    `;
  },

  /**
   * 解析错误对象
   */
  _parseError(error) {
    if (error.status === 404) {
      return this.messages[this.ERROR_TYPES.GAME_NOT_FOUND];
    } else if (error.type === 'network' || error.message?.includes('network')) {
      return this.messages[this.ERROR_TYPES.NETWORK_ERROR];
    }
    return error.customMessage || this.messages.default;
  },

  /**
   * 检查游戏是否存在
   */
  async checkGameExists(gamePath) {
    try {
      const response = await fetch(gamePath, { method: 'HEAD' });
      return response.ok;
    } catch {
      return false;
    }
  },

  /**
   * 全局错误处理初始化
   */
  initGlobalHandler() {
    // 捕获未处理的 Promise 错误
    window.addEventListener('unhandledrejection', (event) => {
      console.error('Unhandled promise rejection:', event.reason);
      this.showInGameContainer('发生了一个错误，请刷新重试', document.getElementById('game-container'));
    });

    // 捕获全局 JS 错误
    window.addEventListener('error', (event) => {
      // 忽略资源加载错误
      if (event.target !== window) return;
      console.error('Global error:', event.error);
    });
  }
};

// 导出给游戏使用
if (typeof window !== 'undefined') {
  window.GameErrorHandler = ErrorHandler;
}
