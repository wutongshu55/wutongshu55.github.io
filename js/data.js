// ===== 学习资源数据（根据用户详细要求重新设计） =====
var resourceData = [
    // ===== 编程与开发类 =====
    { cat: 'programming', icon: '🐍', title: 'Python编程', desc: '零基础入门到实战（推荐：freeCodeCamp、菜鸟教程）', tag: '免费', level: '基础', free: true, link: 'https://www.freecodecamp.org/chinese/' },
    { cat: 'programming', icon: '💻', title: 'C语言', desc: '单片机C语言入门（推荐：C语言中文网、慕课网）', tag: '免费', level: '基础', free: true, link: 'https://www.dotcpp.com/' },
    { cat: 'programming', icon: '⚡', title: 'C++', desc: '4小时快速入门（推荐：Codecademy免费课程）', tag: '免费', level: '进阶', free: true, link: 'https://www.codecademy.com/learn/learn-c-plus-plus' },
    { cat: 'programming', icon: '🌐', title: 'JavaScript', desc: '网页特效开发（推荐：MDN Web Docs、W3Schools）', tag: '免费', level: '进阶', free: true, link: 'https://developer.mozilla.org/zh-CN/docs/Web/JavaScript' },
    { cat: 'programming', icon: '🧮', title: '数据结构与算法', desc: '算法入门（推荐：LeetCode、五分钟学算法）', tag: '免费', level: '进阶', free: true, link: 'https://leetcode.cn/' },
    { cat: 'programming', icon: '🤖', title: '机器学习', desc: '零基础入门（推荐：吴恩达Coursera免费课程、BedAider）', tag: '免费', level: '进阶', free: true, link: 'https://www.coursera.org/learn/machine-learning' },
    { cat: 'programming', icon: '🧠', title: '深度学习', desc: '实战项目（推荐：Fast.ai、Google AI courses）', tag: '免费', level: '高级', free: true, link: 'https://www.fast.ai/' },
    
    // ===== 硬件与电子类 =====
    { cat: 'hardware', icon: '🤖', title: '单片机开发', desc: 'STM32实战（推荐：B站搜索STM32教程、正点原子）', tag: '免费', level: '核心', free: true, link: 'https://space.bilibili.com/326092240' },
    { cat: 'hardware', icon: '🔧', title: '电子电路', desc: '电路入门（推荐：中国大学MOOC电路课程）', tag: '免费', level: '核心', free: true, link: 'https://www.icourse163.org/' },
    { cat: 'hardware', icon: '🖥️', title: '硬件设计', desc: 'PCB设计实战（推荐：立创EDA教程、Altium Designer入门）', tag: '免费', level: '核心', free: true, link: 'https://www.lceda.cn/' },
    { cat: 'hardware', icon: '⚙️', title: '嵌入式系统', desc: '开发实战（推荐：The Odin Project嵌入式部分）', tag: '免费', level: '进阶', free: true, link: 'https://www.theodinproject.com/' },
    { cat: 'hardware', icon: '🔌', title: 'Arduino开发', desc: '快速原型验证（推荐：Arduino官方教程）', tag: '免费', level: '基础', free: true, link: 'https://www.arduino.cc/' },
    
    // ===== 数学与理论类 =====
    { cat: 'math', icon: '📐', title: '高等数学', desc: '考研数学基础（推荐：中国大学MOOC、3Blue1Brown视频）', tag: '免费', level: '核心', free: true, link: 'https://www.icourse163.org/' },
    { cat: 'math', icon: '📊', title: '线性代数', desc: '零基础入门（推荐：MIT OpenCourseWare、Khan Academy）', tag: '免费', level: '核心', free: true, link: 'https://ocw.mit.edu/' },
    { cat: 'math', icon: '🎲', title: '概率论与数理统计', desc: '实战应用（推荐：Coursera免费课程）', tag: '免费', level: '进阶', free: true, link: 'https://www.coursera.org/' },
    { cat: 'math', icon: '🧩', title: '离散数学', desc: '零基础入门（推荐：Trevor Bass教程）', tag: '免费', level: '进阶', free: true, link: 'https://www.youtube.com/' },
    
    // ===== 动画与设计类 =====
    { cat: 'design', icon: '🎬', title: '3D动画制作', desc: 'Maya入门（推荐：B站Maya教程）', tag: '免费', level: '兴趣', free: true, link: 'https://space.bilibili.com/' },
    { cat: 'design', icon: '🎥', title: '视频剪辑', desc: 'Pr/Ae实战（推荐：B站PR/AE教程）', tag: '免费', level: '兴趣', free: true, link: 'https://space.bilibili.com/' },
    
    // ===== 语言学习类 =====
    { cat: 'language', icon: '🗣️', title: '英语学习', desc: '四六级+考研英语（推荐：不背单词App、墨墨背单词）', tag: '免费', level: '工具', free: true, link: 'https://www.dancimusic.com/' },
    { cat: 'language', icon: '🌸', title: '日语学习', desc: '新标准日本语（推荐：B站日语教程）', tag: '免费', level: '兴趣', free: true, link: 'https://space.bilibili.com/' },
    
    // ===== 职业技能与工具类 =====
    { cat: 'tools', icon: '📊', title: 'Office办公', desc: 'Word/Excel/PPT实战', tag: '免费', level: '工具', free: true, link: '#' },
    { cat: 'tools', icon: '💻', title: 'VSCode', desc: '代码编辑器高效使用', tag: '免费', level: '工具', free: true, link: '#' },
    { cat: 'tools', icon: '📋', title: 'Git/GitHub', desc: '版本控制（推荐：GitHub官方教程）', tag: '免费', level: '工具', free: true, link: 'https://docs.github.com/' }
];

// ===== 检验项目数据（根据用户详细要求重新设计） =====
var projectData = [
    // ===== 核心项目（⭐⭐⭐） =====
    { 
        id: 'p1', 
        title: 'STM32智能寻迹小车', 
        desc: '从基础寻迹→避障→视觉识别→远程控制→发射机构，逐步叠加功能',
        level: '核心', 
        priority: '⭐⭐⭐',
        skills: ['STM32', 'C语言', 'PCB设计', '传感器'],
        difficulty: '进阶',
        cat: 'embedded' 
    },
    { 
        id: 'p2', 
        title: 'OpenMV视觉识别系统', 
        desc: '实现颜色识别、Apriltag定位、目标追踪',
        level: '核心', 
        priority: '⭐⭐⭐',
        skills: ['OpenMV', 'Python', '通信控制'],
        difficulty: '进阶',
        cat: 'competition' 
    },
    { 
        id: 'p3', 
        title: 'PCB设计实战', 
        desc: '从降压模块→主控板→完整系统集成板',
        level: '核心', 
        priority: '⭐⭐⭐',
        skills: ['原理图设计', 'PCB布局', '焊接'],
        difficulty: '进阶',
        cat: 'hardware' 
    },
    
    // ===== 进阶项目（⭐⭐） =====
    { 
        id: 'p4', 
        title: '多机通信协同系统', 
        desc: '多个小车间的数据交互与协同控制',
        level: '进阶', 
        priority: '⭐⭐',
        skills: ['串口通信', '无线模块', '多机同步'],
        difficulty: '高级',
        cat: 'embedded' 
    },
    { 
        id: 'p5', 
        title: '嵌入式Linux开发环境', 
        desc: '在VM中搭建Linux环境，编写和调试STM32代码',
        level: '进阶', 
        priority: '⭐⭐',
        skills: ['Linux', '虚拟机', '交叉编译'],
        difficulty: '高级',
        cat: 'embedded' 
    },
    { 
        id: 'p6', 
        title: '数据采集与可视化', 
        desc: '用Python采集传感器数据并实时显示',
        level: '进阶', 
        priority: '⭐⭐',
        skills: ['Python', '数据处理', '可视化'],
        difficulty: '进阶',
        cat: 'programming' 
    },
    
    // ===== 兴趣项目（⭐） =====
    { 
        id: 'p7', 
        title: '个人博客网站', 
        desc: '用Web技术搭建技术博客',
        level: '兴趣', 
        priority: '⭐',
        skills: ['HTML', 'CSS', 'JavaScript'],
        difficulty: '基础',
        cat: 'programming' 
    },
    { 
        id: 'p8', 
        title: 'Arduino智能花盆', 
        desc: '自动浇水、光照监测',
        level: '兴趣', 
        priority: '⭐',
        skills: ['Arduino', '传感器', '自动化'],
        difficulty: '基础',
        cat: 'hardware' 
    }
];

