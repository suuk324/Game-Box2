/**
 * 贪吃蛇游戏调试工具
 * 添加详细的日志输出，帮助定位键盘事件问题
 */

// 拦截游戏类的初始化
const originalInit = SnakeGame.prototype.init;

SnakeGame.prototype.init = function() {
  console.log('🎮 [DEBUG] SnakeGame.init() 被调用');
  console.log('🎮 [DEBUG] this对象:', this);
  console.log('🎮 [DEBUG] 开始调用原始init...');
  
  // 调用原始init
  originalInit.call(this);
  
  console.log('🎮 [DEBUG] init完成');
  console.log('🎮 [DEBUG] 游戏状态:', {
    gameRunning: this.gameRunning,
    gameOver: this.gameOver,
    direction: this.direction,
    nextDirection: this.nextDirection
  });
};

// 拦截setupKeyboardListeners
const originalSetupKeyboard = SnakeGame.prototype.setupKeyboardListeners;

SnakeGame.prototype.setupKeyboardListeners = function() {
  console.log('🎹 [DEBUG] setupKeyboardListeners() 被调用');
  console.log('🎹 [DEBUG] this对象:', this);
  
  // 调用原始方法
  originalSetupKeyboard.call(this);
  
  console.log('🎹 [DEBUG] 键盘监听器已设置');
  
  // 手动触发一次测试
  console.log('🎹 [DEBUG] 触发测试键盘事件...');
  setTimeout(() => {
    const testEvent = new KeyboardEvent('keydown', {
      key: 'w',
      code: 'KeyW',
      bubbles: true,
      cancelable: true
    });
    document.dispatchEvent(testEvent);
    console.log('🎹 [DEBUG] 测试事件已发送');
  }, 1000);
};

// 拦截handleKeyDown
const originalHandleKeyDown = SnakeGame.prototype.handleKeyDown;

SnakeGame.prototype.handleKeyDown = function(e) {
  console.log('⌨️ [DEBUG] handleKeyDown() 被调用');
  console.log('⌨️ [DEBUG] 事件详情:', {
    key: e.key,
    code: e.code,
    type: e.type,
    target: e.target ? e.target.tagName : 'unknown',
    currentTarget: e.currentTarget ? e.currentTarget.tagName : 'unknown'
  });
  console.log('⌨️ [DEBUG] this对象:', this);
  console.log('⌨️ [DEBUG] 当前游戏状态:', {
    gameRunning: this.gameRunning,
    gameOver: this.gameOver,
    direction: this.direction,
    nextDirection: this.nextDirection
  });
  
  // 调用原始方法
  originalHandleKeyDown.call(this, e);
  
  console.log('⌨️ [DEBUG] handleKeyDown完成');
  console.log('⌨️ [DEBUG] 更新后的方向:', this.nextDirection);
};

// 拦截setDirectionFromKey
const originalSetDirection = SnakeGame.prototype.setDirectionFromKey;

SnakeGame.prototype.setDirectionFromKey = function(dir) {
  console.log('🎯 [DEBUG] setDirectionFromKey() 被调用');
  console.log('🎯 [DEBUG] 传入的方向:', dir);
  console.log('🎯 [DEBUG] 当前方向:', this.direction);
  console.log('🎯 [DEBUG] 当前游戏状态:', {
    gameRunning: this.gameRunning,
    gameOver: this.gameOver
  });
  
  // 调用原始方法
  originalSetDirection.call(this, dir);
  
  console.log('🎯 [DEBUG] setDirectionFromKey完成');
  console.log('🎯 [DEBUG] 更新后的nextDirection:', this.nextDirection);
};

// 拦截startGame
const originalStartGame = SnakeGame.prototype.startGame;

SnakeGame.prototype.startGame = function() {
  console.log('🚀 [DEBUG] startGame() 被调用');
  console.log('🚀 [DEBUG] 调用栈:', new Error().stack);
  
  // 调用原始方法
  originalStartGame.call(this);
  
  console.log('🚀 [DEBUG] startGame完成');
  console.log('🚀 [DEBUG] 游戏状态:', {
    gameRunning: this.gameRunning,
    gameOver: this.gameOver,
    snake: this.snake,
    score: this.score
  });
};

console.log('%c🐛 贪吃蛇调试工具已激活', 'font-size: 18px; font-weight: bold; color: #ffd700;');
console.log('%c💡 请按F12打开控制台查看详细的调试信息', 'font-size: 12px; color: #00ffc2;');
console.log('%c📝 当你按键时，应该能看到一系列调试日志', 'font-size: 12px; color: #ffd700;');
