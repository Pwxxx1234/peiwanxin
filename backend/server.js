/*
 * 姓名：裴婉欣 | 学号：240010101030 | 时间：2026-11-19 | 大模型：Trae AI
 */

require('dotenv').config();
const express = require('express');
const cors = require('cors');
const path = require('path');
const mysql = require('mysql2/promise');
const peiwanxin_newsRoutes = require('./routes/newsRoutes');
const peiwanxin_imageRoutes = require('./routes/imageRoutes');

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

app.use('/api/news', peiwanxin_newsRoutes);
app.use('/api/images', peiwanxin_imageRoutes);

app.get('/api/health', async (req, res) => {
  let peiwanxin_dbStatus = 'unknown';
  let peiwanxin_dbMsg = '';
  try {
    const peiwanxin_conn = await peiwanxin_pool.getConnection();
    await peiwanxin_conn.query('SELECT 1');
    peiwanxin_conn.release();
    peiwanxin_dbStatus = 'ok';
  } catch (err) {
    peiwanxin_dbStatus = 'error';
    peiwanxin_dbMsg = err.message;
  }
  res.json({
    code: 0,
    msg: '服务运行正常',
    data: {
      time: new Date().toISOString(),
      uptime: process.uptime().toFixed(1) + 's',
      db: peiwanxin_dbStatus,
      dbMsg: peiwanxin_dbMsg,
      port: PORT
    }
  });
});

app.post('/api/db-test', async (req, res) => {
  const peiwanxin_user = (req.body.user || '').trim();
  const peiwanxin_password = req.body.password || '';
  const peiwanxin_host = (req.body.host || 'localhost').trim();
  const peiwanxin_database = (req.body.database || '').trim();

  if (!peiwanxin_user) {
    return res.json({ code: 1, msg: '用户名不能为空', data: null });
  }

  let peiwanxin_tempPool;
  try {
    peiwanxin_tempPool = mysql.createPool({
      host: peiwanxin_host,
      user: peiwanxin_user,
      password: peiwanxin_password,
      database: peiwanxin_database || undefined,
      waitForConnections: true,
      connectionLimit: 1,
      queueLimit: 0
    });
    const peiwanxin_conn = await peiwanxin_tempPool.getConnection();
    const [peiwanxin_rows] = await peiwanxin_conn.query('SELECT 1 AS peiwanxin_test');
    const peiwanxin_ver = await peiwanxin_conn.query('SELECT VERSION() AS version');
    peiwanxin_conn.release();
    await peiwanxin_tempPool.end();

    res.json({
      code: 0,
      msg: '数据库连接成功',
      data: {
        user: peiwanxin_user,
        host: peiwanxin_host,
        database: peiwanxin_database || '(未指定)',
        version: peiwanxin_ver[0][0].version,
        test: peiwanxin_rows[0].peiwanxin_test
      }
    });
  } catch (err) {
    if (peiwanxin_tempPool) {
      try { await peiwanxin_tempPool.end(); } catch (_) {}
    }
    console.error('数据库测试失败:', err.message);
    res.json({ code: 1, msg: '数据库连接失败：' + err.message, data: null });
  }
});

async function peiwanxin_testDB() {
  try {
    const conn = await peiwanxin_pool.getConnection();
    await conn.query('SELECT 1 AS peiwanxin_test');
    conn.release();
    console.log('数据库连接成功: peiwanxin_db');
  } catch (err) {
    console.error('数据库连接失败:', err.message);
  }
}

peiwanxin_testDB();

app.listen(PORT, () => {
  console.log(`裴婉欣全栈开发项目服务已启动: http://localhost:${PORT}`);
});
