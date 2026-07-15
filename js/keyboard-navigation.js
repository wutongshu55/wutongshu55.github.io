/**
 * 键盘导航系统
 * 为微光学习站提供完整的键盘导航支持，确保所有功能可通过键盘访问
 */

class KeyboardNavigation {
    constructor() {
        this.currentFocusIndex = 0;
        this.focusableElements = [];
        this.modalOpen = false;
        this.currentModal = null;
        this.init();
    }
    
    /**
     * 初始化键盘导航系统
     */
    init() {
        // 收集所有可聚焦元素
        this.updateFocusableElements();
        
        // 设置事件监听器
        this.setupEventListeners();
        
        // 初始化跳过导航链接
        this.setupSkipNavigation();
        
        // 初始化选项卡键盘导航
        this.setupTabNavigation();
        
        // 初始化箭头键导航
        this.setupArrowKeyNavigation();
        
        console.log('键盘导航系统已初始化');
    }
    
    /**
     * 更新可聚焦元素列表
     */
    updateFocusableElements() {
        // 选择所有可聚焦元素
        const selectors = [
            'a[href]',
            'button:not([disabled])',
            'input:not([disabled])',
            'select:not([disabled])',
            'textarea:not([disabled])',
            '[tabindex]:not([tabindex="-1"])',
            '[role="button"]',
            '[role="tab"]',
            '[role="checkbox"]',
            '[role="radio"]',
            '[role="slider"]',
            '[role="menuitem"]'
        ];
        
        this.focusableElements = Array.from(document.querySelectorAll(selectors.join(', ')))
            .filter(element => {
                // 过滤掉隐藏元素
                const style = window.getComputedStyle(element);
                return style.display !== 'none' && 
                       style.visibility !== 'hidden' && 
                       element.offsetParent !== null;
            })
            .sort((a, b) => {
                // 按DOM顺序和tabindex排序
                const aIndex = parseInt(a.getAttribute('tabindex') || 0);
                const bIndex = parseInt(b.getAttribute('tabindex') || 0);
                
                if (aIndex > 0 && bIndex > 0) return aIndex - bIndex;
                if (aIndex > 0) return -1;
                if (bIndex > 0) return 1;
                
                // 比较DOM位置
                const position = a.compareDocumentPosition(b);
                return position & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1;
            });
    }
    
