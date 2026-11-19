/*
 * 姓名：裴婉欣 | 学号：240010101030 | 时间：2026-11-19 | 大模型：Trae AI
 */

(function () {
  var peiwanxin_canvas = document.getElementById('peiwanxin_canvas');
  var peiwanxin_ctx = peiwanxin_canvas.getContext('2d');
  var peiwanxin_dots = [];
  var peiwanxin_dotCount = 90;
  var peiwanxin_maxDist = 140;

  function peiwanxin_resize() {
    peiwanxin_canvas.width = window.innerWidth;
    peiwanxin_canvas.height = window.innerHeight;
  }
  peiwanxin_resize();
  window.addEventListener('resize', peiwanxin_resize);

  function peiwanxin_rand(min, max) {
    return Math.random() * (max - min) + min;
  }

  function peiwanxin_initDots() {
    peiwanxin_dots = [];
    for (var i = 0; i < peiwanxin_dotCount; i++) {
      peiwanxin_dots.push({
        x: peiwanxin_rand(0, peiwanxin_canvas.width),
        y: peiwanxin_rand(0, peiwanxin_canvas.height),
        vx: peiwanxin_rand(-0.5, 0.5),
        vy: peiwanxin_rand(-0.5, 0.5),
        r: peiwanxin_rand(1.5, 3.5),
        hue: peiwanxin_rand(220, 320)
      });
    }
  }
  peiwanxin_initDots();

  window.addEventListener('resize', function () {
    peiwanxin_resize();
    peiwanxin_initDots();
  });

  function peiwanxin_draw() {
    peiwanxin_ctx.clearRect(0, 0, peiwanxin_canvas.width, peiwanxin_canvas.height);

    for (var i = 0; i < peiwanxin_dots.length; i++) {
      var d = peiwanxin_dots[i];
      d.x += d.vx;
      d.y += d.vy;
      if (d.x < 0 || d.x > peiwanxin_canvas.width) d.vx *= -1;
      if (d.y < 0 || d.y > peiwanxin_canvas.height) d.vy *= -1;

      peiwanxin_ctx.beginPath();
      peiwanxin_ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
      peiwanxin_ctx.fillStyle = 'hsla(' + d.hue + ', 80%, 70%, 0.85)';
      peiwanxin_ctx.fill();
    }

    for (var a = 0; a < peiwanxin_dots.length; a++) {
      for (var b = a + 1; b < peiwanxin_dots.length; b++) {
        var da = peiwanxin_dots[a];
        var db = peiwanxin_dots[b];
        var dx = da.x - db.x;
        var dy = da.y - db.y;
        var dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < peiwanxin_maxDist) {
          var alpha = 1 - dist / peiwanxin_maxDist;
          peiwanxin_ctx.beginPath();
          peiwanxin_ctx.moveTo(da.x, da.y);
          peiwanxin_ctx.lineTo(db.x, db.y);
          peiwanxin_ctx.strokeStyle = 'rgba(150, 180, 255, ' + (alpha * 0.35) + ')';
          peiwanxin_ctx.lineWidth = 1;
          peiwanxin_ctx.stroke();
        }
      }
    }

    requestAnimationFrame(peiwanxin_draw);
  }
  peiwanxin_draw();
})();
