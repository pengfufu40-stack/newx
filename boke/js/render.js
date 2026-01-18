/**
 * 页面渲染器
 * 负责将数据渲染成HTML，包括各个页面和组件
 */

class Renderer {
    constructor(container) {
        this.container = container;
    }

    /**
     * 渲染首页
     * @param {number} page - 当前页码
     * @param {string} keyword - 搜索关键词（可选）
     */
    renderHome(page = 1, keyword = '') {
        showLoading();

        setTimeout(() => {
            let posts = keyword ? searchPosts(keyword) : getAllPosts();
            const perPage = blogData.config.postsPerPage;
            const totalPosts = posts.length;
            const totalPages = Math.ceil(totalPosts / perPage);

            // 分页
            const start = (page - 1) * perPage;
            const end = start + perPage;
            const pagePosts = posts.slice(start, end);

            let html = '';

            // 搜索结果提示
            if (keyword) {
                html += `
                    <div class="search-result">
                        <p>搜索 "${keyword}" 找到 ${totalPosts} 篇文章</p>
                    </div>
                `;
            }

            // 文章列表
            if (pagePosts.length > 0) {
                html += '<div class="post-list">';
                pagePosts.forEach(post => {
                    html += this.createPostCard(post, keyword);
                });
                html += '</div>';

                // 分页
                if (totalPages > 1) {
                    html += this.createPagination(page, totalPages, keyword);
                }
            } else {
                html += `
                    <div class="empty-state">
                        <p class="empty-state__message">暂无文章</p>
                    </div>
                `;
            }

            this.render(html);
            this.renderSidebar();
            hideLoading();
            lazyLoadImages();
        }, 100);
    }

    /**
     * 创建文章卡片
     * @param {Object} post - 文章对象
     * @param {string} keyword - 高亮关键词
     * @returns {string} - HTML字符串
     */
    createPostCard(post, keyword = '') {
        const title = keyword ? highlightKeyword(post.title, keyword) : post.title;
        const summary = keyword ? highlightKeyword(post.summary, keyword) : post.summary;
        const readingTime = estimateReadingTime(post.content);

        return `
            <article class="post-card ${post.isTop ? 'post-card--top' : ''}">
                ${post.isTop ? '<span class="post-card__badge">置顶</span>' : ''}
                <a href="#/post/${post.id}" class="post-card__cover-link">
                    <img
                        src="${post.cover}"
                        alt="${post.title}"
                        class="post-card__cover"
                        loading="lazy"
                    >
                </a>
                <div class="post-card__body">
                    <div class="post-card__meta">
                        <a href="#/category/${encodeURIComponent(post.category)}" class="post-card__category">
                            ${post.category}
                        </a>
                        <span class="post-card__date">${formatDate(post.date)}</span>
                    </div>
                    <h2 class="post-card__title">
                        <a href="#/post/${post.id}">${title}</a>
                    </h2>
                    <p class="post-card__summary">${summary}</p>
                    <div class="post-card__footer">
                        <div class="post-card__tags">
                            ${post.tags.slice(0, 3).map(tag =>
                                `<span class="tag">${tag}</span>`
                            ).join('')}
                        </div>
                        <div class="post-card__stats">
                            <span class="stat">
                                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                                    <path d="M12 4.5C7 4.5 2.73 7.61 1 12c1.73 4.39 6 7.5 11 7.5s9.27-3.11 11-7.5c-1.73-4.39-6-7.5-11-7.5zM12 17c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5zm0-8c-1.66 0-3 1.34-3 3s1.34 3 3 3 3-1.34 3-3-1.34-3-3-3z"/>
                                </svg>
                                ${post.views}
                            </span>
                            <span class="stat">
                                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                                    <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
                                </svg>
                                ${post.likes}
                            </span>
                            <span class="stat">
                                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                                    <path d="M11.99 2C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2zM12 20c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8zm.5-13H11v6l5.25 3.15.75-1.23-4.5-2.67z"/>
                                </svg>
                                ${readingTime}分钟
                            </span>
                        </div>
                    </div>
                </div>
            </article>
        `;
    }

