/**
 * UI可访问性优化 - 对比度工具函数
 * 实现WCAG对比度计算和颜色合规验证
 */

/**
 * 计算颜色的相对亮度（WCAG定义）
 * @param {number} r - 红色分量 (0-255)
 * @param {number} g - 绿色分量 (0-255)
 * @param {number} b - 蓝色分量 (0-255)
 * @returns {number} 相对亮度 (0-1)
 */
function calculateRelativeLuminance(r, g, b) {
    // 将sRGB分量转换为线性值
    const rs = r / 255;
    const gs = g / 255;
    const bs = b / 255;
    
    const rLinear = rs <= 0.03928 ? rs / 12.92 : Math.pow((rs + 0.055) / 1.055, 2.4);
    const gLinear = gs <= 0.03928 ? gs / 12.92 : Math.pow((gs + 0.055) / 1.055, 2.4);
    const bLinear = bs <= 0.03928 ? bs / 12.92 : Math.pow((bs + 0.055) / 1.055, 2.4);
    
    return 0.2126 * rLinear + 0.7152 * gLinear + 0.0722 * bLinear;
}

/**
 * 将十六进制颜色转换为RGB分量
 * @param {string} hex - 十六进制颜色 (如 "#RRGGBB" 或 "#RGB")
 * @returns {Object} 包含r,g,b分量的对象
 */