// ===== 作品集数据（根据用户详细要求重新设计） =====
var portfolioData = [
    { 
        icon: '🚗', 
        title: 'STM32智能寻迹小车项目', 
        desc: '完整实现的智能小车系统，集成循迹、避障、视觉识别等功能，支持多车协同控制',
        tags: ['STM32', 'OpenMV', 'PID', '多机通信'],
        date: '2025-12',
        image: 'https://via.placeholder.com/320x200/00d4ff/0a0e1a?text=STM32+智能小车'
    },
    { 
        icon: '📟', 
        title: '多功能微电子实验板', 
        desc: '自主设计的实验开发板，集成传感器接口、显示模块和通信功能，支持多种实验项目',
        tags: ['Altium', 'PCB设计', '硬件设计', '实验板'],
        date: '2025-10',
        image: 'https://via.placeholder.com/320x200/4ecdc4/0a0e1a?text=实验开发板'
    },
    { 
        icon: '🤖', 
        title: 'ROBOTAC竞赛机器人', 
        desc: '参与全国大学生机器人锦标赛的参赛作品，包含机械结构设计和控制系统开发',
        tags: ['竞赛', '机器人', '机械设计', '嵌入式系统'],
        date: '2024-11',
        image: 'https://via.placeholder.com/320x200/ff6b6b/0a0e1a?text=ROBOTAC机器人'
    },
    { 
        icon: '📊', 
        title: '微电子学习平台', 
        desc: '本学习平台网站，集成了学习资源、项目管理和AI辅导功能',
        tags: ['Web开发', '响应式设计', 'AI集成', 'MathJax'],
        date: '2026-01',
        image: 'https://via.placeholder.com/320x200/ffe66d/0a0e1a?text=学习平台'
    }
];

// ===== 关于我数据 =====
var aboutData = {
    profile: {
        name: '微电子追光者',
        role: '天津科技大学 · 微电子科学与工程专业',
        avatar: '🧑‍💻',
        tags: ['硬件电路', '嵌入式', 'FPGA', 'Python', '高数'],
        contact: {
            email: 'student@tust.edu.cn',
            github: 'github.com/yourname',
            college: '电子信息与自动化学院'
        },
        goals: [
            '掌握模拟 / 数字电路设计与仿真',
            '熟练使用 STM32 / FPGA 完成嵌入式开发',
            '参加电子设计竞赛并获奖',
            '考研进入理想院校深造'
        ],
        skills: {
            programming: ['C/C++', 'Python', 'Verilog', 'JavaScript'],
            hardware: ['STM32', 'FPGA', 'PCB设计', '传感器'],
            tools: ['Altium Designer', 'VS Code', 'Git', 'Linux']
        }
    }
};

// ===== 学习路径数据 =====
var learningPathData = {
    stages: [
        {
            id: 'stage1',
            title: '阶段一：基础搭建',
            period: '大一~大二上',
            status: 'completed',
            priority: '⭐⭐⭐',
            description: '专业基础知识积累阶段',
            items: [
                { title: '高等数学基础', skills: ['微积分', '线性代数'], priority: '⭐⭐⭐' },
                { title: '51单片机入门', skills: ['C语言', '硬件控制'], priority: '⭐⭐⭐' },
                { title: 'C语言巩固', skills: ['指针', '结构体'], priority: '⭐⭐⭐' },
                { title: '基础电路理论', skills: ['模拟电路', '数字电路'], priority: '⭐⭐⭐' }
            ]
        },
        {
            id: 'stage2',
            title: '阶段二：核心技能',
            period: '大二下~大三上',
            status: 'current',
            priority: '⭐⭐⭐',
            description: '专业核心技能深入阶段',
            items: [
                { title: 'STM32系统学习', skills: ['HAL库', '定时器', '通信'], priority: '⭐⭐⭐' },
                { title: 'PCB设计实战', skills: ['原理图', '布局布线', '焊接'], priority: '⭐⭐⭐' },
                { title: '寻迹小车项目', skills: ['循迹', '避障', '控制算法'], priority: '⭐⭐⭐' },
                { title: 'OpenMV视觉入门', skills: ['图像处理', '目标识别'], priority: '⭐⭐⭐' },
                { title: '考研数学强化', skills: ['高数', '线代', '概率统计'], priority: '⭐⭐⭐' }
            ]
        },
        {
            id: 'stage3',
            title: '阶段三：竞赛突破',
            period: '大三',
            status: 'pending',
            priority: '⭐⭐',
            description: '竞赛实战与能力提升阶段',
            items: [
                { title: 'ROBOTAC/电赛项目', skills: ['机器人', '控制系统'], priority: '⭐⭐⭐' },
                { title: '视觉识别深化', skills: ['深度学习', '目标跟踪'], priority: '⭐⭐' },
                { title: '多机通信协同', skills: ['无线通信', '分布式系统'], priority: '⭐⭐' },
                { title: '考研数学真题', skills: ['真题训练', '模拟考试'], priority: '⭐⭐' }
            ]
        },
        {
            id: 'stage4',
            title: '阶段四：冲刺',
            period: '大四',
            status: 'pending',
            priority: '⭐⭐',
            description: '毕业准备与深造阶段',
            items: [
                { title: '考研全力冲刺', skills: ['专业课', '公共课'], priority: '⭐⭐⭐' },
                { title: '毕业设计', skills: ['项目开发', '文档撰写'], priority: '⭐⭐⭐' },
                { title: '实习/求职准备', skills: ['面试技巧', '项目展示'], priority: '⭐⭐' }
            ]
        }
    ]
};

var knowledgeData = {
    chapters: [
        { title: '第一章：函数与极限', topics: [{ name: '重要极限', tagText: '基础' }, { name: '等价无穷小', tagText: '技巧' }] },
        { title: '第二章：导数与微分', topics: [{ name: '导数定义', tagText: '基础' }] }
    ]
};

var topicDetails = {
    '重要极限': '<p>重要极限：lim(x→0) sin x / x = 1 等。</p>',
    '等价无穷小': '<p>等价无穷小用于极限替换，常见技巧。</p>',
    '导数定义': '<p>导数的定义和常用求导公式。</p>'
};

