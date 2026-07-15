/**
 * 设备特性检测服务
 * 检测设备类型、屏幕尺寸、触摸支持等特性，为响应式设计提供数据支持
 */

class DeviceDetector {
    constructor() {
        this.deviceInfo = this.detectDevice();
        this.setupEventListeners();
        this.updateCSSClasses();
    }
    
    /**
     * 检测设备特性
     */
    detectDevice() {
        const userAgent = navigator.userAgent.toLowerCase();
        const screenWidth = window.innerWidth;
        const screenHeight = window.innerHeight;
        const pixelRatio = window.devicePixelRatio || 1;
        
        return {
            // 设备类型检测
            type: this.detectDeviceType(userAgent),
            
            // 屏幕信息
            screen: {
                width: screenWidth,
                height: screenHeight,
                pixelRatio: pixelRatio,
                orientation: screenWidth > screenHeight ? 'landscape' : 'portrait'
            },
            
            // 能力检测
            capabilities: {
                touch: 'ontouchstart' in window || navigator.maxTouchPoints > 0,
                hover: window.matchMedia('(hover: hover)').matches,
                reducedMotion: window.matchMedia('(prefers-reduced-motion: reduce)').matches,
                contrast: window.matchMedia('(prefers-contrast: high)').matches || 
                         window.matchMedia('(prefers-contrast: more)').matches,
                colorScheme: window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
            },
            
            // 浏览器信息
            browser: {
                name: this.detectBrowser(userAgent),
                version: this.detectBrowserVersion(userAgent),
                supports: {
                    cssGrid: CSS.supports('display', 'grid'),
                    cssFlexbox: CSS.supports('display', 'flex'),
                    cssVariables: CSS.supports('--test', '0'),
                    intersectionObserver: 'IntersectionObserver' in window,
                    resizeObserver: 'ResizeObserver' in window
                }
            },
            
            // 断点分类
            breakpoint: this.getBreakpoint(screenWidth),
            
            // 时间戳
            detectedAt: new Date().toISOString()
        };
    }
    
    /**
     * 检测设备类型
     */
    detectDeviceType(userAgent) {
        if (/mobile|android|iphone|ipad|ipod|blackberry|iemobile|opera mini/i.test(userAgent)) {
            if (/tablet|ipad|playbook|silk/i.test(userAgent)) {
                return 'tablet';
            }
            return 'mobile';
        }
        
        if (/tablet|ipad|playbook|silk/i.test(userAgent)) {
            return 'tablet';
        }
        
        return 'desktop';
    }
    
    /**
     * 检测浏览器
     */
    detectBrowser(userAgent) {
        if (userAgent.includes('chrome') && !userAgent.includes('edg')) {
            return 'chrome';
        } else if (userAgent.includes('firefox')) {
            return 'firefox';
        } else if (userAgent.includes('safari') && !userAgent.includes('chrome')) {
            return 'safari';
        } else if (userAgent.includes('edg')) {
            return 'edge';
        } else if (userAgent.includes('opera') || userAgent.includes('opr')) {
            return 'opera';
        } else if (userAgent.includes('trident') || userAgent.includes('msie')) {
            return 'ie';
        }
        return 'unknown';
    }
    
    /**
     * 检测浏览器版本
     */
    detectBrowserVersion(userAgent) {
        const matches = userAgent.match(/(chrome|firefox|safari|edg|opera|opr|version|rv)[\/\s](\d+)/i);
        return matches ? matches[2] : 'unknown';
    }
    
    /**
     * 获取当前断点
     */
    getBreakpoint(width) {
        if (width < 320) return 'xs';      // 超小屏幕
        if (width < 480) return 'sm';      // 小屏幕
        if (width < 768) return 'md';      // 中等屏幕
        if (width < 1024) return 'lg';     // 大屏幕（平板）
        if (width < 1440) return 'xl';     // 超大屏幕
        if (width < 1920) return 'xxl';    // 2K屏幕
        if (width < 3840) return 'xxxl';   // 4K屏幕
        return 'ultra';                    // 超4K屏幕
    }
    
