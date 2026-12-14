/* ============================================================
   全站只有两段 JS，共 40 行，讲解时只需说清"做什么"即可
   ============================================================ */

/* ---------- 1. 滚动到视口内就淡入（IntersectionObserver）---------- */
/* 关键第一步：先给元素打上 .pre 让它隐藏。
   如果这段 JS 没运行（比如漏粘到 CodePen），元素就保持正常可见，
   页面不会变成一片空白 —— 这是很重要的兜底设计。 */
document.querySelectorAll('.reveal').forEach(function (el) {
  el.classList.add('pre');
});

const io = new IntersectionObserver(function (entries) {
  entries.forEach(function (e) {
    if (e.isIntersecting) {
      e.target.classList.add('show');
      io.unobserve(e.target);        // 出现一次就够了，别反复触发
    }
  });
}, { threshold: 0.16 });

document.querySelectorAll('.reveal').forEach(function (el) { io.observe(el); });

/* ---------- 2. 数字从 0 滚到目标值（进入视口时触发一次）---------- */
function runCount(el) {
  const target = Number(el.dataset.target);
  const dur = 1200;
  const t0 = performance.now();
  (function tick(now) {
    const p = Math.min((now - t0) / dur, 1);
    const eased = 1 - Math.pow(1 - p, 3);
    el.textContent = Math.round(target * eased);
    if (p < 1) requestAnimationFrame(tick);
  })(t0);
}

const countIO = new IntersectionObserver(function (entries) {
  entries.forEach(function (e) {
    if (e.isIntersecting) { runCount(e.target); countIO.unobserve(e.target); }
  });
}, { threshold: 0.4 });

document.querySelectorAll('.count').forEach(function (el) { countIO.observe(el); });

/* ---------- 3. 返回顶部按钮（Step 7 加的，12 行）---------- */
const toTop = document.getElementById('toTop');

window.addEventListener('scroll', function () {
  // 往下滚超过 400px 就显示，回到顶部就藏起来
  toTop.classList.toggle('show', window.scrollY > 400);
});

toTop.addEventListener('click', function () {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});
