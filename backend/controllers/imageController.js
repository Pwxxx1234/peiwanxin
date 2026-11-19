/*
 * 姓名：裴婉欣 | 学号：240010101030 | 时间：2026-11-19 | 大模型：Trae AI
 */

const peiwanxin_imageController = {
  async peiwanxin_listImages(req, res) {
    try {
      const peiwanxin_pool = req.app.get('peiwanxin_pool');
      const [peiwanxin_rows] = await peiwanxin_pool.query(
        'SELECT * FROM peiwanxin_images ORDER BY peiwanxin_created_at DESC'
      );
      res.json({ code: 0, msg: '获取图文列表成功', data: peiwanxin_rows });
    } catch (err) {
      console.error('获取图文列表失败:', err.message);
      res.json({ code: 1, msg: '获取图文列表失败：' + err.message, data: null });
    }
  },

  async peiwanxin_getImage(req, res) {
    try {
      const peiwanxin_pool = req.app.get('peiwanxin_pool');
      const peiwanxin_id = req.params.id;
      const [peiwanxin_rows] = await peiwanxin_pool.query(
        'SELECT * FROM peiwanxin_images WHERE peiwanxin_id = ?',
        [peiwanxin_id]
      );
      if (peiwanxin_rows.length === 0) {
        return res.json({ code: 1, msg: '图文不存在', data: null });
      }
      res.json({ code: 0, msg: '获取图文详情成功', data: peiwanxin_rows[0] });
    } catch (err) {
      console.error('获取图文详情失败:', err.message);
      res.json({ code: 1, msg: '获取图文详情失败：' + err.message, data: null });
    }
  },

  async peiwanxin_createImage(req, res) {
    try {
      const peiwanxin_pool = req.app.get('peiwanxin_pool');
      const { peiwanxin_title, peiwanxin_image_url, peiwanxin_desc } = req.body;
      if (!peiwanxin_title || !peiwanxin_image_url || !peiwanxin_desc) {
        return res.json({ code: 1, msg: '标题、图片地址、简介不能为空', data: null });
      }
      const [peiwanxin_result] = await peiwanxin_pool.query(
        'INSERT INTO peiwanxin_images (peiwanxin_title, peiwanxin_image_url, peiwanxin_desc) VALUES (?, ?, ?)',
        [peiwanxin_title, peiwanxin_image_url, peiwanxin_desc]
      );
      res.json({ code: 0, msg: '新增图文成功', data: { peiwanxin_id: peiwanxin_result.insertId } });
    } catch (err) {
      console.error('新增图文失败:', err.message);
      res.json({ code: 1, msg: '新增图文失败：' + err.message, data: null });
    }
  },

  async peiwanxin_updateImage(req, res) {
    try {
      const peiwanxin_pool = req.app.get('peiwanxin_pool');
      const peiwanxin_id = req.params.id;
      const { peiwanxin_title, peiwanxin_image_url, peiwanxin_desc } = req.body;
      await peiwanxin_pool.query(
        'UPDATE peiwanxin_images SET peiwanxin_title=?, peiwanxin_image_url=?, peiwanxin_desc=? WHERE peiwanxin_id=?',
        [peiwanxin_title, peiwanxin_image_url, peiwanxin_desc, peiwanxin_id]
      );
      res.json({ code: 0, msg: '更新图文成功', data: null });
    } catch (err) {
      console.error('更新图文失败:', err.message);
      res.json({ code: 1, msg: '更新图文失败：' + err.message, data: null });
    }
  },

  async peiwanxin_deleteImage(req, res) {
    try {
      const peiwanxin_pool = req.app.get('peiwanxin_pool');
      const peiwanxin_id = req.params.id;
      const [peiwanxin_result] = await peiwanxin_pool.query(
        'DELETE FROM peiwanxin_images WHERE peiwanxin_id = ?',
        [peiwanxin_id]
      );
      if (peiwanxin_result.affectedRows === 0) {
        return res.json({ code: 1, msg: '图文不存在', data: null });
      }
      res.json({ code: 0, msg: '删除图文成功', data: null });
    } catch (err) {
      console.error('删除图文失败:', err.message);
      res.json({ code: 1, msg: '删除图文失败：' + err.message, data: null });
    }
  }
};

module.exports = peiwanxin_imageController;
