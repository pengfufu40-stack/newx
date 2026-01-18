# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## 项目说明

这是一个纯前端博客系统，使用HTML5、CSS3和原生JavaScript开发，无需后端和数据库。所有数据通过JavaScript对象存储。

## 核心架构模式

### 单页应用（SPA）架构

```
┌─────────────────────────────────────┐
│         index.html (主页面)          │
└─────────────────────────────────────┘
                 ↓
┌─────────────────────────────────────┐
│      Router (Hash路由管理)           │
├─────────────────────────────────────┤
│  #/ → 首页                           │
│  #/post/:id → 文章详情               │
│  #/category/:name → 分类页           │
│  #/archive → 归档页                  │
│  #/about → 关于页                    │
└─────────────────────────────────────┘
                 ↓
┌─────────────────────────────────────┐
│      Renderer (页面渲染)             │
├─────────────────────────────────────┤
│  • 读取 data.js 中的数据             │
│  • 生成HTML结构                      │
│  • 更新DOM                           │
└─────────────────────────────────────┘
```

### 数据层设计

所有数据存储在 `js/data.js` 文件中：

```javascript
const blogData = {
    // 文章数据
    posts: [...],
    // 分类数据
    categories: [...],
    // 作者信息
    author: {...},
    // 网站配置
    config: {...}
};
```

## HTML编码规范

### 1. 语义化标签使用

**必须使用语义化标签**：

```html
<!-- 好的示例 -->
<header>
    <nav>
        <ul>
            <li><a href="#/">首页</a></li>
        </ul>
    </nav>
</header>

<main>
    <article class="post">
        <header>
            <h1>文章标题</h1>
            <time datetime="2026-01-18">2026年1月18日</time>
        </header>
        <section class="post-content">
            <!-- 内容 -->
        </section>
    </article>
</main>

<footer>
    <p>&copy; 2026 博客名称</p>
</footer>

<!-- 不好的示例 -->
<div class="header">
    <div class="nav">
        <div class="menu-item"><a href="#/">首页</a></div>
    </div>
</div>
```

### 2. 必需的meta标签

```html
<!DOCTYPE html>
<html lang="zh-CN">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name="description" content="博客描述">
    <meta name="keywords" content="关键词1, 关键词2">
    <title>页面标题</title>
</head>
```

### 3. 结构清晰性

- 使用缩进（2空格）
- 标签必须闭合
- 属性值必须使用双引号
- class命名使用BEM规范

```html
<!-- BEM命名示例 -->
<div class="post-card">
  <img class="post-card__cover" src="..." alt="...">
  <h2 class="post-card__title">标题</h2>
  <p class="post-card__summary">摘要</p>
  <a class="post-card__link post-card__link--primary" href="...">阅读更多</a>
</div>
```

## CSS编码规范

### 1. 使用CSS变量

**必须在:root中定义全局变量**：

```css
:root {
    /* 颜色 */
    --primary-color: #3498db;
    --secondary-color: #2ecc71;
    --text-color: #333333;
    --text-light: #666666;
    --bg-color: #f5f7fa;
    --card-bg: #ffffff;
    --border-color: #e0e0e0;

    /* 间距 */
    --spacing-xs: 4px;
    --spacing-sm: 8px;
    --spacing-md: 16px;
    --spacing-lg: 24px;
    --spacing-xl: 32px;

    /* 字体 */
    --font-size-sm: 14px;
    --font-size-base: 16px;
    --font-size-lg: 18px;
    --font-size-xl: 24px;
    --font-size-xxl: 32px;

    /* 圆角 */
    --radius-sm: 4px;
    --radius-md: 8px;
    --radius-lg: 12px;

    /* 阴影 */
    --shadow-sm: 0 2px 4px rgba(0,0,0,0.1);
    --shadow-md: 0 4px 8px rgba(0,0,0,0.12);
    --shadow-lg: 0 8px 16px rgba(0,0,0,0.15);

    /* 过渡 */
    --transition-fast: 0.15s ease;
    --transition-base: 0.3s ease;
    --transition-slow: 0.5s ease;
}
```

### 2. BEM命名规范

```css
/* Block */
.post-card {}

/* Element */
.post-card__title {}
.post-card__cover {}
.post-card__summary {}

/* Modifier */
.post-card--featured {}
.post-card__title--large {}
```

### 3. 响应式设计断点

```css
/* 移动端优先 */
.container {
    width: 100%;
    padding: var(--spacing-md);
}

/* 平板 */
@media (min-width: 768px) {
    .container {
        max-width: 720px;
        margin: 0 auto;
    }
}

/* 桌面 */
@media (min-width: 1024px) {
    .container {
        max-width: 1200px;
    }
}
```

