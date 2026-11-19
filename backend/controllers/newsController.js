/*
 * 姓名：裴婉欣 | 学号：240010101030 | 时间：2026-11-19 | 大模型：Trae AI
 */

const peiwanxin_newsController = {
  async peiwanxin_listNews(req, res) {
    try {
      const peiwanxin_pool = req.app.get('peiwanxin_pool');
      const [peiwanxin_rows] = await peiwanxin_pool.query(
        'SELECT * FROM peiwanxin_news ORDER BY peiwanxin_publish_time DESC'
      );
      res.json({
        code: 0,
        msg: '获取新闻列表成功',
        data: peiwanxin_rows
      });
    } catch (err) {
      console.error('获取新闻列表失败:', err.message);
      res.json({ code: 1, msg: '获取新闻列表失败：' + err.message, data: null });
    }
  },

  async peiwanxin_getNews(req, res) {
    try {
      const peiwanxin_pool = req.app.get('peiwanxin_pool');
      const peiwanxin_id = req.params.id;
      const [peiwanxin_rows] = await peiwanxin_pool.query(
        'SELECT * FROM peiwanxin_news WHERE peiwanxin_id = ?',
        [peiwanxin_id]
      );
      if (peiwanxin_rows.length === 0) {
        return res.json({ code: 1, msg: '新闻不存在', data: null });
      }
      res.json({ code: 0, msg: '获取新闻详情成功', data: peiwanxin_rows[0] });
    } catch (err) {
      console.error('获取新闻详情失败:', err.message);
      res.json({ code: 1, msg: '获取新闻详情失败：' + err.message, data: null });
    }
  },

  async peiwanxin_createNews(req, res) {
    try {
      const peiwanxin_pool = req.app.get('peiwanxin_pool');
      const { peiwanxin_title, peiwanxin_summary, peiwanxin_source, peiwanxin_publish_time, peiwanxin_image_url } = req.body;
      if (!peiwanxin_title || !peiwanxin_summary || !peiwanxin_source) {
        return res.json({ code: 1, msg: '标题、摘要、来源不能为空', data: null });
      }
      const peiwanxin_time = peiwanxin_publish_time || new Date().toISOString().slice(0, 19).replace('T', ' ');
      const [peiwanxin_result] = await peiwanxin_pool.query(
        'INSERT INTO peiwanxin_news (peiwanxin_title, peiwanxin_summary, peiwanxin_source, peiwanxin_publish_time, peiwanxin_image_url) VALUES (?, ?, ?, ?, ?)',
        [peiwanxin_title, peiwanxin_summary, peiwanxin_source, peiwanxin_time, peiwanxin_image_url || '']
      );
      res.json({ code: 0, msg: '新增新闻成功', data: { peiwanxin_id: peiwanxin_result.insertId } });
    } catch (err) {
      console.error('新增新闻失败:', err.message);
      res.json({ code: 1, msg: '新增新闻失败：' + err.message, data: null });
    }
  },

  async peiwanxin_updateNews(req, res) {
    try {
      const peiwanxin_pool = req.app.get('peiwanxin_pool');
      const peiwanxin_id = req.params.id;
      const { peiwanxin_title, peiwanxin_summary, peiwanxin_source, peiwanxin_publish_time, peiwanxin_image_url } = req.body;
      await peiwanxin_pool.query(
        'UPDATE peiwanxin_news SET peiwanxin_title=?, peiwanxin_summary=?, peiwanxin_source=?, peiwanxin_publish_time=?, peiwanxin_image_url=? WHERE peiwanxin_id=?',
        [peiwanxin_title, peiwanxin_summary, peiwanxin_source, peiwanxin_publish_time, peiwanxin_image_url || '', peiwanxin_id]
      );
      res.json({ code: 0, msg: '更新新闻成功', data: null });
    } catch (err) {
      console.error('更新新闻失败:', err.message);
      res.json({ code: 1, msg: '更新新闻失败：' + err.message, data: null });
    }
  },

  async peiwanxin_deleteNews(req, res) {
    try {
      const peiwanxin_pool = req.app.get('peiwanxin_pool');
      const peiwanxin_id = req.params.id;
      const [peiwanxin_result] = await peiwanxin_pool.query(
        'DELETE FROM peiwanxin_news WHERE peiwanxin_id = ?',
        [peiwanxin_id]
      );
      if (peiwanxin_result.affectedRows === 0) {
        return res.json({ code: 1, msg: '新闻不存在', data: null });
      }
      res.json({ code: 0, msg: '删除新闻成功', data: null });
    } catch (err) {
      console.error('删除新闻失败:', err.message);
      res.json({ code: 1, msg: '删除新闻失败：' + err.message, data: null });
    }
  }
};

module.exports = peiwanxin_newsController;