// ===== 题目数据 =====
var problemsData = [
    {
        id: 1,
        chapter: 'ch1',
        type: 'limit',
        difficulty: 'easy',
        content: '求极限：$\\lim_{x \\to 0} \\frac{\\sin 3x}{x}$',
        hint: '考虑使用重要极限 $\\lim_{x \\to 0} \\frac{\\sin x}{x} = 1$，将分子变形为 $\\sin 3x$，分母凑出 $3x$。',
        solution: `
            <div class="solution-step">
                <p><strong>解法一（重要极限）：</strong></p>
                <p>$\\lim_{x \\to 0} \\frac{\\sin 3x}{x} = \\lim_{x \\to 0} \\frac{\\sin 3x}{3x} \\cdot 3 = 1 \\times 3 = 3$</p>
            </div>
            <div class="solution-step">
                <p><strong>解法二（等价无穷小）：</strong></p>
                <p>当 $x \\to 0$ 时，$\\sin 3x \\sim 3x$</p>
                <p>所以 $\\lim_{x \\to 0} \\frac{\\sin 3x}{x} = \\lim_{x \\to 0} \\frac{3x}{x} = 3$</p>
            </div>
            <div class="solution-note">
                <p>✅ <strong>答案：3</strong></p>
                <p>📝 <strong>考点：</strong>重要极限 / 等价无穷小替换</p>
                <p>⭐ <strong>难度：</strong>⭐⭐ 基础题，期末必考类型</p>
            </div>
        `,
        answer: '3'
    },
    {
        id: 2,
        chapter: 'ch1',
        type: 'limit',
        difficulty: 'medium',
        content: '求极限：$\\lim_{x \\to 0} \\frac{1 - \\cos x}{x^2}$',
        hint: '利用半角公式 $1 - \\cos x = 2\\sin^2 \\frac{x}{2}$，或等价无穷小 $1 - \\cos x \\sim \\frac{x^2}{2}$。',
        solution: `
            <div class="solution-step">
                <p><strong>解法一（等价无穷小）：</strong></p>
                <p>当 $x \\to 0$ 时，$1 - \\cos x \\sim \\frac{x^2}{2}$</p>
                <p>$\\lim_{x \\to 0} \\frac{1 - \\cos x}{x^2} = \\lim_{x \\to 0} \\frac{\\frac{x^2}{2}}{x^2} = \\frac{1}{2}$</p>
            </div>
            <div class="solution-step">
                <p><strong>解法二（洛必达法则）：</strong></p>
                <p>$\\lim_{x \\to 0} \\frac{1 - \\cos x}{x^2}$ （$\\frac{0}{0}$ 型）</p>
                <p>$= \\lim_{x \\to 0} \\frac{\\sin x}{2x} = \\frac{1}{2} \\lim_{x \\to 0} \\frac{\\sin x}{x} = \\frac{1}{2}$</p>
            </div>
            <div class="solution-note">
                <p>✅ <strong>答案：$\\frac{1}{2}$</strong></p>
                <p>📝 <strong>考点：</strong>等价无穷小 / 洛必达法则</p>
                <p>⭐ <strong>难度：</strong>⭐⭐⭐ 中等难度</p>
            </div>
        `,
        answer: '1/2'
    },
    {
        id: 3,
        chapter: 'ch1',
        type: 'limit',
        difficulty: 'hard',
        content: '求极限：$\\lim_{x \\to 0} \\frac{\\tan x - \\sin x}{x^3}$',
        hint: '将 $\\tan x$ 写成 $\\frac{\\sin x}{\\cos x}$，通分后利用等价无穷小 $1 - \\cos x \\sim \\frac{x^2}{2}$。',
        solution: `
            <div class="solution-step">
                <p><strong>解：</strong></p>
                <p>$\\lim_{x \\to 0} \\frac{\\tan x - \\sin x}{x^3} = \\lim_{x \\to 0} \\frac{\\frac{\\sin x}{\\cos x} - \\sin x}{x^3}$</p>
                <p>$= \\lim_{x \\to 0} \\frac{\\sin x(1 - \\cos x)}{x^3 \\cos x}$</p>
                <p>$= \\lim_{x \\to 0} \\frac{\\sin x}{x} \\cdot \\frac{1 - \\cos x}{x^2} \\cdot \\frac{1}{\\cos x}$</p>
                <p>$= 1 \\times \\frac{1}{2} \\times 1 = \\frac{1}{2}$</p>
            </div>
            <div class="solution-note">
                <p>✅ <strong>答案：$\\frac{1}{2}$</strong></p>
                <p>📝 <strong>考点：</strong>等价无穷小替换 / 极限运算法则</p>
                <p>⭐ <strong>难度：</strong>⭐⭐⭐⭐ 较难题</p>
            </div>
        `,
        answer: '1/2'
    },
    {
        id: 4,
        chapter: 'ch2',
        type: 'derivative',
        difficulty: 'easy',
        content: '求导数：$y = x^3 + 2x^2 - 5x + 1$',
        hint: '直接使用幂函数求导公式 $(x^n)\' = nx^{n-1}$。',
        solution: `
            <div class="solution-step">
                <p><strong>解：</strong></p>
                <p>$y\' = (x^3)\' + (2x^2)\' - (5x)\' + (1)\'$</p>
                <p>$= 3x^2 + 4x - 5 + 0$</p>
                <p>$= 3x^2 + 4x - 5$</p>
            </div>
            <div class="solution-note">
                <p>✅ <strong>答案：$y\' = 3x^2 + 4x - 5$</strong></p>
                <p>📝 <strong>考点：</strong>基本求导公式</p>
                <p>⭐ <strong>难度：</strong>⭐ 基础题</p>
            </div>
        `,
        answer: '3x^2+4x-5'
    },
    {
        id: 5,
        chapter: 'ch2',
        type: 'derivative',
        difficulty: 'medium',
        content: '设 $y = \\ln(x + \\sqrt{x^2 + 1})$，求 $y\'$',
        hint: '使用复合函数求导法则（链式法则），注意 $\\sqrt{x^2 + 1} = (x^2 + 1)^{1/2}$。',
        solution: `
            <div class="solution-step">
                <p><strong>解：</strong></p>
                <p>$y\' = \\frac{1}{x + \\sqrt{x^2 + 1}} \\cdot (x + \\sqrt{x^2 + 1})\'$</p>
                <p>$= \\frac{1}{x + \\sqrt{x^2 + 1}} \\cdot \\left(1 + \\frac{2x}{2\\sqrt{x^2 + 1}}\right)$</p>
                <p>$= \\frac{1}{x + \\sqrt{x^2 + 1}} \\cdot \\frac{\\sqrt{x^2 + 1} + x}{\\sqrt{x^2 + 1}}$</p>
                <p>$= \\frac{1}{\\sqrt{x^2 + 1}}$</p>
            </div>
            <div class="solution-note">
                <p>✅ <strong>答案：$y\' = \\frac{1}{\\sqrt{x^2 + 1}}$</strong></p>
                <p>📝 <strong>考点：</strong>复合函数求导（链式法则）</p>
                <p>⭐ <strong>难度：</strong>⭐⭐⭐ 中等难度，注意化简</p>
            </div>
        `,
        answer: '1/sqrt(x^2+1)'
    },
    {
        id: 6,
        chapter: 'ch2',
        type: 'derivative',
        difficulty: 'hard',
        content: '设 $y = x^{\\sin x}$（$x > 0$），求 $y\'$',
        hint: '幂指函数求导，采用对数求导法：两边取对数 $\\ln y = \\sin x \\cdot \\ln x$，再隐函数求导。',
        solution: `
            <div class="solution-step">
                <p><strong>解（对数求导法）：</strong></p>
                <p>两边取对数：$\\ln y = \\sin x \\cdot \\ln x$</p>
                <p>两边对 $x$ 求导：$\\frac{1}{y} \\cdot y\' = \\cos x \\cdot \\ln x + \\sin x \\cdot \\frac{1}{x}$</p>
                <p>$y\' = y \\left( \\cos x \\cdot \\ln x + \\frac{\\sin x}{x} \right)$</p>
                <p>$= x^{\\sin x} \\left( \\cos x \\cdot \\ln x + \\frac{\\sin x}{x} \right)$</p>
            </div>
            <div class="solution-note">
                <p>✅ <strong>答案：$y\' = x^{\\sin x} \\left( \\cos x \\cdot \\ln x + \\frac{\\sin x}{x} \right)$</strong></p>
                <p>📝 <strong>考点：</strong>对数求导法 / 幂指函数求导</p>
                <p>⭐ <strong>难度：</strong>⭐⭐⭐⭐ 较难题</p>
            </div>
        `,
        answer: 'x^sinx(cosx*lnx+sinx/x)'
    },
    {
        id: 7,
        chapter: 'ch3',
        type: 'proof',
        difficulty: 'hard',
        content: '设函数 $f(x)$ 在 $[0, 1]$ 上连续，在 $(0, 1)$ 内可导，且 $f(0) = f(1) = 0$，$f(\\frac{1}{2}) = 1$。证明：存在 $\\xi \\in (0, 1)$，使得 $f\'(\\xi) = 1$',
        hint: '构造辅助函数 $F(x) = f(x) - x$，利用罗尔定理。注意 $F(0) = 0$，$F(1) = -1$，$F(\\frac{1}{2}) = \\frac{1}{2}$，需要用介值定理找另一个零点。',
        solution: `
            <div class="solution-step">
                <p><strong>证明：</strong></p>
                <p>构造辅助函数 $F(x) = f(x) - x$</p>
                <p>则 $F(x)$ 在 $[0, 1]$ 上连续，在 $(0, 1)$ 内可导</p>
                <p>$F(0) = f(0) - 0 = 0$</p>
                <p>$F(\\frac{1}{2}) = f(\\frac{1}{2}) - \\frac{1}{2} = 1 - \\frac{1}{2} = \\frac{1}{2}$</p>
                <p>$F(1) = f(1) - 1 = -1$</p>
                <p>由于 $F(\\frac{1}{2}) = \\frac{1}{2} > 0$，$F(1) = -1 < 0$</p>
                <p>由介值定理，存在 $c \\in (\\frac{1}{2}, 1)$，使得 $F(c) = 0$</p>
                <p>又 $F(0) = 0$，所以在 $[0, c]$ 上，$F(0) = F(c) = 0$</p>
                <p>由罗尔定理，存在 $\\xi \\in (0, c) \\subset (0, 1)$</p>
                <p>使得 $F\'(\\xi) = 0$，即 $f\'(\\xi) - 1 = 0$</p>
                <p>所以 $f\'(\\xi) = 1$，证毕。</p>
            </div>
            <div class="solution-note">
                <p>✅ <strong>核心思路：构造辅助函数 + 介值定理 + 罗尔定理</strong></p>
                <p>📝 <strong>考点：</strong>中值定理证明题</p>
                <p>⭐ <strong>难度：</strong>⭐⭐⭐⭐ 难题，期末压轴题类型</p>
            </div>
        `,
        answer: '证明题'
    },
    {
        id: 8,
        chapter: 'ch3',
        type: 'limit',
        difficulty: 'medium',
        content: '求极限：$\\lim_{x \\to 0} \\frac{e^x - 1 - x}{x^2}$',
        hint: '这是 $\\frac{0}{0}$ 型未定式，可以使用洛必达法则两次，或者泰勒展开 $e^x = 1 + x + \\frac{x^2}{2} + o(x^2)$。',
        solution: `
            <div class="solution-step">
                <p><strong>解法一（洛必达法则）：</strong></p>
                <p>$\\lim_{x \\to 0} \\frac{e^x - 1 - x}{x^2}$ （$\\frac{0}{0}$ 型）</p>
                <p>$= \\lim_{x \\to 0} \\frac{e^x - 1}{2x}$ （$\\frac{0}{0}$ 型）</p>
                <p>$= \\lim_{x \\to 0} \\frac{e^x}{2} = \\frac{1}{2}$</p>
            </div>
            <div class="solution-step">
                <p><strong>解法二（泰勒公式）：</strong></p>
                <p>$e^x = 1 + x + \\frac{x^2}{2} + o(x^2)$</p>
                <p>$e^x - 1 - x = \\frac{x^2}{2} + o(x^2)$</p>
                <p>$\\lim_{x \\to 0} \\frac{e^x - 1 - x}{x^2} = \\lim_{x \\to 0} \\frac{\\frac{x^2}{2} + o(x^2)}{x^2} = \\frac{1}{2}$</p>
            </div>
            <div class="solution-note">
                <p>✅ <strong>答案：$\\frac{1}{2}$</strong></p>
                <p>📝 <strong>考点：</strong>洛必达法则 / 泰勒公式</p>
                <p>⭐ <strong>难度：</strong>⭐⭐⭐ 中等难度</p>
            </div>
        `,
        answer: '1/2'
    },
    {
        id: 9,
        chapter: 'ch4',
        type: 'integral',
        difficulty: 'easy',
        content: '求不定积分：$\\int (3x^2 + 2x + 1) \\, dx$',
        hint: '直接使用幂函数积分公式 $\\int x^n \\, dx = \\frac{x^{n+1}}{n+1} + C$。',
        solution: `
            <div class="solution-step">
                <p><strong>解：</strong></p>
                <p>$\\int (3x^2 + 2x + 1) \\, dx$</p>
                <p>$= 3\\int x^2 \\, dx + 2\\int x \\, dx + \\int 1 \\, dx$</p>
                <p>$= 3 \\cdot \\frac{x^3}{3} + 2 \\cdot \\frac{x^2}{2} + x + C$</p>
                <p>$= x^3 + x^2 + x + C$</p>
            </div>
            <div class="solution-note">
                <p>✅ <strong>答案：$x^3 + x^2 + x + C$</strong></p>
                <p>📝 <strong>考点：</strong>基本积分公式</p>
                <p>⭐ <strong>难度：</strong>⭐ 基础题</p>
            </div>
        `,
        answer: 'x^3+x^2+x+C'
    },
    {
        id: 10,
        chapter: 'ch4',
        type: 'integral',
        difficulty: 'medium',
        content: '求不定积分：$\\int x \\cos x \\, dx$',
        hint: '使用分部积分法。根据"反对幂指三"口诀，$u = x$（幂函数），$dv = \\cos x \\, dx$。',
        solution: `
            <div class="solution-step">
                <p><strong>解（分部积分法）：</strong></p>
                <p>设 $u = x$，$dv = \\cos x \\, dx$</p>
                <p>则 $du = dx$，$v = \\sin x$</p>
                <p>$\\int x \\cos x \\, dx = x \\sin x - \\int \\sin x \\, dx$</p>
                <p>$= x \\sin x + \\cos x + C$</p>
            </div>
            <div class="solution-note">
                <p>✅ <strong>答案：$x \\sin x + \\cos x + C$</strong></p>
                <p>📝 <strong>考点：</strong>分部积分法</p>
                <p>⭐ <strong>难度：</strong>⭐⭐⭐ 中等难度</p>
            </div>
        `,
        answer: 'xsinx+cosx+C'
    },
    {
        id: 11,
        chapter: 'ch5',
        type: 'integral',
        difficulty: 'medium',
        content: '计算定积分：$\\int_0^{\\pi} x \\sin x \\, dx$',
        hint: '使用分部积分法，设 $u = x$，$dv = \\sin x \\, dx$。或者利用公式 $\\int_0^{\\pi} x f(\\sin x) \\, dx = \\frac{\\pi}{2} \\int_0^{\\pi} f(\\sin x) \\, dx$。',
        solution: `
            <div class="solution-step">
                <p><strong>解法一（分部积分法）：</strong></p>
                <p>$\\int_0^{\\pi} x \\sin x \\, dx = -\\int_0^{\\pi} x \\, d(\\cos x)$</p>
                <p>$= -[x \\cos x]_0^{\\pi} + \\int_0^{\\pi} \\cos x \\, dx$</p>
                <p>$= -[\\pi \\cos \\pi - 0] + [\\sin x]_0^{\\pi}$</p>
                <p>$= -[\\pi \\cdot (-1)] + [\\sin \\pi - \\sin 0]$</p>
                <p>$= \\pi + 0 = \\pi$</p>
            </div>
            <div class="solution-step">
                <p><strong>解法二（公式法）：</strong></p>
                <p>$\\int_0^{\\pi} x \\sin x \\, dx = \\frac{\\pi}{2} \\int_0^{\\pi} \\sin x \\, dx$</p>
                <p>$= \\frac{\\pi}{2} [ -\\cos x ]_0^{\\pi}$</p>
                <p>$= \\frac{\\pi}{2} [ -\\cos \\pi + \\cos 0 ]$</p>
                <p>$= \\frac{\\pi}{2} [ 1 + 1 ] = \\pi$</p>
            </div>
            <div class="solution-note">
                <p>✅ <strong>答案：$\\pi$</strong></p>
                <p>📝 <strong>考点：</strong>分部积分法 / 定积分技巧</p>
                <p>⭐ <strong>难度：</strong>⭐⭐⭐ 中等难度</p>
            </div>
        `,
        answer: 'pi'
    },
    {
        id: 12,
        chapter: 'ch5',
        type: 'application',
        difficulty: 'medium',
        content: '求由曲线 $y = x^2$ 和 $y = \\sqrt{x}$ 所围成的平面图形的面积。',
        hint: '先求两曲线的交点，确定积分区间，然后用上曲线减下曲线积分。',
        solution: `
            <div class="solution-step">
                <p><strong>解：</strong></p>
                <p><strong>第一步：求交点</strong></p>
                <p>$x^2 = \\sqrt{x}$</p>
                <p>$x^4 = x$</p>
                <p>$x(x^3 - 1) = 0$</p>
                <p>$x = 0$ 或 $x = 1$</p>
                <p>交点为 $(0, 0)$ 和 $(1, 1)$</p>
            </div>
            <div class="solution-step">
                <p><strong>第二步：确定上下曲线</strong></p>
                <p>在 $[0, 1]$ 上，$\\sqrt{x} \geq x^2$</p>
                <p><strong>第三步：计算面积</strong></p>
                <p>$S = \\int_0^1 (\\sqrt{x} - x^2) \\, dx$</p>
                <p>$= \\left[ \\frac{2}{3}x^{3/2} - \\frac{x^3}{3} \\right]_0^1$</p>
                <p>$= \\frac{2}{3} - \\frac{1}{3} = \\frac{1}{3}$</p>
            </div>
            <div class="solution-note">
                <p>✅ <strong>答案：$\\frac{1}{3}$</strong></p>
                <p>📝 <strong>考点：</strong>定积分的几何应用（面积）</p>
                <p>⭐ <strong>难度：</strong>⭐⭐⭐ 中等难度</p>
            </div>
        `,
        answer: '1/3'
    },
    {
        id: 13,
        chapter: 'ch6',
        type: 'integral',
        difficulty: 'medium',
        content: '求微分方程 $y\' + 2xy = x$ 的通解。',
        hint: '这是一阶线性微分方程，标准形式为 $y\' + P(x)y = Q(x)$，使用通解公式或常数变易法。',
        solution: `
            <div class="solution-step">
                <p><strong>解（公式法）：</strong></p>
                <p>$P(x) = 2x$，$Q(x) = x$</p>
                <p>$\\int P(x) \\, dx = \\int 2x \\, dx = x^2$</p>
                <p>积分因子：$e^{\\int P(x)dx} = e^{x^2}$</p>
                <p>通解：$y = e^{-x^2} \\left( \\int x \\cdot e^{x^2} \\, dx + C \right)$</p>
                <p>$= e^{-x^2} \\left( \\frac{1}{2}e^{x^2} + C \right)$</p>
                <p>$= \\frac{1}{2} + Ce^{-x^2}$</p>
            </div>
            <div class="solution-note">
                <p>✅ <strong>答案：$y = \\frac{1}{2} + Ce^{-x^2}$</strong></p>
                <p>📝 <strong>考点：</strong>一阶线性微分方程</p>
                <p>⭐ <strong>难度：</strong>⭐⭐⭐ 中等难度</p>
            </div>
        `,
        answer: 'y=1/2+Ce^(-x^2)'
    },
    {
        id: 14,
        chapter: 'ch6',
        type: 'integral',
        difficulty: 'hard',
        content: '求微分方程 $y\'\' - 5y\' + 6y = e^{2x}$ 的通解。',
        hint: '先求对应齐次方程的通解（特征方程法），再求非齐次方程的特解（待定系数法）。注意 $\\lambda = 2$ 是特征根！',
        solution: `
            <div class="solution-step">
                <p><strong>第一步：求齐次方程通解</strong></p>
                <p>特征方程：$r^2 - 5r + 6 = 0$</p>
                <p>$(r - 2)(r - 3) = 0$</p>
                <p>$r_1 = 2$，$r_2 = 3$</p>
                <p>齐次通解：$Y = C_1e^{2x} + C_2e^{3x}$</p>
            </div>
            <div class="solution-step">
                <p><strong>第二步：求特解</strong></p>
                <p>$f(x) = e^{2x}$，$\\lambda = 2$ 是单特征根</p>
                <p>设 $y^* = Axe^{2x}$</p>
                <p>$y^{*\'} = Ae^{2x} + 2Axe^{2x} = A(1 + 2x)e^{2x}$</p>
                <p>$y^{*\'\'} = 2Ae^{2x} + 2A(1 + 2x)e^{2x} = A(4 + 4x)e^{2x}$</p>
                <p>代入原方程：$A(4 + 4x)e^{2x} - 5A(1 + 2x)e^{2x} + 6Axe^{2x} = e^{2x}$</p>
                <p>整理：$Ae^{2x}(4 + 4x - 5 - 10x + 6x) = e^{2x}$</p>
                <p>$Ae^{2x}(-1) = e^{2x}$</p>
                <p>$A = -1$</p>
                <p>特解：$y^* = -xe^{2x}$</p>
            </div>
            <div class="solution-step">
                <p><strong>第三步：写出通解</strong></p>
                <p>$y = Y + y^* = C_1e^{2x} + C_2e^{3x} - xe^{2x}$</p>
            </div>
            <div class="solution-note">
                <p>✅ <strong>答案：$y = C_1e^{2x} + C_2e^{3x} - xe^{2x}$</strong></p>
                <p>📝 <strong>考点：</strong>二阶常系数非齐次线性微分方程</p>
                <p>⭐ <strong>难度：</strong>⭐⭐⭐⭐ 较难题，注意 $\\lambda$ 是特征根时 $k = 1$</p>
            </div>
        `,
        answer: 'y=C1e^(2x)+C2e^(3x)-xe^(2x)'
    },
    {
        id: 15,
        chapter: 'ch1',
        type: 'limit',
        difficulty: 'medium',
        content: '求极限：$\\lim_{x \\to +\\infty} \\left(1 + \\frac{2}{x}\right)^x$',
        hint: '利用第二个重要极限 $\\lim_{x \\to \\infty} \\left(1 + \\frac{1}{x}\right)^x = e$，将表达式变形。',
        solution: `
            <div class="solution-step">
                <p><strong>解：</strong></p>
                <p>$\\lim_{x \\to +\\infty} \\left(1 + \\frac{2}{x}\right)^x$</p>
                <p>$= \\lim_{x \\to +\\infty} \\left[ \\left(1 + \\frac{2}{x}\right)^{\\frac{x}{2}} \right]^2$</p>
                <p>令 $t = \\frac{x}{2}$，当 $x \\to +\\infty$ 时，$t \\to +\\infty$</p>
                <p>$= \\left[ \\lim_{t \\to +\\infty} \\left(1 + \\frac{1}{t}\right)^t \right]^2$</p>
                <p>$= e^2$</p>
            </div>
            <div class="solution-note">
                <p>✅ <strong>答案：$e^2$</strong></p>
                <p>📝 <strong>考点：</strong>第二个重要极限</p>
                <p>⭐ <strong>难度：</strong>⭐⭐⭐ 中等难度</p>
            </div>
        `,
        answer: 'e^2'
    },
    {
        id: 16,
        chapter: 'ch2',
        type: 'derivative',
        difficulty: 'medium',
        content: '设 $y = \\sin^2(3x + 1)$，求 $y\'$',
        hint: '多层复合函数求导，从外向内逐层求导：外层 $u^2$，中层 $\\sin v$，内层 $3x + 1$。',
        solution: `
            <div class="solution-step">
                <p><strong>解（链式法则）：</strong></p>
                <p>$y\' = 2\\sin(3x + 1) \\cdot [\\sin(3x + 1)]\'$</p>
                <p>$= 2\\sin(3x + 1) \\cdot \\cos(3x + 1) \\cdot (3x + 1)\'$</p>
                <p>$= 2\\sin(3x + 1) \\cos(3x + 1) \\cdot 3$</p>
                <p>$= 3 \\cdot 2\\sin(3x + 1)\\cos(3x + 1)$</p>
                <p>$= 3\\sin(6x + 2)$ （利用 $\\sin 2\theta = 2\\sin\theta\\cos\theta$）</p>
            </div>
            <div class="solution-note">
                <p>✅ <strong>答案：$y\' = 3\\sin(6x + 2)$</strong></p>
                <p>📝 <strong>考点：</strong>复合函数求导（链式法则）</p>
                <p>⭐ <strong>难度：</strong>⭐⭐⭐ 中等难度</p>
            </div>
        `,
        answer: '3sin(6x+2)'
    },
    {
        id: 17,
        chapter: 'ch3',
        type: 'limit',
        difficulty: 'hard',
        content: '求极限：$\\lim_{x \\to 0} \\frac{\\cos x - 1 + \\frac{x^2}{2}}{x^4}$',
        hint: '使用泰勒公式展开 $\\cos x$ 到 $x^4$ 项：$\\cos x = 1 - \\frac{x^2}{2!} + \\frac{x^4}{4!} + o(x^4)$。',
        solution: `
            <div class="solution-step">
                <p><strong>解（泰勒公式）：</strong></p>
                <p>$\\cos x = 1 - \\frac{x^2}{2!} + \\frac{x^4}{4!} + o(x^4)$</p>
                <p>$= 1 - \\frac{x^2}{2} + \\frac{x^4}{24} + o(x^4)$</p>
                <p>$\\cos x - 1 + \\frac{x^2}{2} = \\frac{x^4}{24} + o(x^4)$</p>
                <p>$\\lim_{x \\to 0} \\frac{\\cos x - 1 + \\frac{x^2}{2}}{x^4} = \\lim_{x \\to 0} \\frac{\\frac{x^4}{24} + o(x^4)}{x^4}$</p>
                <p>$= \\frac{1}{24}$</p>
            </div>
            <div class="solution-note">
                <p>✅ <strong>答案：$\\frac{1}{24}$</strong></p>
                <p>📝 <strong>考点：</strong>泰勒公式展开</p>
                <p>⭐ <strong>难度：</strong>⭐⭐⭐⭐ 较难题，泰勒展开到足够高的阶数是关键</p>
            </div>
        `,
        answer: '1/24'
    },
    {
        id: 18,
        chapter: 'ch4',
        type: 'integral',
        difficulty: 'medium',
        content: '求不定积分：$\\int \\frac{1}{x^2 + 4x + 5} \\, dx$',
        hint: '将分母配方：$x^2 + 4x + 5 = (x + 2)^2 + 1$，然后利用 $\\int \\frac{1}{u^2 + a^2} \\, du = \\frac{1}{a}\\arctan \\frac{u}{a} + C$。',
        solution: `
            <div class="solution-step">
                <p><strong>解：</strong></p>
                <p>$x^2 + 4x + 5 = (x + 2)^2 + 1$</p>
                <p>$\\int \\frac{1}{x^2 + 4x + 5} \\, dx = \\int \\frac{1}{(x + 2)^2 + 1} \\, dx$</p>
                <p>令 $u = x + 2$，$du = dx$</p>
                <p>$= \\int \\frac{1}{u^2 + 1} \\, du$</p>
                <p>$= \\arctan u + C$</p>
                <p>$= \\arctan(x + 2) + C$</p>
            </div>
            <div class="solution-note">
                <p>✅ <strong>答案：$\\arctan(x + 2) + C$</strong></p>
                <p>📝 <strong>考点：</strong>凑微分法 / 配方</p>
                <p>⭐ <strong>难度：</strong>⭐⭐⭐ 中等难度</p>
            </div>
        `,
        answer: 'arctan(x+2)+C'
    },
    {
        id: 19,
        chapter: 'ch5',
        type: 'application',
        difficulty: 'hard',
        content: '求曲线 $y = \\sqrt{x}$ 在 $[0, 4]$ 上绕 $x$ 轴旋转一周所得旋转体的体积。',
        hint: '使用旋转体体积公式 $V_x = \\pi \\int_a^b [f(x)]^2 \\, dx$。',
        solution: `
            <div class="solution-step">
                <p><strong>解：</strong></p>
                <p>$V_x = \\pi \\int_0^4 (\\sqrt{x})^2 \\, dx$</p>
                <p>$= \\pi \\int_0^4 x \\, dx$</p>
                <p>$= \\pi \\left[ \\frac{x^2}{2} \\right]_0^4$</p>
                <p>$= \\pi \\left( \\frac{16}{2} - 0 \right)$</p>
                <p>$= 8\\pi$</p>
            </div>
            <div class="solution-note">
                <p>✅ <strong>答案：$8\\pi$</strong></p>
                <p>📝 <strong>考点：</strong>旋转体体积</p>
                <p>⭐ <strong>难度：</strong>⭐⭐⭐ 中等难度</p>
            </div>
        `,
        answer: '8pi'
    },
    {
        id: 20,
        chapter: 'ch6',
        type: 'integral',
        difficulty: 'medium',
        content: '求微分方程 $y\'\' + 4y\' + 4y = 0$ 的通解。',
        hint: '二阶常系数齐次线性微分方程，写出特征方程求解。',
        solution: `
            <div class="solution-step">
                <p><strong>解：</strong></p>
                <p>特征方程：$r^2 + 4r + 4 = 0$</p>
                <p>$(r + 2)^2 = 0$</p>
                <p>$r_1 = r_2 = -2$ （重根）</p>
                <p>通解：$y = (C_1 + C_2x)e^{-2x}$</p>
            </div>
            <div class="solution-note">
                <p>✅ <strong>答案：$y = (C_1 + C_2x)e^{-2x}$</strong></p>
                <p>📝 <strong>考点：</strong>二阶常系数齐次线性微分方程（重根情况）</p>
                <p>⭐ <strong>难度：</strong>⭐⭐⭐ 中等难度</p>
            </div>
        `,
        answer: 'y=(C1+C2x)e^(-2x)'
    }
];