    /**
     * 创建分页组件
     * @param {number} current - 当前页
     * @param {number} total - 总页数
     * @param {string} keyword - 搜索关键词
     * @returns {string} - HTML字符串
     */
    createPagination(current, total, keyword = '') {
        let html = '<div class="pagination">';

        // 上一页
        if (current > 1) {
            const prevUrl = keyword
                ? `#/?page=${current - 1}&keyword=${encodeURIComponent(keyword)}`
                : `#/?page=${current - 1}`;
            html += `
                <a href="${prevUrl}" class="pagination__item pagination__item--prev">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M15.41 7.41L14 6l-6 6 6 6 1.41-1.41L10.83 12z"/>
                    </svg>
                    上一页
                </a>
            `;
        }

        // 页码
        const maxPages = 7; // 最多显示页码数
        let startPage = Math.max(1, current - Math.floor(maxPages / 2));
        let endPage = Math.min(total, startPage + maxPages - 1);

        if (endPage - startPage < maxPages - 1) {
            startPage = Math.max(1, endPage - maxPages + 1);
        }

        if (startPage > 1) {
            const url = keyword ? `#/?page=1&keyword=${encodeURIComponent(keyword)}` : '#/?page=1';
            html += `<a href="${url}" class="pagination__item">1</a>`;
            if (startPage > 2) {
                html += '<span class="pagination__ellipsis">...</span>';
            }
        }

        for (let i = startPage; i <= endPage; i++) {
            const url = keyword
                ? `#/?page=${i}&keyword=${encodeURIComponent(keyword)}`
                : `#/?page=${i}`;
            const activeClass = i === current ? 'pagination__item--active' : '';
            html += `<a href="${url}" class="pagination__item ${activeClass}">${i}</a>`;
        }

        if (endPage < total) {
            if (endPage < total - 1) {
                html += '<span class="pagination__ellipsis">...</span>';
            }
            const url = keyword
                ? `#/?page=${total}&keyword=${encodeURIComponent(keyword)}`
                : `#/?page=${total}`;
            html += `<a href="${url}" class="pagination__item">${total}</a>`;
        }

        // 下一页
        if (current < total) {
            const nextUrl = keyword
                ? `#/?page=${current + 1}&keyword=${encodeURIComponent(keyword)}`
                : `#/?page=${current + 1}`;
            html += `
                <a href="${nextUrl}" class="pagination__item pagination__item--next">
                    下一页
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z"/>
                    </svg>
                </a>
            `;
        }

        html += '</div>';
        return html;
    }