### 4. Flexbox/Grid布局

**优先使用现代布局方式**：

```css
/* Grid布局 - 文章列表 */
.post-list {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
    gap: var(--spacing-lg);
}

/* Flexbox布局 - 导航栏 */
.navbar {
    display: flex;
    justify-content: space-between;
    align-items: center;
}
```

### 5. 过渡和动画

```css
/* 统一使用CSS变量定义的过渡时间 */
.post-card {
    transition: transform var(--transition-base),
                box-shadow var(--transition-base);
}

.post-card:hover {
    transform: translateY(-4px);
    box-shadow: var(--shadow-lg);
}

/* 页面切换动画 */
@keyframes fadeIn {
    from {
        opacity: 0;
        transform: translateY(20px);
    }
    to {
        opacity: 1;
        transform: translateY(0);
    }
}

.page-content {
    animation: fadeIn var(--transition-base);
}
```

## JavaScript编码规范

### 1. ES6+语法

**必须使用现代JavaScript语法**：

```javascript
// 使用 const/let，不使用 var
const config = { ... };
let currentPage = 1;

// 使用箭头函数
const filterPosts = (posts, category) => {
    return posts.filter(post => post.category === category);
};

// 使用模板字符串
const html = `
    <h1>${post.title}</h1>
    <p>${post.summary}</p>
`;

// 使用解构
const { title, author, date } = post;

// 使用展开运算符
const newPost = { ...post, views: 100 };
```

### 2. 模块化设计

**每个JS文件应该有单一职责**：

```javascript
// router.js - 路由管理
class Router {
    constructor() {
        this.routes = {};
        this.currentRoute = null;
    }

    register(path, handler) {
        this.routes[path] = handler;
        return this;
    }

    navigate(path) {
        window.location.hash = path;
    }
}

// render.js - 页面渲染
class Renderer {
    constructor(container) {
        this.container = container;
    }

    render(html) {
        this.container.innerHTML = html;
    }

    clear() {
        this.container.innerHTML = '';
    }
}

// utils.js - 工具函数
const formatDate = (dateString) => {
    const date = new Date(dateString);
    return `${date.getFullYear()}年${date.getMonth()+1}月${date.getDate()}日`;
};

const debounce = (func, wait) => {
    let timeout;
    return function(...args) {
        clearTimeout(timeout);
        timeout = setTimeout(() => func.apply(this, args), wait);
    };
};
```

### 3. 命名规范

```javascript
// 类名：PascalCase
class PostRenderer { }
class RouterManager { }

// 函数/变量：camelCase
const renderPostList = () => { };
const currentPage = 1;

// 常量：UPPER_SNAKE_CASE
const MAX_POSTS_PER_PAGE = 10;
const API_BASE_URL = 'https://...';

// 私有方法/属性：下划线前缀
class Router {
    _parseHash() { }
    _routes = {};
}
```

### 4. 错误处理

```javascript
// 必须进行错误处理
const loadPost = (postId) => {
    try {
        const post = blogData.posts.find(p => p.id === postId);
        if (!post) {
            throw new Error(`文章未找到: ${postId}`);
        }
        return post;
    } catch (error) {
        console.error('加载文章失败:', error);
        return null;
    }
};

// DOM操作要检查元素是否存在
const container = document.getElementById('app');
if (!container) {
    console.error('容器元素未找到');
    return;
}
```

### 5. 注释规范

```javascript
/**
 * 渲染文章列表
 * @param {Array} posts - 文章数组
 * @param {HTMLElement} container - 容器元素
 * @param {Object} options - 配置选项
 * @param {number} options.page - 当前页码
 * @param {number} options.perPage - 每页文章数
 * @returns {void}
 */
const renderPostList = (posts, container, options = {}) => {
    const { page = 1, perPage = 10 } = options;

    // 计算分页
    const start = (page - 1) * perPage;
    const end = start + perPage;
    const pagePosts = posts.slice(start, end);

    // 渲染文章卡片
    const html = pagePosts.map(post => {
        return createPostCard(post);
    }).join('');

    container.innerHTML = html;
};
```

## 数据结构规范

### 文章对象结构