// =====================================================================
// 综合学习规划数据（课程分类 + 分级分层规划 + 学习路径 + 时间安排）
// =====================================================================

// 一、课程分类（7 大类）
var courseCategories = [
    {
        id: 'programming',
        name: '编程与开发',
        icon: '💻',
        color: '#1a5fb4',
        courses: [
            { name: 'Python编程', desc: '零基础入门、实战项目' },
            { name: 'C语言', desc: '单片机C语言入门' },
            { name: 'C++', desc: '4小时快速入门' },
            { name: 'JavaScript', desc: '网页特效开发' },
            { name: '嵌入式开发', desc: '单片机开发实战' },
            { name: '计算机组成原理', desc: '体系结构与底层原理' },
            { name: '操作系统', desc: '3小时快速入门' },
            { name: '数据结构与算法', desc: '算法入门' },
            { name: '机器学习', desc: '零基础入门' },
            { name: '深度学习', desc: '实战项目' }
        ]
    },
    {
        id: 'hardware',
        name: '硬件与电子',
        icon: '🔧',
        color: '#e66100',
        courses: [
            { name: '单片机开发', desc: '实战项目' },
            { name: '电子电路', desc: '电路入门' },
            { name: '硬件设计', desc: '电路设计实战' },
            { name: '嵌入式系统', desc: '开发实战' },
            { name: 'Arduino开发', desc: '实战项目' }
        ]
    },
    {
        id: 'design',
        name: '动画与设计',
        icon: '🎨',
        color: '#c061cb',
        courses: [
            { name: '3D动画制作', desc: 'Maya入门' },
            { name: '视频剪辑', desc: 'Pr/Ae实战' },
            { name: '特效制作', desc: '视频特效实战' },
            { name: '动画制作', desc: '3D动画实战' }
        ]
    },
    {
        id: 'language',
        name: '语言学习',
        icon: '🗣️',
        color: '#26a269',
        courses: [
            { name: '日语学习', desc: '新标准日本语' },
            { name: '英语学习', desc: '零基础入门' }
        ]
    },
    {
        id: 'math',
        name: '数学与理论',
        icon: '📐',
        color: '#0d3b7a',
        courses: [
            { name: '高等数学', desc: '6小时快速入门' },
            { name: '线性代数', desc: '零基础入门' },
            { name: '概率论与数理统计', desc: '实战应用' },
            { name: '离散数学', desc: '零基础入门' }
        ]
    },
    {
        id: 'skill',
        name: '职业技能与工具',
        icon: '🛠️',
        color: '#5e5e5e',
        courses: [
            { name: 'Office办公软件', desc: 'Word/Excel/PPT实战' },
            { name: '项目管理', desc: '实战项目' },
            { name: '职场沟通', desc: '沟通技巧' },
            { name: '时间管理', desc: '高效工作方法' }
        ]
    },
    {
        id: 'hobby',
        name: '其他兴趣',
        icon: '🌟',
        color: '#d33',
        courses: [
            { name: '摄影', desc: '零基础入门' },
            { name: '绘画', desc: '零基础入门' }
        ]
    }
];

