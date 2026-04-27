/**
 * GAME BOX - 页面过渡动画
 * 提供页面切换时的淡入淡出效果
 */
const PageTransition = {
  // 配置
  config: {
    duration: 300,           // 动画时长(ms)
    fadeInDelay: 100,         // 内容淡入延迟
    easing: 'cubic-bezier(0.4, 0, 0.2, 1)', // 缓动函数
  },

  /**
   * 初始化过渡效果
   */
  init() {
    // 页面加载时淡入
    this.fadeIn();
    
    // 拦截链接点击
    this.interceptLinks();
    
    // 监听浏览器前进后退
    window.addEventListener('popstate', () => this.fadeIn());
  },

  /**
   * 页面淡入
   */
  fadeIn() {
    // 创建/获取过渡层
    let overlay = document.getElementById('page-transition');
    
    if (!overlay) {
      overlay = document.createElement('div');
      overlay.id = 'page-transition';
      overlay.innerHTML = `
        <style>
          #page-transition {
            position: fixed;
            inset: 0;
            z-index: 9999;
            background: #131316;
            pointer-events: none;
            opacity: 0;
            transition: opacity ${this.config.duration}ms ${this.config.easing};
          }
          #page-transition.active {
            opacity: 1;
            pointer-events: all;
          }
          #page-transition .spinner {
            position: absolute;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            width: 48px;
            height: 48px;
            border: 3px solid rgba(0, 255, 194, 0.2);
            border-top-color: #00ffc2;
            border-radius: 50%;
            animation: spin 1s linear infinite;
          }
          @keyframes spin {
            to { transform: translate(-50%, -50%) rotate(360deg); }
          }
        </style>
        <div class="spinner"></div>
      `;
      document.body.appendChild(overlay);
    }

    // 淡出（当前页离开）
    overlay.classList.add('active');

    // 延迟后淡入（新页到达）
    setTimeout(() => {
      overlay.classList.remove('active');
    }, this.config.duration);
  },

  /**
   * 拦截链接点击
   */
  interceptLinks() {
    document.addEventListener('click', (e) => {
      const link = e.target.closest('a[href^="http"], a[href^="/"], a[href^="./"]');
      if (!link) return;
      
      // 排除外部链接
      const href = link.getAttribute('href');
      if (href.startsWith('http') && !href.includes(window.location.hostname)) return;
      
      // 排除锚点链接
      if (href.startsWith('#')) return;
      
      // 阻止默认跳转，由我们处理
      e.preventDefault();
      
      // 添加历史记录
      if (window.location.pathname !== new URL(href, window.location).pathname) {
        history.pushState({}, '', href);
      }
      
      // 执行过渡
      this.fadeInAndNavigate(href);
    });
  },

  /**
   * 过渡后导航
   */
  async fadeInAndNavigate(url) {
    const overlay = document.getElementById('page-transition');
    if (!overlay) {
      window.location.href = url;
      return;
    }

    overlay.classList.add('active');

    // 等待淡出动画
    await new Promise(resolve => setTimeout(resolve, this.config.duration));

    // 导航
    window.location.href = url;
  },

  /**
   * 添加页面进入动画类
   */
  addEntranceAnimation(container) {
    const elements = container.querySelectorAll('section, article, .glass-panel');
    elements.forEach((el, i) => {
      el.style.opacity = '0';
      el.style.transform = 'translateY(20px)';
      el.style.transition = `opacity 0.5s ease, transform 0.5s ease`;
      el.style.transitionDelay = `${i * 50}ms`;
      
      setTimeout(() => {
        el.style.opacity = '1';
        el.style.transform = 'translateY(0)';
      }, this.config.duration + 100);
    });
  }
};

// 自动初始化
document.addEventListener('DOMContentLoaded', () => {
  // 延迟初始化，避免干扰页面加载
  setTimeout(() => PageTransition.init(), 500);
});
