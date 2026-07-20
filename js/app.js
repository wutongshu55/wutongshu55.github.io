// ===== 全局状态 =====
var currentTab = 'knowledge';
var currentUser = null;
var currentExamQuestion = 0;
var examAnswers = [];
var examTimer = null;
var examTimeRemaining = 0;
var examStartTime = null;
var examQuestions = [];

// ===== 初始化 =====
document.addEventListener('DOMContentLoaded', function() {
    initNavigation();
    initResourceFilter();
    initLearningPath();
    initProjects();
    initPortfolio();
    initAbout();
    initMainAI();
});

// ===== 登录功能 =====
function checkLoginStatus() {
    var u = localStorage.getItem('currentUser');
    if (u) {
        currentUser = u;
    }
    updateUserStatus(currentUser);
}

function showLoginModal() {
    var modal = document.getElementById('loginModal');
    if (modal) { modal.classList.add('show'); }
}

function closeLoginModal(event) {
    if (!event || event.target.classList.contains('modal-overlay')) {
        var modal = document.getElementById('loginModal');
        if (modal) {
            modal.classList.remove('show');
        }
    }
}

function userLogin() {
    var username = (document.getElementById('username')||{}).value || '';
    var password = (document.getElementById('password')||{}).value || '';
    username = username.trim(); password = password.trim();
    if (!username || !password) { alert('请输入用户名和密码'); return; }

    if (validateCredentials(username, password)) {
        localStorage.setItem('currentUser', username);
        currentUser = username;
        updateUserStatus(username);
        closeLoginModal();
        showWelcomeMessage(username);
    } else {
        alert('用户名或密码错误，请使用预设演示账号');
    }
}

function quickLogin(username, password) {
    (document.getElementById('username')||{}).value = username;
    (document.getElementById('password')||{}).value = password;
    userLogin();
}

function validateCredentials(username, password) {
    var validAccounts = { demo001: '123456', tust2024: 'tust2024', student: 'student123' };
    return validAccounts[username] === password;
}

function updateUserStatus(username) {
    var userStatus = document.getElementById('userStatus');
    if (userStatus) {
        if (username) { userStatus.textContent = '👤 ' + username + ' (已登录)'; }
        else { userStatus.textContent = '👤 未登录'; }
    }
}

function showWelcomeMessage(username) {
    var chatHistory = document.getElementById('aiChatHistory');
    if (!chatHistory) return;
    chatHistory.innerHTML = '<div class="chat-message ai">' +
        '<div class="chat-avatar">🤖</div>' +
        '<div class="chat-bubble"><h4>欢迎，' + username + '！</h4><p>我是AI助教，输入问题开始吧。</p></div></div>';
}

// ===== 导航切换（顶层 Tab） =====
function initNavigation() {
    var tabs = document.querySelectorAll('.nav-tab');
    for (var i = 0; i < tabs.length; i++) {
        (function(t){
            t.addEventListener('click', function() { switchTab(t.getAttribute('data-tab')); });
        })(tabs[i]);
    }
}