// 二、分级分层规划（核心必修 / 重点强化 / 兴趣拓展）
// level: 3=核心必修 ⭐⭐⭐, 2=重点强化 ⭐⭐, 1=兴趣拓展 ⭐
var gradedPlan = [
    {
        level: 3,
        title: '第一层：核心必修',
        stars: '⭐⭐⭐',
        desc: '与微电子专业、竞赛、考研直接相关，必须掌握',
        groups: [
            {
                name: '数学（考研+专业基础）',
                items: [
                    { name: '高等数学', stars: '⭐⭐⭐', goal: '考研数学一/二的基础，贯穿整个大学', time: '系统学，做历年真题' },
                    { name: '线性代数', stars: '⭐⭐⭐', goal: '考研必考，信号处理、控制理论的基础', time: '系统学，配合习题' },
                    { name: '概率论与数理统计', stars: '⭐⭐', goal: '考研必考，数据分析、机器学习的基础', time: '系统学' }
                ]
            },
            {
                name: '单片机与嵌入式（核心技术）',
                items: [
                    { name: 'STM32开发', stars: '⭐⭐⭐', goal: '竞赛主控、项目核心', time: '系统学习+项目实战' },
                    { name: '51单片机', stars: '⭐⭐', goal: '入门基础，理解底层寄存器操作', time: '快速入门后转STM32' },
                    { name: '单片机C语言', stars: '⭐⭐⭐', goal: '单片机开发的唯一语言', time: '配合单片机学习' },
                    { name: '嵌入式系统', stars: '⭐⭐', goal: '理解操作系统原理', time: '学完STM32后深入' }
                ]
            },
            {
                name: '硬件设计（专业核心）',
                items: [
                    { name: '原理图/PCB设计', stars: '⭐⭐⭐', goal: '竞赛必备，能独立画板', time: '项目实战中学习' },
                    { name: '电子电路/电路设计', stars: '⭐⭐⭐', goal: '理解电路原理，看懂图纸', time: '系统学习+实践' },
                    { name: '电路板焊接', stars: '⭐⭐', goal: '硬件调试的基本功', time: '实践中掌握' }
                ]
            },
            {
                name: '视觉识别（竞赛进阶）',
                items: [
                    { name: 'OpenMV视觉', stars: '⭐⭐⭐', goal: '竞赛目标识别、自动瞄准', time: '项目实战' },
                    { name: '通信控制', stars: '⭐⭐⭐', goal: '视觉与主控的数据交互', time: '与视觉学习同步' }
                ]
            }
        ]
    },
    {
        level: 2,
        title: '第二层：重点强化',
        stars: '⭐⭐',
        desc: '需要掌握的工具或基础，但不必追求极致深度',
        groups: [
            {
                name: '编程语言（工具）',
                items: [
                    { name: 'Python编程', stars: '⭐⭐', goal: '数据分析、机器学习、辅助开发', time: '系统入门+实战' },
                    { name: 'C语言', stars: '⭐⭐', goal: '单片机开发基础（已学）', time: '巩固' },
                    { name: 'C++', stars: '⭐', goal: '进阶开发', time: '有空再学' }
                ]
            },
            {
                name: '竞赛拓展',
                items: [
                    { name: '电赛入门嵌入式', stars: '⭐⭐', goal: '拓宽竞赛视野', time: '电赛前集中学习' },
                    { name: '智能小车（寻迹车）', stars: '⭐⭐', goal: '实战项目，积累经验', time: '持续迭代' },
                    { name: 'Arduino开发', stars: '⭐', goal: '快速原型验证', time: '需要时再学' }
                ]
            },
            {
                name: '工具软件',
                items: [
                    { name: 'VSCode/Claude Code', stars: '⭐⭐', goal: '代码编辑器，日常使用', time: '边用边学' },
                    { name: 'VM虚拟机', stars: '⭐', goal: '多系统环境', time: '需要时再学' },
                    { name: 'Cherrystudio/Codex', stars: '⭐', goal: '开发辅助工具', time: '按需使用' }
                ]
            }
        ]
    },
    {
        level: 1,
        title: '第三层：兴趣拓展',
        stars: '⭐',
        desc: '与核心方向关联不大，利用碎片时间学习，不作为重点',
        groups: [
            {
                name: '语言学习',
                items: [
                    { name: '英语', stars: '⭐', goal: '四六级通过即可，考研英语需长期积累', time: '碎片时间' },
                    { name: '日语', stars: '⭐', goal: '兴趣，利用空闲时间', time: '空闲时间' }
                ]
            },
            {
                name: '动画与设计',
                items: [
                    { name: 'Maya/3D动画', stars: '⭐', goal: '兴趣，与专业无关', time: '空闲时间' },
                    { name: 'Pr/Ae视频剪辑', stars: '⭐', goal: '有兴趣可以学，非必要', time: '空闲时间' }
                ]
            },
            {
                name: '其他技能',
                items: [
                    { name: '摄影、绘画', stars: '⭐', goal: '兴趣拓展', time: '空闲时间' },
                    { name: 'Office办公软件', stars: '⭐', goal: '毕业前能用就行', time: '毕业前' },
                    { name: '项目管理/职场沟通/时间管理', stars: '⭐', goal: '辅助技能，有空了解', time: '有空' }
                ]
            }
        ]
    }
];

