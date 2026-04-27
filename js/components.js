/**
 * GAME BOX - 组件加载器
 * 提供 header/footer 等公共组件的动态加载
 */
const Components = {
  // 组件缓存
  cache: {},

  /**
   * 加载组件库
   */
  async load() {
    try {
      const response = await fetch('components/header-footer.html');
      if (!response.ok) throw new Error('Failed to load components');
      
      const html = await response.text();
      
      // 注入到 body
      const container = document.createElement('div');
      container.id = 'gamebox-components';
      container.innerHTML = html;
      document.body.appendChild(container);
      
      this.cache.loaded = true;
      console.log('Components: Loaded successfully');
    } catch (e) {
      console.error('Components: Failed to load', e);
    }
  },

  /**
   * 渲染 header
   */
  renderHeader(containerId = 'header-slot') {
    const slot = document.getElementById(containerId);
    const template = document.getElementById('gamebox-header');
    
    if (slot && template) {
      const clone = template.content.cloneNode(true);
      slot.appendChild(clone);
    }
  },

  /**
   * 渲染 Footer
   */
  renderFooter(containerId = 'footer-slot') {
    const slot = document.getElementById(containerId);
    const template = document.getElementById('gamebox-footer');
    
    if (slot && template) {
      const clone = template.content.cloneNode(true);
      slot.appendChild(clone);
    }
  },

  /**
   * 批量渲染
   */
  async renderAll() {
    if (!this.cache.loaded) {
      await this.load();
    }
    
    this.renderHeader();
    this.renderFooter();
  }
};
