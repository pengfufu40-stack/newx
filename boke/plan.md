# 博客系统项目计划

## 项目概述

一个基于HTML5的静态博客展示系统，无需数据库，适合前台演示。使用纯前端技术实现，数据通过JavaScript对象存储在代码中。

## 功能需求

### 核心功能

1. **首页**
   - 展示博客列表（标题、摘要、发布时间、分类、封面图）
   - 分页功能
   - 置顶文章
   - 搜索功能

2. **文章详情页**
   - 文章标题、作者、发布时间
   - 文章内容（支持Markdown渲染）
   - 分类标签
   - 上一篇/下一篇导航
   - 评论区（静态展示）

3. **分类页面**
   - 按分类筛选文章
   - 显示每个分类的文章数量

4. **关于页面**
   - 博主介绍
   - 联系方式
   - 社交媒体链接

5. **归档页面**
   - 按时间线展示所有文章
   - 按年份/月份分组

### UI/UX要求

- 响应式设计（支持PC、平板、手机）
- 清爽简洁的界面
- 流畅的页面切换动画
- 代码高亮显示
- 图片懒加载

## 技术方案

### 技术栈

- **HTML5**: 语义化标签
- **CSS3**: Flexbox/Grid布局、动画效果
- **原生JavaScript (ES6+)**: 无框架依赖
- **Markdown**: 使用marked.js进行Markdown渲染
- **代码高亮**: highlight.js

### 数据存储方案

使用JavaScript对象存储博客数据：

```javascript
const blogData = {
    posts: [
        {
            id: 1,
            title: "文章标题",
            author: "作者名",
            date: "2026-01-18",
            category: "技术",
            tags: ["JavaScript", "HTML5"],
            summary: "文章摘要...",
            cover: "封面图片URL",
            content: "文章内容（Markdown格式）",
            isTop: false
        }
    ],
    categories: [
        { name: "技术", count: 10 },
        { name: "生活", count: 5 }
    ],
    author: {
        name: "博主名称",
        bio: "个人简介",
        avatar: "头像URL",
        social: {
            github: "https://github.com/...",
            email: "email@example.com"
        }
    }
};
```

### 路由方案

使用Hash路由实现单页应用（SPA）：

- `#/` - 首页
- `#/post/:id` - 文章详情
- `#/category/:name` - 分类页面
- `#/archive` - 归档页面
- `#/about` - 关于页面

### 项目结构

```
boke/
├── index.html              # 主页面
├── css/
│   ├── main.css           # 主样式
│   ├── post.css           # 文章样式
│   └── responsive.css     # 响应式样式
├── js/
│   ├── app.js             # 应用主逻辑
│   ├── router.js          # 路由管理
│   ├── data.js            # 博客数据
│   ├── render.js          # 页面渲染
│   └── utils.js           # 工具函数
├── lib/
│   ├── marked.min.js      # Markdown解析器
│   └── highlight.min.js   # 代码高亮
├── images/                 # 图片资源
├── plan.md                # 项目计划（本文件）
└── claude.md              # 代码规范文档
```

## 实施计划

### 第一阶段：基础框架（优先级：高）

1. **创建基础HTML结构**
   - 创建index.html主页面
   - 定义页面容器和导航栏

2. **实现路由系统**
   - 创建router.js
   - 实现Hash路由监听和页面切换

3. **创建数据文件**
   - 创建data.js
   - 定义示例博客数据（至少5篇文章）

### 第二阶段：核心功能（优先级：高）

4. **实现首页**
   - 博客列表渲染
   - 分页功能
   - 搜索功能

5. **实现文章详情页**
   - Markdown内容渲染
   - 代码高亮
   - 上下篇导航

6. **实现分类和归档页面**
   - 分类筛选
   - 时间线展示

### 第三阶段：样式优化（优先级：中）

7. **CSS样式开发**
   - 主题色彩设计
   - 布局样式
   - 响应式适配

8. **动画效果**
   - 页面切换动画
   - 加载动画
   - 交互反馈

### 第四阶段：增强功能（优先级：中）

9. **图片懒加载**
   - 实现懒加载功能
   - 优化性能

10. **搜索功能**
    - 标题和内容搜索
    - 搜索结果高亮

### 第五阶段：完善和测试（优先级：中）