```javascript
const post = {
    id: 1,                          // 必需：唯一标识
    title: "文章标题",              // 必需：标题
    slug: "post-title",             // 可选：URL友好标识
    author: "作者名",               // 必需：作者
    date: "2026-01-18",            // 必需：发布日期 (YYYY-MM-DD)
    updateDate: "2026-01-20",      // 可选：更新日期
    category: "技术",              // 必需：分类
    tags: ["JavaScript", "HTML5"], // 必需：标签数组
    summary: "文章摘要...",        // 必需：摘要 (100-200字)
    cover: "images/cover.jpg",     // 可选：封面图片
    content: "# 标题\n内容...",   // 必需：Markdown格式内容
    isTop: false,                   // 可选：是否置顶
    views: 0,                       // 可选：阅读量
    likes: 0                        // 可选：点赞数
};
```

## 性能优化规范

### 1. 图片懒加载

```javascript
// 使用Intersection Observer实现懒加载
const lazyLoadImages = () => {
    const images = document.querySelectorAll('img[loading="lazy"]');

    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.classList.add('loaded');
                observer.unobserve(img);
            }
        });
    });

    images.forEach(img => imageObserver.observe(img));
};
```

### 2. 防抖和节流

```javascript
// 搜索功能使用防抖
const searchInput = document.getElementById('search');
const debouncedSearch = debounce((keyword) => {
    performSearch(keyword);
}, 300);

searchInput.addEventListener('input', (e) => {
    debouncedSearch(e.target.value);
});
```

### 3. DOM操作优化

```javascript
// 批量DOM操作使用DocumentFragment
const createPostCards = (posts) => {
    const fragment = document.createDocumentFragment();

    posts.forEach(post => {
        const card = document.createElement('article');
        card.className = 'post-card';
        card.innerHTML = createPostCardHTML(post);
        fragment.appendChild(card);
    });

    return fragment;
};

// 使用innerHTML进行批量插入
const container = document.getElementById('post-list');
const html = posts.map(post => createPostCardHTML(post)).join('');
container.innerHTML = html;
```

## 代码审查清单

在提交代码前，请确认：

### HTML
- [ ] 使用了正确的语义化标签
- [ ] 所有img标签都有alt属性
- [ ] 使用了loading="lazy"进行图片懒加载
- [ ] class命名遵循BEM规范
- [ ] 没有内联样式（除非必要）

### CSS
- [ ] 使用了CSS变量
- [ ] 响应式设计适配多种设备
- [ ] 过渡和动画流畅自然
- [ ] 没有重复的样式规则
- [ ] 选择器不超过3层嵌套

### JavaScript
- [ ] 使用ES6+语法
- [ ] 代码模块化清晰
- [ ] 有适当的错误处理
- [ ] 有必要的注释说明
- [ ] 没有console.log（开发调试除外）
- [ ] 性能优化到位（防抖、节流、懒加载等）

### 功能
- [ ] 路由切换正常
- [ ] 页面渲染正确
- [ ] 响应式布局正常
- [ ] 无JavaScript错误
- [ ] 跨浏览器兼容

## 常见问题和解决方案

### 1. Hash路由刷新问题

```javascript
// 页面加载时初始化路由
window.addEventListener('load', () => {
    const hash = window.location.hash || '#/';
    router.handleRoute(hash);
});
```

### 2. Markdown渲染代码高亮

```javascript
// 渲染后执行代码高亮
const renderPost = (post) => {
    const html = marked.parse(post.content);
    container.innerHTML = html;

    // 高亮所有代码块
    document.querySelectorAll('pre code').forEach((block) => {
        hljs.highlightBlock(block);
    });
};
```

### 3. 页面切换动画

```javascript
// 路由切换时添加过渡效果
const navigateWithAnimation = async (path) => {
    const container = document.getElementById('app');

    // 淡出
    container.classList.add('fade-out');
    await sleep(300);

    // 渲染新页面
    renderPage(path);

    // 淡入
    container.classList.remove('fade-out');
    container.classList.add('fade-in');
};
```

## 开发流程

1. **阅读plan.md** - 理解项目需求和技术方案
2. **遵循本规范** - 编写符合规范的代码
3. **模块化开发** - 一次完成一个功能模块
4. **及时测试** - 每完成一个功能就测试
5. **代码审查** - 使用上述清单自查
6. **性能优化** - 关注加载速度和用户体验

## 外部资源

使用CDN引入以下库：

```html
<!-- Markdown解析 -->
<script src="https://cdn.jsdelivr.net/npm/marked/marked.min.js"></script>

<!-- 代码高亮 -->
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/highlight.js@11/styles/github.min.css">
<script src="https://cdn.jsdelivr.net/npm/highlight.js@11/highlight.min.js"></script>
```