// 课程之外但必须关注的（考研 / 竞赛 / 数据管理）
var extraFocus = [
    {
        title: '考研相关',
        items: [
            { name: '英语', stars: '⭐⭐⭐', desc: '每天背单词，做阅读' },
            { name: '政治（近代史/党史）', stars: '⭐⭐', desc: '考前集中复习即可' },
            { name: '专业知识综合', stars: '⭐⭐⭐', desc: '考研复试面试用' }
        ]
    },
    {
        title: '竞赛相关',
        items: [
            { name: 'ROBOTAC竞赛', stars: '⭐⭐⭐', desc: '你当前的核心竞赛' },
            { name: '电子设计大赛', stars: '⭐⭐', desc: '另一个重要赛事' },
            { name: '金融挑战赛', stars: '⭐', desc: '兴趣，非核心' }
        ]
    },
    {
        title: '数据与资料管理',
        items: [
            { name: '数据备份', stars: '⭐⭐⭐', desc: '手机电脑数据定期备份，防止丢失' },
            { name: '学习笔记整理', stars: '⭐⭐⭐', desc: 'expert电子实验室笔记记录，整理归档' }
        ]
    }
];

// 三、学习路径图（4 个阶段）
var learningPath = [
    {
        stage: '阶段一：基础搭建',
        period: '大一 ~ 大二上',
        items: ['高数+线代（考研数学起步）', '51单片机入门（2周快速过）', 'C语言巩固', '基础电路理论']
    },
    {
        stage: '阶段二：核心技能',
        period: '大二下 ~ 大三上（你现在在这里）',
        items: ['STM32系统学习（项目驱动）', 'PCB设计（至少画2-3块板子）', '寻迹小车项目（逐步加功能）', 'OpenMV视觉入门', '考研数学强化（做题）', '英语持续积累']
    },
    {
        stage: '阶段三：竞赛突破',
        period: '大三',
        items: ['ROBOTAC/电赛项目实战', '视觉识别深化（Apriltag+追踪）', '多机通信协同', '考研数学真题', '考研专业课复习']
    },
    {
        stage: '阶段四：冲刺',
        period: '大四',
        items: ['考研全力冲刺', '毕业设计', '实习/求职准备']
    }
];

