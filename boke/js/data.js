/**
 * 博客数据存储
 * 包含所有文章、分类、作者信息和网站配置
 */

const blogData = {
    // 文章数据
    posts: [
        {
            id: 1,
            title: "JavaScript ES6+ 新特性完全指南",
            slug: "javascript-es6-features",
            author: "张三",
            date: "2026-01-15",
            updateDate: "2026-01-16",
            category: "前端技术",
            tags: ["JavaScript", "ES6", "前端开发"],
            summary: "深入探讨JavaScript ES6+的各种新特性，包括箭头函数、解构赋值、Promise、async/await等，帮助你写出更优雅的现代JavaScript代码。",
            cover: "https://via.placeholder.com/800x400/3498db/ffffff?text=JavaScript+ES6",
            content: `# JavaScript ES6+ 新特性完全指南

## 前言

ES6（ECMAScript 2015）及后续版本为JavaScript带来了许多强大的新特性，极大地改善了开发体验。本文将详细介绍这些特性。

## let 和 const

\`\`\`javascript
// let：块级作用域变量
let count = 0;
if (true) {
    let count = 10;
    console.log(count); // 10
}
console.log(count); // 0

// const：常量声明
const PI = 3.14159;
// PI = 3.14; // 报错：不能重新赋值
\`\`\`

## 箭头函数

箭头函数提供了更简洁的函数语法，并且不绑定自己的this。

\`\`\`javascript
// 传统函数
const add = function(a, b) {
    return a + b;
};

// 箭头函数
const add = (a, b) => a + b;

// 数组操作
const numbers = [1, 2, 3, 4, 5];
const doubled = numbers.map(n => n * 2);
console.log(doubled); // [2, 4, 6, 8, 10]
\`\`\`

## 解构赋值

\`\`\`javascript
// 数组解构
const [first, second, ...rest] = [1, 2, 3, 4, 5];
console.log(first, second, rest); // 1 2 [3, 4, 5]

// 对象解构
const user = { name: '张三', age: 25, city: '北京' };
const { name, age } = user;
console.log(name, age); // 张三 25
\`\`\`

## 模板字符串

\`\`\`javascript
const name = '李四';
const age = 30;

// 传统方式
const message1 = '我叫' + name + '，今年' + age + '岁';

// 模板字符串
const message2 = \`我叫\${name}，今年\${age}岁\`;
\`\`\`

## Promise 和 async/await

\`\`\`javascript
// Promise
const fetchData = () => {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            resolve('数据加载成功');
        }, 1000);
    });
};

// async/await
const loadData = async () => {
    try {
        const data = await fetchData();
        console.log(data);
    } catch (error) {
        console.error('加载失败:', error);
    }
};
\`\`\`

## 展开运算符

\`\`\`javascript
// 数组展开
const arr1 = [1, 2, 3];
const arr2 = [4, 5, 6];
const combined = [...arr1, ...arr2];

// 对象展开
const obj1 = { a: 1, b: 2 };
const obj2 = { c: 3, d: 4 };
const merged = { ...obj1, ...obj2 };
\`\`\`

## 总结

ES6+的新特性让JavaScript变得更加现代化和强大。掌握这些特性将帮助你写出更简洁、更易维护的代码。

**推荐资源：**
- [MDN JavaScript 文档](https://developer.mozilla.org)
- [ES6 入门教程](https://es6.ruanyifeng.com)`,
            isTop: true,
            views: 1250,
            likes: 89
        },
        {
            id: 2,
            title: "使用Flexbox实现响应式布局",
            slug: "flexbox-responsive-layout",
            author: "张三",
            date: "2026-01-12",
            category: "前端技术",
            tags: ["CSS", "Flexbox", "响应式设计"],
            summary: "Flexbox是CSS3中强大的布局工具，本文通过实际案例讲解如何使用Flexbox创建灵活的响应式布局，适配不同尺寸的设备。",
            cover: "https://via.placeholder.com/800x400/2ecc71/ffffff?text=Flexbox+Layout",
            content: `# 使用Flexbox实现响应式布局

## 什么是Flexbox？

Flexbox（弹性盒子布局）是CSS3提供的一种强大的布局方式，可以轻松实现复杂的响应式布局。

## 基本概念

\`\`\`css
.container {
    display: flex;

    /* 主轴方向 */
    flex-direction: row; /* row | column | row-reverse | column-reverse */

    /* 换行 */
    flex-wrap: wrap; /* nowrap | wrap | wrap-reverse */

    /* 主轴对齐 */
    justify-content: center; /* flex-start | flex-end | center | space-between | space-around */

    /* 交叉轴对齐 */
    align-items: center; /* flex-start | flex-end | center | stretch | baseline */
}
\`\`\`

## 实战案例：导航栏

\`\`\`html
<nav class="navbar">
    <div class="logo">Logo</div>
    <ul class="nav-menu">
        <li><a href="#home">首页</a></li>
        <li><a href="#about">关于</a></li>
        <li><a href="#contact">联系</a></li>
    </ul>
</nav>
\`\`\`

\`\`\`css
.navbar {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 1rem 2rem;
    background: #333;
    color: white;
}

.nav-menu {
    display: flex;
    gap: 2rem;
    list-style: none;
}
\`\`\`

## 响应式卡片布局

\`\`\`css
.card-grid {
    display: flex;
    flex-wrap: wrap;
    gap: 1.5rem;
}

.card {
    flex: 1 1 300px; /* grow shrink basis */
    min-width: 300px;
    padding: 1.5rem;
    border: 1px solid #ddd;
    border-radius: 8px;
}
\`\`\`

## 总结

Flexbox让布局变得简单而灵活，是现代Web开发必备技能。`,
            isTop: false,
            views: 876,
            likes: 54
        },
        {
            id: 3,
            title: "Node.js性能优化实践",
            slug: "nodejs-performance-optimization",
            author: "张三",
            date: "2026-01-10",
            category: "后端技术",
            tags: ["Node.js", "性能优化", "后端开发"],
            summary: "分享Node.js应用性能优化的实战经验，包括内存管理、异步编程、数据库优化等方面的技巧，帮助你构建高性能的服务端应用。",
            cover: "https://via.placeholder.com/800x400/e74c3c/ffffff?text=Node.js+Performance",
            content: `# Node.js性能优化实践

## 性能监控

首先要建立性能监控体系，了解应用的性能瓶颈。

\`\`\`javascript
// 使用 process.memoryUsage() 监控内存
const formatMemory = (bytes) => {
    return (bytes / 1024 / 1024).toFixed(2) + ' MB';
};

setInterval(() => {
    const usage = process.memoryUsage();
    console.log({
        rss: formatMemory(usage.rss),
        heapTotal: formatMemory(usage.heapTotal),
        heapUsed: formatMemory(usage.heapUsed),
        external: formatMemory(usage.external)
    });
}, 5000);
\`\`\`

## 异步编程最佳实践

\`\`\`javascript
// 使用 Promise.all 并行处理
const fetchMultipleData = async () => {
    const [users, posts, comments] = await Promise.all([
        fetchUsers(),
        fetchPosts(),
        fetchComments()
    ]);

    return { users, posts, comments };
};

// 流式处理大文件
const fs = require('fs');
const readStream = fs.createReadStream('large-file.txt');
const writeStream = fs.createWriteStream('output.txt');

readStream.pipe(writeStream);
\`\`\`

## 数据库查询优化

\`\`\`javascript
// 使用索引
db.collection.createIndex({ userId: 1, createdAt: -1 });

// 分页查询
const getPosts = async (page = 1, limit = 10) => {
    const skip = (page - 1) * limit;
    return await Post.find()
        .skip(skip)
        .limit(limit)
        .select('title summary createdAt')
        .lean(); // 返回普通JS对象而非Mongoose文档
};
\`\`\`

## 缓存策略

\`\`\`javascript
const NodeCache = require('node-cache');
const cache = new NodeCache({ stdTTL: 600 }); // 10分钟过期

const getCachedData = async (key, fetchFunction) => {
    const cached = cache.get(key);
    if (cached) return cached;

    const data = await fetchFunction();
    cache.set(key, data);
    return data;
};
\`\`\`

## 总结

性能优化是一个持续的过程，需要根据实际场景选择合适的优化策略。`,
            isTop: false,
            views: 654,
            likes: 42
        },
        {
            id: 4,
            title: "我的2025年终总结",
            slug: "2025-year-end-summary",
            author: "张三",
            date: "2026-01-05",
            category: "生活随笔",
            tags: ["年终总结", "个人成长", "生活"],
            summary: "回顾2025年的学习、工作和生活，分享这一年的收获与感悟，以及对新一年的规划和期待。",
            cover: "https://via.placeholder.com/800x400/9b59b6/ffffff?text=2025+Summary",
            content: `# 我的2025年终总结

## 技术成长

2025年是我技术成长最快的一年：

- 深入学习了React和Vue3框架
- 掌握了TypeScript
- 参与了3个大型项目的开发
- 在GitHub上贡献了多个开源项目

## 工作方面

今年在工作中承担了更多的责任：

- 晋升为高级前端工程师
- 带领团队完成了公司核心产品的重构
- 建立了前端开发规范和最佳实践

## 生活感悟

除了工作，今年也有很多生活上的收获：

- 坚持每周运动3次
- 读完了20本书
- 学会了平衡工作和生活

## 2026年计划

新的一年，我希望：

1. 深入学习底层原理
2. 尝试全栈开发
3. 写作更多技术文章
4. 保持健康的生活方式

期待2026年更好的自己！`,
            isTop: false,
            views: 432,
            likes: 28
        },
        {
            id: 5,
            title: "从零搭建前端项目脚手架",
            slug: "build-frontend-cli-tool",
            author: "张三",
            date: "2026-01-03",
            category: "项目经验",
            tags: ["CLI", "工程化", "Node.js"],
            summary: "记录从零开始搭建一个前端项目脚手架的完整过程，包括技术选型、核心功能实现、发布到npm等步骤。",
            cover: "https://via.placeholder.com/800x400/f39c12/ffffff?text=CLI+Tool",
            content: `# 从零搭建前端项目脚手架

## 项目背景

为了提高团队开发效率，统一项目结构，我们决定开发一个自己的前端脚手架工具。

## 技术选型

- **Commander.js**: 命令行参数解析
- **Inquirer.js**: 交互式命令行
- **chalk**: 终端样式美化
- **ora**: 加载动画

## 核心功能实现

### 1. 命令行交互

\`\`\`javascript
const inquirer = require('inquirer');

const questions = [
    {
        type: 'input',
        name: 'projectName',
        message: '请输入项目名称:',
        default: 'my-project'
    },
    {
        type: 'list',
        name: 'template',
        message: '请选择项目模板:',
        choices: ['React', 'Vue', 'React + TypeScript', 'Vue + TypeScript']
    }
];

inquirer.prompt(questions).then(answers => {
    console.log('创建项目:', answers);
});
\`\`\`

### 2. 模板下载

\`\`\`javascript
const download = require('download-git-repo');
const ora = require('ora');

const spinner = ora('正在下载模板...').start();

download('github:username/template', projectPath, (err) => {
    if (err) {
        spinner.fail('下载失败');
        return;
    }
    spinner.succeed('下载成功');
});
\`\`\`

### 3. 文件生成

\`\`\`javascript
const fs = require('fs-extra');
const path = require('path');

// 读取模板
const template = fs.readFileSync(templatePath, 'utf-8');

// 替换变量
const content = template.replace(/{{projectName}}/g, projectName);

// 写入文件
fs.writeFileSync(targetPath, content);
\`\`\`

## 发布到npm

\`\`\`bash
# 登录npm
npm login

# 发布
npm publish
\`\`\`

## 总结

通过这个项目，不仅提升了Node.js开发能力，也让团队的开发效率有了明显提升。`,
            isTop: false,
            views: 789,
            likes: 67
        },
        {
            id: 6,
            title: "深入理解JavaScript闭包",
            slug: "javascript-closure-explained",
            author: "张三",
            date: "2025-12-28",
            category: "前端技术",
            tags: ["JavaScript", "闭包", "原理"],
            summary: "通过实例深入讲解JavaScript闭包的概念、原理和应用场景，帮助你真正理解这个重要的JavaScript特性。",
            cover: "https://via.placeholder.com/800x400/1abc9c/ffffff?text=JavaScript+Closure",
            content: `# 深入理解JavaScript闭包

## 什么是闭包？

闭包是指函数可以访问其词法作用域外的变量。

\`\`\`javascript
function outer() {
    const name = '张三';

    function inner() {
        console.log(name); // 访问外部函数的变量
    }

    return inner;
}

const fn = outer();
fn(); // 输出: 张三
\`\`\`

## 闭包的应用

### 1. 数据私有化

\`\`\`javascript
function createCounter() {
    let count = 0;

    return {
        increment() {
            return ++count;
        },
        decrement() {
            return --count;
        },
        getCount() {
            return count;
        }
    };
}

const counter = createCounter();
console.log(counter.increment()); // 1
console.log(counter.increment()); // 2
console.log(counter.getCount()); // 2
\`\`\`

### 2. 函数工厂

\`\`\`javascript
function createMultiplier(multiplier) {
    return function(number) {
        return number * multiplier;
    };
}

const double = createMultiplier(2);
const triple = createMultiplier(3);

console.log(double(5)); // 10
console.log(triple(5)); // 15
\`\`\`

### 3. 延迟执行

\`\`\`javascript
function delay(fn, ms) {
    return function(...args) {
        setTimeout(() => {
            fn.apply(this, args);
        }, ms);
    };
}

const delayedLog = delay(console.log, 1000);
delayedLog('这条消息会延迟1秒显示');
\`\`\`

## 注意事项

### 内存泄漏

\`\`\`javascript
// 可能导致内存泄漏
function createHugeClosure() {
    const hugeArray = new Array(1000000).fill('data');

    return function() {
        // hugeArray始终被引用，无法被垃圾回收
        console.log('closure');
    };
}
\`\`\`

## 总结

闭包是JavaScript中非常强大的特性，理解闭包对于掌握JavaScript至关重要。`,
            isTop: false,
            views: 945,
            likes: 73
        }
    ],

    // 分类数据
    categories: [
        { name: "前端技术", count: 3, description: "HTML, CSS, JavaScript及前端框架相关" },
        { name: "后端技术", count: 1, description: "Node.js, 数据库等后端开发技术" },
        { name: "项目经验", count: 1, description: "项目实战经验分享" },
        { name: "生活随笔", count: 1, description: "生活感悟与个人思考" }
    ],

    // 作者信息
    author: {
        name: "张三",
        nickname: "前端开发者",
        bio: "热爱编程，专注于前端技术。喜欢分享技术心得，探索新技术。工作之余喜欢阅读和运动。",
        avatar: "https://via.placeholder.com/150/3498db/ffffff?text=ZS",
        email: "zhangsan@example.com",
        location: "北京",
        website: "https://example.com",
        social: {
            github: "https://github.com/zhangsan",
            twitter: "https://twitter.com/zhangsan",
            linkedin: "https://linkedin.com/in/zhangsan"
        },
        skills: ["JavaScript", "TypeScript", "React", "Vue", "Node.js", "HTML5", "CSS3"],
        joinDate: "2023-01-01"
    },

    // 网站配置
    config: {
        siteName: "我的博客",
        siteDescription: "一个简洁优雅的个人博客，分享技术心得与生活感悟",
        siteKeywords: "博客,技术,前端,JavaScript,HTML5,CSS3",
        postsPerPage: 6,
        recentPostsCount: 5,
        copyrightYear: 2026,
        beian: "" // 备案号（可选）
    }
};

