/* design-system/meter.js — Meter 铺格子（唯一实现）
 *
 * 为什么单独成文件：2026-12-20 之前 house-app.html 与 storybook-ui.html 各有一份铺格子的脚本，
 * house 那份漏了 data-rows，20 单位只铺 20 格、3 行点阵只画出 7 列。组件层改对、页面没跟，
 * 任何门禁都发现不了。规则见 spec/single-source-spec.md §4。
 *
 * 用法（页面只声明，不实现）：
 *   <div class="meter" data-n="20" data-on="13"></div>             条形
 *   <div class="meter" data-rows="3" data-n="20" data-on="6"></div> 点阵（每单位 rows 点，整列亮/灭）
 *   data-n = 单位数；data-on = 亮几个单位（不是格数）；data-rows = 点阵行数，缺省 1 = 条形。
 *
 * 动态更新：改完 data-on 调 Meter.render(el) 重铺；重复调用会先清空自己生成的 cell。
 */
(function () {
  function render(root) {
    var scope = root || document;
    var list = scope.querySelectorAll ? scope.querySelectorAll('.meter[data-n]') : [];
    for (var i = 0; i < list.length; i++) {
      var m = list[i];
      var n = Number(m.dataset.n || 0);
      var on = Number(m.dataset.on || 0);
      var rows = Number(m.dataset.rows || 1);
      if (!n) continue;
      m.textContent = '';
      for (var k = 0; k < n * rows; k++) {
        var c = document.createElement('i');
        c.className = 'meter__cell';
        if (k < on * rows) c.dataset.on = '1';
        m.appendChild(c);
      }
    }
  }

  window.Meter = { render: render };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function () { render(); });
  } else {
    render();
  }
})();
