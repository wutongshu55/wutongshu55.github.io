本地代理与启动说明

目的：浏览器直接向第三方 AI 提交请求常受 CORS 限制，并且不应在前端直接暴露 API Key。提供一个小型本地代理可同时：
- 静态托管当前站点（在 http://localhost:3000 打开）
- 将前端请求代理到 BigModel（`https://open.bigmodel.cn/api/paas/v4/model/predict`）

快速启动：

1. 安装依赖：
```bash
npm install
```

2. 启动（推荐把真实 API Key 放 env）：
```bash
BIGMODEL_API_KEY=你的_key_here npm start
```

3. 在浏览器访问：
http://localhost:3000/index.html

前端行为：
- 当页面通过本地服务器提供（http://localhost:3000）时，AI 请求会发送到 `/api/ai`，由代理转发到 BigModel。代理会返回 BigModel 的原始响应，前端会尽力提取文本字段并展示。

注意：
- 请不要把真实 API Key 提交到远程仓库；在生产环境中应把 Key 存放在安全后端。此代理仅用于开发与本地测试。