11. **关于页面**
    - 博主信息展示
    - 社交链接

12. **测试和优化**
    - 跨浏览器测试
    - 性能优化
    - 代码重构

## 技术实现细节

### 路由实现

```javascript
class Router {
    constructor() {
        this.routes = {};
        this.init();
    }

    init() {
        window.addEventListener('hashchange', () => this.handleRoute());
        window.addEventListener('load', () => this.handleRoute());
    }

    register(path, handler) {
        this.routes[path] = handler;
    }

    handleRoute() {
        const hash = window.location.hash.slice(1) || '/';
        const [path, param] = this.parsePath(hash);
        const handler = this.routes[path];
        if (handler) handler(param);
    }
}
```

### 页面渲染

```javascript
class Renderer {
    renderPostList(posts, container) {
        const html = posts.map(post => `
            <article class="post-card">
                <img src="${post.cover}" alt="${post.title}" loading="lazy">
                <h2><a href="#/post/${post.id}">${post.title}</a></h2>
                <p class="post-meta">
                    <span class="date">${post.date}</span>
                    <span class="category">${post.category}</span>
                </p>
                <p class="summary">${post.summary}</p>
            </article>
        `).join('');
        container.innerHTML = html;
    }

    renderPostDetail(post, container) {
        const html = `
            <article class="post-detail">
                <h1>${post.title}</h1>
                <div class="post-meta">
                    <span>${post.author}</span>
                    <span>${post.date}</span>
                    <span>${post.category}</span>
                </div>
                <div class="post-content">
                    ${marked.parse(post.content)}
                </div>
            </article>
        `;
        container.innerHTML = html;
    }
}
```

## 样式设计方案

### 色彩方案

```css
:root {
    --primary-color: #3498db;      /* 主色调 */
    --secondary-color: #2ecc71;    /* 辅助色 */
    --text-color: #333;            /* 文字颜色 */
    --bg-color: #f5f7fa;           /* 背景色 */
    --card-bg: #ffffff;            /* 卡片背景 */
    --border-color: #e0e0e0;       /* 边框颜色 */
    --code-bg: #f4f4f4;            /* 代码背景 */
}
```

### 布局设计

- 导航栏：固定顶部，高度60px
- 内容区域：最大宽度1200px，居中对齐
- 侧边栏：宽度300px（PC端）
- 文章列表：Grid布局，3列（PC）/ 2列（平板）/ 1列（手机）

## 验证方案

### 功能测试

- [ ] 首页正确显示文章列表
- [ ] 点击文章标题跳转到详情页
- [ ] 详情页正确渲染Markdown内容
- [ ] 代码高亮正常工作
- [ ] 分页功能正常
- [ ] 搜索功能返回正确结果
- [ ] 分类筛选正常工作
- [ ] 归档页面按时间线展示
- [ ] 上一篇/下一篇导航正确
- [ ] 响应式布局在不同设备正常显示

### 性能测试

- [ ] 首页加载时间 < 2秒
- [ ] 页面切换流畅无卡顿
- [ ] 图片懒加载生效
- [ ] 无JavaScript错误

### 兼容性测试

- [ ] Chrome最新版
- [ ] Firefox最新版
- [ ] Safari最新版
- [ ] Edge最新版
- [ ] 移动端浏览器（iOS Safari, Chrome Mobile）

## 示例数据

### 示例文章

至少创建5篇示例文章，涵盖：
- 技术教程类
- 生活随笔类
- 项目总结类
- 包含代码块的文章
- 包含图片的文章

### 示例分类

- 前端技术
- 后端技术
- 项目经验
- 生活随笔
- 读书笔记

## 注意事项

1. 所有外部资源（marked.js, highlight.js）使用CDN引入
2. 图片使用占位图服务（如placeholder.com）
3. 确保代码遵循claude.md中的规范
4. 使用语义化HTML标签
5. CSS使用BEM命名规范
6. JavaScript使用ES6+语法
7. 注释要清晰完整
8. 代码要模块化组织

## 扩展计划（可选）

- 夜间模式切换
- 打印样式
- RSS订阅
- 文章阅读进度条
- 目录导航
- 评论系统（接入第三方）
- 文章分享功能
- 访问统计（接入第三方）
