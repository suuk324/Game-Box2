/**
 * 键盘事件诊断工具
 * 用于检测和解决键盘事件无法响应的问题
 */

class KeyboardDiagnostics {
  constructor() {
    this.results = {
      focus: false,
      bodyFocusable: false,
      eventListeners: [],
      iframeDetected: false,
      errors: []
    };
    
    this.init();
  }
  
  init() {
    this.checkIframe();
    this.checkFocus();
    this.testEventListeners();
    this.runKeyboardTest();
    this.showResults();
  }
  
  checkIframe() {
    this.results.iframeDetected = window.parent !== window;
    console.log('🔍 iframe检测:', this.results.iframeDetected);
    console.log('🔍 父窗口:', window.parent !== window ? '存在' : '不存在');
  }
  
  checkFocus() {
    // 检查document的焦点状态
    this.results.focus = document.hasFocus();
    console.log('🔍 document.hasFocus():', this.results.focus);
    
    // 检查body是否可以获得焦点
    this.results.bodyFocusable = document.body.getAttribute('tabindex') !== null || 
                                  document.body.getAttribute('tabindex') !== undefined;
    console.log('🔍 body可聚焦:', this.results.bodyFocusable);
    
    // 检查当前焦点元素
    const activeElement = document.activeElement;
    console.log('🔍 当前焦点元素:', activeElement ? activeElement.tagName + '#' + activeElement.id + '.' + activeElement.className : '无');
    
    // 尝试聚焦body
    document.body.focus();
    const newFocus = document.activeElement;
    console.log('🔍 聚焦body后:', newFocus ? newFocus.tagName + '#' + newFocus.id : '无');
  }
  
  testEventListeners() {
    // 测试document键盘事件
    let docKeyCount = 0;
    const docKeyHandler = () => docKeyCount++;
    
    // 测试window键盘事件
    let winKeyCount = 0;
    const winKeyHandler = () => winKeyCount++;
    
    // 添加测试监听器
    document.addEventListener('keydown', docKeyHandler, true);
    window.addEventListener('keydown', winKeyHandler, true);
    
    console.log('⏱️ 请按任意键测试...');
    
    // 延迟检查
    setTimeout(() => {
      document.removeEventListener('keydown', docKeyHandler, true);
      window.removeEventListener('keydown', winKeyHandler, true);
      
      console.log('📊 测试结果:');
      console.log('  - document事件触发次数:', docKeyCount);
      console.log('  - window事件触发次数:', winKeyCount);
      
      if (docKeyCount === 0 && winKeyCount === 0) {
        console.error('❌ 问题：键盘事件完全无法触发！');
        this.results.errors.push('键盘事件无法触发');
      } else {
        console.log('✅ 键盘事件可以正常触发');
      }
    }, 3000);
  }
  
  runKeyboardTest() {
    console.log('🎮 键盘测试说明:');
    console.log('  请在3秒内尝试按下以下键:');
    console.log('  - W / ↑ (上)');
    console.log('  - A / ← (左)');
    console.log('  - S / ↓ (下)');
    console.log('  - D / → (右)');
    console.log('  - Space (空格暂停)');
  }
  
  showResults() {
    console.log('\n========== 诊断结果 ==========');
    console.log('iframe模式:', this.results.iframeDetected ? '是 ⚠️' : '否 ✅');
    console.log('页面获得焦点:', this.results.focus ? '是 ✅' : '否 ❌');
    console.log('body可聚焦:', this.results.bodyFocusable ? '是 ✅' : '否 ❌');
    console.log('错误列表:', this.results.errors.length > 0 ? this.results.errors : '无 ✅');
    console.log('================================\n');
    
    // 如果在iframe中，提示需要父页面支持
    if (this.results.iframeDetected) {
      console.warn('⚠️ 检测到在iframe中运行!');
      console.warn('💡 如果游戏在iframe中无法接收键盘事件，需要在父页面添加键盘事件转发');
      console.warn('💡 或者直接在浏览器新标签页中打开游戏页面');
    }
  }
}

// 立即运行诊断
console.log('🚀 启动键盘事件诊断...');
const diagnostics = new KeyboardDiagnostics();

// 导出诊断工具供后续使用
window.KeyboardDiagnostics = KeyboardDiagnostics;