    /**
     * 设置事件监听器
     */
    setupEventListeners() {
        // 窗口大小变化
        let resizeTimeout;
        window.addEventListener('resize', () => {
            clearTimeout(resizeTimeout);
            resizeTimeout = setTimeout(() => {
                this.handleResize();
            }, 250); // 防抖250ms
        });
        
        // 屏幕方向变化
        window.addEventListener('orientationchange', () => {
            setTimeout(() => {
                this.handleResize();
            }, 300);
        });
        
        // 用户偏好变化
        const motionMedia = window.matchMedia('(prefers-reduced-motion: reduce)');
        const contrastMedia = window.matchMedia('(prefers-contrast: high)');
        const colorSchemeMedia = window.matchMedia('(prefers-color-scheme: dark)');
        
        motionMedia.addEventListener('change', () => this.handlePreferenceChange('reducedMotion'));
        contrastMedia.addEventListener('change', () => this.handlePreferenceChange('contrast'));
        colorSchemeMedia.addEventListener('change', () => this.handlePreferenceChange('colorScheme'));
    }
    
    /**
     * 处理窗口大小变化
     */
    handleResize() {
        const oldBreakpoint = this.deviceInfo.breakpoint;
        const oldOrientation = this.deviceInfo.screen.orientation;
        
        this.deviceInfo = this.detectDevice();
        this.updateCSSClasses();
        
        // 触发自定义事件
        const event = new CustomEvent('devicechange', {
            detail: {
                oldBreakpoint,
                newBreakpoint: this.deviceInfo.breakpoint,
                oldOrientation,
                newOrientation: this.deviceInfo.screen.orientation,
                deviceInfo: this.deviceInfo
            }
        });
        window.dispatchEvent(event);
        
        console.log(`设备变化: ${oldBreakpoint} -> ${this.deviceInfo.breakpoint}, ${oldOrientation} -> ${this.deviceInfo.screen.orientation}`);
    }
    
    /**
     * 处理用户偏好变化
     */
    handlePreferenceChange(preference) {
        this.deviceInfo.capabilities[preference] = this.detectDevice().capabilities[preference];
        this.updateCSSClasses();
        
        const event = new CustomEvent('preferencechange', {
            detail: {
                preference,
                value: this.deviceInfo.capabilities[preference],
                deviceInfo: this.deviceInfo
            }
        });
        window.dispatchEvent(event);
        
        console.log(`用户偏好变化: ${preference} = ${this.deviceInfo.capabilities[preference]}`);
    }
    
    /**
     * 更新CSS类
     */
    updateCSSClasses() {
        const html = document.documentElement;
        
        // 移除旧的设备类
        html.classList.remove(
            'device-mobile', 'device-tablet', 'device-desktop',
            'breakpoint-xs', 'breakpoint-sm', 'breakpoint-md', 'breakpoint-lg', 
            'breakpoint-xl', 'breakpoint-xxl', 'breakpoint-xxxl', 'breakpoint-ultra',
            'orientation-portrait', 'orientation-landscape',
            'touch', 'no-touch',
            'hover', 'no-hover',
            'reduced-motion', 'normal-motion',
            'high-contrast', 'normal-contrast',
            'dark-mode', 'light-mode'
        );
        
        // 添加设备类型类
        html.classList.add(`device-${this.deviceInfo.type}`);
        
        // 添加断点类
        html.classList.add(`breakpoint-${this.deviceInfo.breakpoint}`);
        
        // 添加方向类
        html.classList.add(`orientation-${this.deviceInfo.screen.orientation}`);
        
        // 添加能力类
        if (this.deviceInfo.capabilities.touch) {
            html.classList.add('touch');
        } else {
            html.classList.add('no-touch');
        }
        
        if (this.deviceInfo.capabilities.hover) {
            html.classList.add('hover');
        } else {
            html.classList.add('no-hover');
        }
        
        if (this.deviceInfo.capabilities.reducedMotion) {
            html.classList.add('reduced-motion');
        } else {
            html.classList.add('normal-motion');
        }
        
        if (this.deviceInfo.capabilities.contrast) {
            html.classList.add('high-contrast');
        } else {
            html.classList.add('normal-contrast');
        }
        
        if (this.deviceInfo.capabilities.colorScheme === 'dark') {
            html.classList.add('dark-mode');
        } else {
            html.classList.add('light-mode');
        }
    }
    
