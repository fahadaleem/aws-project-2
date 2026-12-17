const express = require('express');
const os = require('os');

const app = express();
const PORT = process.env.PORT || 3000;

// Log method, path, status and processing time for every request
app.use((req, res, next) => {
  const start = process.hrtime.bigint();
  res.on('finish', () => {
    const ms = Number(process.hrtime.bigint() - start) / 1e6;
    console.log(`${req.method} ${req.originalUrl} ${res.statusCode} ${ms.toFixed(1)}ms`);
  });
  next();
});

const posts = [
  { id: 1, title: 'Hello World', body: 'My first post.', author: 'alice' },
  { id: 2, title: 'Deploying to AWS', body: 'Notes on getting started with EC2.', author: 'bob' },
  { id: 3, title: 'Express Basics', body: 'Routing, middleware and more.', author: 'carol' },
];

app.get('/', (req, res) => {
  res.json({
    status: 'ok',
    message: 'Available endpoints',
    endpoints: [
      { method: 'GET', path: '/', description: 'List available endpoints' },
      { method: 'GET', path: '/health', description: 'Health check' },
      { method: 'GET', path: '/posts', description: 'List all posts' },
    ],
  });
});

app.get('/health', (req, res) => {
  res.json({ status: 'ok', uptime: process.uptime() });
});

app.get('/posts', (req, res) => {
  res.json({ hostname: os.hostname(), posts });
});

// 404 handler for unknown routes
app.use((req, res) => {
  res.status(404).json({ error: 'Not Found', path: req.originalUrl });
});

app.listen(PORT, () => console.log(`Server listening on port ${PORT}`));
