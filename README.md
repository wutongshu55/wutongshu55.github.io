# 🏫 天津科技大学 - 高等数学学习中心

> 一个专为天津科技大学学生打造的交互式高等数学学习平台

## ✨ 功能特性

### 📚 知识点讲解
- 覆盖高等数学（上）全部6章知识点
- 每个知识点包含：定义、公式、性质、例题
- 标注 TUST 期末考点和难度等级
- 支持 LaTeX 数学公式渲染

### ✏️ 题库练习
- 20+ 道精选题目，涵盖各章节
- 支持按章节、难度、题型筛选
- 每题提供：提示 → 详细解析 → AI 讲题
- 解析包含多种解法和技巧总结

### 🤖 AI 智能讲题
- 输入任意高数题目，AI 个性化讲解
- 热门问题快捷提问
- 支持文字输入（后续可扩展拍照、语音）

### 📝 期末模拟考试
- 自定义题目数量和难度分布
- 120分钟倒计时
- 自动评分和错题分析
- 本地保存考试记录

## 🚀 部署方式

### 方式一：GitHub Pages（免费，推荐）

1. **创建 GitHub 仓库**
   - 登录 [github.com](https://github.com)
   - 点击 "New repository"
   - 仓库名：`tust-math-learning`
   - 选择 "Public"
   - 点击 "Create repository"

2. **上传代码**
   ```bash
   # 在项目目录下执行
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/你的用户名/tust-math-learning.git
   git push -u origin main
   ```

3. **开启 GitHub Pages**
   - 进入仓库 → Settings → Pages
   - Source 选择 "Deploy from a branch"
   - Branch 选择 "main"，文件夹选择 "/ (root)"
   - 点击 Save
   - 等待 1-2 分钟，访问 `https://你的用户名.github.io/tust-math-learning`

### 方式二：Vercel（免费，自动部署）

1. 登录 [vercel.com](https://vercel.com)，用 GitHub 账号登录
2. 点击 "Add New Project"
3. 导入 `tust-math-learning` 仓库
4. Framework Preset 选择 "Other"
5. 点击 Deploy
6. 等待部署完成，获得 `.vercel.app` 域名

### 方式三：腾讯云/阿里云（国内访问快）

1. 购买云服务器（轻量应用服务器即可，约 50元/年）
2. 安装 Nginx：`sudo apt install nginx`
3. 上传项目文件到 `/var/www/html/`
4. 配置 Nginx 指向该目录
5. 购买域名并解析到服务器 IP
6. 访问域名即可

### 方式四：本地直接打开

直接在浏览器中打开 `index.html` 文件即可运行，无需服务器。

```bash
# 或者用 Python 临时启动本地服务器
cd tust-math-platform
python -m http.server 8080
# 然后访问 http://localhost:8080
```

## 🔧 技术栈

| 技术 | 用途 |
|------|------|
| HTML5 | 页面结构 |
| CSS3 | 样式和响应式布局 |
| JavaScript (ES6+) | 交互逻辑 |
| MathJax 3 | LaTeX 数学公式渲染 |
| LocalStorage | 本地数据存储（考试记录） |

## 📁 项目结构

```
tust-math-platform/
├── index.html          # 主页面
├── css/
│   └── style.css       # 样式文件
├── js/
│   ├── data.js         # 知识点和题目数据
│   └── app.js          # 主逻辑代码
└── images/             # 图片资源（可选）
```

## 🎯 后续优化方向

### 功能扩展
- [ ] 接入 Kimi / OpenAI API，实现真正的 AI 讲题
- [ ] 用户注册登录系统
- [ ] 错题本功能
- [ ] 学习进度追踪
- [ ] 高数（下）知识点
- [ ] 历年真题库
- [ ] 拍照识题（OCR）
- [ ] 语音输入

### 技术升级
- [ ] 使用 Vue 3 + TypeScript 重构
- [ ] 添加后端 API（Node.js / Python）
- [ ] 数据库支持（MongoDB / MySQL）
- [ ] PWA 离线访问
- [ ] 暗黑模式

## 📄 开源协议

MIT License

## 🙏 致谢

- 天津科技大学数学系
- MathJax 开源项目
- 所有贡献者和使用者

---

Made with ❤️ for TUST students