// ===== AI 专项学习数据 =====

// 评估问卷数据
var assessmentQuestions = [
    {
        id: 'Q1',
        question: '你使用过以下哪些 AI 工具？（可多选，按最高等级计分）',
        options: [
            { text: '完全没用过，只是听说过', level: 'L1', score: 1 },
            { text: '用过网页版（如 DeepSeek、文心一言、Kimi 等），主要是聊天问答', level: 'L2', score: 2 },
            { text: '用过 Cursor / Claude Code / Copilot 等 AI 编程工具', level: 'L3', score: 4 },
            { text: '自己写过代码调用过 AI API（OpenAI / DeepSeek / 其他）', level: 'L3', score: 4 },
            { text: '自己部署或微调过开源模型（如 LLaMA、Qwen 等）', level: 'L4', score: 5 }
        ]
    },
    {
        id: 'Q2',
        question: '你对以下哪些 AI 术语比较熟悉？（可多选，按最高等级计分）',
        options: [
            { text: '听说过"人工智能""大模型"，但不知道具体是什么', level: 'L1', score: 1 },
            { text: '知道 Prompt（提示词）、ChatGPT、DeepSeek 等基本概念', level: 'L2', score: 2 },
            { text: '了解"提示词工程（Prompt Engineering）""上下文窗口""Token"等', level: 'L2', score: 3 },
            { text: '了解 API、Function Calling、Agent、RAG 等概念', level: 'L3', score: 4 },
            { text: '了解 Transformer 架构、注意力机制、微调（Fine-tuning）等', level: 'L4', score: 5 }
        ]
    },
    {
        id: 'Q3',
        question: '你使用 AI 的频率和场景是？',
        options: [
            { text: '从未使用过', level: 'L1', score: 1 },
            { text: '偶尔用（每周不到 1 次），主要用于查资料、写文案、翻译', level: 'L2', score: 2 },
            { text: '经常用（每周 3 次以上），用于辅助学习或工作', level: 'L2', score: 3 },
            { text: '重度使用（每天），已将其嵌入工作流（如写代码、自动化脚本）', level: 'L3', score: 4 },
            { text: '我不仅自己用，还帮别人搭建或配置 AI 工具', level: 'L4', score: 5 }
        ]
    },
    {
        id: 'Q4',
        question: '你在编程或技术方面的背景是？',
        options: [
            { text: '不会编程，从未写过代码', level: 'L1', score: 1 },
            { text: '了解基础语法（如 Python / C 入门），能写简单脚本', level: 'L2', score: 2 },
            { text: '能独立完成小型项目，熟悉 Git、命令行等工具', level: 'L2', score: 3 },
            { text: '能阅读和编写中等复杂度代码，了解 API 调用和 Web 开发基础', level: 'L3', score: 4 },
            { text: '有实际项目经验，能独立完成系统级开发或模型部署', level: 'L4', score: 5 }
        ]
    },
    {
        id: 'Q5',
        question: '如果让你用 AI 完成一个任务，你最可能怎么做？',
        options: [
            { text: '不知道怎么用 AI 完成这个任务', level: 'L1', score: 1 },
            { text: '打开 DeepSeek/Kimi 网页，用自然语言描述需求', level: 'L2', score: 2 },
            { text: '会写详细的 Prompt，知道如何让 AI 输出更精准的结果', level: 'L2', score: 3 },
            { text: '会调用 AI 的 API，或使用 Agent 工具（如 Cursor、Claude Code）自动执行', level: 'L3', score: 4 },
            { text: '会自己搭建 RAG 系统、微调模型，或开发 AI 原生应用', level: 'L4', score: 5 }
        ]
    }
];

// 职业身份数据
var occupationData = [
    { id: 'student', icon: '🎓', name: '学生', desc: '中小学生、本科生、研究生', sub: ['中小学生', '本科生', '研究生'] },
    { id: 'educator', icon: '👨‍🏫', name: '教育从业者', desc: '教师、高校教授、培训讲师', sub: ['教师', '高校教授', '培训讲师'] },
    { id: 'technician', icon: '💻', name: '技术人员', desc: '程序员、算法工程师、硬件工程师、AI相关从业者', sub: ['程序员', '算法工程师', '硬件工程师', 'AI从业者'] },
    { id: 'non-tech', icon: '📊', name: '非技术职场人', desc: '产品经理、运营、市场、设计、行政', sub: ['产品经理', '运营', '市场', '设计', '行政'] },
    { id: 'manager', icon: '👔', name: '管理者', desc: '企业管理者、创业者、项目负责人', sub: ['企业管理者', '创业者', '项目负责人'] },
    { id: 'other', icon: '👤', name: '普通用户', desc: '退休人员、自由职业者、其他', sub: ['退休人员', '自由职业者', '其他'] }
];