    /**
     * 渲染文章详情页
     * @param {number} postId - 文章ID
     */
    renderPost(postId) {
        showLoading();

        setTimeout(() => {
            const post = getPostById(postId);

            if (!post) {
                this.render404();
                hideLoading();
                return;
            }

            const { prev, next } = getAdjacentPosts(post.id);
            const readingTime = estimateReadingTime(post.content);

            const html = `
                <article class="post-detail">
                    <header class="post-detail__header">
                        <div class="post-detail__meta">
                            <a href="#/category/${encodeURIComponent(post.category)}" class="post-detail__category">
                                ${post.category}
                            </a>
                            <span class="post-detail__date">${formatDate(post.date)}</span>
                            <span class="post-detail__reading-time">${readingTime}分钟阅读</span>
                        </div>
                        <h1 class="post-detail__title">${post.title}</h1>
                        <div class="post-detail__info">
                            <span class="post-detail__author">作者: ${post.author}</span>
                            ${post.updateDate ? `<span class="post-detail__update">更新于: ${formatDate(post.updateDate)}</span>` : ''}
                        </div>
                    </header>

                    ${post.cover ? `
                        <div class="post-detail__cover">
                            <img src="${post.cover}" alt="${post.title}">
                        </div>
                    ` : ''}

                    <div class="post-detail__content markdown-body">
                        ${marked.parse(post.content)}
                    </div>

                    <footer class="post-detail__footer">
                        <div class="post-detail__tags">
                            ${post.tags.map(tag =>
                                `<a href="#/?keyword=${encodeURIComponent(tag)}" class="tag tag--large">${tag}</a>`
                            ).join('')}
                        </div>

                        <div class="post-detail__stats">
                            <span class="stat stat--large">
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                                    <path d="M12 4.5C7 4.5 2.73 7.61 1 12c1.73 4.39 6 7.5 11 7.5s9.27-3.11 11-7.5c-1.73-4.39-6-7.5-11-7.5zM12 17c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5zm0-8c-1.66 0-3 1.34-3 3s1.34 3 3 3 3-1.34 3-3-1.34-3-3-3z"/>
                                </svg>
                                ${post.views} 阅读
                            </span>
                            <span class="stat stat--large">
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                                    <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
                                </svg>
                                ${post.likes} 点赞
                            </span>
                        </div>
                    </footer>

                    <nav class="post-nav">
                        ${prev ? `
                            <a href="#/post/${prev.id}" class="post-nav__item post-nav__item--prev">
                                <span class="post-nav__label">上一篇</span>
                                <span class="post-nav__title">${prev.title}</span>
                            </a>
                        ` : '<div></div>'}
                        ${next ? `
                            <a href="#/post/${next.id}" class="post-nav__item post-nav__item--next">
                                <span class="post-nav__label">下一篇</span>
                                <span class="post-nav__title">${next.title}</span>
                            </a>
                        ` : '<div></div>'}
                    </nav>
                </article>
            `;

            this.render(html);
            this.renderSidebar();
            hideLoading();

            // 代码高亮
            document.querySelectorAll('pre code').forEach((block) => {
                hljs.highlightElement(block);
            });
        }, 100);
    }

    /**
     * 渲染分类页面
     * @param {string} categoryName - 分类名称
     */
    renderCategory(categoryName) {
        showLoading();

        setTimeout(() => {
            const posts = getPostsByCategory(decodeURIComponent(categoryName));
            const category = blogData.categories.find(c => c.name === categoryName);

            let html = `
                <div class="category-page">
                    <header class="category-page__header">
                        <h1 class="category-page__title">${categoryName}</h1>
                        ${category ? `<p class="category-page__desc">${category.description}</p>` : ''}
                        <p class="category-page__count">共 ${posts.length} 篇文章</p>
                    </header>
                    <div class="post-list">
            `;

            if (posts.length > 0) {
                posts.forEach(post => {
                    html += this.createPostCard(post);
                });
            } else {
                html += '<p class="empty-state__message">该分类下暂无文章</p>';
            }

            html += `
                    </div>
                </div>
            `;

            this.render(html);
            this.renderSidebar();
            hideLoading();
            lazyLoadImages();
        }, 100);
    }

    /**
     * 渲染归档页面
     */
    renderArchive() {
        showLoading();

        setTimeout(() => {
            const archive = getArchive();

            let html = `
                <div class="archive-page">
                    <header class="archive-page__header">
                        <h1 class="archive-page__title">文章归档</h1>
                        <p class="archive-page__count">共 ${blogData.posts.length} 篇文章</p>
                    </header>
                    <div class="archive-list">
            `;

            archive.forEach(item => {
                html += `
                    <section class="archive-section">
                        <h2 class="archive-section__title">${item.year}年${item.month}月</h2>
                        <ul class="archive-section__list">
                            ${item.posts.map(post => `
                                <li class="archive-item">
                                    <time class="archive-item__date">${formatDate(post.date, 'short')}</time>
                                    <a href="#/post/${post.id}" class="archive-item__title">${post.title}</a>
                                    <span class="archive-item__category">${post.category}</span>
                                </li>
                            `).join('')}
                        </ul>
                    </section>
                `;
            });

            html += `
                    </div>
                </div>
            `;

            this.render(html);
            this.renderSidebar();
            hideLoading();
        }, 100);
    }

