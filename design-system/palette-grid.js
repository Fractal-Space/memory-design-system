/* Roomful · palette grid（L3）行为层。R192 收口。
   背景：house-app.html 的 buildGroups() 曾在页面里用 createElement 造分组结构、
   并给色块挂 role=button + click/keydown，同时借组件部件 .menu__group 造分组标题
   （SS-1 build 条）。结构、交互语义、键盘在这里；视觉类名与样式仍归页面。

   契约（页面只给数据与回调）：
     paletteGrid.render(container, { groups, template, selected, resolve, onSelect, label })
       container  Element    挂载点（可多个，house 用 #palette-groups / #palette-groups-side）
       groups     Array      [{ label, keys:[key…], use }]，脚本不内置任何文案
       template   Element    页面声明的 <template>，首个元素即一条分组骨架；
                             骨架内用 [data-role="label" | "grid" | "use"] 标注入点
       selected   string|null 当前选中色键
       resolve    (key)=>hex  色值解析由页面给（脚本不持有任何色表、不写色值）
       onSelect   (key)=>void 点选 / 键盘确认回调
       label      (group)=>string 可选，默认 g.label + ' · ' + g.keys.length

   不写色值、不写尺寸、不做样式；无 DOM 时静默返回（页面可能没挂这个抽屉）。 */
(function(){
  const ROLE_SEL = { label:'[data-role="label"]', grid:'[data-role="grid"]', use:'[data-role="use"]' };

  function makeSwatch(key, hex, selected){
    const sw = document.createElement('div');
    sw.className = 'pal-swatch';
    sw.dataset.key = key;
    sw.setAttribute('role','button');
    sw.tabIndex = 0;
    sw.setAttribute('aria-pressed', String(key === selected));
    if (key === selected) sw.classList.add('is-sel');
    const i = document.createElement('i');
    i.style.background = hex;                 /* 来自 resolve() 的数据，不是样式常量 */
    const b = document.createElement('b');
    b.textContent = key;
    const s = document.createElement('span');
    s.textContent = hex;
    sw.append(i, b, s);
    return sw;
  }

  function render(container, opt){
    if (!container || !opt || !opt.groups || !opt.template) return;
    const { groups, template, selected = null, resolve, onSelect, label } = opt;
    if (typeof resolve !== 'function' || typeof onSelect !== 'function') return;

    container.innerHTML = '';
    groups.forEach(g => {
      const node = template.content.firstElementChild.cloneNode(true);
      const head = node.querySelector(ROLE_SEL.label);
      if (head) head.textContent = label ? label(g) : (g.label + ' · ' + g.keys.length);
      const grid = node.querySelector(ROLE_SEL.grid);
      const use = node.querySelector(ROLE_SEL.use);
      if (use) use.textContent = g.use || '';
      if (grid) {
        g.keys.forEach(key => {
          const sw = makeSwatch(key, resolve(key), selected);
          sw.addEventListener('click', () => onSelect(key));
          sw.addEventListener('keydown', e => {
            if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onSelect(key); }
          });
          grid.append(sw);
        });
      }
      container.append(node);
    });
  }

  window.paletteGrid = { render };
})();
