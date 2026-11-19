/*
 * 姓名：裴婉欣 | 学号：240010101030 | 时间：2026-11-19 | 大模型：Trae AI
 */

(function () {
  console.log('%c 裴婉欣的全栈开发项目 ', 'color:#fff;background:linear-gradient(90deg,#667eea,#764ba2);padding:8px 16px;border-radius:4px;font-size:14px;');
  console.log('学号: 240010101030 | 端口: 8325');

  var peiwanxin_cards = document.getElementById('peiwanxin_cards');
  var peiwanxin_pages = [];

  fetch('/api/health')
    .then(function (res) { return res.json(); })
    .then(function (data) {
      console.log('后端健康检查:', data);
    })
    .catch(function (err) {
      console.error('后端暂未启动:', err);
    });
})();