    /**
     * 渲染关于页面
     */
    renderAbout() {
        showLoading();

        setTimeout(() => {
            const author = blogData.author;

            const html = `
                <div class="about-page">
                    <div class="author-card">
                        <img src="${author.avatar}" alt="${author.name}" class="author-card__avatar">
                        <h1 class="author-card__name">${author.name}</h1>
                        <p class="author-card__nickname">${author.nickname}</p>
                        <p class="author-card__bio">${author.bio}</p>

                        <div class="author-card__info">
                            <div class="info-item">
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                                    <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
                                </svg>
                                <span>${author.location}</span>
                            </div>
                            <div class="info-item">
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                                    <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/>
                                </svg>
                                <a href="mailto:${author.email}">${author.email}</a>
                            </div>
                            <div class="info-item">
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                                    <path d="M11.99 2C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2zM12 20c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8zm.5-13H11v6l5.25 3.15.75-1.23-4.5-2.67z"/>
                                </svg>
                                <span>加入于 ${formatDate(author.joinDate)}</span>
                            </div>
                        </div>

                        <div class="author-card__skills">
                            <h3>技能</h3>
                            <div class="skills-list">
                                ${author.skills.map(skill =>
                                    `<span class="skill-tag">${skill}</span>`
                                ).join('')}
                            </div>
                        </div>

                        <div class="author-card__social">
                            <a href="${author.social.github}" target="_blank" class="social-link" title="GitHub">
                                <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                                    <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                                </svg>
                            </a>
                            <a href="${author.social.twitter}" target="_blank" class="social-link" title="Twitter">
                                <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                                    <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/>
                                </svg>
                            </a>
                        </div>
                    </div>
                </div>
            `;

            this.render(html);
            this.renderSidebar();
            hideLoading();
        }, 100);
    }

    /**
     * 渲染侧边栏
     */
    renderSidebar() {
        // 渲染分类
        const categoriesContainer = document.getElementById('categories');
        if (categoriesContainer) {
            const categoriesHtml = blogData.categories
                .map(cat => `
                    <a href="#/category/${encodeURIComponent(cat.name)}" class="category-item">
                        <span class="category-item__name">${cat.name}</span>
                        <span class="category-item__count">${cat.count}</span>
                    </a>
                `)
                .join('');
            categoriesContainer.innerHTML = categoriesHtml;
        }

        // 渲染标签云
        const tagsContainer = document.getElementById('tags');
        if (tagsContainer) {
            const tags = getAllTags();
            const maxCount = Math.max(...tags.map(t => t.count));
            const tagsHtml = tags
                .slice(0, 20)
                .map(tag => {
                    const size = Math.max(12, Math.min(20, 12 + (tag.count / maxCount) * 8));
                    return `
                        <a
                            href="#/?keyword=${encodeURIComponent(tag.name)}"
                            class="tag-cloud__item"
                            style="font-size: ${size}px"
                            title="${tag.count} 篇文章"
                        >
                            ${tag.name}
                        </a>
                    `;
                })
                .join('');
            tagsContainer.innerHTML = tagsHtml;
        }

        // 渲染最新文章
        const recentContainer = document.getElementById('recentPosts');
        if (recentContainer) {
            const recentPosts = getAllPosts().slice(0, blogData.config.recentPostsCount);
            const recentHtml = recentPosts
                .map(post => `
                    <a href="#/post/${post.id}" class="recent-post">
                        <h4 class="recent-post__title">${post.title}</h4>
                        <time class="recent-post__date">${formatDate(post.date, 'relative')}</time>
                    </a>
                `)
                .join('');
            recentContainer.innerHTML = recentHtml;
        }
    }

    /**
     * 渲染404页面
     */
    render404() {
        const html = `
            <div class="error-page">
                <h1 class="error-page__title">404</h1>
                <p class="error-page__message">页面未找到</p>
                <a href="#/" class="btn btn--primary">返回首页</a>
            </div>
        `;
        this.render(html);
    }

    /**
     * 渲染HTML到容器
     * @param {string} html - HTML字符串
     */
    render(html) {
        this.container.innerHTML = html;
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    /**
     * 清空容器
     */
    clear() {
        this.container.innerHTML = '';
    }
}
