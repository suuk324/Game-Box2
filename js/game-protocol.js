/**
 * GAME BOX - 游戏通信协议
 * 标准化游戏与容器框架之间的消息格式
 * 
 * 使用方法：
 * 1. 游戏内引入此文件或复制协议定义
 * 2. 使用 GameProtocol.send() 发送消息
 * 3. 监听 window.message 事件接收容器消息
 */

const GameProtocol = {
  // 消息类型枚举
  MSG_TYPES: {
    // 游戏 -> 容器
    SCORE: 'score',              // 分数更新
    GAME_OVER: 'gameover',       // 游戏结束
    GAME_COMPLETE: 'complete',  // 游戏完成
    PAUSE: 'pause',             // 游戏请求暂停
    RESUME: 'resume',            // 游戏请求恢复
    SAVE_STATE: 'save_state',   // 保存游戏状态
    LOAD_STATE: 'load_state',   // 加载游戏状态
    READY: 'ready',             // 游戏就绪
    ERROR: 'error',             // 游戏错误
    
    // 容器 -> 游戏
    CONTROLS: 'controls',       // 控制输入
    PAUSE_GAME: 'pause_game',   // 暂停游戏
    RESUME_GAME: 'resume_game',  // 恢复游戏
    FULLSCREEN: 'fullscreen',   // 全屏切换
    LANGUAGE: 'language',       // 语言切换
    SETTINGS: 'settings',       // 设置变更
    
    // 触屏控制
    TOUCH_CONTROL: 'touchcontrol',
    TOUCH_BUTTON: 'touchbutton',
    TOUCH_JOYSTICK: 'touchjoystick'
  },

  /**
   * 发送消息到父窗口
   * @param {object} data - 消息数据
   */
  send(data) {
    if (window.parent && window.parent !== window) {
      window.parent.postMessage(data, '*');
    }
  },

  /**
   * 发送分数
   * @param {number} score - 当前分数
   * @param {object} extra - 额外数据
   */
  sendScore(score, extra = {}) {
    this.send({
      type: this.MSG_TYPES.SCORE,
      score: score,
      timestamp: Date.now(),
      ...extra
    });
  },

  /**
   * 发送游戏结束
   * @param {number} score - 最终分数
   * @param {object} stats - 游戏统计
   */
  sendGameOver(score, stats = {}) {
    this.send({
      type: this.MSG_TYPES.GAME_OVER,
      score: score,
      timestamp: Date.now(),
      stats: stats
    });
  },

  /**
   * 发送游戏完成
   * @param {object} result - 完成结果
   */
  sendGameComplete(result = {}) {
    this.send({
      type: this.MSG_TYPES.GAME_COMPLETE,
      timestamp: Date.now(),
      ...result
    });
  },

  /**
   * 发送游戏就绪
   */
  sendReady() {
    this.send({
      type: this.MSG_TYPES.READY,
      timestamp: Date.now()
    });
  },

  /**
   * 发送错误
   * @param {string} message - 错误信息
   * @param {object} details - 错误详情
   */
  sendError(message, details = {}) {
    this.send({
      type: this.MSG_TYPES.ERROR,
      message: message,
      timestamp: Date.now(),
      details: details
    });
  },

  /**
   * 保存游戏状态
   * @param {object} state - 游戏状态数据
   */
  sendSaveState(state) {
    this.send({
      type: this.MSG_TYPES.SAVE_STATE,
      state: state,
      timestamp: Date.now()
    });
  },

  /**
   * 请求加载游戏状态
   */
  requestLoadState() {
    this.send({
      type: this.MSG_TYPES.LOAD_STATE,
      timestamp: Date.now()
    });
  },

  /**
   * 监听来自容器的消息
   * @param {function} callback - 回调函数
   * @returns {function} 取消监听函数
   */
  onMessage(callback) {
    const handler = (event) => {
      const { type, ...data } = event.data || {};
      if (!type) return;
      
      // 过滤非协议消息
      if (!Object.values(this.MSG_TYPES).includes(type)) return;
      
      callback(type, data);
    };

    window.addEventListener('message', handler);
    
    // 返回取消监听函数
    return () => window.removeEventListener('message', handler);
  },

  /**
   * 创建游戏就绪检测器
   * @param {function} onReady - 就绪回调
   */
  waitForReady(onReady) {
    const unsubscribe = this.onMessage((type, data) => {
      if (type === 'ready') {
        unsubscribe();
        onReady();
      }
    });
  }
};

// ========== 示例：如何在游戏中集成 ==========
/*
// 1. 初始化游戏
function initGame() {
  // 游戏初始化逻辑...
  
  // 通知容器游戏已就绪
  GameProtocol.sendReady();
}

// 2. 分数变化时
function updateScore(newScore) {
  GameProtocol.sendScore(newScore);
}

// 3. 游戏结束时
function gameOver(finalScore) {
  GameProtocol.sendGameOver(finalScore, {
    time: gameTime,
    moves: moveCount
  });
}

// 4. 监听容器消息（如触屏控制）
GameProtocol.onMessage((type, data) => {
  switch (type) {
    case GameProtocol.MSG_TYPES.TOUCH_CONTROL:
      handleTouchControl(data.direction);
      break;
    case GameProtocol.MSG_TYPES.PAUSE_GAME:
      pauseGame();
      break;
    case GameProtocol.MSG_TYPES.RESUME_GAME:
      resumeGame();
      break;
  }
});
*/