function switchTab(tabId) {
    var navTabs = document.querySelectorAll('.nav-tab');
    for (var i = 0; i < navTabs.length; i++) { navTabs[i].classList.remove('active'); }
    var selector = '.nav-tab[data-tab="' + tabId + '"]';
    var targetTab = document.querySelector(selector);
    if (targetTab) { targetTab.classList.add('active'); }

    var panels = document.querySelectorAll('.tab-panel');
    for (var j = 0; j < panels.length; j++) { panels[j].classList.remove('active'); }
    var targetPanel = document.getElementById(tabId);
    if (targetPanel) { targetPanel.classList.add('active'); }
    currentTab = tabId;
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// ===== 学习资源 =====
function initResourceFilter() {
    var filter = document.getElementById('resourceFilter');
    if (filter) {
        var btns = filter.querySelectorAll('.rf-btn');
        for (var i = 0; i < btns.length; i++) {
            (function(b){
                b.addEventListener('click', function() {
                    var fbtns = filter.querySelectorAll('.rf-btn');
                    for (var k = 0; k < fbtns.length; k++) { fbtns[k].classList.remove('active'); }
                    b.classList.add('active');
                    renderResources(b.getAttribute('data-cat'));
                });
            })(btns[i]);
        }
    }
    renderResources('all');
}

function renderResources(cat) {
    var container = document.getElementById('resourceGrid');
    if (!container || typeof resourceData === 'undefined') return;
    var list = resourceData;
    if (cat && cat !== 'all') {
        list = resourceData.filter(function(r) { return r.cat === cat; });
    }
    var html = '';
    for (var i = 0; i < list.length; i++) {
        var r = list[i];
        html += '<a class="resource-card" href="' + (r.link || '#') + '" target="_blank">';
        html += '<div class="resource-header">';
        html += '<div class="resource-icon" style="background: var(--gradient-primary);">' + r.icon + '</div>';
        html += '<div class="resource-content">';
        html += '<div class="resource-title">' + r.title + '</div>';
        html += '<div class="resource-description">' + r.desc + '</div>';
        html += '</div>';
        html += '</div>';
        html += '<div class="resource-footer">';
        html += '<div class="resource-tags">';
        html += '<span class="resource-tag">' + getLevelText(r.level) + '</span>';
        if (r.free) {
            html += '<span class="free-badge">免费</span>';
        }
        html += '</div>';
        html += '</div>';
        html += '</a>';
    }
    container.innerHTML = html;
}

function getLevelText(level) {
    var levelMap = {
        '基础': '入门',
        '进阶': '进阶',
        '高级': '高级',
        '核心': '核心',
        '兴趣': '兴趣',
        '工具': '工具'
    };
    return levelMap[level] || level;
}

// ===== 检验项目 =====
function initProjects() {
    renderProjects();
}

function renderProjects() {
    var container = document.getElementById('projectList');
    if (!container || typeof projectData === 'undefined') return;
    var done = getProjectDone();
    var html = '';
    for (var i = 0; i < projectData.length; i++) {
        var p = projectData[i];
        var checked = done.indexOf(p.id) !== -1;
        html += '<div class="project-item' + (checked ? ' done' : '') + '">';
        html += '<label class="project-check">';
        html += '<input type="checkbox" ' + (checked ? 'checked' : '') + ' onchange="toggleProject(\'' + p.id + '\')">';
        html += '<span class="check-box"></span>';
        html += '</label>';
        html += '<div class="project-info">';
        html += '<div class="project-title-row"><span class="project-title">' + p.title + '</span><span class="project-level">' + p.level + '</span></div>';
        html += '<p class="project-desc">' + p.desc + '</p>';
        html += '</div></div>';
    }
    container.innerHTML = html;
    updateProjectStats();
}

function getProjectDone() {
    try { return JSON.parse(localStorage.getItem('projects_done') || '[]'); } catch (e) { return []; }
}

function toggleProject(id) {
    try {
        var done = getProjectDone();
        var idx = done.indexOf(id);
        if (idx === -1) done.push(id); else done.splice(idx, 1);
        localStorage.setItem('projects_done', JSON.stringify(done));
        renderProjects();
    } catch (e) {}
}

function updateProjectStats() {
    var done = getProjectDone();
    var total = (typeof projectData !== 'undefined') ? projectData.length : 0;
    var percent = total ? Math.round((done.length / total) * 100) : 0;
    var dEl = document.getElementById('projectDone'); if (dEl) dEl.textContent = done.length;
    var tEl = document.getElementById('projectTotal'); if (tEl) tEl.textContent = total;
    var pEl = document.getElementById('projectPercent'); if (pEl) pEl.textContent = percent + '%';
    updateGlobalProgress();
}

function updateGlobalProgress() {
    var done = getProjectDone();
    var total = (typeof projectData !== 'undefined') ? projectData.length : 0;
    var percent = total ? Math.round((done.length / total) * 100) : 0;
    
    // 更新全局进度条
    var gpFill = document.getElementById('globalProgressFill');
    var gpNum = document.getElementById('globalProgressNum');
    if (gpFill) { gpFill.style.width = percent + '%'; }
    if (gpNum) { gpNum.textContent = percent + '%'; }
}

// ===== 学习路径 =====
function initLearningPath() {
    renderLearningPath();
}

function renderLearningPath() {
    var container = document.getElementById('learningPathTimeline');
    if (!container || typeof learningPathData === 'undefined') return;
    var html = '';
    for (var i = 0; i < learningPathData.stages.length; i++) {
        var stage = learningPathData.stages[i];
        var isCurrent = stage.status === 'current';
        var isCompleted = stage.status === 'completed';
        html += '<div class="path-stage">';
        html += '<div class="stage-marker">' + (i + 1) + '</div>';
        html += '<div class="stage-content">';
        html += '<div class="stage-header">';
        html += '<div class="stage-title">' + stage.title + '</div>';
        html += '<div class="stage-period">' + stage.period + '</div>';
        html += '</div>';
        html += '<div class="stage-description">' + stage.description + '</div>';
        html += '<ul class="stage-items">';
        for (var j = 0; j < stage.items.length; j++) {
            var item = stage.items[j];
            html += '<li class="stage-item">';
            html += '<span class="stage-item-title">' + item.title + '</span>';
            html += '<span class="stage-item-badge">' + item.priority + '</span>';
            html += '</li>';
        }
        html += '</ul>';
        html += '</div>';
        html += '</div>';
    }
    container.innerHTML = html;
}

// ===== 关于我 =====
function initAbout() {
    renderAbout();
}

function renderAbout() {
    if (typeof aboutData === 'undefined') return;
    
    // 渲染个人信息卡片
    var profileCard = document.querySelector('.profile-card');
    if (profileCard && aboutData.profile) {
        var p = aboutData.profile;
        profileCard.innerHTML = `
            <div class="avatar">${p.avatar}</div>
            <h3>${p.name}</h3>
            <p class="about-role">${p.role}</p>
            <div class="about-tags">
                ${p.tags.map(tag => `<span>${tag}</span>`).join('')}
            </div>
            <div class="about-contact">
                <p>📧 邮箱：${p.contact.email}</p>
                <p>💻 GitHub：${p.contact.github}</p>
                <p>🏫 学院：${p.contact.college}</p>
            </div>
        `;
    }
    
    // 渲染目标列表
    var goalsList = document.querySelector('.about-list');
    if (goalsList && aboutData.profile.goals) {
        goalsList.innerHTML = aboutData.profile.goals.map(goal => `
            <li>
                <span>🎯</span>
                ${goal}
            </li>
        `).join('');
    }
}

// ===== 我的作品集 =====
function initPortfolio() {
    renderPortfolio();
}

function renderPortfolio() {
    var container = document.getElementById('portfolioGrid');
    if (!container || typeof portfolioData === 'undefined') return;
    var html = '';
    
    // 检查是否有作品，如果没有显示占位符
    if (portfolioData.length === 0) {
        html += '<div class="portfolio-placeholder">';
        html += '<div class="portfolio-placeholder-icon">📁</div>';
        html += '<div>暂无作品，开始你的第一个项目吧！</div>';
        html += '</div>';
    } else {
        for (var i = 0; i < portfolioData.length; i++) {
            var p = portfolioData[i];
            html += '<div class="portfolio-card">';
            html += '<div class="portfolio-image" style="background-image: url(\'' + (p.image || 'https://via.placeholder.com/320x200/00d4ff/0a0e1a?text=Project+X') + '\')"></div>';
            html += '<div class="portfolio-content">';
            html += '<h3 class="portfolio-title">' + p.title + '</h3>';
            html += '<p class="portfolio-description">' + p.desc + '</p>';
            html += '<div class="portfolio-tags">';
            for (var t = 0; t < p.tags.length; t++) { 
                html += '<span class="skill-tag">' + p.tags[t] + '</span>'; 
            }
            html += '</div>';
            html += '<div class="portfolio-date">';
            html += '<span>📅</span>';
            html += p.date;
            html += '</div>';
            html += '</div>';
            html += '</div>';
        }
    }
    container.innerHTML = html;
}

// ===== 关于我 =====
function initAbout() {
    var container = document.getElementById('aboutData');
    if (!container) return;
    var done = getProjectDone();
    var total = (typeof projectData !== 'undefined') ? projectData.length : 0;
    var pct = total ? Math.round((done.length / total) * 100) : 0;
    var resCount = (typeof resourceData !== 'undefined') ? resourceData.length : 0;
    var pfCount = (typeof portfolioData !== 'undefined') ? portfolioData.length : 0;
    var html = '';
    html += statRow('已完成项目', done.length + ' / ' + total);
    html += statRow('项目完成率', pct + '%');
    html += statRow('学习资源', resCount + ' 个');
    html += statRow('作品数量', pfCount + ' 个');
    container.innerHTML = html;
}

function statRow(label, value) {
    return '<div class="about-data-row"><span>' + label + '</span><strong>' + value + '</strong></div>';
}

// ===== 总进度（资源 + 项目） =====
function updateGlobalProgress() {
    var done = getProjectDone();
    var total = (typeof projectData !== 'undefined') ? projectData.length : 0;
    var pct = total ? Math.round((done.length / total) * 100) : 0;
    var fill = document.getElementById('globalProgressFill');
    var num = document.getElementById('globalProgressNum');
    if (fill) fill.style.width = pct + '%';
    if (num) num.textContent = pct + '%';
}

// ===== 高等数学子导航 =====
function initMathSubNav() {
    var subTabs = document.querySelectorAll('.sub-tab');
    for (var i = 0; i < subTabs.length; i++) {
        (function(st){
            st.addEventListener('click', function() { switchSubTab(st.getAttribute('data-sub')); });
        })(subTabs[i]);
    }
}

function switchSubTab(subId) {
    var subTabs = document.querySelectorAll('.sub-tab');
    for (var i = 0; i < subTabs.length; i++) { subTabs[i].classList.remove('active'); }
    var selector = '.sub-tab[data-sub="' + subId + '"]';
    var targetTab = document.querySelector(selector);
    if (targetTab) { targetTab.classList.add('active'); }

    var panels = document.querySelectorAll('#math .sub-panel');
    for (var j = 0; j < panels.length; j++) { panels[j].classList.remove('active'); }
    var targetPanel = document.getElementById(subId);
    if (targetPanel) { targetPanel.classList.add('active'); }
}

// ===== 知识点树 =====
function initKnowledgeTree() {
    var container = document.getElementById('knowledgeTree');
    if (!container || !knowledgeData) return;
    var html = '';
    for (var i = 0; i < knowledgeData.chapters.length; i++) {
        var ch = knowledgeData.chapters[i];
        html += '<div class="chapter-card">';
        html += '<div class="chapter-header" onclick="toggleChapter(this)">';
        html += '<span class="chapter-icon">📖</span>' + '<span class="chapter-title">' + ch.title + '</span>' + '<span class="toggle-icon">▼</span>';
        html += '</div>';
        html += '<div class="chapter-content">';
        for (var t = 0; t < ch.topics.length; t++) {
            var topic = ch.topics[t];
            html += '<div class="topic-item" onclick="showTopic(\'' + topic.name + '\')">';
            html += '<span class="topic-dot"></span><span>' + topic.name + '</span>';
            html += '<span class="topic-tag">' + topic.tagText + '</span>';
            html += '</div>';
        }
        html += '</div></div>';
    }
    container.innerHTML = html;
}

function toggleChapter(header) {
    header.classList.toggle('expanded');
    var content = header.nextElementSibling;
    if (content) {
        content.classList.toggle('collapsed');
    }
}

function showTopic(topicName) {
    var modal = document.getElementById('topicModal');
    var title = document.getElementById('modalTitle');
    var body = document.getElementById('modalBody');

    if (title) title.textContent = topicName;
    if (body) body.innerHTML = topicDetails[topicName] || '<p>知识点内容正在完善中...</p>';

    // Add quick notes area for this topic
    try {
        var notesKey = 'topic_note_' + topicName;
        var existingNotes = localStorage.getItem(notesKey) || '';
        var notesHtml = '<div style="margin-top:12px;border-top:1px solid #eee;padding-top:10px;">' +
            '<h4>笔记</h4>' +
            '<textarea id="topicNotes" style="width:100%;height:100px;padding:8px;border:1px solid #ddd;border-radius:6px;">' + escapeHtml(existingNotes) + '</textarea>' +
            '<div style="text-align:right;margin-top:6px;"><button id="saveTopicNote" style="background:#4C8BF5;color:#fff;border:none;padding:6px 10px;border-radius:6px;cursor:pointer;">保存笔记</button></div>' +
            '</div>';
        body.innerHTML += notesHtml;
        setTimeout(function(){
            var saveBtn = document.getElementById('saveTopicNote');
            if (saveBtn) saveBtn.addEventListener('click', function(){
                var val = (document.getElementById('topicNotes')||{}).value || '';
                localStorage.setItem(notesKey, val);
                saveBtn.textContent = '已保存';
                setTimeout(function(){ saveBtn.textContent = '保存笔记'; }, 1200);
            });
        }, 50);
    } catch (e) {}

    if (modal) modal.classList.add('show');

    // Render MathJax
    setTimeout(function() {
        typesetMathJax(body);
    }, 50);
}

function closeModal(event) {
    if (!event || (event.target && event.target.classList.contains('modal-overlay'))) {
        var modal = document.getElementById('topicModal');
        if (modal) modal.classList.remove('show');
    }
}

// ===== 题库练习 =====
function initProblemsList() {
    if (typeof problemsData !== 'undefined') {
        renderProblems(problemsData);
    }
}

function renderProblems(problems) {
    var container = document.getElementById('problemsList');
    if (!container) return;
    if (!problems || problems.length === 0) { container.innerHTML = '<div style="text-align:center;padding:40px;color:#999;">暂无符合条件的题目</div>'; return; }
    var out = '';
    for (var i = 0; i < problems.length; i++) {
        var p = problems[i];
        out += '<div class="problem-card" data-id="' + p.id + '" data-chapter="' + p.chapter + '" data-diff="' + p.difficulty + '">';
        out += '<div class="problem-header"><span class="problem-num">题 ' + (i+1) + '</span>' + '<span class="problem-tag">' + getChapterName(p.chapter) + '</span>' + '<span class="problem-tag">' + getDifficultyText(p.difficulty) + '</span></div>';
        out += '<div class="problem-content"><p class="problem-text">' + p.content + '</p></div>';
        out += '<div class="problem-actions"><button onclick="toggleHint(this)">💡 提示</button> <button onclick="toggleSolution(this)">📖 查看解析</button> <button onclick="askAIProblem(' + p.id + ')">🤖 AI 讲题</button></div>';
        out += '<div class="problem-actions"> <button onclick="toggleFavorite(' + p.id + ')" class="fav-btn">☆ 收藏</button></div>';
        out += '<div class="hint-box hidden"><div>💡 <strong>提示：</strong>' + p.hint + '</div></div>';
        out += '<div class="solution-box hidden"><div class="solution-content"><h4>📖 详细解析</h4>' + p.solution + '</div></div>';
        out += '</div>';
    }
    container.innerHTML = out;
    setTimeout(function() {
        typesetMathJax(container);
        // update favorite buttons after render
        updateFavoriteButtons();
    }, 50);
}

function getChapterName(chapterId) {
    var names = {
        'ch1': '第一章', 'ch2': '第二章', 'ch3': '第三章',
        'ch4': '第四章', 'ch5': '第五章', 'ch6': '第六章'
    };
    return names[chapterId] || chapterId;
}

function getDifficultyText(diff) {
    var texts = { 'easy': '基础', 'medium': '中等', 'hard': '难题' };
    return texts[diff] || diff;
}

function filterProblems() {
    var chapter = document.getElementById('chapterFilter').value;
    var diff = document.getElementById('diffFilter').value;
    var typeFilter = document.getElementById('typeFilter');
    var type = typeFilter ? typeFilter.value : 'all';

    var filtered = problemsData.slice(); // Create copy

    if (chapter !== 'all') {
        filtered = filtered.filter(function(p) {
            return p.chapter === chapter;
        });
    }
    if (diff !== 'all') {
        filtered = filtered.filter(function(p) {
            return p.difficulty === diff;
        });
    }
    if (type !== 'all') {
        filtered = filtered.filter(function(p) {
            return p.type === type;
        });
    }

    renderProblems(filtered);
}

function toggleHint(btn) {
    var card = btn.closest('.problem-card');
    if (!card) return;
    
    var hintBox = card.querySelector('.hint-box');
    if (hintBox) {
        hintBox.classList.toggle('hidden');
        btn.textContent = hintBox.classList.contains('hidden') ? '💡 提示' : '💡 收起提示';
    }
}

// 收藏功能：toggle favorite for a problem
function toggleFavorite(problemId) {
    try {
        var key = 'favorites';
        var raw = localStorage.getItem(key) || '[]';
        var arr = JSON.parse(raw);
        var idx = arr.indexOf(problemId);
        if (idx === -1) arr.push(problemId); else arr.splice(idx,1);
        localStorage.setItem(key, JSON.stringify(arr));
        // update UI
        updateFavoriteButtons();
    } catch (e) { console.warn('toggleFavorite error', e); }
}

function getFavorites() {
    try { return JSON.parse(localStorage.getItem('favorites') || '[]'); } catch (e) { return []; }
}

function updateFavoriteButtons() {
    var favs = getFavorites();
    var cards = document.querySelectorAll('.problem-card');
    for (var i = 0; i < cards.length; i++) {
        var id = parseInt(cards[i].getAttribute('data-id') || cards[i].querySelector('.problem-actions button') && cards[i].querySelector('.problem-actions button').getAttribute('onclick') || 0, 10);
        var btn = cards[i].querySelector('.fav-btn');
        // try to get problem id from onclick if data-id not set
        if (!id) {
            var on = (cards[i].querySelector('button[onclick*="askAIProblem("]')||{}).getAttribute && (cards[i].querySelector('button[onclick*="askAIProblem("]')).getAttribute('onclick');
            // extract number
            if (on) {
                var m = on.match(/askAIProblem\((\d+)\)/);
                if (m) id = parseInt(m[1],10);
            }
        }
        if (btn) {
            if (favs.indexOf(id) !== -1) { btn.textContent = '★ 已收藏'; btn.style.background = '#FFD54A'; btn.style.color='#333'; }
            else { btn.textContent = '☆ 收藏'; btn.style.background = ''; btn.style.color=''; }
        }
    }
}

function toggleSolution(btn) {
    var card = btn.closest('.problem-card');
    if (!card) return;
    
    var solBox = card.querySelector('.solution-box');
    if (solBox) {
        solBox.classList.toggle('hidden');
        btn.textContent = solBox.classList.contains('hidden') ? '📖 查看解析' : '📖 收起解析';

        if (!solBox.classList.contains('hidden')) {
            setTimeout(function() {
                typesetMathJax(solBox);
            }, 50);
        }
    }
}

// ===== AI 智能讲题 =====
function askAIProblem(problemId) {
    var problem = null;
    for (var i = 0; i < problemsData.length; i++) { if (problemsData[i].id === problemId) { problem = problemsData[i]; break; } }
    if (!problem) return;
    switchTab('ai-tutor');
    var q = '请讲解：' + problem.content.replace(/<[^>]*>/g, '');
    var input = document.getElementById('aiQuestion'); if (input) input.value = q;
    sendToAI();
}

function askQuick(question) {
    document.getElementById('aiQuestion').value = question;
    sendToAI();
}

// ===== OpenRouter AI 配置 =====
// OpenRouter config (legacy, kept for compatibility)
var OPENROUTER_API_KEY = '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';
var OPENROUTER_BASE_URL = 'https://openrouter.ai/api/v1';
var AI_MODEL = 'tencent/hy3:free';

// BigModel (用户提供) — 若要更改，请替换下面常量
var BIGMODEL_BASE_URL = 'https://open.bigmodel.cn/api/paas/v4';
var BIGMODEL_API_KEY = 'c7a8bb4ea71642b1ac0dc09acbc9044a.wTRzID6lFqtejfTc';
var BIGMODEL_MODEL = 'glm-4.6V';
// 超时配置（毫秒）
var BIGMODEL_STREAM_TIMEOUT_MS = 120000; // 流式请求最长等待 120s（可根据需要调整，0 表示不超时）
var BIGMODEL_REQUEST_TIMEOUT_MS = 60000; // 非流式普通请求超时 60s

function sendToAI() {
    var input = document.getElementById('aiQuestion');
    var question = input.value.trim();

    if (!question) {
        alert('请输入你的问题');
        return;
    }

    var chatHistory = document.getElementById('aiChatHistory');

    // Add user message
    chatHistory.innerHTML += 
        '<div class="chat-message user">' +
        '<div class="chat-avatar">👤</div>' +
        '<div class="chat-bubble">' + escapeHtml(question) + '</div>' +
        '</div>';

    // Add loading
    var loadingId = 'loading-' + Date.now();
    chatHistory.innerHTML += 
        '<div class="chat-message ai" id="' + loadingId + '">' +
        '<div class="chat-avatar">🤖</div>' +
        '<div class="chat-loading">' +
        '<div class="dot-flash"></div>' +
        '<div class="dot-flash"></div>' +
        '<div class="dot-flash"></div>' +
        '<span>AI 正在思考中...</span>' +
        '</div>' +
        '</div>';

    input.value = '';
    chatHistory.scrollTop = chatHistory.scrollHeight;

    // Call BigModel chat completions stream (direct front-end, may be blocked by CORS)
    callBigModelChatStream(question, loadingId);
}

// 流式调用 BigModel chat/completions（前端直接调用，stream=true）
function callBigModelChatStream(question, loadingId) {
    var loadingEl = document.getElementById(loadingId);
    if (!loadingEl) return;

    var url = BIGMODEL_BASE_URL + '/chat/completions';
    try {
        var xhr = new XMLHttpRequest();
        xhr.open('POST', url, true);
        xhr.setRequestHeader('Content-Type', 'application/json;charset=UTF-8');
        xhr.setRequestHeader('Authorization', 'Bearer ' + BIGMODEL_API_KEY);
        xhr.timeout = BIGMODEL_STREAM_TIMEOUT_MS; // 流式请求超时

        // Replace loading UI with an empty bubble we can stream into
        loadingEl.innerHTML = '<div class="chat-avatar">🤖</div><div class="chat-bubble" id="bubble-' + loadingId + '"></div>';
        var bubble = document.getElementById('bubble-' + loadingId);

        var lastLen = 0;
        xhr.onprogress = function() {
            try {
                var all = xhr.responseText || '';
                var chunk = all.slice(lastLen);
                lastLen = all.length;
                if (!chunk) return;

                // Split possible SSE / chunked segments (usually separated by double newline)
                var parts = chunk.split(/\r?\n\r?\n/);
                for (var pi = 0; pi < parts.length; pi++) {
                    var seg = parts[pi].trim();
                    if (!seg) continue;
                    // remove leading 'data: '
                    if (seg.indexOf('data:') === 0) {
                        seg = seg.replace(/^data:\s*/i, '');
                    }
                    if (seg === '[DONE]' || seg === '"[DONE]"') continue;

                    // Try parse JSON chunk; if fails, append raw text
                    var appended = '';
                    try {
                        var obj = JSON.parse(seg);
                        // common streaming shapes: {choices: [...]}
                        if (obj && obj.choices && obj.choices.length) {
                            for (var ci = 0; ci < obj.choices.length; ci++) {
                                var choice = obj.choices[ci];
                                if (choice.delta && (choice.delta.content || choice.delta.text)) appended += (choice.delta.content || choice.delta.text || '');
                                else if (choice.message && choice.message.content) appended += choice.message.content;
                                else if (choice.text) appended += choice.text;
                            }
                        } else if (obj && obj.data && obj.data.length) {
                            for (var di = 0; di < obj.data.length; di++) { appended += obj.data[di].text || obj.data[di].content || ''; }
                        } else if (obj && obj.output && typeof obj.output === 'string') {
                            appended += obj.output;
                        } else {
                            // fallback: stringify
                            appended += JSON.stringify(obj);
                        }
                    } catch (e) {
                        // not JSON, treat as plain text
                        appended += seg;
                    }

                    if (appended) {
                        bubble._streamText = (bubble._streamText || '') + appended;
                    }
                }

                    setBubbleContent(bubble, bubble._streamText || '', true);
                bubble.scrollTop = bubble.scrollHeight;
            } catch (e) {
                // ignore parse errors during streaming
            }
        };

        xhr.onreadystatechange = function() {
            if (xhr.readyState !== 4) return;
            if (xhr.status >= 200 && xhr.status < 300) {
                // final data already handled in onprogress; ensure full response shown
                try {
                    var resp = JSON.parse(xhr.responseText);
                    // attempt to extract textual result if provided
                    var text = '';
                    if (resp && resp.choices && resp.choices.length) {
                        for (var i = 0; i < resp.choices.length; i++) {
                            if (resp.choices[i].delta && resp.choices[i].delta.content) text += resp.choices[i].delta.content;
                            if (resp.choices[i].message && resp.choices[i].message.content) text += resp.choices[i].message.content;
                        }
                    }
                    if (text) setBubbleContent(bubble, text, false);
                        // add regenerate control
                        addRegenControl(loadingEl, question);
                } catch (e) {
                    // ignore
                }
            } else {
                var msg = getAIErrorMessage(xhr, null);
                bubble.innerHTML = '<strong>AI 服务调用失败：</strong><br>' + escapeHtml(msg) + '<br><em>已使用本地模拟回答作为回退。</em>';
                setTimeout(function() { setBubbleContent(bubble, generateMockAIResponse(question), false); addRegenControl(loadingEl, question); }, 700);
            }
        };

        xhr.ontimeout = function() {
            try {
                // 保留已流式输出的内容，不覆盖
                var existing = bubble._streamText || '';
                setBubbleContent(bubble, existing, false);

                // 添加超时提醒，但不立刻覆盖回答，提供重新生成按钮
                var note = document.createElement('div');
                note.className = 'ai-timeout-note';
                note.style.marginTop = '8px';
                note.style.color = 'var(--text-secondary)';
                note.style.fontSize = '13px';
                note.innerHTML = '<strong>提示：</strong>AI 响应超过 ' + (BIGMODEL_STREAM_TIMEOUT_MS/1000) + ' 秒，当前连接已中断。你可以点击“重新生成”继续或稍后重试。';
                // 移除已有提醒再添加
                var existingNote = loadingEl.querySelector('.ai-timeout-note');
                if (existingNote) existingNote.parentNode.removeChild(existingNote);
                loadingEl.appendChild(note);

                // 添加重新生成控制
                addRegenControl(loadingEl, question);
            } catch (e) {
                // 兜底：若发生错误，回退到原来的超时提示行为
                bubble.innerHTML = '<strong>AI 请求超时：</strong><br>请求超时（>' + (BIGMODEL_STREAM_TIMEOUT_MS/1000) + 's）。<br><em>已使用本地模拟回答作为回退。</em>';
                setTimeout(function() { setBubbleContent(bubble, generateMockAIResponse(question), false); addRegenControl(loadingEl, question); }, 700);
            }
        };

        var body = {
            model: BIGMODEL_MODEL,
            messages: [
                { role: 'system', content: '你是一个有用的AI助手。' },
                { role: 'user', content: question }
            ],
            temperature: 1.0,
            stream: true
        };
        xhr.send(JSON.stringify(body));
    } catch (err) {
        var msg = getAIErrorMessage(null, err);
        loadingEl.innerHTML = '<div class="chat-avatar">🤖</div><div class="chat-bubble"><strong>调用 AI 时发生错误：</strong><br>' + escapeHtml(msg) + '<br><em>已使用本地模拟回答作为回退。</em></div>';
            setTimeout(function() { loadingEl.innerHTML = '<div class="chat-avatar">🤖</div><div class="chat-bubble" id="bubble-' + loadingId + '"></div>'; var b = loadingEl.querySelector('#bubble-' + loadingId); setBubbleContent(b, generateMockAIResponse(question), false); addRegenControl(loadingEl, question); }, 700);
    }
}

// 尝试调用 BigModel 云 API
function callBigModelAI(question, loadingId) {
    var loadingEl = document.getElementById(loadingId);
    if (!loadingEl) return;
    // 直接调用 BigModel API（在前端硬编码 API Key）
    var url = BIGMODEL_BASE_URL + '/model/predict';

    try {
        var xhr = new XMLHttpRequest();
        xhr.open('POST', url, true);
        xhr.setRequestHeader('Content-Type', 'application/json;charset=UTF-8');
        xhr.setRequestHeader('Authorization', 'Bearer ' + BIGMODEL_API_KEY);
        xhr.timeout = BIGMODEL_REQUEST_TIMEOUT_MS; // 非流式请求超时

        xhr.onreadystatechange = function() {
            if (xhr.readyState !== 4) return;
            if (xhr.status >= 200 && xhr.status < 300) {
                var resp;
                try { resp = JSON.parse(xhr.responseText); } catch (e) { resp = { raw: xhr.responseText }; }

                var text = '';
                if (resp && typeof resp === 'object') {
                    if (resp.output && typeof resp.output === 'string') text = resp.output;
                    else if (resp.data && resp.data.length && (resp.data[0].content || resp.data[0].text)) text = resp.data[0].content || resp.data[0].text;
                    else if (resp.result && typeof resp.result === 'string') text = resp.result;
                    else if (resp.raw) text = resp.raw;
                    else text = JSON.stringify(resp);
                } else {
                    text = String(resp);
                }

                loadingEl.innerHTML = '<div class="chat-avatar">🤖</div><div class="chat-bubble" id="bubble-' + loadingId + '"></div>';
                var b2 = loadingEl.querySelector('#bubble-' + loadingId);
                setBubbleContent(b2, text);
            } else {
                var msg = getAIErrorMessage(xhr, null);
                loadingEl.innerHTML = '<div class="chat-avatar">🤖</div><div class="chat-bubble"><strong>AI 服务调用失败：</strong><br>' + escapeHtml(msg) + '<br><em>已使用本地模拟回答作为回退。</em></div>';
                setTimeout(function() { loadingEl.innerHTML = '<div class="chat-avatar">🤖</div><div class="chat-bubble" id="bubble-' + loadingId + '"></div>'; var b3 = loadingEl.querySelector('#bubble-' + loadingId); setBubbleContent(b3, generateMockAIResponse(question)); addRegenControl(loadingEl, question); }, 700);
            }
        };

        xhr.ontimeout = function() {
            var msg = '请求超时（>15s）。可能原因：网络较差、目标服务响应缓慢或本地被阻断（CORS/防火墙）。';
            loadingEl.innerHTML = '<div class="chat-avatar">🤖</div><div class="chat-bubble"><strong>AI 请求超时：</strong><br>' + escapeHtml(msg) + '<br><em>已使用本地模拟回答作为回退。</em></div>';
            setTimeout(function() { loadingEl.innerHTML = '<div class="chat-avatar">🤖</div><div class="chat-bubble">' + formatAIResponse(generateMockAIResponse(question)) + '</div>'; }, 700);
        };

        var body = { model: BIGMODEL_MODEL, input: question };
        xhr.send(JSON.stringify(body));
    } catch (err) {
        var msg = getAIErrorMessage(null, err);
        loadingEl.innerHTML = '<div class="chat-avatar">🤖</div><div class="chat-bubble"><strong>调用 AI 时发生错误：</strong><br>' + escapeHtml(msg) + '<br><em>已使用本地模拟回答作为回退。</em></div>';
        setTimeout(function() { loadingEl.innerHTML = '<div class="chat-avatar">🤖</div><div class="chat-bubble" id="bubble-' + loadingId + '"></div>'; var b4 = loadingEl.querySelector('#bubble-' + loadingId); setBubbleContent(b4, generateMockAIResponse(question)); addRegenControl(loadingEl, question); }, 700);
    }
}

// 根据 XHR 或异常生成友好错误消息（ES5）
function getAIErrorMessage(xhr, err) {
    try {
        if (xhr) {
            var status = xhr.status || 0;
            var statusText = xhr.statusText || '';
            if (status === 0) {
                // 0 常见于网络错误或 CORS 阻断
                return '网络错误或被阻断（HTTP 0）。可能原因：浏览器 CORS 限制、无网络或被防火墙/拦截。请尝试通过 http://localhost 提供页面或检查网络/浏览器设置。';
            }
            if (status === 401 || status === 403) {
                return '认证失败（HTTP ' + status + '）。请检查 API Key 是否正确或是否已过期。';
            }
            if (status === 429) {
                return '请求过多（HTTP 429）。可能已达配额或被速率限制。';
            }
            if (status >= 500) {
                return '服务器错误（HTTP ' + status + '）。目标服务可能临时不可用。';
            }
            // 尝试显示返回体（若有）
            var body = '';
            try { body = xhr.responseText || ''; } catch (e) { body = ''; }
            var short = 'HTTP ' + status + ' ' + statusText + (body ? '，响应：' + body.slice(0,200) : '。');
            return short;
        }
        if (err) {
            return (err && err.message) ? err.message : String(err);
        }
        return '未知错误。';
    } catch (e) {
        return '生成错误信息时发生异常。';
    }
}

function callOpenRouterAI(question, loadingId) {
    var loadingEl = document.getElementById(loadingId);
    if (!loadingEl) return;
    setTimeout(function() {
        var aiReply = generateMockAIResponse(question);
        loadingEl.innerHTML = '<div class="chat-avatar">🤖</div><div class="chat-bubble" id="bubble-' + loadingId + '"></div>';
        var b5 = loadingEl.querySelector('#bubble-' + loadingId);
        setBubbleContent(b5, aiReply);
    }, 800);
}

function generateMockAIResponse(question) {
    if (question.indexOf('极限') !== -1 || question.indexOf('lim') !== -1) {
        return '**求极限问题解析**\n\n我们来求 $\\lim_{x \\to 0} \\frac{\\sin x - x}{x^3}$。\n\n使用泰勒展开：$\\sin x = x - \\frac{x^3}{6} + o(x^3)$，代入得：\n\n$$\\lim_{x \\to 0} \\frac{x - \\frac{x^3}{6} - x}{x^3} = \\lim_{x \\to 0} \\frac{-\\frac{x^3}{6}}{x^3} = -\\frac{1}{6}$$\n\n所以结果为 $-\\frac{1}{6}$。\n\n**关键步骤：**\n- 识别 $\\frac{0}{0}$ 型未定式\n- 使用泰勒公式展开 $\\sin x$\n- 约去高阶无穷小项';
    }
    if (question.indexOf('积分') !== -1 || question.indexOf('微分') !== -1) {
        return '**微积分问题解析**\n\n对于定积分 $\\int_0^1 x^2 \\, dx$，我们有：\n\n$$\\int_0^1 x^2 \\, dx = \\left[ \\frac{x^3}{3} \\right]_0^1 = \\frac{1}{3}$$\n\n一般地，幂函数的积分公式为：\n\n$$\\int x^n \\, dx = \\frac{x^{n+1}}{n+1} + C \\quad (n \\neq -1)$$\n\n希望这个解答对你有帮助！';
    }
    return '**关于你的问题**\n\n这是一个演示版的模拟回复。在实际使用中，AI 会通过流式输出逐字显示回答，并支持 LaTeX 数学公式渲染，例如：\n\n- 行内公式：$E = mc^2$\n- 块级公式：$$\\sum_{i=1}^{n} i = \\frac{n(n+1)}{2}$$\n\n配置好 API 后即可获得真实的 AI 回答。';
}

// keep the simple mock generator (avoid large template strings)
// Removed verbose template-string version to ensure ES5 compatibility

function formatAIResponse(text) {
    var html = escapeHtml(text || '');
    html = html.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
    html = html.replace(/\*(.+?)\*/g, '<em>$1</em>');
    html = html.replace(/\r?\n/g, '<br>');
    return html;
}

// 将 Markdown（含 LaTeX $..$ / $$..$$）渲染到指定容器，优先使用 MathJax 渲染公式
function renderMarkdownWithMath(text, container, isStreaming) {
    if (!container) return;
    try {
        // Simple Markdown -> HTML (headings, bold, italic, code block, inline code, lists, links)
        var html = String(text || '');

        // 流式输出时，先不渲染未闭合的数学公式（避免 MathJax 报错）
        // 将完整的 $$...$$ 和 $...$ 提取为占位符，未闭合的 $ 保留为纯文本
        var mathBlocks = [];
        // 先匹配完整的块级公式 $$...$$
        html = html.replace(/\$\$([\s\S]+?)\$\$/g, function(m, g1){ mathBlocks.push({type:'d', v:g1}); return '___MATHBLOCK' + (mathBlocks.length-1) + '___'; });
        // 再匹配完整的行内公式 $...$（非换行、非 $）
        html = html.replace(/\$([^\$\n]+?)\$/g, function(m, g1){ mathBlocks.push({type:'i', v:g1}); return '___MATHBLOCK' + (mathBlocks.length-1) + '___'; });
        // 流式时，若文本以单独的 $ 结尾（公式未写完），先不处理，保留原样

        html = escapeHtml(html);

        // basic block replacements
        html = html.replace(/^### (.+)$/gm, '<h3>$1</h3>');
        html = html.replace(/^## (.+)$/gm, '<h2>$1</h2>');
        html = html.replace(/^# (.+)$/gm, '<h1>$1</h1>');
        html = html.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
        html = html.replace(/\*(.+?)\*/g, '<em>$1</em>');
        html = html.replace(/`{3}([\s\S]*?)`{3}/g, '<pre class="code-block">$1</pre>');
        html = html.replace(/`([^`]+?)`/g, '<code>$1</code>');
        html = html.replace(/^(?:\* |- ) (.+)$/gm, '<li>$1</li>');
        html = html.replace(/(<li>[\s\S]*?<\/li>)/g, function(m){ return '<ul>' + m + '</ul>'; });
        html = html.replace(/\[(.*?)\]\((https?:\/\/[^)]+)\)/g, '<a href="$2" target="_blank">$1</a>');
        html = html.replace(/\r?\n/g, '<br>');

        // Restore math blocks as placeholders
        for (var i = 0; i < mathBlocks.length; i++) {
            var token = '___MATHBLOCK' + i + '___';
            if (mathBlocks[i].type === 'd') {
                html = html.replace(token, '<div class="math-tex">$$' + escapeHtml(mathBlocks[i].v) + '$$</div>');
            } else {
                html = html.replace(token, '<span class="math-tex">$' + escapeHtml(mathBlocks[i].v) + '$</span>');
            }
        }

        // 流式输出时追加光标
        if (isStreaming) {
            html += '<span class="stream-cursor"></span>';
        }

        container.innerHTML = html;

        // Render math using MathJax if available, else try to load it dynamically
        function typeset() {
            try {
                if (window.MathJax && MathJax.typesetPromise) {
                    MathJax.typesetPromise([container]).catch(function(e){ console.warn('MathJax typeset error', e); });
                } else if (window.katex && katex.renderToString) {
                    // render katex nodes
                    var nodes = container.querySelectorAll('.math-tex');
                    for (var ni = 0; ni < nodes.length; ni++) {
                        var el = nodes[ni];
                        var isBlock = el.tagName.toLowerCase() === 'div';
                        try {
                            var src = el.textContent || '';
                            // remove $ wrappers
                            src = src.replace(/^\$\$?/, '').replace(/\$\$?$/, '');
                            el.innerHTML = katex.renderToString(src, {displayMode: isBlock});
                        } catch (err) { /* leave raw */ }
                    }
                } else {
                    // try to load MathJax from CDN (best-effort)
                    if (!document.getElementById('mathjax-script')) {
                        var s = document.createElement('script');
                        s.id = 'mathjax-script';
                        s.type = 'text/javascript';
                        s.src = 'https://cdn.jsdelivr.net/npm/mathjax@3/es5/tex-mml-chtml.js';
                        s.async = true;
                        s.onload = function(){ if (window.MathJax && MathJax.typesetPromise) MathJax.typesetPromise([container]); };
                        s.onerror = function(){ console.warn('加载 MathJax 失败，数学公式将保持原样。'); };
                        document.head.appendChild(s);
                    }
                }
            } catch (e) {
                console.warn('typeset error', e);
            }
        }

        // 流式输出时使用防抖，避免每次 chunk 都重渲染导致闪烁
        if (isStreaming && window.MathJax && MathJax.typesetPromise) {
            if (!container._typesetTimer) {
                container._typesetTimer = setTimeout(function() {
                    container._typesetTimer = null;
                    typeset();
                }, 250);
            }
        } else {
            typeset();
        }
    } catch (e) {
        container.innerHTML = escapeHtml(String(text || ''));
    }
}

// Helper to set bubble content using markdown renderer
function setBubbleContent(bubble, text, isStreaming) {
    if (!bubble) return;
    renderMarkdownWithMath(text, bubble, isStreaming);
}

// 添加“重新生成”控制按钮到 AI 消息容器（container 是整个 .chat-message.ai 元素）
function addRegenControl(container, question) {
    try {
        if (!container) return;
        // 移除已有的控制区
        var existing = container.querySelector('.ai-controls');
        if (existing) existing.parentNode.removeChild(existing);

        var controls = document.createElement('div');
        controls.className = 'ai-controls';
        controls.style.marginTop = '8px';
        controls.style.textAlign = 'right';

        var btn = document.createElement('button');
        btn.className = 'regen-btn';
        btn.textContent = '重新生成';
        btn.style.background = '#4C8BF5';
        btn.style.color = '#fff';
        btn.style.border = 'none';
        btn.style.padding = '6px 10px';
        btn.style.borderRadius = '6px';
        btn.style.cursor = 'pointer';
        btn.style.fontSize = '13px';

        btn.addEventListener('click', function(e) {
            e.preventDefault();
            // 简单动画禁用按钮
            btn.disabled = true; btn.style.opacity = '0.6';
            // 发起新的请求：在聊天中追加用户气泡并调用流式接口
            regenerateAI(question);
        });

        controls.appendChild(btn);
        container.appendChild(controls);
    } catch (e) {
        // ignore
    }
}

// 重新生成：在聊天中插入用户消息并调用流式 AI
function regenerateAI(question) {
    try {
        var chatHistory = document.getElementById('aiChatHistory'); if (!chatHistory) return;
        // add user bubble
        chatHistory.innerHTML += '<div class="chat-message user"><div class="chat-avatar">👤</div><div class="chat-bubble">' + escapeHtml(question) + '</div></div>';
        // add loading bubble
        var loadingId = 'loading-' + Date.now();
        chatHistory.innerHTML += '<div class="chat-message ai" id="' + loadingId + '"><div class="chat-avatar">🤖</div><div class="chat-loading"><div class="dot-flash"></div><div class="dot-flash"></div><div class="dot-flash"></div><span>AI 正在思考中...</span></div></div>';
        chatHistory.scrollTop = chatHistory.scrollHeight;
        // call stream
        callBigModelChatStream(question, loadingId);
    } catch (e) {
        console.error('regenerateAI error', e);
    }
}

function escapeHtml(text) {
    var div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// ===== 期末模拟考试 =====
function startExam() {
    var count = parseInt((document.getElementById('questionCount')||{}).value) || 10;

    // Shuffle and select questions (Fisher-Yates)
    function shuffleArray(arr) {
        var a = arr.slice();
        for (var i = a.length - 1; i > 0; i--) {
            var j = Math.floor(Math.random() * (i + 1));
            var tmp = a[i]; a[i] = a[j]; a[j] = tmp;
        }
        return a;
    }

    var shuffled = shuffleArray(problemsData || []);
    examQuestions = shuffled.slice(0, Math.min(count, shuffled.length));
    examAnswers = [];
    for (var i = 0; i < examQuestions.length; i++) { examAnswers.push(null); }
    currentExamQuestion = 0;
    examTimeRemaining = 120 * 60; // 120 minutes
    examStartTime = Date.now();

    // Show exam interface
    var es = document.getElementById('examSetup'); if (es) es.classList.add('hidden');
    var ei = document.getElementById('examInterface'); if (ei) ei.classList.remove('hidden');
    var er = document.getElementById('examResult'); if (er) er.classList.add('hidden');

    var totalQ = document.getElementById('totalQ'); if (totalQ) totalQ.textContent = examQuestions.length;

    // Generate question dots
    var dotsContainer = document.getElementById('questionDots');
    if (dotsContainer) {
        var dotsHtml = '';
        for (var d = 0; d < examQuestions.length; d++) {
            dotsHtml += '<div class="dot ' + (d === 0 ? 'active' : '') + '" onclick="goToQuestion(' + d + ')">' + (d + 1) + '</div>';
        }
        dotsContainer.innerHTML = dotsHtml;
    }

    renderExamQuestion(0);
    startExamTimer();
}

function renderExamQuestion(idx) {
    currentExamQuestion = idx;
    var q = examQuestions[idx];
    var area = document.getElementById('examQuestionArea');
    var currentQel = document.getElementById('currentQ'); if (currentQel) currentQel.textContent = idx + 1;

    // Update dots
    var dots = document.querySelectorAll('.question-dots .dot');
    for (var di = 0; di < dots.length; di++) {
        dots[di].classList.remove('active');
        if (di === idx) dots[di].classList.add('active');
        if (examAnswers[di] !== null) dots[di].classList.add('answered');
    }

    // Generate answer options (simplified for demo)
    var options = generateOptions(q || {});
    var html = '<h4>第 ' + (idx + 1) + ' 题（' + getDifficultyText((q||{}).difficulty) + '）</h4>' +
        '<p class="problem-text" style="font-size:16px;margin-bottom:24px;">' + ((q&&q.content)||'') + '</p>' +
        '<div class="answer-options">';
    for (var oi = 0; oi < options.length; oi++) {
        var sel = (examAnswers[idx] === oi) ? 'selected' : '';
        html += '<div class="answer-option ' + sel + '" onclick="selectAnswer(' + oi + ')">';
        html += '<span class="option-label">' + String.fromCharCode(65 + oi) + '</span>';
        html += '<span>' + options[oi] + '</span>';
        html += '</div>';
    }
    html += '</div>';
    if (area) area.innerHTML = html;

    setTimeout(function() {
        typesetMathJax(area);
    }, 50);
}

function generateOptions(problem) {
    var correct = (problem && problem.answer) || '正确答案';
    // For demo, return simplified options
    return [ correct, '其他选项 A', '其他选项 B', '其他选项 C' ];
}

function selectAnswer(optionIdx) {
    examAnswers[currentExamQuestion] = optionIdx;
    // Update UI
    var options = document.querySelectorAll('.answer-option');
    for (var i = 0; i < options.length; i++) {
        if (i === optionIdx) options[i].classList.add('selected'); else options[i].classList.remove('selected');
    }
    // Update dot
    var dots = document.querySelectorAll('.question-dots .dot');
    if (dots[currentExamQuestion]) dots[currentExamQuestion].classList.add('answered');
}

function goToQuestion(idx) {
    if (idx >= 0 && idx < examQuestions.length) {
        renderExamQuestion(idx);
    }
}

function prevQuestion() {
    if (currentExamQuestion > 0) {
        renderExamQuestion(currentExamQuestion - 1);
    }
}

function nextQuestion() {
    if (currentExamQuestion < examQuestions.length - 1) {
        renderExamQuestion(currentExamQuestion + 1);
    }
}

function startExamTimer() {
    updateTimerDisplay();
    examTimer = setInterval(function() {
        examTimeRemaining--;
        updateTimerDisplay();
        if (examTimeRemaining <= 0) { submitExam(); }
    }, 1000);
}

function updateTimerDisplay() {
    var minutes = Math.floor(examTimeRemaining / 60);
    var seconds = examTimeRemaining % 60;
    var display = (minutes < 10 ? '0' : '') + minutes + ':' + (seconds < 10 ? '0' : '') + seconds;
    document.getElementById('timerDisplay').textContent = display;

    // Warning when less than 10 minutes
    if (examTimeRemaining < 600) {
        document.querySelector('.timer').classList.add('warning');
    }
}

function submitExam() {
    clearInterval(examTimer);
    var timeUsed = Math.floor((Date.now() - examStartTime) / 1000);
    var minutes = Math.floor(timeUsed / 60);
    var seconds = timeUsed % 60;
    // Calculate score (simplified for demo)
    var correct = 0;
    for (var i = 0; i < examAnswers.length; i++) { if (examAnswers[i] === 0) correct++; }
    var score = Math.round((correct / (examQuestions.length || 1)) * 100);
    // Save to localStorage
    saveExamResult(score, correct, examQuestions.length - correct, minutes + '分' + seconds + '秒');
    // Show result
    var ei = document.getElementById('examInterface'); if (ei) ei.classList.add('hidden');
    var er = document.getElementById('examResult'); if (er) er.classList.remove('hidden');
    var fs = document.getElementById('finalScore'); if (fs) fs.textContent = score;
    var cc = document.getElementById('correctCount'); if (cc) cc.textContent = correct;
    var wc = document.getElementById('wrongCount'); if (wc) wc.textContent = examQuestions.length - correct;
    var tu = document.getElementById('timeUsed'); if (tu) tu.textContent = minutes + '分' + seconds + '秒';
}

function saveExamResult(score, correct, wrong, time) {
    var results = JSON.parse(localStorage.getItem('examResults') || '[]');
    results.push({ score: score, correct: correct, wrong: wrong, time: time, date: new Date().toISOString() });
    localStorage.setItem('examResults', JSON.stringify(results));
    loadExamStats();
}

function loadExamStats() {
    var results = JSON.parse(localStorage.getItem('examResults') || '[]');
    var scEl = document.getElementById('statCompleted'); if (scEl) scEl.textContent = results.length;
    if (results.length > 0) {
        var scores = [];
        for (var i = 0; i < results.length; i++) { scores.push(results[i].score); }
        var sum = 0; for (var j = 0; j < scores.length; j++) { sum += scores[j]; }
        var avg = Math.round(sum / scores.length);
        var max = scores[0]; for (var k = 1; k < scores.length; k++) { if (scores[k] > max) max = scores[k]; }
        var avgEl = document.getElementById('statAvg'); if (avgEl) avgEl.textContent = avg;
        var maxEl = document.getElementById('statMax'); if (maxEl) maxEl.textContent = max;
        var timeEl = document.getElementById('statTime'); if (timeEl) timeEl.textContent = results.length + '次';
    }
}

function reviewExam() {
    alert('解析查看功能：在实际部署中会展示每道题的详细解析和正确答案对比。');
}

function restartExam() {
    document.getElementById('examResult').classList.add('hidden');
    document.getElementById('examSetup').classList.remove('hidden');
}

function askAIReview() {
    switchTab('ai-tutor');
    var wrongCount = parseInt(document.getElementById('wrongCount').textContent);
    var message = '我刚才的模拟考试错了 ' + wrongCount + ' 道题，请帮我分析一下常见错误原因，并给出针对性的复习建议。';
    document.getElementById('aiQuestion').value = message;
    sendToAI();
}

// ===== 学习规划渲染 =====
function initPlanning() {
    renderGradedPlan();
    renderExtraFocus();
    renderLearningPath();
    initScheduleTabs();
}

// 分级分层详细规划
function renderGradedPlan() {
    var container = document.getElementById('gradedPlanContainer');
    if (!container || typeof gradedPlan === 'undefined') return;
    var html = '';
    for (var i = 0; i < gradedPlan.length; i++) {
        var block = gradedPlan[i];
        html += '<div class="grade-block lvl' + block.level + '">';
        html += '<div class="grade-header">';
        html += '<span class="grade-title">' + block.title + '</span>';
        html += '<span class="grade-stars">' + block.stars + '</span>';
        html += '<span class="grade-desc">' + block.desc + '</span>';
        html += '</div>';
        html += '<div class="grade-groups">';
        for (var g = 0; g < block.groups.length; g++) {
            var group = block.groups[g];
            html += '<div class="grade-group">';
            html += '<h4>' + group.name + '</h4>';
            for (var it = 0; it < group.items.length; it++) {
                var item = group.items[it];
                html += '<div class="grade-item">';
                html += '<div class="grade-item-top">';
                html += '<span class="grade-item-name">' + item.name + '</span>';
                html += '<span class="grade-item-stars">' + item.stars + '</span>';
                html += '</div>';
                html += '<div class="grade-item-goal">' + item.goal + '</div>';
                html += '<span class="grade-item-time">⏱ ' + item.time + '</span>';
                html += '</div>';
            }
            html += '</div>';
        }
        html += '</div></div>';
    }
    container.innerHTML = html;
}

// 课程之外必须关注的
function renderExtraFocus() {
    var container = document.getElementById('extraFocusContainer');
    if (!container || typeof extraFocus === 'undefined') return;
    var html = '<div class="extra-grid">';
    for (var i = 0; i < extraFocus.length; i++) {
        var card = extraFocus[i];
        html += '<div class="extra-card">';
        html += '<h4>📌 ' + card.title + '</h4>';
        for (var j = 0; j < card.items.length; j++) {
            var item = card.items[j];
            html += '<div class="extra-item">';
            html += '<span class="extra-item-name">' + item.name + '</span>';
            html += '<span class="extra-item-stars">' + item.stars + '</span>';
            html += '<span class="extra-item-desc">' + item.desc + '</span>';
            html += '</div>';
        }
        html += '</div>';
    }
    html += '</div>';
    container.innerHTML = html;
}

// 学习路径图
function renderLearningPath() {
    var container = document.getElementById('learningPathContainer');
    if (!container || typeof learningPath === 'undefined') return;
    var html = '<div class="path-flow">';
    for (var i = 0; i < learningPath.length; i++) {
        var stage = learningPath[i];
        html += '<div class="path-stage">';
        html += '<div class="path-content">';
        html += '<div class="path-stage-title">' + stage.stage + '</div>';
        html += '<div class="path-stage-period">🕒 ' + stage.period + '</div>';
        html += '<div class="path-items">';
        for (var j = 0; j < stage.items.length; j++) {
            html += '<span class="path-chip">' + stage.items[j] + '</span>';
        }
        html += '</div></div></div>';
    }
    html += '</div>';
    container.innerHTML = html;
}

// 时间安排
function initScheduleTabs() {
    var tabs = document.querySelectorAll('.sched-tab');
    for (var i = 0; i < tabs.length; i++) {
        (function(t){
            t.addEventListener('click', function() {
                var schedTabs = document.querySelectorAll('.sched-tab');
                for (var k = 0; k < schedTabs.length; k++) { schedTabs[k].classList.remove('active'); }
                t.classList.add('active');
                renderSchedule(t.getAttribute('data-sched'));
            });
        })(tabs[i]);
    }
    renderSchedule('semester');
}

function renderSchedule(type) {
    var container = document.getElementById('scheduleContainer');
    if (!container || typeof schedulePlan === 'undefined') return;
    var data = schedulePlan[type] || [];
    var html = '<div class="schedule-table">';
    for (var i = 0; i < data.length; i++) {
        var row = data[i];
        html += '<div class="schedule-row">';
        html += '<div class="schedule-time">' + (row.time || '') + '</div>';
        html += '<div class="schedule-content">' + row.content + '</div>';
        if (row.duration) html += '<span class="schedule-duration">' + row.duration + '</span>';
        if (row.desc) html += '<span class="schedule-desc">' + row.desc + '</span>';
        html += '</div>';
    }
    html += '</div>';
    container.innerHTML = html;
}

// ===== 课程总览渲染 =====
function initCourses() {
    var container = document.getElementById('coursesGrid');
    if (!container || typeof courseCategories === 'undefined') return;
    var html = '';
    for (var i = 0; i < courseCategories.length; i++) {
        var cat = courseCategories[i];
        html += '<div class="course-cat-card" style="border-top-color:' + cat.color + ';">';
        html += '<div class="course-cat-header" style="background:' + cat.color + ';">';
        html += '<span class="course-cat-icon">' + cat.icon + '</span>';
        html += '<span class="course-cat-name">' + cat.name + '</span>';
        html += '<span class="course-cat-count">' + cat.courses.length + ' 门</span>';
        html += '</div>';
        html += '<div class="course-list">';
        for (var c = 0; c < cat.courses.length; c++) {
            var course = cat.courses[c];
            html += '<div class="course-item">';
            html += '<span class="course-item-dot"></span>';
            html += '<span class="course-item-name">' + course.name + '</span>';
            html += '<span class="course-item-desc">' + course.desc + '</span>';
            html += '</div>';
        }
        html += '</div></div>';
    }
    container.innerHTML = html;
}

// ===== AI 学习助手（接入用户自有模型） =====
function initMainAI() {
    // 读取已保存的设置
    var url = localStorage.getItem('ai_api_url') || '';
    var key = localStorage.getItem('ai_api_key') || '';
    var model = localStorage.getItem('ai_model_name') || '';
    if (url) document.getElementById('aiApiUrl').value = url;
    if (key) document.getElementById('aiApiKey').value = key;
    if (model) document.getElementById('aiModelName').value = model;
}

function toggleAiSettings() {
    var body = document.getElementById('aiSettingsBody');
    if (body) body.classList.toggle('collapsed');
}

function saveAiSettings() {
    var url = (document.getElementById('aiApiUrl') || {}).value || '';
    var key = (document.getElementById('aiApiKey') || {}).value || '';
    var model = (document.getElementById('aiModelName') || {}).value || '';
    url = url.trim(); key = key.trim(); model = model.trim();
    if (!url || !key || !model) {
        setAiStatus('请填写完整的 API 地址、Key 和模型名称', 'err');
        return;
    }
    localStorage.setItem('ai_api_url', url);
    localStorage.setItem('ai_api_key', key);
    localStorage.setItem('ai_model_name', model);
    setAiStatus('✅ 设置已保存', 'ok');
}

function setAiStatus(msg, cls) {
    var el = document.getElementById('aiSettingsStatus');
    if (el) { el.textContent = msg; el.className = 'ai-settings-status ' + (cls || ''); }
}

function testAiConnection() {
    var url = (document.getElementById('aiApiUrl') || {}).value || '';
    var key = (document.getElementById('aiApiKey') || {}).value || '';
    var model = (document.getElementById('aiModelName') || {}).value || '';
    url = url.trim(); key = key.trim(); model = model.trim();
    if (!url || !key || !model) {
        setAiStatus('请先填写完整设置', 'err');
        return;
    }
    setAiStatus('⏳ 测试中...', '');
    try {
        var xhr = new XMLHttpRequest();
        xhr.open('POST', url, true);
        xhr.setRequestHeader('Content-Type', 'application/json;charset=UTF-8');
        xhr.setRequestHeader('Authorization', 'Bearer ' + key);
        xhr.timeout = BIGMODEL_REQUEST_TIMEOUT_MS;
        xhr.onreadystatechange = function() {
            if (xhr.readyState !== 4) return;
            if (xhr.status >= 200 && xhr.status < 300) {
                setAiStatus('✅ 连接成功', 'ok');
            } else {
                setAiStatus('❌ 连接失败（HTTP ' + xhr.status + '）', 'err');
            }
        };
        xhr.ontimeout = function() { setAiStatus('❌ 请求超时', 'err'); };
        xhr.send(JSON.stringify({
            model: model,
            messages: [{ role: 'user', content: 'ping' }],
            max_tokens: 8
        }));
    } catch (e) {
        setAiStatus('❌ 错误：' + (e && e.message ? e.message : e), 'err');
    }
}

function askAiQuick(question) {
    var input = document.getElementById('aiQuestion');
    if (input) input.value = question;
    sendToMainAI();
}

function sendToMainAI() {
    var input = document.getElementById('aiQuestion');
    var question = (input.value || '').trim();
    if (!question) { alert('请输入你的问题'); return; }

    var url = localStorage.getItem('ai_api_url') || '';
    var key = localStorage.getItem('ai_api_key') || '';
    var model = localStorage.getItem('ai_model_name') || '';
    if (!url || !key || !model) {
        setAiStatus('⚠️ 请先在上方「模型设置」中填写 API 信息', 'err');
        var body = document.getElementById('aiSettingsBody');
        if (body) body.classList.remove('collapsed');
        return;
    }

    var chatHistory = document.getElementById('aiChatHistory');
    if (!chatHistory) return;

    chatHistory.innerHTML += '<div class="chat-message user"><div class="chat-avatar">👤</div><div class="chat-bubble">' + escapeHtml(question) + '</div></div>';

    var loadingId = 'mainai-' + Date.now();
    chatHistory.innerHTML += '<div class="chat-message ai" id="' + loadingId + '"><div class="chat-avatar">🤖</div><div class="chat-loading"><div class="dot-flash"></div><div class="dot-flash"></div><div class="dot-flash"></div><span>AI 正在思考中...</span></div></div>';
    input.value = '';
    chatHistory.scrollTop = chatHistory.scrollHeight;

    callCustomAI(url, key, model, question, loadingId, chatHistory);
}

// 调用用户自有模型（OpenAI 兼容 / chat/completions），优先流式，失败回退非流式
function callCustomAI(url, key, model, question, loadingId, chatHistory) {
    var loadingEl = document.getElementById(loadingId);
    if (!loadingEl) return;

    function showError(msg) {
        loadingEl.innerHTML = '<div class="chat-avatar">🤖</div><div class="chat-bubble"><strong>调用失败：</strong><br>' + escapeHtml(msg) + '<br><em>请检查模型设置中的 API 地址、Key 与模型名称。</em></div>';
    }

    try {
        var xhr = new XMLHttpRequest();
        xhr.open('POST', url, true);
        xhr.setRequestHeader('Content-Type', 'application/json;charset=UTF-8');
        xhr.setRequestHeader('Authorization', 'Bearer ' + key);
        xhr.timeout = BIGMODEL_STREAM_TIMEOUT_MS;

        var body = {
            model: model,
            messages: [
                { role: 'system', content: '你是一个专业的学习与技术助手，擅长微电子、硬件、嵌入式、编程与数学，回答要清晰、准确、有条理。' },
                { role: 'user', content: question }
            ],
            temperature: 0.7,
            stream: true
        };

        var bubble = null;
        var lastLen = 0;
        var streamFailed = false;

        xhr.onprogress = function() {
            try {
                if (!bubble) {
                    loadingEl.innerHTML = '<div class="chat-avatar">🤖</div><div class="chat-bubble" id="bubble-' + loadingId + '"></div>';
                    bubble = document.getElementById('bubble-' + loadingId);
                }
                var all = xhr.responseText || '';
                var chunk = all.slice(lastLen);
                lastLen = all.length;
                if (!chunk) return;
                var parts = chunk.split(/\r?\n\r?\n/);
                for (var pi = 0; pi < parts.length; pi++) {
                    var seg = parts[pi].trim();
                    if (!seg) continue;
                    if (seg.indexOf('data:') === 0) seg = seg.replace(/^data:\s*/i, '');
                    if (seg === '[DONE]' || seg === '"[DONE]"') continue;
                    var appended = '';
                    try {
                        var obj = JSON.parse(seg);
                        if (obj && obj.choices && obj.choices.length) {
                            for (var ci = 0; ci < obj.choices.length; ci++) {
                                var choice = obj.choices[ci];
                                if (choice.delta && (choice.delta.content || choice.delta.text)) appended += (choice.delta.content || choice.delta.text || '');
                                else if (choice.message && choice.message.content) appended += choice.message.content;
                                else if (choice.text) appended += choice.text;
                            }
                        } else if (obj && obj.choices && obj.choices.length === 0) {
                            // 某些服务返回空 choices，忽略
                        } else if (obj && obj.error) {
                            streamFailed = true;
                            showError(JSON.stringify(obj.error));
                            return;
                        } else {
                            appended += JSON.stringify(obj);
                        }
                    } catch (e) {
                        appended += seg;
                    }
                    if (appended) bubble._streamText = (bubble._streamText || '') + appended;
                }
                if (bubble && bubble._streamText) setBubbleContent(bubble, bubble._streamText, true);
                bubble.scrollTop = bubble.scrollHeight;
            } catch (e) {}
        };

        xhr.onreadystatechange = function() {
            if (xhr.readyState !== 4) return;
            if (streamFailed) return;
            if (xhr.status >= 200 && xhr.status < 300) {
                if (!bubble || !bubble._streamText) {
                    try {
                        var resp = JSON.parse(xhr.responseText);
                        var text = '';
                        if (resp && resp.choices && resp.choices.length) {
                            for (var i = 0; i < resp.choices.length; i++) {
                                if (resp.choices[i].message && resp.choices[i].message.content) text += resp.choices[i].message.content;
                                if (resp.choices[i].delta && resp.choices[i].delta.content) text += resp.choices[i].delta.content;
                            }
                        }
                        if (!text && resp && resp.output) text = resp.output;
                        if (!text && resp && resp.reply) text = resp.reply;
                        if (text) {
                            loadingEl.innerHTML = '<div class="chat-avatar">🤖</div><div class="chat-bubble" id="bubble-' + loadingId + '"></div>';
                            var b = loadingEl.querySelector('#bubble-' + loadingId);
                            setBubbleContent(b, text, false);
                        }
                    } catch (e) {
                        if (!bubble) showError('返回内容无法解析');
                    }
                }
                addRegenControl(loadingEl, question);
            } else {
                fallbackNonStream();
            }
        };

        xhr.ontimeout = function() {
            try {
                if (bubble && bubble._streamText) {
                    // 保留已流式输出
                    setBubbleContent(bubble, bubble._streamText, false);
                    var note = document.createElement('div');
                    note.className = 'ai-timeout-note';
                    note.style.marginTop = '8px';
                    note.style.color = 'var(--text-secondary)';
                    note.style.fontSize = '13px';
                    note.innerHTML = '<strong>提示：</strong>AI 响应超过 ' + (BIGMODEL_STREAM_TIMEOUT_MS/1000) + ' 秒，当前连接已中断。可点击“重新生成”继续。';
                    var existingNote = loadingEl.querySelector('.ai-timeout-note'); if (existingNote) existingNote.parentNode.removeChild(existingNote);
                    loadingEl.appendChild(note);
                    addRegenControl(loadingEl, question);
                } else {
                    showError('请求超时（>' + (BIGMODEL_STREAM_TIMEOUT_MS/1000) + 's），请检查网络或服务可用性');
                }
            } catch (e) {
                showError('请求超时（>' + (BIGMODEL_STREAM_TIMEOUT_MS/1000) + 's），请检查网络或服务可用性');
            }
        };

        function fallbackNonStream() {
            try {
                var xhr2 = new XMLHttpRequest();
                xhr2.open('POST', url, true);
                xhr2.setRequestHeader('Content-Type', 'application/json;charset=UTF-8');
                xhr2.setRequestHeader('Authorization', 'Bearer ' + key);
                xhr2.timeout = BIGMODEL_REQUEST_TIMEOUT_MS;
                var body2 = JSON.parse(JSON.stringify(body));
                body2.stream = false;
                xhr2.onreadystatechange = function() {
                    if (xhr2.readyState !== 4) return;
                    if (xhr2.status >= 200 && xhr2.status < 300) {
                        try {
                            var resp = JSON.parse(xhr2.responseText);
                            var text = '';
                            if (resp && resp.choices && resp.choices.length) {
                                for (var i = 0; i < resp.choices.length; i++) {
                                    if (resp.choices[i].message && resp.choices[i].message.content) text += resp.choices[i].message.content;
                                }
                            }
                            if (!text && resp && resp.output) text = resp.output;
                            if (!text && resp && resp.reply) text = resp.reply;
                            if (text) {
                                loadingEl.innerHTML = '<div class="chat-avatar">🤖</div><div class="chat-bubble" id="bubble-' + loadingId + '"></div>';
                                var b = loadingEl.querySelector('#bubble-' + loadingId);
                                setBubbleContent(b, text, false);
                                addRegenControl(loadingEl, question);
                            } else {
                                showError('服务返回为空（HTTP ' + xhr2.status + '）');
                            }
                        } catch (e) {
                            showError('返回内容无法解析：' + xhr2.responseText.slice(0, 200));
                        }
                    } else {
                        showError('连接失败（HTTP ' + xhr2.status + '）。请确认 API 地址、Key 与模型名称是否正确，以及该地址是否支持跨域(CORS)请求。');
                    }
                };
                xhr2.ontimeout = function() { showError('请求超时'); };
                xhr2.send(JSON.stringify(body2));
            } catch (e) {
                showError('回退请求出错：' + (e && e.message ? e.message : e));
            }
        }

        xhr.send(JSON.stringify(body));
    } catch (err) {
        showError('调用出错：' + (err && err.message ? err.message : err));
    }
}

// 重新生成（主 AI）
function regenerateMainAI(question) {
    var chatHistory = document.getElementById('aiChatHistory');
    if (!chatHistory) return;
    chatHistory.innerHTML += '<div class="chat-message user"><div class="chat-avatar">👤</div><div class="chat-bubble">' + escapeHtml(question) + '</div></div>';
    var loadingId = 'mainai-' + Date.now();
    chatHistory.innerHTML += '<div class="chat-message ai" id="' + loadingId + '"><div class="chat-avatar">🤖</div><div class="chat-loading"><div class="dot-flash"></div><div class="dot-flash"></div><div class="dot-flash"></div><span>AI 正在思考中...</span></div></div>';
    chatHistory.scrollTop = chatHistory.scrollHeight;
    var url = localStorage.getItem('ai_api_url') || '';
    var key = localStorage.getItem('ai_api_key') || '';
    var model = localStorage.getItem('ai_model_name') || '';
    callCustomAI(url, key, model, question, loadingId, chatHistory);
}

// 让主 AI 的重新生成按钮复用 addRegenControl（重写其点击行为）
var _origAddRegen = addRegenControl;
addRegenControl = function(container, question) {
    try {
        if (!container) return;
        var existing = container.querySelector('.ai-controls');
        if (existing) existing.parentNode.removeChild(existing);
        var controls = document.createElement('div');
        controls.className = 'ai-controls';
        controls.style.marginTop = '8px';
        controls.style.textAlign = 'right';
        var btn = document.createElement('button');
        btn.className = 'regen-btn';
        btn.textContent = '重新生成';
        btn.style.background = '#4C8BF5';
        btn.style.color = '#fff';
        btn.style.border = 'none';
        btn.style.padding = '6px 10px';
        btn.style.borderRadius = '6px';
        btn.style.cursor = 'pointer';
        btn.style.fontSize = '13px';
        btn.addEventListener('click', function(e) {
            e.preventDefault();
            btn.disabled = true; btn.style.opacity = '0.6';
            var isMain = container.closest && container.closest('#aiChatHistory');
            var isGlm = container.closest && container.closest('#glmChatHistory');
            if (isMain) regenerateMainAI(question);
            else if (isGlm) regenerateGlm(question);
            else regenerateAI(question);
        });
        controls.appendChild(btn);
        container.appendChild(controls);
    } catch (e) {}
};

// ===== MathJax 渲染辅助 =====
function typesetMathJax(scope) {
    try {
        if (window.MathJax && MathJax.typesetPromise) {
            var target = scope ? [scope] : undefined;
            // 等待 MathJax 启动完成后再排版，避免初始化阶段调用无效
            var ready = (MathJax.startup && MathJax.startup.promise) ? MathJax.startup.promise : Promise.resolve();
            ready.then(function() {
                return MathJax.typesetPromise(target);
            }).catch(function(e){ console.warn('MathJax typeset error', e); });
        }
    } catch (e) {}
}

// ===== 首页 GLM 直连 AI 讲题（原可用功能） =====
function askGlmQuick(question) {
    var input = document.getElementById('glmQuestion');
    if (input) input.value = question;
    sendToGlm();
}

function sendToGlm() {
    var input = document.getElementById('glmQuestion');
    var question = (input && input.value) ? input.value.trim() : '';
    if (!question) { alert('请输入你的问题'); return; }

    var chatHistory = document.getElementById('glmChatHistory');
    if (!chatHistory) return;

    chatHistory.innerHTML +=
        '<div class="chat-message user">' +
        '<div class="chat-avatar">👤</div>' +
        '<div class="chat-bubble">' + escapeHtml(question) + '</div>' +
        '</div>';

    var loadingId = 'glm-' + Date.now();
    chatHistory.innerHTML +=
        '<div class="chat-message ai" id="' + loadingId + '">' +
        '<div class="chat-avatar">🤖</div>' +
        '<div class="chat-loading">' +
        '<div class="dot-flash"></div><div class="dot-flash"></div><div class="dot-flash"></div>' +
        '<span>AI 正在思考中...</span>' +
        '</div></div>';

    if (input) input.value = '';
    chatHistory.scrollTop = chatHistory.scrollHeight;

    // 复用原有 GLM 流式调用（callBigModelChatStream 已内置回退）
    callBigModelChatStream(question, loadingId);
}

// GLM 讲题的重新生成：复用 regenerateAI（其内部调用 callBigModelChatStream）
function regenerateGlm(question) {
    var chatHistory = document.getElementById('glmChatHistory');
    if (!chatHistory) return;
    chatHistory.innerHTML += '<div class="chat-message user"><div class="chat-avatar">👤</div><div class="chat-bubble">' + escapeHtml(question) + '</div></div>';
    var loadingId = 'glm-' + Date.now();
    chatHistory.innerHTML += '<div class="chat-message ai" id="' + loadingId + '"><div class="chat-avatar">🤖</div><div class="chat-loading"><div class="dot-flash"></div><div class="dot-flash"></div><div class="dot-flash"></div><span>AI 正在思考中...</span></div></div>';
    chatHistory.scrollTop = chatHistory.scrollHeight;
    callBigModelChatStream(question, loadingId);
}

// ===== AI 专项学习功能 =====

// 全局状态
var assessmentState = {
    currentStep: 1,
    currentQuestion: 0,
    answers: {},
    totalScore: 0,
    level: null,
    occupation: null,
    subOccupation: null
};

// 开始评估
function startAssessment() {
    assessmentState.currentStep = 1;
    assessmentState.currentQuestion = 0;
    assessmentState.answers = {};
    assessmentState.totalScore = 0;
    
    document.getElementById('assessmentIntro').style.display = 'none';
    document.getElementById('assessmentQuiz').style.display = 'block';
    document.getElementById('occupationContainer').style.display = 'none';
    document.getElementById('resultContainer').style.display = 'none';
    document.getElementById('l1Guide').style.display = 'none';
    
    updateAssessmentSteps(1);
    renderQuestion();
}

// 渲染问题
function renderQuestion() {
    var q = assessmentQuestions[assessmentState.currentQuestion];
    var total = assessmentQuestions.length;
    
    // 更新进度
    var progress = ((assessmentState.currentQuestion + 1) / total) * 100;
    document.getElementById('quizProgressFill').style.width = progress + '%';
    document.getElementById('quizProgressText').textContent = (assessmentState.currentQuestion + 1) + ' / ' + total;
    
    // 更新问题
    document.getElementById('quizQuestion').innerHTML = q.question;
    
    // 渲染选项
    var optionsHtml = '';
    var letters = ['A', 'B', 'C', 'D', 'E'];
    for (var i = 0; i < q.options.length; i++) {
        var opt = q.options[i];
        var isSelected = assessmentState.answers[q.id] === i;
        optionsHtml += '<div class="quiz-option' + (isSelected ? ' selected' : '') + '" onclick="selectOption(' + i + ')" tabindex="0" role="radio" aria-checked="' + isSelected + '">';
        optionsHtml += '<div class="option-letter">' + letters[i] + '</div>';
        optionsHtml += '<div class="option-content">';
        optionsHtml += '<div class="option-text">' + opt.text + '</div>';
        optionsHtml += '<div class="option-level">对应等级：' + opt.level + '（+' + opt.score + '分）</div>';
        optionsHtml += '</div></div>';
    }
    document.getElementById('quizOptions').innerHTML = optionsHtml;
    
    // 更新按钮状态
    document.getElementById('btnPrev').disabled = assessmentState.currentQuestion === 0;
    document.getElementById('btnNext').disabled = !assessmentState.answers.hasOwnProperty(q.id);
    document.getElementById('btnNext').textContent = assessmentState.currentQuestion === total - 1 ? '查看结果 ➡️' : '下一题 ➡️';
}

// 选择选项
function selectOption(index) {
    var q = assessmentQuestions[assessmentState.currentQuestion];
    assessmentState.answers[q.id] = index;
    
    // 更新UI
    var options = document.querySelectorAll('.quiz-option');
    for (var i = 0; i < options.length; i++) {
        options[i].classList.remove('selected');
        options[i].setAttribute('aria-checked', 'false');
    }
    options[index].classList.add('selected');
    options[index].setAttribute('aria-checked', 'true');
    
    // 启用下一题按钮
    document.getElementById('btnNext').disabled = false;
    
    // 自动进入下一题（延迟300ms）
    setTimeout(function() {
        if (assessmentState.currentQuestion < assessmentQuestions.length - 1) {
            nextQuestion();
        }
    }, 300);
}

// 上一题
function prevQuestion() {
    if (assessmentState.currentQuestion > 0) {
        assessmentState.currentQuestion--;
        renderQuestion();
    }
}

// 下一题
function nextQuestion() {
    var q = assessmentQuestions[assessmentState.currentQuestion];
    if (!assessmentState.answers.hasOwnProperty(q.id)) return;
    
    if (assessmentState.currentQuestion < assessmentQuestions.length - 1) {
        assessmentState.currentQuestion++;
        renderQuestion();
    } else {
        // 完成问卷，计算结果
        calculateResult();
    }
}

// 计算结果
function calculateResult() {
    var totalScore = 0;
    var hasApiExperience = false;
    var hasNoExperience = false;
    
    for (var i = 0; i < assessmentQuestions.length; i++) {
        var q = assessmentQuestions[i];
        var answerIndex = assessmentState.answers[q.id];
        var score = q.options[answerIndex].score;
        totalScore += score;
        
        // 检查特殊条件
        if (q.id === 'Q1' && answerIndex === 0) hasNoExperience = true;
        if ((q.id === 'Q1' && answerIndex >= 3) || (q.id === 'Q5' && answerIndex >= 3)) {
            hasApiExperience = true;
        }
    }
    
    assessmentState.totalScore = totalScore;
    
    // 定级逻辑
    var level;
    if (hasNoExperience) {
        level = 'L1';
    } else if (hasApiExperience && totalScore >= 15) {
        level = 'L3';
    } else if (totalScore >= 20) {
        level = 'L4';
    } else if (totalScore >= 15) {
        level = 'L3';
    } else if (totalScore >= 10) {
        level = 'L2';
    } else {
        level = 'L1';
    }
    
    assessmentState.level = level;
    
    // 显示结果或L1引导
    if (level === 'L1') {
        showL1Guide();
    } else {
        showOccupationSelection();
    }
}

// 显示L1引导页
function showL1Guide() {
    updateAssessmentSteps(1);
    document.getElementById('assessmentQuiz').style.display = 'none';
    document.getElementById('l1Guide').style.display = 'block';
    document.getElementById('btnL1Continue').disabled = true;
    
    // 监听复选框
    document.getElementById('l1Completed').onchange = function() {
        document.getElementById('btnL1Continue').disabled = !this.checked;
    };
}

// 从L1继续
function continueFromL1() {
    showOccupationSelection();
}

// 显示职业选择
function showOccupationSelection() {
    updateAssessmentSteps(2);
    document.getElementById('assessmentQuiz').style.display = 'none';
    document.getElementById('l1Guide').style.display = 'none';
    document.getElementById('occupationContainer').style.display = 'block';
    document.getElementById('resultContainer').style.display = 'none';
    
    // 渲染职业卡片
    var grid = document.getElementById('occupationGrid');
    var html = '';
    for (var i = 0; i < occupationData.length; i++) {
        var occ = occupationData[i];
        html += '<div class="occupation-card" onclick="selectOccupation(\'' + occ.id + '\')" tabindex="0" role="radio" aria-checked="false">';
        html += '<div class="occupation-icon">' + occ.icon + '</div>';
        html += '<div class="occupation-name">' + occ.name + '</div>';
        html += '<div class="occupation-desc">' + occ.desc + '</div>';
        html += '</div>';
    }
    grid.innerHTML = html;
    
    // 隐藏其他输入框
    document.getElementById('occupationOther').style.display = 'none';
}

// 选择职业
function selectOccupation(occId) {
    assessmentState.occupation = occId;
    
    // 更新UI
    var cards = document.querySelectorAll('.occupation-card');
    for (var i = 0; i < cards.length; i++) {
        cards[i].classList.remove('selected');
        cards[i].setAttribute('aria-checked', 'false');
    }
    event.currentTarget.classList.add('selected');
    event.currentTarget.setAttribute('aria-checked', 'true');
    
    // 如果是"其他"，显示输入框
    if (occId === 'other') {
        document.getElementById('occupationOther').style.display = 'block';
        document.getElementById('occupationCustom').focus();
    } else {
        document.getElementById('occupationOther').style.display = 'none';
    }
}

// 提交职业选择
function submitOccupation() {
    if (!assessmentState.occupation) {
        alert('请选择你的职业身份');
        return;
    }
    
    if (assessmentState.occupation === 'other') {
        var custom = document.getElementById('occupationCustom').value.trim();
        if (!custom) {
            alert('请说明你的职业');
            return;
        }
        assessmentState.subOccupation = custom;
    } else {
        var occ = occupationData.find(function(o) { return o.id === assessmentState.occupation; });
        assessmentState.subOccupation = occ.sub[0];
    }
    
    showResults();
}

// 显示结果
function showResults() {
    updateAssessmentSteps(3);
    document.getElementById('occupationContainer').style.display = 'none';
    document.getElementById('resultContainer').style.display = 'block';
    
    // 设置等级徽章
    var badge = document.getElementById('resultBadge');
    badge.className = 'result-badge ' + assessmentState.level.toLowerCase();
    badge.textContent = assessmentState.level;
    
    // 设置标题和描述
    var levelNames = {
        L1: '听说过但没用过',
        L2: '能简单使用网页端 AI',
        L3: '会调用 API / 使用 Agent 工具',
        L4: '懂底层原理，能自己开发 AI 工具'
    };
    
    var levelDescs = {
        L1: '你已经迈出了了解 AI 的第一步！接下来让我们从最简单的使用开始。',
        L2: '你已经掌握了 AI 的基本使用！接下来可以提升使用效率，掌握更多技巧。',
        L3: '你已经具备较强的 AI 应用能力！接下来可以深入工程化实践和工具链整合。',
        L4: '你已经具备深厚的 AI 技术基础！接下来可以探索前沿技术和系统设计。'
    };
    
    document.getElementById('resultTitle').textContent = '你的 AI 能力等级：' + levelNames[assessmentState.level];
    document.getElementById('resultDesc').textContent = levelDescs[assessmentState.level];
    document.getElementById('resultOccupation').textContent = assessmentState.subOccupation || assessmentState.occupation;
    
    // 渲染推荐资源
    renderRecommendations('all');
}

// 渲染推荐资源
function renderRecommendations(filter) {
    var container = document.getElementById('resultResources');
    var level = assessmentState.level;
    var occ = assessmentState.occupation;
    
    // 获取推荐资源
    var resources = [];
    var levelData = courseRecommendations[level];
    
    if (filter === 'all') {
        // 显示全部推荐
        if (levelData.all) resources = resources.concat(levelData.all);
        if (occ && occ !== 'other' && levelData[occ]) {
            resources = resources.concat(levelData[occ]);
        }
        // 去重
        resources = resources.filter(function(item, index, self) {
            return index === self.findIndex(function(t) { return t.name === item.name; });
        });
    } else {
        // 按类型筛选
        if (levelData.all) {
            resources = levelData.all.filter(function(r) { return r.type === filter; });
        }
        if (occ && occ !== 'other' && levelData[occ]) {
            var occResources = levelData[occ].filter(function(r) { return r.type === filter; });
            resources = resources.concat(occResources);
        }
    }
    
    // 渲染
    var html = '';
    var typeLabels = { video: '视频', article: '图文', tool: '工具' };
    
    if (resources.length === 0) {
        html = '<div style="text-align:center;padding:40px;color:var(--text-muted);">暂无该类型推荐资源</div>';
    } else {
        for (var i = 0; i < resources.length; i++) {
            var r = resources[i];
            html += '<div class="resource-recommend-card">';
            html += '<div class="resource-recommend-header">';
            html += '<div class="resource-recommend-icon">' + r.icon + '</div>';
            html += '<div>';
            html += '<div class="resource-recommend-title">' + r.name + '</div>';
            html += '<span class="resource-recommend-type">' + typeLabels[r.type] + '</span>';
            html += '</div>';
            html += '</div>';
            html += '<div class="resource-recommend-reason">' + r.reason + '</div>';
            html += '<a href="' + r.link + '" target="_blank" class="resource-recommend-link">查看资源 →</a>';
            html += '</div>';
        }
    }
    
    container.innerHTML = html;
}

// 更新步骤指示器
function updateAssessmentSteps(step) {
    assessmentState.currentStep = step;
    var steps = document.querySelectorAll('.step');
    var lines = document.querySelectorAll('.step-line');
    
    for (var i = 0; i < steps.length; i++) {
        steps[i].classList.remove('active', 'completed');
        if (i + 1 < step) {
            steps[i].classList.add('completed');
        } else if (i + 1 === step) {
            steps[i].classList.add('active');
        }
    }
    
    for (var j = 0; j < lines.length; j++) {
        lines[j].classList.remove('completed');
        if (j + 1 < step) {
            lines[j].classList.add('completed');
        }
    }
}

// 重新评估
function restartAssessment() {
    startAssessment();
}

// 保存评估结果
function saveAssessmentResult() {
    var result = {
        aiLevel: assessmentState.level,
        occupation: assessmentState.occupation,
        subOccupation: assessmentState.subOccupation,
        assessmentDate: new Date().toISOString().split('T')[0],
        answers: assessmentState.answers,
        totalScore: assessmentState.totalScore,
        history: []
    };
    
    // 读取历史记录
    var saved = localStorage.getItem('aiAssessmentHistory');
    if (saved) {
        try {
            var history = JSON.parse(saved);
            result.history = history;
        } catch (e) {
            result.history = [];
        }
    }
    
    // 添加当前记录
    result.history.push({
        date: result.assessmentDate,
        level: result.aiLevel,
        score: result.totalScore,
        occupation: result.subOccupation
    });
    
    // 保存
    localStorage.setItem('aiAssessmentHistory', JSON.stringify(result.history));
    localStorage.setItem('aiAssessmentResult', JSON.stringify(result));
    
    alert('评估结果已保存！你可以在"关于我"页面查看历史记录。');
}

// 复制提示词
function copyPrompt(text) {
    if (navigator.clipboard) {
        navigator.clipboard.writeText(text).then(function() {
            alert('已复制到剪贴板！');
        });
    } else {
        var textarea = document.createElement('textarea');
        textarea.value = text;
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand('copy');
        document.body.removeChild(textarea);
        alert('已复制到剪贴板！');
    }
}

// 初始化标签页切换
document.addEventListener('DOMContentLoaded', function() {
    // 原有的初始化代码...
    
    // 添加结果标签页切换
    var resultTabs = document.querySelectorAll('.result-tab');
    for (var i = 0; i < resultTabs.length; i++) {
        resultTabs[i].addEventListener('click', function() {
            var tabs = document.querySelectorAll('.result-tab');
            for (var j = 0; j < tabs.length; j++) {
                tabs[j].classList.remove('active');
            }
            this.classList.add('active');
            renderRecommendations(this.getAttribute('data-resource'));
        });
    }
});
