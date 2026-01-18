/**
 * 工具函数集合
 * 提供日期格式化、防抖节流、图片懒加载等通用功能
 */

/**
 * 格式化日期
 * @param {string} dateString - 日期字符串 (YYYY-MM-DD)
 * @param {string} format - 格式类型: 'full' | 'short' | 'relative'
 * @returns {string} - 格式化后的日期
 */
const formatDate = (dateString, format = 'full') => {
    const date = new Date(dateString);
    const now = new Date();
    const year = date.getFullYear();
    const month = date.getMonth() + 1;
    const day = date.getDate();

    if (format === 'short') {
        return `${month}月${day}日`;
    }

    if (format === 'relative') {
        const diffTime = now - date;
        const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));

        if (diffDays === 0) return '今天';
        if (diffDays === 1) return '昨天';
        if (diffDays < 7) return `${diffDays}天前`;
        if (diffDays < 30) return `${Math.floor(diffDays / 7)}周前`;
        if (diffDays < 365) return `${Math.floor(diffDays / 30)}个月前`;
        return `${Math.floor(diffDays / 365)}年前`;
    }

    // full 格式
    return `${year}年${month}月${day}日`;
};

/**
 * 防抖函数
 * @param {Function} func - 要执行的函数
 * @param {number} wait - 等待时间(毫秒)
 * @returns {Function} - 防抖后的函数
 */
const debounce = (func, wait = 300) => {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func.apply(this, args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
};

/**
 * 节流函数
 * @param {Function} func - 要执行的函数
 * @param {number} limit - 时间间隔(毫秒)
 * @returns {Function} - 节流后的函数
 */
const throttle = (func, limit = 300) => {
    let inThrottle;
    return function executedFunction(...args) {
        if (!inThrottle) {
            func.apply(this, args);
            inThrottle = true;
            setTimeout(() => (inThrottle = false), limit);
        }
    };
};

/**
 * 图片懒加载
 * @param {string} selector - 图片选择器
 */
const lazyLoadImages = (selector = 'img[loading="lazy"]') => {
    const images = document.querySelectorAll(selector);

    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    if (img.dataset.src) {
                        img.src = img.dataset.src;
                        img.classList.add('loaded');
                        observer.unobserve(img);
                    }
                }
            });
        });

        images.forEach(img => imageObserver.observe(img));
    } else {
        // 不支持 IntersectionObserver 的浏览器直接加载
        images.forEach(img => {
            if (img.dataset.src) {
                img.src = img.dataset.src;
            }
        });
    }
};

/**
 * 截断文本
 * @param {string} text - 原始文本
 * @param {number} maxLength - 最大长度
 * @param {string} suffix - 后缀（默认为...）
 * @returns {string} - 截断后的文本
 */
const truncateText = (text, maxLength = 100, suffix = '...') => {
    if (text.length <= maxLength) return text;
    return text.substring(0, maxLength - suffix.length) + suffix;
};

/**
 * 高亮关键词
 * @param {string} text - 原始文本
 * @param {string} keyword - 关键词
 * @returns {string} - 高亮后的HTML
 */
const highlightKeyword = (text, keyword) => {
    if (!keyword) return text;
    const regex = new RegExp(`(${escapeRegExp(keyword)})`, 'gi');
    return text.replace(regex, '<mark class="highlight">$1</mark>');
};

/**
 * 转义正则表达式特殊字符
 * @param {string} string - 原始字符串
 * @returns {string} - 转义后的字符串
 */
const escapeRegExp = (string) => {
    return string.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
};

/**
 * 平滑滚动到元素
 * @param {string|HTMLElement} target - 目标元素或选择器
 * @param {number} offset - 偏移量（像素）
 */
const smoothScrollTo = (target, offset = 0) => {
    const element = typeof target === 'string'
        ? document.querySelector(target)
        : target;

    if (element) {
        const elementPosition = element.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - offset;

        window.scrollTo({
            top: offsetPosition,
            behavior: 'smooth'
        });
    }
};

/**
 * 返回顶部
 */
const scrollToTop = () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
};

/**
 * 监听滚动显示/隐藏返回顶部按钮
 * @param {string} buttonSelector - 按钮选择器
 * @param {number} threshold - 显示阈值（像素）
 */
const initBackToTop = (buttonSelector = '#backToTop', threshold = 300) => {
    const button = document.querySelector(buttonSelector);
    if (!button) return;

    const toggleButton = () => {
        if (window.pageYOffset > threshold) {
            button.classList.add('show');
        } else {
            button.classList.remove('show');
        }
    };

    window.addEventListener('scroll', throttle(toggleButton, 200));
    button.addEventListener('click', scrollToTop);
};