// 工具函数：获取所有文章
const getAllPosts = () => {
    return blogData.posts.sort((a, b) => {
        // 置顶文章优先
        if (a.isTop && !b.isTop) return -1;
        if (!a.isTop && b.isTop) return 1;
        // 按日期降序
        return new Date(b.date) - new Date(a.date);
    });
};

// 工具函数：根据ID获取文章
const getPostById = (id) => {
    return blogData.posts.find(post => post.id === parseInt(id));
};

// 工具函数：根据分类获取文章
const getPostsByCategory = (category) => {
    return blogData.posts
        .filter(post => post.category === category)
        .sort((a, b) => new Date(b.date) - new Date(a.date));
};

// 工具函数：搜索文章
const searchPosts = (keyword) => {
    const lowerKeyword = keyword.toLowerCase();
    return blogData.posts.filter(post => {
        return post.title.toLowerCase().includes(lowerKeyword) ||
               post.summary.toLowerCase().includes(lowerKeyword) ||
               post.content.toLowerCase().includes(lowerKeyword) ||
               post.tags.some(tag => tag.toLowerCase().includes(lowerKeyword));
    });
};

// 工具函数：获取所有标签及其数量
const getAllTags = () => {
    const tagMap = new Map();

    blogData.posts.forEach(post => {
        post.tags.forEach(tag => {
            tagMap.set(tag, (tagMap.get(tag) || 0) + 1);
        });
    });

    return Array.from(tagMap.entries())
        .map(([name, count]) => ({ name, count }))
        .sort((a, b) => b.count - a.count);
};

// 工具函数：获取按年月分组的文章归档
const getArchive = () => {
    const archive = {};

    blogData.posts.forEach(post => {
        const date = new Date(post.date);
        const year = date.getFullYear();
        const month = date.getMonth() + 1;
        const key = `${year}-${month.toString().padStart(2, '0')}`;

        if (!archive[key]) {
            archive[key] = {
                year,
                month,
                posts: []
            };
        }

        archive[key].posts.push(post);
    });

    // 按时间降序排序
    return Object.values(archive).sort((a, b) => {
        return (b.year - a.year) || (b.month - a.month);
    });
};

// 工具函数：获取相邻文章（上一篇/下一篇）
const getAdjacentPosts = (currentId) => {
    const posts = getAllPosts();
    const currentIndex = posts.findIndex(post => post.id === currentId);

    return {
        prev: currentIndex > 0 ? posts[currentIndex - 1] : null,
        next: currentIndex < posts.length - 1 ? posts[currentIndex + 1] : null
    };
};