function hexToRgb(hex) {
    // 移除#号
    hex = hex.replace(/^#/, '');
    
    // 处理缩写格式 (#RGB)
    if (hex.length === 3) {
        hex = hex.split('').map(ch => ch + ch).join('');
    }
    
    // 解析RGB分量
    const r = parseInt(hex.substring(0, 2), 16);
    const g = parseInt(hex.substring(2, 4), 16);
    const b = parseInt(hex.substring(4, 6), 16);
    
    return { r, g, b };
}

/**
 * 解析CSS颜色字符串为RGB分量
 * 支持格式: #RRGGBB, #RGB, rgb(), rgba()
 * @param {string} colorStr - CSS颜色字符串
 * @returns {Object} 包含r,g,b分量的对象
 */
function parseColor(colorStr) {
    // 十六进制颜色
    if (colorStr.startsWith('#')) {
        return hexToRgb(colorStr);
    }
    
    // rgb() 或 rgba() 格式
    const rgbMatch = colorStr.match(/rgba?\((\d+),\s*(\d+),\s*(\d+)(?:,\s*[\d.]+)?\)/);
    if (rgbMatch) {
        return {
            r: parseInt(rgbMatch[1]),
            g: parseInt(rgbMatch[2]),
            b: parseInt(rgbMatch[3])
        };
    }
    
    // 简单颜色名称映射（仅支持常见颜色）
    const colorMap = {
        'white': { r: 255, g: 255, b: 255 },
        'black': { r: 0, g: 0, b: 0 },
        'red': { r: 255, g: 0, b: 0 },
        'green': { r: 0, g: 255, b: 0 },
        'blue': { r: 0, g: 0, b: 255 }
    };
    
    if (colorMap[colorStr.toLowerCase()]) {
        return colorMap[colorStr.toLowerCase()];
    }
    
    // 默认返回黑色
    console.warn(`无法解析颜色: ${colorStr}, 使用黑色作为默认值`);
    return { r: 0, g: 0, b: 0 };
}

/**
 * 计算两个颜色之间的对比度比率（WCAG标准）
 * @param {string} color1 - 前景色
 * @param {string} color2 - 背景色
 * @returns {number} 对比度比率
 */
function calculateContrastRatio(color1, color2) {
    const rgb1 = parseColor(color1);
    const rgb2 = parseColor(color2);
    
    const L1 = calculateRelativeLuminance(rgb1.r, rgb1.g, rgb1.b);
    const L2 = calculateRelativeLuminance(rgb2.r, rgb2.g, rgb2.b);
    
    // 确保L1是较亮的颜色
    const lighter = Math.max(L1, L2);
    const darker = Math.min(L1, L2);
    
    // 计算对比度比率
    return (lighter + 0.05) / (darker + 0.05);
}

/**
 * 验证颜色组合是否符合WCAG标准
 * @param {string} foreground - 前景色
 * @param {string} background - 背景色
 * @param {string} textSize - 文字大小 ('normal' 或 'large')
 * @returns {Object} 验证结果
 */
function validateColorCompliance(foreground, background, textSize = 'normal') {
    const contrastRatio = calculateContrastRatio(foreground, background);
    
    // WCAG AA标准
    const requiredRatio = textSize === 'large' ? 3.0 : 4.5;
    const isCompliant = contrastRatio >= requiredRatio;
    
    // WCAG AAA标准（可选）
    const aaaRequiredRatio = textSize === 'large' ? 4.5 : 7.0;
    const isAAACompliant = contrastRatio >= aaaRequiredRatio;
    
    return {
        isCompliant,
        isAAACompliant,
        contrastRatio: parseFloat(contrastRatio.toFixed(2)),
        requiredRatio,
        level: isCompliant ? (isAAACompliant ? 'AAA' : 'AA') : 'FAIL',
        suggestions: !isCompliant ? generateColorSuggestions(foreground, background, requiredRatio) : []
    };
}

/**
 * 生成颜色调整建议
 * @param {string} foreground - 前景色
 * @param {string} background - 背景色
 * @param {number} requiredRatio - 所需对比度比率
 * @returns {Array} 调整建议数组
 */
function generateColorSuggestions(foreground, background, requiredRatio) {
    const suggestions = [];
    const fgRgb = parseColor(foreground);
    const bgRgb = parseColor(background);
    
    // 建议1: 调整前景色亮度
    suggestions.push({
        type: 'adjust_foreground',
        description: '增加前景色亮度以提高对比度',
        example: adjustColorBrightness(foreground, 1.5)
    });
    
    // 建议2: 调整背景色亮度
    suggestions.push({
        type: 'adjust_background',
        description: '降低背景色亮度以提高对比度',
        example: adjustColorBrightness(background, 0.7)
    });
    
    // 建议3: 使用高对比度颜色组合
    suggestions.push({
        type: 'high_contrast_pair',
        description: '使用预设的高对比度颜色组合',
        examples: [
            { foreground: '#ffffff', background: '#000000', ratio: 21.0 },
            { foreground: '#000000', background: '#ffffff', ratio: 21.0 },
            { foreground: '#ffffff', background: '#0066cc', ratio: 7.2 },
            { foreground: '#000000', background: '#f0f0f0', ratio: 12.6 }
        ]
    });
    
    return suggestions;
}

/**
 * 调整颜色亮度
 * @param {string} color - 原始颜色
 * @param {number} factor - 亮度因子 (>1变亮, <1变暗)
 * @returns {string} 调整后的颜色
 */
function adjustColorBrightness(color, factor) {
    const rgb = parseColor(color);
    
    const r = Math.min(255, Math.max(0, Math.round(rgb.r * factor)));
    const g = Math.min(255, Math.max(0, Math.round(rgb.g * factor)));
    const b = Math.min(255, Math.max(0, Math.round(rgb.b * factor)));
    
    return `#${r.toString(16).padStart(2, '0')}${g.toString(16).padStart(2, '0')}${b.toString(16).padStart(2, '0')}`;
}

/**
 * 实时对比度检测器
 * 扫描页面元素并标记对比度不合规的元素
 */
class ContrastDetector {
    constructor() {
        this.violations = [];
        this.highlightStyleId = 'contrast-detector-highlight';
    }
    
    /**
     * 扫描页面中的所有文本元素
     */
    scanPage() {
        this.violations = [];
        
        // 获取所有包含文本的元素
        const textElements = this.getTextElements();
        
        textElements.forEach(element => {
            const contrastInfo = this.checkElementContrast(element);
            if (contrastInfo && !contrastInfo.isCompliant) {
                this.violations.push({
                    element,
                    contrastInfo,
                    computedStyles: window.getComputedStyle(element)
                });
            }
        });
        
        return this.violations;
    }
    
    /**
     * 获取页面中的所有文本元素
     */
    getTextElements() {
        // 选择可能包含文本的元素
        const selectors = [
            'p', 'span', 'div', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6',
            'a', 'button', 'label', 'li', 'td', 'th',
            '[class*="text"]', '[class*="label"]', '[class*="title"]'
        ];
        
        const elements = [];
        selectors.forEach(selector => {
            const found = document.querySelectorAll(selector);
            found.forEach(el => {
                if (el.textContent && el.textContent.trim().length > 0) {
                    elements.push(el);
                }
            });
        });
        
        return Array.from(new Set(elements)); // 去重
    }
    
    /**
     * 检查单个元素的对比度
     */
    checkElementContrast(element) {
        const style = window.getComputedStyle(element);
        const foreground = style.color;
        const background = this.getEffectiveBackground(element);
        
        if (!foreground || !background || foreground === 'rgba(0, 0, 0, 0)') {
            return null;
        }
        
        // 判断文字大小
        const fontSize = parseFloat(style.fontSize);
        const fontWeight = parseInt(style.fontWeight) || 400;
        const isLargeText = fontSize >= 18 || (fontSize >= 14 && fontWeight >= 700);
        
        return validateColorCompliance(foreground, background, isLargeText ? 'large' : 'normal');
    }
    
    /**
     * 获取元素的有效背景色
     */
    getEffectiveBackground(element) {
        let current = element;
        while (current && current !== document.body) {
            const bg = window.getComputedStyle(current).backgroundColor;
            if (bg && bg !== 'rgba(0, 0, 0, 0)' && bg !== 'transparent') {
                return bg;
            }
            current = current.parentElement;
        }
        return window.getComputedStyle(document.body).backgroundColor;
    }
    
    /**
     * 高亮显示对比度不合规的元素
     */
    highlightViolations() {
        this.removeHighlights();
        
        const style = document.createElement('style');
        style.id = this.highlightStyleId;
        style.textContent = `
            .contrast-violation {
                outline: 3px solid #ff5252 !important;
                outline-offset: 2px !important;
                position: relative !important;
            }
            .contrast-violation::after {
                content: '⚠️ 对比度不足';
                position: absolute;
                top: -25px;
                left: 0;
                background: #ff5252;
                color: white;
                padding: 2px 6px;
                font-size: 10px;
                border-radius: 3px;
                z-index: 10000;
                white-space: nowrap;
            }
        `;
        document.head.appendChild(style);
        
        this.violations.forEach(violation => {
            violation.element.classList.add('contrast-violation');
            
            // 添加提示信息
            const tooltip = document.createElement('div');
            tooltip.className = 'contrast-tooltip';
            tooltip.textContent = `对比度: ${violation.contrastInfo.contrastRatio.toFixed(2)}:1 (需要: ${violation.contrastInfo.requiredRatio}:1)`;
            tooltip.style.cssText = `
                position: absolute;
                background: #333;
                color: white;
                padding: 4px 8px;
                border-radius: 4px;
                font-size: 12px;
                z-index: 10001;
                pointer-events: none;
                white-space: nowrap;
            `;
            
            violation.element.appendChild(tooltip);
        });
    }
    
    /**
     * 移除高亮
     */
    removeHighlights() {
        const style = document.getElementById(this.highlightStyleId);
        if (style) {
            style.remove();
        }
        
        document.querySelectorAll('.contrast-violation').forEach(el => {
            el.classList.remove('contrast-violation');
            const tooltip = el.querySelector('.contrast-tooltip');
            if (tooltip) {
                tooltip.remove();
            }
        });
    }
    
    /**
     * 生成检测报告
     */
    generateReport() {
        return {
            totalElementsScanned: this.getTextElements().length,
            violations: this.violations.length,
            violationDetails: this.violations.map(v => ({
                element: v.element.tagName.toLowerCase() + (v.element.id ? `#${v.element.id}` : '') + (v.element.className ? `.${v.element.className}` : ''),
                text: v.element.textContent.trim().substring(0, 50) + '...',
                contrastRatio: v.contrastInfo.contrastRatio,
                requiredRatio: v.contrastInfo.requiredRatio,
                foreground: v.computedStyles.color,
                background: this.getEffectiveBackground(v.element)
            })),
            summary: this.violations.length === 0 
                ? '✅ 所有元素都符合WCAG对比度标准'
                : `❌ 发现 ${this.violations.length} 个对比度问题`
        };
    }
}

/**
 * 初始化对比度检测器（开发模式使用）
 */
function initContrastDetector() {
    if (process.env.NODE_ENV === 'development' || window.location.hostname === 'localhost') {
        window.contrastDetector = new ContrastDetector();
        
        // 添加键盘快捷键 Ctrl+Shift+C 触发检测
        document.addEventListener('keydown', (e) => {
            if (e.ctrlKey && e.shiftKey && e.key === 'C') {
                e.preventDefault();
                const violations = window.contrastDetector.scanPage();
                window.contrastDetector.highlightViolations();
                
                const report = window.contrastDetector.generateReport();
                console.log('对比度检测报告:', report);
                
                if (report.violations > 0) {
                    console.warn(`发现 ${report.violations} 个对比度问题:`);
                    report.violationDetails.forEach(detail => {
                        console.warn(`- ${detail.element}: "${detail.text}" (对比度: ${detail.contrastRatio}:1, 需要: ${detail.requiredRatio}:1)`);
                    });
                }
            }
        });
        
        console.log('对比度检测器已初始化。按 Ctrl+Shift+C 扫描页面。');
    }
}

// 导出函数供其他模块使用
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        calculateContrastRatio,
        validateColorCompliance,
        parseColor,
        calculateRelativeLuminance,
        ContrastDetector,
        initContrastDetector
    };
} else {
    // 浏览器环境
    window.ContrastUtils = {
        calculateContrastRatio,
        validateColorCompliance,
        parseColor,
        calculateRelativeLuminance,
        ContrastDetector,
        initContrastDetector
    };
    
    // 自动初始化（开发模式）
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initContrastDetector);
    } else {
        initContrastDetector();
    }
}