/**
 * 复制文本到剪贴板
 * @param {string} text - 要复制的文本
 * @returns {Promise<boolean>} - 是否成功
 */
const copyToClipboard = async (text) => {
    try {
        if (navigator.clipboard) {
            await navigator.clipboard.writeText(text);
            return true;
        } else {
            // 降级方案
            const textarea = document.createElement('textarea');
            textarea.value = text;
            textarea.style.position = 'fixed';
            textarea.style.opacity = '0';
            document.body.appendChild(textarea);
            textarea.select();
            const success = document.execCommand('copy');
            document.body.removeChild(textarea);
            return success;
        }
    } catch (error) {
        console.error('复制失败:', error);
        return false;
    }
};

/**
 * 生成唯一ID
 * @returns {string} - 唯一ID
 */
const generateId = () => {
    return Date.now().toString(36) + Math.random().toString(36).substr(2);
};

/**
 * 获取URL参数
 * @param {string} name - 参数名
 * @returns {string|null} - 参数值
 */
const getUrlParam = (name) => {
    const urlParams = new URLSearchParams(window.location.search);
    return urlParams.get(name);
};

/**
 * 设置URL参数（不刷新页面）
 * @param {string} name - 参数名
 * @param {string} value - 参数值
 */
const setUrlParam = (name, value) => {
    const url = new URL(window.location);
    url.searchParams.set(name, value);
    window.history.pushState({}, '', url);
};

/**
 * 本地存储封装
 */
const storage = {
    /**
     * 设置存储
     * @param {string} key - 键名
     * @param {*} value - 值
     * @param {number} expires - 过期时间（毫秒）
     */
    set(key, value, expires = null) {
        const item = {
            value,
            expires: expires ? Date.now() + expires : null
        };
        localStorage.setItem(key, JSON.stringify(item));
    },

    /**
     * 获取存储
     * @param {string} key - 键名
     * @returns {*} - 值或null
     */
    get(key) {
        const itemStr = localStorage.getItem(key);
        if (!itemStr) return null;

        try {
            const item = JSON.parse(itemStr);
            // 检查是否过期
            if (item.expires && Date.now() > item.expires) {
                localStorage.removeItem(key);
                return null;
            }
            return item.value;
        } catch (error) {
            return null;
        }
    },

    /**
     * 删除存储
     * @param {string} key - 键名
     */
    remove(key) {
        localStorage.removeItem(key);
    },

    /**
     * 清空所有存储
     */
    clear() {
        localStorage.clear();
    }
};

/**
 * 显示提示消息
 * @param {string} message - 消息内容
 * @param {string} type - 消息类型: 'success' | 'error' | 'info' | 'warning'
 * @param {number} duration - 显示时长（毫秒）
 */
const showToast = (message, type = 'info', duration = 3000) => {
    // 创建toast元素
    const toast = document.createElement('div');
    toast.className = `toast toast--${type}`;
    toast.textContent = message;

    // 添加到页面
    document.body.appendChild(toast);

    // 触发动画
    setTimeout(() => toast.classList.add('toast--show'), 10);

    // 自动移除
    setTimeout(() => {
        toast.classList.remove('toast--show');
        setTimeout(() => document.body.removeChild(toast), 300);
    }, duration);
};

/**
 * 解析Markdown中的代码块语言
 * @param {string} className - 代码块的class名
 * @returns {string} - 语言类型
 */
const getCodeLanguage = (className) => {
    if (!className) return '';
    const match = className.match(/language-(\w+)/);
    return match ? match[1] : '';
};

/**
 * 阅读时间估算
 * @param {string} text - 文本内容
 * @param {number} wordsPerMinute - 每分钟阅读字数（中文约300字）
 * @returns {number} - 预计阅读时间（分钟）
 */
const estimateReadingTime = (text, wordsPerMinute = 300) => {
    const chineseChars = (text.match(/[\u4e00-\u9fa5]/g) || []).length;
    const englishWords = (text.match(/[a-zA-Z]+/g) || []).length;
    const totalWords = chineseChars + englishWords;
    return Math.ceil(totalWords / wordsPerMinute);
};

/**
 * 添加页面加载动画
 */
const showLoading = () => {
    const loading = document.querySelector('.loading');
    if (loading) {
        loading.style.display = 'flex';
    }
};

/**
 * 移除页面加载动画
 */
const hideLoading = () => {
    const loading = document.querySelector('.loading');
    if (loading) {
        loading.style.display = 'none';
    }
};

/**
 * 等待指定时间
 * @param {number} ms - 毫秒数
 * @returns {Promise}
 */
const sleep = (ms) => {
    return new Promise(resolve => setTimeout(resolve, ms));
};
