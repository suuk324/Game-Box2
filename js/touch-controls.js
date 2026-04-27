/**
 * GAME BOX - 触屏控制接口
 * 为移动端游戏提供虚拟摇杆和按键支持
 */
const TouchControls = {
  // 配置
  config: {
    deadZone: 10,           // 摇杆死区
    sensitivity: 1,         // 灵敏度
    showControls: true,     // 是否显示虚拟控件
    autoHide: true,         // 闲置自动隐藏
    autoHideDelay: 3000     // 隐藏延迟(ms)
  },

  // 状态
  state: {
    isActive: false,
    isVisible: false,
    joystick: { x: 0, y: 0 },
    buttons: {},
    hideTimeout: null
  },

  // DOM 元素
  elements: {
    container: null,
    joystick: null,
    joystickKnob: null,
    buttons: {}
  },

  /**
   * 初始化触屏控制
   * @param {HTMLElement} gameContainer - 游戏容器
   * @param {object} controls - 游戏需要的控制类型
   */
  init(gameContainer, controls = {}) {
    if (!gameContainer) {
      console.error('Game container not found');
      return;
    }

    this.gameContainer = gameContainer;
    this.controls = controls;

    // 检测是否为触屏设备或PC端
    if (!this._isTouchDevice() || this._isDesktop()) {
      console.log('TouchControls: Desktop or non-touch device detected, skipping virtual controls');
      // PC端仍然保持激活状态以便发送消息，但不显示UI
      this.state.isActive = true;
      return;
    }

    // 如果配置显示控件
    if (this.config.showControls) {
      this._createUI();
      this._bindEvents();
    }

    console.log('TouchControls: Initialized for mobile support');
  },

  /**
   * 检测是否为桌面设备
   */
  _isDesktop() {
    return window.matchMedia('(min-width: 1024px) and (pointer: fine)').matches;
  },

  /**
   * 检测是否为触屏设备
   */
  _isTouchDevice() {
    return 'ontouchstart' in window || 
           navigator.maxTouchPoints > 0 || 
           window.matchMedia('(pointer: coarse)').matches;
  },

  /**
   * 创建UI
   */
  _createUI() {
    // 创建容器
    this.elements.container = document.createElement('div');
    this.elements.container.id = 'touch-controls';
    this.elements.container.className = 'touch-controls fixed bottom-0 left-0 right-0 z-40 pointer-events-none';
    this.elements.container.innerHTML = this._getTemplate();
    document.body.appendChild(this.elements.container);

    // 获取元素引用
    this.elements.joystick = document.getElementById('virtual-joystick');
    this.elements.joystickKnob = document.getElementById('joystick-knob');
    
    // 创建方向键
    this._createDpad();

    // 初始隐藏
    this.hide();
  },

  /**
   * 获取UI模板
   */
  _getTemplate() {
    return `
      <!-- 左侧虚拟摇杆 -->
      <div id="virtual-joystick" class="absolute left-4 bottom-4 w-32 h-32 rounded-full bg-surface-container-high/50 border-2 border-outline-variant pointer-events-auto">
        <div id="joystick-knob" class="absolute w-14 h-14 rounded-full bg-primary-container/80 border-2 border-primary top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 shadow-lg transition-transform"></div>
      </div>
      
      <!-- 右侧按钮区 -->
      <div id="action-buttons" class="absolute right-4 bottom-4 flex flex-col gap-3 pointer-events-auto">
        <!-- 按钮将由JS动态生成 -->
      </div>
    `;
  },

  /**
   * 创建方向键 (D-Pad)
   */
  _createDpad() {
    const dpadContainer = document.createElement('div');
    dpadContainer.id = 'dpad-controls';
    dpadContainer.className = 'flex flex-col items-center gap-1';
    
    const dpadButtons = [
      { direction: 'up', icon: 'keyboard_arrow_up', top: 0 },
      { direction: 'left', icon: 'keyboard_arrow_left', top: 60 },
      { direction: 'down', icon: 'keyboard_arrow_down', top: 120 },
      { direction: 'right', icon: 'keyboard_arrow_right', top: 60 }
    ];

    dpadContainer.innerHTML = `
      <style>
        .dpad-btn {
          width: 44px;
          height: 44px;
          border-radius: 8px;
          background: rgba(53, 52, 56, 0.8);
          border: 2px solid rgba(131, 149, 140, 0.3);
          display: flex;
          align-items: center;
          justify-content: center;
          color: #e4e1e6;
          transition: all 0.1s;
          user-select: none;
          -webkit-user-select: none;
          touch-action: manipulation;
        }
        .dpad-btn:active, .dpad-btn.active {
          background: rgba(0, 255, 194, 0.3);
          border-color: #00ffc2;
          transform: scale(0.95);
        }
      </style>
      ${dpadButtons.map(btn => `
        <button class="dpad-btn" data-direction="${btn.direction}">
          <span class="material-symbols-outlined text-xl">${btn.icon}</span>
        </button>
      `).join('')}
    `;

    // 替换action-buttons
    const actionBtns = document.getElementById('action-buttons');
    if (actionBtns) {
      actionBtns.innerHTML = '';
      actionBtns.appendChild(dpadContainer);
      
      // 添加动作按钮
      actionBtns.innerHTML += `
        <div class="flex gap-2 mt-2">
          <button id="btn-action" class="w-12 h-12 rounded-full bg-secondary-container/80 border-2 border-secondary flex items-center justify-center text-on-secondary font-label-bold shadow-lg active:bg-secondary/50">
            A
          </button>
          <button id="btn-back" class="w-12 h-12 rounded-full bg-surface-container-high/80 border-2 border-outline flex items-center justify-center text-on-surface font-label-bold shadow-lg active:bg-surface-bright/50">
            B
          </button>
        </div>
      `;
    }
  },

  /**
   * 绑定事件
   */
  _bindEvents() {
    // 摇杆事件
    this._bindJoystickEvents();
    
    // 按钮事件
    this._bindButtonEvents();

    // 自动隐藏
    if (this.config.autoHide) {
      this._setupAutoHide();
    }
  },

  /**
   * 摇杆事件绑定
   */
  _bindJoystickEvents() {
    const joystick = this.elements.joystick;
    const knob = this.elements.joystickKnob;
    if (!joystick || !knob) return;

    let isActive = false;
    let centerX, centerY;

    const handleStart = (e) => {
      e.preventDefault();
      isActive = true;
      const touch = e.touches ? e.touches[0] : e;
      const rect = joystick.getBoundingClientRect();
      centerX = rect.left + rect.width / 2;
      centerY = rect.top + rect.height / 2;
      this.show();
      this._updateJoystick(touch.clientX, touch.clientY);
    };

    const handleMove = (e) => {
      if (!isActive) return;
      e.preventDefault();
      const touch = e.touches ? e.touches[0] : e;
      this._updateJoystick(touch.clientX, touch.clientY);
    };

    const handleEnd = () => {
      isActive = false;
      this._resetJoystick();
    };

    joystick.addEventListener('touchstart', handleStart, { passive: false });
    joystick.addEventListener('touchmove', handleMove, { passive: false });
    joystick.addEventListener('touchend', handleEnd);
    joystick.addEventListener('touchcancel', handleEnd);
  },

  /**
   * 更新摇杆位置
   */
  _updateJoystick(touchX, touchY) {
    const joystick = this.elements.joystick;
    const knob = this.elements.joystickKnob;
    if (!joystick || !knob) return;

    const rect = joystick.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    
    let deltaX = touchX - centerX;
    let deltaY = touchY - centerY;
    
    // 计算距离
    const distance = Math.sqrt(deltaX * deltaX + deltaY * deltaY);
    const maxDistance = rect.width / 2 - 28; // 28 = knob radius

    // 应用死区
    if (distance < this.config.deadZone) {
      this._resetJoystick();
      return;
    }

    // 限制最大距离
    if (distance > maxDistance) {
      deltaX = (deltaX / distance) * maxDistance;
      deltaY = (deltaY / distance) * maxDistance;
    }

    // 更新UI
    knob.style.transform = `translate(calc(-50% + ${deltaX}px), calc(-50% + ${deltaY}px))`;

    // 计算标准化值 (-1 到 1)
    const normalizedX = deltaX / maxDistance;
    const normalizedY = deltaY / maxDistance;

    // 发送方向命令
    this._sendDirection(normalizedX, normalizedY);
  },

  /**
   * 重置摇杆
   */
  _resetJoystick() {
    const knob = this.elements.joystickKnob;
    if (knob) {
      knob.style.transform = 'translate(-50%, -50%)';
    }
    this.state.joystick = { x: 0, y: 0 };
    
    // 发送停止命令
    this._sendDirection(0, 0);
  },

  /**
   * 发送方向命令
   */
  _sendDirection(x, y) {
    this.state.joystick = { x, y };
    
    // 计算主要方向
    let direction = null;
    const threshold = 0.5;

    if (Math.abs(x) > Math.abs(y)) {
      if (x > threshold) direction = 'right';
      else if (x < -threshold) direction = 'left';
    } else {
      if (y > threshold) direction = 'down';
      else if (y < -threshold) direction = 'up';
    }

    // 向游戏iframe发送消息
    this._postMessage({
      type: 'touchcontrol',
      direction: direction,
      x: x,
      y: y,
      timestamp: Date.now()
    });
  },

  /**
   * 按钮事件绑定
   */
  _bindButtonEvents() {
    const buttons = document.querySelectorAll('.dpad-btn, #btn-action, #btn-back');
    
    buttons.forEach(btn => {
      const handleStart = (e) => {
        e.preventDefault();
        btn.classList.add('active');
        this.show();
        
        const action = btn.dataset?.direction || btn.id?.replace('btn-', '');
        this._sendButton(action, true);
      };

      const handleEnd = () => {
        btn.classList.remove('active');
        const action = btn.dataset?.direction || btn.id?.replace('btn-', '');
        this._sendButton(action, false);
      };

      btn.addEventListener('touchstart', handleStart, { passive: false });
      btn.addEventListener('touchend', handleEnd);
      btn.addEventListener('touchcancel', handleEnd);
    });
  },

  /**
   * 发送按钮命令
   */
  _sendButton(action, pressed) {
    this._postMessage({
      type: 'touchbutton',
      action: action,
      pressed: pressed,
      timestamp: Date.now()
    });
  },

  /**
   * 向游戏iframe发送消息
   */
  _postMessage(data) {
    const iframe = document.getElementById('game-iframe');
    if (iframe && iframe.contentWindow) {
      iframe.contentWindow.postMessage(data, '*');
    }
  },

  /**
   * 设置自动隐藏
   */
  _setupAutoHide() {
    // 检测用户活动
    const showOnActivity = () => {
      this.show();
      this._resetHideTimeout();
    };

    document.addEventListener('touchstart', showOnActivity);
    document.addEventListener('touchmove', showOnActivity);
  },

  /**
   * 重置隐藏计时器
   */
  _resetHideTimeout() {
    if (this.hideTimeout) {
      clearTimeout(this.hideTimeout);
    }
    this.hideTimeout = setTimeout(() => {
      if (this.state.isActive) return; // 如果正在操作不隐藏
      this.hide();
    }, this.config.autoHideDelay);
  },

  /**
   * 显示控件
   */
  show() {
    if (!this.elements.container) return;
    this.elements.container.classList.remove('opacity-0', 'invisible');
    this.elements.container.classList.add('opacity-100', 'visible');
    this.state.isVisible = true;
  },

  /**
   * 隐藏控件
   */
  hide() {
    if (!this.elements.container) return;
    this.elements.container.classList.add('opacity-0', 'invisible');
    this.elements.container.classList.remove('opacity-100', 'visible');
    this.state.isVisible = false;
  },

  /**
   * 激活控件
   */
  activate() {
    this.state.isActive = true;
    this.show();
    this._resetHideTimeout();
  },

  /**
   * 停用控件
   */
  deactivate() {
    this.state.isActive = false;
    this.hide();
    if (this.hideTimeout) {
      clearTimeout(this.hideTimeout);
    }
  },

  /**
   * 销毁
   */
  destroy() {
    if (this.elements.container) {
      this.elements.container.remove();
    }
    if (this.hideTimeout) {
      clearTimeout(this.hideTimeout);
    }
  }
};
