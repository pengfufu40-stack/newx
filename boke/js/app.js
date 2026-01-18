/**
 * 应用主逻辑
 * 负责初始化应用、注册路由、处理事件等
 */

(function() {
    'use strict';

    // 初始化渲染器
    const appContainer = document.getElementById('app');
    const renderer = new Renderer(appContainer);

    // 注册路由
    router.register('/', (params) => {
        const page = parseInt(getUrlParam('page')) || 1;
        const keyword = getUrlParam('keyword') || '';
        renderer.renderHome(page, keyword);
    });

    router.register('/post', (params) => {
        if (params.id) {
            renderer.renderPost(parseInt(params.id));
        } else {
            renderer.render404();
        }
    });

    router.register('/category', (params) => {
        if (params.id) {
            renderer.renderCategory(params.id);
        } else {
            renderer.render404();
        }
    });

    router.register('/archive', () => {
        renderer.renderArchive();
    });

    router.register('/about', () => {
        renderer.renderAbout();
    });

    // 搜索功能
    const searchInput = document.getElementById('searchInput');
    if (searchInput) {
        // 防抖处理搜索
        const handleSearch = debounce((keyword) => {
            if (keyword.trim()) {
                window.location.hash = `#/?keyword=${encodeURIComponent(keyword.trim())}`;
            } else {
                window.location.hash = '#/';
            }
        }, 500);

        searchInput.addEventListener('input', (e) => {
            handleSearch(e.target.value);
        });

        // 回车搜索
        searchInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                const keyword = e.target.value.trim();
                if (keyword) {
                    window.location.hash = `#/?keyword=${encodeURIComponent(keyword)}`;
                }
            }
        });

        // 从URL恢复搜索关键词
        const urlKeyword = getUrlParam('keyword');
        if (urlKeyword) {
            searchInput.value = urlKeyword;
        }

        // 监听hash变化，更新搜索框
        window.addEventListener('hashchange', () => {
            const keyword = getUrlParam('keyword');
            searchInput.value = keyword || '';
        });
    }

    // 初始化返回顶部按钮
    initBackToTop();

    // 配置marked.js
    if (typeof marked !== 'undefined') {
        marked.setOptions({
            highlight: function(code, lang) {
                if (typeof hljs !== 'undefined' && lang && hljs.getLanguage(lang)) {
                    try {
                        return hljs.highlight(code, { language: lang }).value;
                    } catch (error) {
                        console.error('代码高亮失败:', error);
                    }
                }
                return code;
            },
            breaks: true,
            gfm: true
        });
    }

    // 监听点击事件，处理代码复制等功能
    document.addEventListener('click', async (e) => {
        // 处理代码块复制按钮（如果需要的话）
        if (e.target.classList.contains('copy-code-btn')) {
            const codeBlock = e.target.closest('pre').querySelector('code');
            if (codeBlock) {
                const success = await copyToClipboard(codeBlock.textContent);
                if (success) {
                    showToast('代码已复制到剪贴板', 'success');
                } else {
                    showToast('复制失败', 'error');
                }
            }
        }
    });

    // 页面加载完成后的初始化
    window.addEventListener('load', () => {
        // 移除加载动画
        hideLoading();

        // 添加页面过渡效果
        document.body.classList.add('loaded');

        // 输出欢迎信息
        console.log('%c欢迎访问我的博客！', 'color: #3498db; font-size: 24px; font-weight: bold;');
        console.log('%c技术栈: HTML5 + CSS3 + JavaScript (ES6+)', 'color: #2ecc71; font-size: 14px;');
        console.log('%c如有问题或建议，欢迎联系：' + blogData.author.email, 'color: #95a5a6; font-size: 12px;');
    });

    // 性能监控（开发环境）
    if (window.performance && window.performance.timing) {
        window.addEventListener('load', () => {
            setTimeout(() => {
                const timing = window.performance.timing;
                const loadTime = timing.loadEventEnd - timing.navigationStart;
                const domReadyTime = timing.domContentLoadedEventEnd - timing.navigationStart;
                const firstPaintTime = timing.responseEnd - timing.fetchStart;

                console.log('%c性能指标', 'color: #e74c3c; font-size: 16px; font-weight: bold;');
                console.log(`页面加载时间: ${loadTime}ms`);
                console.log(`DOM就绪时间: ${domReadyTime}ms`);
                console.log(`首次渲染时间: ${firstPaintTime}ms`);
            }, 0);
        });
    }

    // 错误处理
    window.addEventListener('error', (e) => {
        console.error('页面错误:', e.error);
        // 可以在这里添加错误上报逻辑
    });

    // 监听浏览器前进后退
    window.addEventListener('popstate', () => {
        router.handleRoute();
    });

    // 响应式导航菜单切换（如果需要的话）
    const initMobileMenu = () => {
        const menuToggle = document.querySelector('.menu-toggle');
        const nav = document.querySelector('.nav');

        if (menuToggle && nav) {
            menuToggle.addEventListener('click', () => {
                nav.classList.toggle('nav--active');
                menuToggle.classList.toggle('menu-toggle--active');
            });

            // 点击导航链接后关闭菜单
            nav.querySelectorAll('.nav__link').forEach(link => {
                link.addEventListener('click', () => {
                    nav.classList.remove('nav--active');
                    menuToggle.classList.remove('menu-toggle--active');
                });
            });
        }
    };

    initMobileMenu();

    // 主题切换功能（可选）
    const initThemeToggle = () => {
        const themeToggle = document.querySelector('.theme-toggle');
        if (!themeToggle) return;

        // 从本地存储读取主题
        const currentTheme = storage.get('theme') || 'light';
        document.documentElement.setAttribute('data-theme', currentTheme);

        themeToggle.addEventListener('click', () => {
            const currentTheme = document.documentElement.getAttribute('data-theme');
            const newTheme = currentTheme === 'light' ? 'dark' : 'light';

            document.documentElement.setAttribute('data-theme', newTheme);
            storage.set('theme', newTheme);

            showToast(`已切换到${newTheme === 'light' ? '浅色' : '深色'}模式`, 'info');
        });
    };

    initThemeToggle();

    // 图片点击预览功能
    const initImagePreview = () => {
        document.addEventListener('click', (e) => {
            if (e.target.tagName === 'IMG' && e.target.closest('.post-detail__content')) {
                const src = e.target.src;
                const modal = createImageModal(src);
                document.body.appendChild(modal);

                setTimeout(() => modal.classList.add('show'), 10);

                modal.addEventListener('click', (e) => {
                    if (e.target === modal || e.target.classList.contains('image-modal__close')) {
                        modal.classList.remove('show');
                        setTimeout(() => document.body.removeChild(modal), 300);
                    }
                });
            }
        });
    };

    const createImageModal = (src) => {
        const modal = document.createElement('div');
        modal.className = 'image-modal';
        modal.innerHTML = `
            <div class="image-modal__content">
                <button class="image-modal__close">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z"/>
                    </svg>
                </button>
                <img src="${src}" alt="预览图片">
            </div>
        `;
        return modal;
    };

    initImagePreview();

    // 键盘快捷键
    const initKeyboardShortcuts = () => {
        document.addEventListener('keydown', (e) => {
            // ESC 键返回首页
            if (e.key === 'Escape' && window.location.hash !== '#/') {
                window.location.hash = '#/';
            }

            // Ctrl/Cmd + K 聚焦搜索框
            if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
                e.preventDefault();
                const searchInput = document.getElementById('searchInput');
                if (searchInput) {
                    searchInput.focus();
                }
            }
        });
    };

    initKeyboardShortcuts();

    // 统计访问（可选，可以集成Google Analytics等）
    const trackPageView = () => {
        const currentPath = window.location.hash || '#/';
        console.log('页面访问:', currentPath);
        // 这里可以添加统计代码
    };

    // 监听路由变化进行统计
    window.addEventListener('hashchange', trackPageView);

    // 初始化时统计一次
    trackPageView();

    // 添加全局提示：开发模式
    if (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1') {
        console.log('%c开发模式', 'background: #f39c12; color: white; padding: 4px 8px; border-radius: 3px;');
    }

    // 导出全局对象（用于调试）
    window.BlogApp = {
        router,
        renderer,
        blogData,
        version: '1.0.0'
    };

    console.log('%c博客系统初始化完成 ✓', 'color: #2ecc71; font-size: 14px; font-weight: bold;');
})();