    /**
     * 设置事件监听器
     */
    setupEventListeners() {
        // Tab键导航
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Tab') {
                this.handleTabKey(e);
            }
        });
        
        // Enter和Space键激活
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                this.handleActivationKey(e);
            }
        });
        
        // Escape键关闭模态框
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                this.handleEscapeKey(e);
            }
        });
        
        // 页面内容变化时更新可聚焦元素
        const observer = new MutationObserver(() => {
            this.updateFocusableElements();
        });
        
        observer.observe(document.body, {
            childList: true,
            subtree: true
        });
        
        // 窗口焦点变化
        window.addEventListener('focus', () => {
            this.updateFocusableElements();
        });
    }
    
    /**
     * 处理Tab键导航
     */
    handleTabKey(e) {
        // 如果模态框打开，限制焦点在模态框内
        if (this.modalOpen && this.currentModal) {
            const modalElements = this.getFocusableElementsInModal(this.currentModal);
            if (modalElements.length === 0) return;
            
            const currentIndex = modalElements.indexOf(document.activeElement);
            let nextIndex;
            
            if (e.shiftKey) {
                // Shift+Tab：向前导航
                nextIndex = currentIndex <= 0 ? modalElements.length - 1 : currentIndex - 1;
            } else {
                // Tab：向后导航
                nextIndex = currentIndex >= modalElements.length - 1 ? 0 : currentIndex + 1;
            }
            
            e.preventDefault();
            modalElements[nextIndex].focus();
            return;
        }
        
        // 正常Tab导航
        const currentIndex = this.focusableElements.indexOf(document.activeElement);
        
        if (currentIndex === -1) {
            // 当前焦点不在可聚焦元素列表中，聚焦第一个元素
            if (this.focusableElements.length > 0) {
                e.preventDefault();
                this.focusableElements[0].focus();
            }
            return;
        }
        
        let nextIndex;
        
        if (e.shiftKey) {
            // Shift+Tab：向前导航
            nextIndex = currentIndex <= 0 ? this.focusableElements.length - 1 : currentIndex - 1;
        } else {
            // Tab：向后导航
            nextIndex = currentIndex >= this.focusableElements.length - 1 ? 0 : currentIndex + 1;
        }
        
        e.preventDefault();
        this.focusableElements[nextIndex].focus();
    }
    
    /**
     * 处理Enter和Space键激活
     */
    handleActivationKey(e) {
        const activeElement = document.activeElement;
        
        // 检查元素是否可激活
        if (!activeElement || activeElement.disabled) return;
        
        // 检查元素是否在可聚焦列表中
        if (!this.focusableElements.includes(activeElement)) return;
        
        // 阻止Space键的默认滚动行为
        if (e.key === ' ' && activeElement.tagName !== 'BUTTON' && activeElement.tagName !== 'A') {
            e.preventDefault();
        }
        
        // 触发点击事件
        if (activeElement.tagName === 'BUTTON' || 
            activeElement.tagName === 'A' || 
            activeElement.getAttribute('role') === 'button' ||
            activeElement.getAttribute('role') === 'tab') {
            
            // 对于自定义元素，触发点击事件
            if (typeof activeElement.click === 'function') {
                activeElement.click();
            } else {
                // 手动触发点击事件
                const event = new MouseEvent('click', {
                    view: window,
                    bubbles: true,
                    cancelable: true
                });
                activeElement.dispatchEvent(event);
            }
        }
    }
    
    /**
     * 处理Escape键
     */
    handleEscapeKey(e) {
        // 关闭所有打开的模态框
        const modals = document.querySelectorAll('.modal-overlay[style*="display: block"], .modal-overlay[style*="display:block"]');
        modals.forEach(modal => {
            const closeButton = modal.querySelector('.modal-close, [data-close-modal]');
            if (closeButton && typeof closeButton.click === 'function') {
                closeButton.click();
            }
        });
        
        // 关闭所有下拉菜单
        const dropdowns = document.querySelectorAll('[aria-expanded="true"]');
        dropdowns.forEach(dropdown => {
            dropdown.setAttribute('aria-expanded', 'false');
        });
    }
    
    /**
     * 设置跳过导航链接
     */
    setupSkipNavigation() {
        const skipLink = document.querySelector('.skip-to-content');
        if (!skipLink) return;
        
        skipLink.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = skipLink.getAttribute('href').substring(1);
            const target = document.getElementById(targetId);
            
            if (target) {
                target.setAttribute('tabindex', '-1');
                target.focus();
                
                // 移除tabindex属性，避免影响正常Tab顺序
                setTimeout(() => {
                    target.removeAttribute('tabindex');
                }, 100);
            }
        });
    }
    
    /**
     * 设置选项卡键盘导航
     */
    setupTabNavigation() {
        const tabLists = document.querySelectorAll('[role="tablist"]');
        
        tabLists.forEach(tabList => {
            const tabs = Array.from(tabList.querySelectorAll('[role="tab"]'));
            if (tabs.length === 0) return;
            
            // 设置箭头键导航
            tabList.addEventListener('keydown', (e) => {
                const currentTab = document.activeElement;
                if (!currentTab || currentTab.getAttribute('role') !== 'tab') return;
                
                const currentIndex = tabs.indexOf(currentTab);
                let nextIndex;
                
                switch (e.key) {
                    case 'ArrowLeft':
                    case 'ArrowUp':
                        e.preventDefault();
                        nextIndex = currentIndex <= 0 ? tabs.length - 1 : currentIndex - 1;
                        this.activateTab(tabs[nextIndex]);
                        break;
                        
                    case 'ArrowRight':
                    case 'ArrowDown':
                        e.preventDefault();
                        nextIndex = currentIndex >= tabs.length - 1 ? 0 : currentIndex + 1;
                        this.activateTab(tabs[nextIndex]);
                        break;
                        
                    case 'Home':
                        e.preventDefault();
                        this.activateTab(tabs[0]);
                        break;
                        
                    case 'End':
                        e.preventDefault();
                        this.activateTab(tabs[tabs.length - 1]);
                        break;
                }
            });
            
            // 设置Tab键切换到对应面板
            tabs.forEach(tab => {
                tab.addEventListener('keydown', (e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        this.activateTab(tab);
                    }
                });
            });
        });
    }
    
    /**
     * 激活选项卡
     */
    activateTab(tab) {
        const tabId = tab.id;
        const panelId = tab.getAttribute('aria-controls');
        const panel = document.getElementById(panelId);
        
        if (!panel) return;
        
        // 更新所有选项卡状态
        const tabList = tab.closest('[role="tablist"]');
        const allTabs = tabList.querySelectorAll('[role="tab"]');
        const allPanels = document.querySelectorAll('[role="tabpanel"]');
        
        allTabs.forEach(t => {
            t.setAttribute('aria-selected', 'false');
            t.classList.remove('active');
            t.tabIndex = -1;
        });
        
        allPanels.forEach(p => {
            p.setAttribute('hidden', '');
            p.classList.remove('active');
        });
        
        // 激活当前选项卡
        tab.setAttribute('aria-selected', 'true');
        tab.classList.add('active');
        tab.tabIndex = 0;
        tab.focus();
        
        // 显示对应面板
        panel.removeAttribute('hidden');
        panel.classList.add('active');
        
        // 触发自定义事件
        const event = new CustomEvent('tabactivated', {
            detail: {
                tabId,
                panelId
            }
        });
        tab.dispatchEvent(event);
    }
    
    /**
     * 设置箭头键导航
     */
    setupArrowKeyNavigation() {
        // 为自定义组件添加箭头键导航
        this.setupArrowKeyForComponent('.resource-filter', '[role="group"]');
        this.setupArrowKeyForComponent('.quick-tags', '[role="group"]');
        this.setupArrowKeyForComponent('.sched-tabs', '[role="group"]');
        
        // 为资源卡片网格添加箭头键导航
        this.setupGridNavigation('.resource-grid', '.resource-card');
        this.setupGridNavigation('.portfolio-grid', '.portfolio-card');
    }
    
    /**
     * 为组件设置箭头键导航
     */
    setupArrowKeyForComponent(containerSelector, itemSelector = 'button') {
        const containers = document.querySelectorAll(containerSelector);
        
        containers.forEach(container => {
            const items = Array.from(container.querySelectorAll(itemSelector));
            if (items.length < 2) return;
            
            container.addEventListener('keydown', (e) => {
                const currentItem = document.activeElement;
                if (!currentItem || !container.contains(currentItem)) return;
                
                const currentIndex = items.indexOf(currentItem);
                if (currentIndex === -1) return;
                
                let nextIndex;
                
                switch (e.key) {
                    case 'ArrowLeft':
                        e.preventDefault();
                        nextIndex = currentIndex <= 0 ? items.length - 1 : currentIndex - 1;
                        items[nextIndex].focus();
                        break;
                        
                    case 'ArrowRight':
                        e.preventDefault();
                        nextIndex = currentIndex >= items.length - 1 ? 0 : currentIndex + 1;
                        items[nextIndex].focus();
                        break;
                        
                    case 'ArrowUp':
                        e.preventDefault();
                        // 向上导航：尝试找到上一行相同位置的元素
                        const cols = this.getGridColumnCount(container);
                        if (cols > 0) {
                            nextIndex = currentIndex - cols;
                            if (nextIndex < 0) nextIndex = items.length + nextIndex;
                            items[nextIndex].focus();
                        }
                        break;
                        
                    case 'ArrowDown':
                        e.preventDefault();
                        // 向下导航：尝试找到下一行相同位置的元素
                        const cols2 = this.getGridColumnCount(container);
                        if (cols2 > 0) {
                            nextIndex = currentIndex + cols2;
                            if (nextIndex >= items.length) nextIndex = nextIndex - items.length;
                            items[nextIndex].focus();
                        }
                        break;
                }
            });
        });
    }
    
    /**
     * 获取网格列数
     */
    getGridColumnCount(container) {
        const style = window.getComputedStyle(container);
        const gridTemplateColumns = style.gridTemplateColumns;
        
        if (!gridTemplateColumns || gridTemplateColumns === 'none') {
            // 不是网格布局，返回0
            return 0;
        }
        
        // 计算列数
        return gridTemplateColumns.split(' ').length;
    }
    
    /**
     * 设置网格导航
     */
    setupGridNavigation(gridSelector, itemSelector) {
        const grids = document.querySelectorAll(gridSelector);
        
        grids.forEach(grid => {
            const items = Array.from(grid.querySelectorAll(itemSelector));
            if (items.length < 2) return;
            
            // 为每个项目添加tabindex
            items.forEach((item, index) => {
                if (!item.hasAttribute('tabindex')) {
                    item.setAttribute('tabindex', '0');
                }
            });
            
            grid.addEventListener('keydown', (e) => {
                const currentItem = document.activeElement;
                if (!currentItem || !grid.contains(currentItem)) return;
                
                const currentIndex = items.indexOf(currentItem);
                if (currentIndex === -1) return;
                
                const cols = this.getGridColumnCount(grid);
                if (cols === 0) return; // 不是网格布局
                
                let nextIndex;
                
                switch (e.key) {
                    case 'ArrowLeft':
                        e.preventDefault();
                        nextIndex = currentIndex <= 0 ? items.length - 1 : currentIndex - 1;
                        items[nextIndex].focus();
                        break;
                        
                    case 'ArrowRight':
                        e.preventDefault();
                        nextIndex = currentIndex >= items.length - 1 ? 0 : currentIndex + 1;
                        items[nextIndex].focus();
                        break;
                        
                    case 'ArrowUp':
                        e.preventDefault();
                        nextIndex = currentIndex - cols;
                        if (nextIndex < 0) {
                            // 移动到最后一行的相同列
                            const row = Math.floor(items.length / cols);
                            nextIndex = items.length - cols + (currentIndex % cols);
                            if (nextIndex >= items.length) nextIndex -= cols;
                        }
                        items[nextIndex].focus();
                        break;
                        
                    case 'ArrowDown':
                        e.preventDefault();
                        nextIndex = currentIndex + cols;
                        if (nextIndex >= items.length) {
                            // 移动到第一行的相同列
                            nextIndex = currentIndex % cols;
                        }
                        items[nextIndex].focus();
                        break;
                        
                    case 'Home':
                        e.preventDefault();
                        items[0].focus();
                        break;
                        
                    case 'End':
                        e.preventDefault();
                        items[items.length - 1].focus();
                        break;
                }
            });
        });
    }
    
    /**
     * 获取模态框内的可聚焦元素
     */
    getFocusableElementsInModal(modal) {
        const selectors = [
            'a[href]',
            'button:not([disabled])',
            'input:not([disabled])',
            'select:not([disabled])',
            'textarea:not([disabled])',
            '[tabindex]:not([tabindex="-1"])',
            '[role="button"]'
        ];
        
        return Array.from(modal.querySelectorAll(selectors.join(', ')))
            .filter(element => {
                const style = window.getComputedStyle(element);
                return style.display !== 'none' && 
                       style.visibility !== 'hidden' && 
                       element.offsetParent !== null;
            });
    }
    
    /**
     * 打开模态框时设置焦点陷阱
     */
    setupModalFocusTrap(modal) {
        this.modalOpen = true;
        this.currentModal = modal;
        
        const focusableElements = this.getFocusableElementsInModal(modal);
        if (focusableElements.length > 0) {
            focusableElements[0].focus();
        }
        
        // 监听Tab键在模态框内循环
        const handleTabKey = (e) => {
            if (e.key === 'Tab') {
                this.handleTabKey(e);
            }
        };
        
        modal._keyboardNavigationHandler = handleTabKey;
        modal.addEventListener('keydown', handleTabKey);
    }
    
    /**
     * 关闭模态框焦点陷阱
     */
    removeModalFocusTrap(modal) {
        this.modalOpen = false;
        this.currentModal = null;
        
        if (modal._keyboardNavigationHandler) {
            modal.removeEventListener('keydown', modal._keyboardNavigationHandler);
            delete modal._keyboardNavigationHandler;
        }
    }
    
    /**
     * 设置焦点到指定元素
     */
    focusElement(selectorOrElement) {
        let element;
        if (typeof selectorOrElement === 'string') {
            element = document.querySelector(selectorOrElement);
        } else {
            element = selectorOrElement;
        }
        
        if (element && typeof element.focus === 'function') {
            element.focus();
            return true;
        }
        return false;
    }
    
    /**
     * 获取当前焦点索引
     */
    getCurrentFocusIndex() {
        return this.focusableElements.indexOf(document.activeElement);
    }
    
    /**
     * 移动到下一个可聚焦元素
     */
    focusNext() {
        const currentIndex = this.getCurrentFocusIndex();
        if (currentIndex === -1 || currentIndex >= this.focusableElements.length - 1) {
            return this.focusElement(this.focusableElements[0]);
        }
        return this.focusElement(this.focusableElements[currentIndex + 1]);
    }
    
    /**
     * 移动到上一个可聚焦元素
     */
    focusPrevious() {
        const currentIndex = this.getCurrentFocusIndex();
        if (currentIndex === -1 || currentIndex <= 0) {
            return this.focusElement(this.focusableElements[this.focusableElements.length - 1]);
        }
        return this.focusElement(this.focusableElements[currentIndex - 1]);
    }
}

// 创建全局实例
window.keyboardNavigation = new KeyboardNavigation();

// 导出供其他模块使用
if (typeof module !== 'undefined' && module.exports) {
    module.exports = KeyboardNavigation;
}