// 课程推荐数据（按等级 × 职业）
var courseRecommendations = {
    L1: {
        all: [
            { name: '《什么是 AI？5 分钟看懂大模型》', type: 'video', reason: '极简入门，消除"AI 很复杂"的误解', link: 'https://search.bilibili.com/all?keyword=AI%E7%A7%91%E6%99%AE%205%E5%88%86%E9%92%9F', icon: '📺' },
            { name: '《大模型能帮我们做什么？》图文科普', type: 'article', reason: '列举 AI 在日常生活中的真实应用场景', link: 'https://mp.weixin.qq.com/', icon: '📄' },
            { name: 'DeepSeek 注册与使用图文教程', type: 'tool', reason: '手把手完成第一次 AI 对话', link: 'https://chat.deepseek.com', icon: '🚀' },
            { name: 'Kimi 长文本处理入门指南', type: 'article', reason: '了解长文本 AI 的独特优势', link: 'https://kimi.moonshot.cn', icon: '📖' },
            { name: '《AI 能帮我写作业吗？》科普文章', type: 'article', reason: '针对学生群体的常见疑问逐一解答', link: 'https://www.zhihu.com/', icon: '📝' }
        ],
        student: [
            { name: '《AI 能帮我写作业吗？》科普文章', type: 'article', reason: '针对学生群体的常见疑问逐一解答', link: 'https://www.zhihu.com/', icon: '📝' },
            { name: '《AI 辅助学习入门指南》', type: 'article', reason: '从零开始了解 AI 如何帮助学习', link: 'https://www.bilibili.com/', icon: '📚' }
        ],
        'non-tech': [
            { name: '《AI 办公入门：从零开始》', type: 'video', reason: '强调 AI 如何辅助日常办公', link: 'https://www.bilibili.com/', icon: '💼' },
            { name: 'DeepSeek 办公场景实战', type: 'article', reason: '用 AI 提升日常办公效率', link: 'https://chat.deepseek.com', icon: '📊' }
        ]
    },
    L2: {
        all: [
            { name: '《Prompt Engineering 提示词工程指南》', type: 'article', reason: '系统学习提示词设计方法', link: 'https://www.promptingguide.ai/zh', icon: '📖' },
            { name: '《DeepSeek 从入门到精通》', type: 'video', reason: '国产 AI 工具深度使用教程', link: 'https://www.bilibili.com/', icon: '🎬' },
            { name: '《AI 辅助编程基础：Copilot / Cursor 入门》', type: 'video', reason: '从零开始用 AI 写代码', link: 'https://cursor.sh', icon: '💻' }
        ],
        student: [
            { name: '《如何用 AI 辅助学习：从笔记到论文》', type: 'video', reason: '覆盖课堂笔记、论文写作、错题整理全流程', link: 'https://www.bilibili.com/', icon: '📚' },
            { name: '《AI 做 PPT 全流程：从大纲到排版》', type: 'video', reason: '解决课程答辩、竞赛汇报的 PPT 痛点', link: 'https://www.bilibili.com/', icon: '📊' },
            { name: '《AI 辅助刷题与错题整理》', type: 'article', reason: '用 AI 提升学习效率', link: 'https://www.zhihu.com/', icon: '✏️' }
        ],
        educator: [
            { name: '《AI 辅助备课：一键生成教案与习题》', type: 'video', reason: '大幅减少重复性备课工作', link: 'https://www.bilibili.com/', icon: '📋' },
            { name: '《用 AI 出题与自动批改指南》', type: 'article', reason: '快速生成试卷，辅助客观题批改', link: 'https://mp.weixin.qq.com/', icon: '📝' },
            { name: '《AI 制作教学课件与动画》', type: 'video', reason: '让课堂更生动有趣', link: 'https://www.bilibili.com/', icon: '🎬' }
        ],
        'non-tech': [
            { name: '《AI 做用户调研与数据分析入门》', type: 'video', reason: '用 AI 快速整理访谈记录、生成分析报告', link: 'https://www.bilibili.com/', icon: '📊' },
            { name: '《AI 写周报/方案/邮件：提示词模板合集》', type: 'article', reason: '直接套用模板，提升职场写作效率', link: 'https://www.notion.so/', icon: '📄' },
            { name: '《AI 制作 PPT 与演示文稿》', type: 'video', reason: '快速生成专业演示文稿', link: 'https://www.bilibili.com/', icon: '📽️' }
        ],
        technician: [
            { name: '《AI 辅助编程基础：Copilot / Cursor 入门》', type: 'video', reason: '从零开始用 AI 写代码，提升开发速度', link: 'https://cursor.sh', icon: '💻' },
            { name: '《Prompt Engineering 提示词工程指南》', type: 'article', reason: '系统学习提示词设计方法', link: 'https://www.promptingguide.ai/zh', icon: '📖' },
            { name: '《AI 代码审查与调试技巧》', type: 'video', reason: '用 AI 提升代码质量', link: 'https://www.bilibili.com/', icon: '🔍' }
        ]
    },
    L3: {
        all: [
            { name: '《从 API 调用到 Agent 搭建》系列教程', type: 'video', reason: '从 HTTP 请求到 Function Calling 再到 Agent 完整链路', link: 'https://www.bilibili.com/', icon: '🔗' },
            { name: '《Cursor / Claude Code 深度使用指南》', type: 'article', reason: '掌握 AI 编程工具的高级功能与自定义配置', link: 'https://cursor.sh', icon: '⚡' },
            { name: '《RAG 实战：从零搭建检索增强生成系统》', type: 'video', reason: '企业级 AI 应用的核心技术', link: 'https://www.bilibili.com/', icon: '🔍' }
        ],
        technician: [
            { name: '《从 API 调用到 Agent 搭建》系列教程', type: 'video', reason: '从 HTTP 请求到 Function Calling 再到 Agent 完整链路', link: 'https://www.bilibili.com/', icon: '🔗' },
            { name: '《Cursor / Claude Code 深度使用指南》', type: 'article', reason: '掌握 AI 编程工具的高级功能与自定义配置', link: 'https://cursor.sh', icon: '⚡' },
            { name: '《RAG 实战：从零搭建检索增强生成系统》', type: 'video', reason: '含 LangChain 实战', link: 'https://www.bilibili.com/', icon: '🔍' },
            { name: '《AI 工作流自动化：n8n / Dify 实战》', type: 'video', reason: '用可视化工具搭建 AI 自动化流程', link: 'https://n8n.io', icon: '🔄' }
        ],
        'non-tech': [
            { name: '《用 Python 调用 AI API 实现自动化办公》', type: 'video', reason: '将 AI 能力嵌入 Excel、邮件、文档处理等日常场景', link: 'https://www.coursera.org/', icon: '🐍' },
            { name: '《Streamlit + AI 快速搭建内部工具》', type: 'video', reason: '零前端基础，用 Python 快速搭建 AI 应用界面', link: 'https://streamlit.io/', icon: '🖥️' },
            { name: '《AI 自动化工作流入门》', type: 'article', reason: '用 n8n 搭建简单 AI 自动化流程', link: 'https://n8n.io', icon: '⚙️' }
        ]
    },
    L4: {
        all: [
            { name: '《大模型训练与部署实战》', type: 'video', reason: '覆盖预训练、微调（LoRA/QLoRA）、部署（vLLM/TensorRT-LLM）全流程', link: 'https://huggingface.co/learn', icon: '🎓' },
            { name: '《RLHF 及推理优化技术详解》', type: 'article', reason: '深入理解对齐技术、PPO、DPO 及推理加速原理', link: 'https://arxiv.org/', icon: '📄' },
            { name: '《AI Agent 系统设计：从框架到生产》', type: 'video', reason: '多 Agent 协作、工具调用、记忆系统的工程实践', link: 'https://langchain-ai.github.io/langgraph/', icon: '🤖' },
            { name: '《Transformer 架构逐行解析》', type: 'article', reason: '从零手写一个简化版 Transformer', link: 'https://github.com/karpathy/nanoGPT', icon: '🔬' },
            { name: '《多模态大模型开发实战》', type: 'video', reason: '视觉-语言模型（VLM）的微调与部署', link: 'https://llava-vl.github.io/', icon: '👁️' },
            { name: '《AI 系统设计：分布式训练与推理优化》', type: 'article', reason: '大规模模型训练的工程架构与性能调优', link: 'https://arxiv.org/', icon: '🏗️' }
        ]
    }
};

// 四、时间安排建议
var schedulePlan = {
    semester: [
        { time: '周一至周五晚上', content: '高数/线代（考研数学）', duration: '2小时' },
        { time: '', content: '单片机/嵌入式（STM32项目）', duration: '1.5小时' },
        { time: '', content: '原理图/PCB画图', duration: '1小时' },
        { time: '周末白天', content: '竞赛项目实战（寻迹车迭代、视觉调试）', duration: '4-6小时' },
        { time: '', content: '电路设计/硬件调试', duration: '2小时' },
        { time: '周末晚上', content: '英语/政治', duration: '2小时' },
        { time: '碎片时间', content: '英语单词、技术文章阅读', duration: '30分钟' }
    ],
    holiday: [
        { time: '上午（3小时）', content: '考研数学（高数+线代）', desc: '系统复习+做题' },
        { time: '下午（3-4小时）', content: '竞赛项目（单片机+视觉+PCB）', desc: '完整项目开发' },
        { time: '晚上（2小时）', content: '英语/政治', desc: '考研公共课' },
        { time: '睡前（30分钟）', content: '笔记整理、资料归档', desc: '知识管理' }
    ],
    daily: [
        { time: '07:30-08:00', content: '起床、早餐' },
        { time: '08:00-12:00', content: '学校课程/实验室' },
        { time: '12:00-14:00', content: '午餐、午休' },
        { time: '14:00-17:00', content: '学校课程/实验室' },
        { time: '17:00-18:30', content: '晚餐、休息' },
        { time: '18:30-20:30', content: '核心学习段1：考研数学（高数/线代/概率论轮流）' },
        { time: '20:30-20:45', content: '休息' },
        { time: '20:45-22:15', content: '核心学习段2：单片机/PCB/项目（按当前阶段选择）' },
        { time: '22:15-23:00', content: '洗漱、自由时间（可看技术视频）' },
        { time: '23:00-23:30', content: '英语单词/笔记整理（睡前复习）' },
        { time: '23:30', content: '睡觉（保持规律）' }
    ]
};
