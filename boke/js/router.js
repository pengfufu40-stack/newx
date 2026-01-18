/**
 * 路由管理器
 * 负责Hash路由的监听和页面切换
 */
class Router {
    /**
     * 初始化路由器
     */
    constructor() {
        this.routes = {};
        this.currentRoute = null;
        this.init();
    }

    /**
     * 初始化路由监听
     */
    init() {
        // 监听hash变化
        window.addEventListener('hashchange', () => this.handleRoute());

        // 页面加载时处理初始路由
        window.addEventListener('load', () => this.handleRoute());
    }

    /**
     * 注册路由
     * @param {string} path - 路由路径
     * @param {Function} handler - 路由处理函数
     * @returns {Router} - 返回this以支持链式调用
     */
    register(path, handler) {
        this.routes[path] = handler;
        return this;
    }

    /**
     * 处理路由变化
     */
    handleRoute() {
        const hash = window.location.hash.slice(1) || '/';
        const { path, params } = this.parsePath(hash);

        this.currentRoute = { path, params };

        // 查找匹配的路由
        const handler = this.findHandler(path);

        if (handler) {
            try {
                handler(params);
                this.updateActiveNav(path);
            } catch (error) {
                console.error('路由处理失败:', error);
                this.handle404();
            }
        } else {
            this.handle404();
        }
    }

    /**
     * 解析路径和参数
     * @param {string} hash - Hash字符串
     * @returns {Object} - 包含path和params的对象
     */
    parsePath(hash) {
        const parts = hash.split('/');
        const path = parts[0] === '' ? '/' : `/${parts[1]}`;
        const params = {};

        // 解析路由参数
        if (parts.length > 2) {
            if (path === '/post' || path === '/category') {
                params.id = parts[2];
            }
        }

        return { path, params };
    }

    /**
     * 查找路由处理函数
     * @param {string} path - 路由路径
     * @returns {Function|null} - 路由处理函数或null
     */
    findHandler(path) {
        // 精确匹配
        if (this.routes[path]) {
            return this.routes[path];
        }

        // 带参数的路由匹配
        for (const route in this.routes) {
            if (route.includes(':')) {
                const pattern = route.replace(/:[^/]+/g, '([^/]+)');
                const regex = new RegExp(`^${pattern}$`);
                if (regex.test(path)) {
                    return this.routes[route];
                }
            }
        }

        return null;
    }

    /**
     * 处理404错误
     */
    handle404() {
        const container = document.getElementById('app');
        if (container) {
            container.innerHTML = `
                <div class="error-page">
                    <h1 class="error-page__title">404</h1>
                    <p class="error-page__message">页面未找到</p>
                    <a href="#/" class="btn btn--primary">返回首页</a>
                </div>
            `;
        }
    }

    /**
     * 更新导航栏active状态
     * @param {string} path - 当前路径
     */
    updateActiveNav(path) {
        const navLinks = document.querySelectorAll('.nav__link');
        navLinks.forEach(link => {
            link.classList.remove('nav__link--active');
            const href = link.getAttribute('href').slice(1);
            if (href === path || (path === '/' && href === '/')) {
                link.classList.add('nav__link--active');
            }
        });
    }

    /**
     * 导航到指定路径
     * @param {string} path - 目标路径
     */
    navigate(path) {
        window.location.hash = path;
    }

    /**
     * 获取当前路由信息
     * @returns {Object} - 当前路由对象
     */
    getCurrentRoute() {
        return this.currentRoute;
    }
}

// 创建全局路由实例
const router = new Router();
