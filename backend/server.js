/*
 * 姓名：裴婉欣 | 学号：24001010130 | 时间：2026-11-19 | 大模型：Trae AI
 */

require('dotenv').config();
const express = require('express');
const cors = require('cors');
const path = require('path');
const mysql = require('mysql2/promise');

const app = express();
const PORT = process.env.PORT || 8325;

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

const peiwanxin_pool = mysql.createPool({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});

app.set('peiwanxin_pool', peiwanxin_pool);

app.use(express.static(path.join(__dirname, '..', 'frontend')));

app.get('/api/health', (req, res) => {
  res.json({ code: 0, msg: '服务运行正常', data: { time: new Date().toISOString() } });
});

app.listen(PORT, () => {
  console.log(`裴婉欣全栈开发项目服务已启动: http://localhost:${PORT}`);
});
