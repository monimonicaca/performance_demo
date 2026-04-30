import express from 'express';
import cors from 'cors';
const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

// GET 请求
app.get('/api/data', (req, res) => {
  console.log('收到 GET 请求:', req.query);
  res.json({
    success: true,
    message: 'GET 请求成功',
    data: {
      timestamp: Date.now(),
      method: 'GET',
      query: req.query
    }
  });
});

// POST 请求
app.post('/api/data', (req, res) => {
  console.log('收到 POST 请求:', req.body);
  res.json({
    success: true,
    message: 'POST 请求成功',
    data: {
      timestamp: Date.now(),
      method: 'POST',
      body: req.body
    }
  });
});

// 其他方法
app.put('/api/data', (req, res) => {
  console.log('收到 PUT 请求:', req.body);
  res.json({ success: true, message: 'PUT 请求成功', data: req.body });
});

app.delete('/api/data', (req, res) => {
  console.log('收到 DELETE 请求:', req.query);
  res.json({ success: true, message: 'DELETE 请求成功', data: req.query });
});

// 模拟延迟的接口
app.get('/api/slow', (req, res) => {
  const delay = parseInt(req.query.delay) || 1000;
  console.log(`收到慢请求，将延迟 ${delay}ms`);
  setTimeout(() => {
    res.json({
      success: true,
      message: `延迟 ${delay}ms 的响应`,
      data: { timestamp: Date.now(), delay }
    });
  }, delay);
});

app.listen(PORT, () => {
  console.log(`服务器已启动: http://localhost:${PORT}`);
  console.log('可用的接口:');
  console.log('  GET  http://localhost:3000/api/data');
  console.log('  POST http://localhost:3000/api/data');
  console.log('  PUT  http://localhost:3000/api/data');
  console.log('  DELETE http://localhost:3000/api/data');
  console.log('  GET  http://localhost:3000/api/slow?delay=2000');
});
