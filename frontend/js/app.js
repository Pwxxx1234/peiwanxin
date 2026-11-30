let supabaseClient = null;
let allNews = [];
let filteredNews = [];
let currentCategory = '全部';
let searchKeyword = '';

const CATEGORIES = ['全部', '大模型', 'AI应用', 'AI研究', '行业动态'];

async function initSupabase() {
    try {
        if (typeof SUPABASE_CONFIG === 'undefined' ||
            SUPABASE_CONFIG.url.includes('YOUR-PROJECT-REF') ||
            SUPABASE_CONFIG.anonKey.includes('YOUR-ANON-KEY')) {
            throw new Error('请在 js/config.js 中配置正确的 Supabase URL 和 Anon Key');
        }

        if (typeof window.supabase === 'undefined') {
            throw new Error('Supabase 库未加载');
        }

        supabaseClient = window.supabase.createClient(
            SUPABASE_CONFIG.url,
            SUPABASE_CONFIG.anonKey
        );

        return true;
    } catch (error) {
        showError(error.message);
        return false;
    }
}

async function fetchNews() {
    showLoading(true);

    const { data, error } = await supabaseClient
        .from('ai_news')
        .select('*')
        .eq('is_published', true)
        .order('created_at', { ascending: false });

    showLoading(false);

    if (error) {
        showError('获取新闻数据失败: ' + error.message);
        return;
    }

    allNews = data || [];
    applyFilter();
}

function applyFilter() {
    filteredNews = allNews.filter(news => {
        const matchCategory = currentCategory === '全部' || news.category === currentCategory;
        const matchSearch = !searchKeyword ||
            news.title.toLowerCase().includes(searchKeyword.toLowerCase()) ||
            news.summary.toLowerCase().includes(searchKeyword.toLowerCase());
        return matchCategory && matchSearch;
    });

    renderNews();
}

function renderCategories() {
    const container = document.getElementById('categoryFilter');
    container.innerHTML = CATEGORIES.map(cat =>
        `<button data-category="${cat}" class="${cat === currentCategory ? 'active' : ''}">${cat}</button>`
    ).join('');

    container.querySelectorAll('button').forEach(btn => {
        btn.addEventListener('click', () => {
            currentCategory = btn.dataset.category;
            renderCategories();
            applyFilter();
        });
    });
}

function renderNews() {
    const grid = document.getElementById('newsGrid');

    if (filteredNews.length === 0) {
        grid.innerHTML = '<div class="empty">暂无相关新闻</div>';
        return;
    }

    grid.innerHTML = filteredNews.map(news => {
        const img = news.image_url || '';
        const tags = news.tags ? news.tags.split(',').map(t => `<span class="tag">${t.trim()}</span>`).join('') : '';
        const date = formatDate(news.created_at);

        return `
            <div class="news-card" data-id="${news.id}">
                ${img ? `<img class="news-image" src="${img}" alt="${news.title}" onerror="this.style.display='none';this.parentElement.innerHTML='<div class=news-image>📰</div>'">` : '<div class="news-image">📰</div>'}
                <div class="news-content">
                    <span class="news-category category-${news.category}">${news.category}</span>
                    <h3 class="news-title">${escapeHtml(news.title)}</h3>
                    <p class="news-summary">${escapeHtml(news.summary)}</p>
                    ${tags ? `<div class="news-tags">${tags}</div>` : ''}
                    <div class="news-meta">
                        <span>${escapeHtml(news.author)}</span>
                        <span>${date}</span>
                    </div>
                </div>
            </div>
        `;
    }).join('');

    grid.querySelectorAll('.news-card').forEach(card => {
        card.addEventListener('click', () => showNewsDetail(card.dataset.id));
    });
}

function showNewsDetail(id) {
    const news = allNews.find(n => String(n.id) === String(id));
    if (!news) return;

    const img = news.image_url || '';
    const tags = news.tags ? news.tags.split(',').map(t => `<span class="tag">${t.trim()}</span>`).join('') : '';
    const date = formatDate(news.created_at);

    const modal = document.getElementById('newsDetailModal');
    modal.innerHTML = `
        <div class="modal-content">
            <button class="modal-close">×</button>
            ${img ? `<img class="modal-image" src="${img}" alt="${news.title}">` : ''}
            <div class="modal-body">
                <span class="news-category category-${news.category}">${news.category}</span>
                <h2>${escapeHtml(news.title)}</h2>
                <div class="modal-meta">
                    <span>✍️ ${escapeHtml(news.author)}</span>
                    <span>📅 ${date}</span>
                    <span>👁️ ${news.view_count || 0} 次浏览</span>
                </div>
                ${tags ? `<div class="news-tags">${tags}</div>` : ''}
                <div class="news-content-text">${escapeHtml(news.content)}</div>
            </div>
        </div>
    `;

    modal.classList.add('active');

    modal.querySelector('.modal-close').addEventListener('click', closeModal);
    modal.addEventListener('click', (e) => {
        if (e.target === modal) closeModal();
    });
}

function closeModal() {
    document.getElementById('newsDetailModal').classList.remove('active');
}

function showLoading(show) {
    const grid = document.getElementById('newsGrid');
    if (show) {
        grid.innerHTML = '<div class="loading"><div class="loading-spinner"></div><p>加载中...</p></div>';
    }
}

function showError(message) {
    const grid = document.getElementById('newsGrid');
    grid.innerHTML = `<div class="error">⚠️ ${escapeHtml(message)}</div>`;
}

function formatDate(dateStr) {
    if (!dateStr) return '';
    const date = new Date(dateStr);
    const now = new Date();
    const diff = now - date;

    if (diff < 60000) return '刚刚';
    if (diff < 3600000) return Math.floor(diff / 60000) + ' 分钟前';
    if (diff < 86400000) return Math.floor(diff / 3600000) + ' 小时前';
    if (diff < 604800000) return Math.floor(diff / 86400000) + ' 天前';

    return date.toLocaleDateString('zh-CN');
}

function escapeHtml(str) {
    if (!str) return '';
    const div = document.createElement('div');
    div.textContent = str;
    return div.innerHTML;
}

document.addEventListener('DOMContentLoaded', async () => {
    renderCategories();

    document.getElementById('searchInput').addEventListener('input', (e) => {
        searchKeyword = e.target.value.trim();
        applyFilter();
    });

    const modal = document.getElementById('newsDetailModal');
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal.classList.contains('active')) {
            closeModal();
        }
    });

    const success = await initSupabase();
    if (success) {
        await fetchNews();
    }
});