    /**
     * 获取设备信息
     */
    getInfo() {
        return { ...this.deviceInfo };
    }
    
    /**
     * 检查是否支持特定特性
     */
    supports(feature) {
        switch (feature) {
            case 'cssGrid':
                return this.deviceInfo.browser.supports.cssGrid;
            case 'cssFlexbox':
                return this.deviceInfo.browser.supports.cssFlexbox;
            case 'cssVariables':
                return this.deviceInfo.browser.supports.cssVariables;
            case 'intersectionObserver':
                return this.deviceInfo.browser.supports.intersectionObserver;
            case 'resizeObserver':
                return this.deviceInfo.browser.supports.resizeObserver;
            case 'touch':
                return this.deviceInfo.capabilities.touch;
            case 'hover':
                return this.deviceInfo.capabilities.hover;
            default:
                return false;
        }
    }
    
    /**
     * 检查当前断点
     */
    isBreakpoint(breakpoint) {
        const breakpoints = ['xs', 'sm', 'md', 'lg', 'xl', 'xxl', 'xxxl', 'ultra'];
        const currentIndex = breakpoints.indexOf(this.deviceInfo.breakpoint);
        const targetIndex = breakpoints.indexOf(breakpoint);
        
        if (targetIndex === -1) return false;
        
        return currentIndex >= targetIndex;
    }
    
    /**
     * 获取推荐字体大小
     */
    getRecommendedFontSize() {
        const baseSizes = {
            xs: 14,  // 超小屏幕
            sm: 14,  // 小屏幕
            md: 15,  // 中等屏幕
            lg: 16,  // 大屏幕（平板）
            xl: 16,  // 超大屏幕
            xxl: 17, // 2K屏幕
            xxxl: 18, // 4K屏幕
            ultra: 20 // 超4K屏幕
        };
        
        const baseSize = baseSizes[this.deviceInfo.breakpoint] || 16;
        
        // 根据像素密度调整
        const pixelRatio = this.deviceInfo.screen.pixelRatio;
        if (pixelRatio >= 2) {
            return baseSize + 1; // 高DPI屏幕增加1px
        }
        
        // 根据用户偏好调整
        if (this.deviceInfo.capabilities.contrast) {
            return baseSize + 1; // 高对比度模式增加1px
        }
        
        return baseSize;
    }
    
    /**
     * 获取推荐触摸目标尺寸
     */
    getRecommendedTouchTarget() {
        if (this.deviceInfo.capabilities.touch) {
            // 触摸设备：最小44px
            const baseSize = 44;
            
            // 根据屏幕尺寸调整
            if (this.deviceInfo.screen.width >= 3840) {
                return 56; // 超大屏幕
            } else if (this.deviceInfo.screen.width >= 1920) {
                return 48; // 大屏幕
            }
            
            return baseSize;
        }
        
        // 非触摸设备：最小28px
        return 28;
    }
    
    /**
     * 应用响应式调整
     */
    applyResponsiveAdjustments() {
        const html = document.documentElement;
        
        // 设置基础字体大小
        const fontSize = this.getRecommendedFontSize();
        html.style.fontSize = `${fontSize}px`;
        
        // 设置CSS变量
        html.style.setProperty('--recommended-font-size', `${fontSize}px`);
        html.style.setProperty('--touch-target-size', `${this.getRecommendedTouchTarget()}px`);
        html.style.setProperty('--device-type', this.deviceInfo.type);
        html.style.setProperty('--breakpoint', this.deviceInfo.breakpoint);
        
        // 根据用户偏好调整动画
        if (this.deviceInfo.capabilities.reducedMotion) {
            html.style.setProperty('--transition-sm', '0s');
            html.style.setProperty('--transition-md', '0s');
            html.style.setProperty('--transition-lg', '0s');
        }
    }
}

// 创建全局实例
window.deviceDetector = new DeviceDetector();

// 初始化完成后应用响应式调整
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
        window.deviceDetector.applyResponsiveAdjustments();
    });
} else {
    window.deviceDetector.applyResponsiveAdjustments();
}

// 导出供其他模块使用
if (typeof module !== 'undefined' && module.exports) {
    module.exports = DeviceDetector;
}