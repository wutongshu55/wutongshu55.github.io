const express = require('express');
const fetch = require('node-fetch');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// 推荐将真实 API KEY 放在环境变量中：BIGMODEL_API_KEY
const BIGMODEL_BASE_URL = process.env.BIGMODEL_BASE_URL || 'https://open.bigmodel.cn/api/paas/v4';
const BIGMODEL_API_KEY = process.env.BIGMODEL_API_KEY || 'c7a8bb4ea71642b1ac0dc09acbc9044a.wTRzID6lFqtejfTc';
const BIGMODEL_MODEL = process.env.BIGMODEL_MODEL || 'GLM-4.5-Air';

app.use(express.json());
app.use(express.static(path.join(__dirname)));

app.post('/api/ai', async (req, res) => {
  try {
    const prompt = (req.body && req.body.prompt) || '';

    const resp = await fetch(BIGMODEL_BASE_URL + '/model/predict', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': 'Bearer ' + BIGMODEL_API_KEY
      },
      body: JSON.stringify({ model: BIGMODEL_MODEL, input: prompt })
    });

    const data = await resp.json();
    res.json(data);
  } catch (err) {
    console.error('Proxy error:', err);
    res.status(500).json({ error: String(err) });
  }
});

app.listen(PORT, () => {
  console.log('Static server + BigModel proxy running on http://localhost:' + PORT);
});
