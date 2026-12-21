// tools/check-ui.mjs — UI-only 存档验收（storybook-ui.html + house-app.html）
// 与 check-doc / check-house 分开：这两份只管「画面以外的外壳」，断言也只覆盖外壳。
// 用法：node tools/check-ui.mjs [--only doc|house]
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync } from 'node:child_process';

const ROOT = path.resolve(import.meta.dirname, '..');
const CHROME = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const read = (f) => fs.readFileSync(path.join(ROOT, f), 'utf8');
const errs = [], notes = [];
const E = (id, msg) => errs.push(`[${id}] ${msg}`);

const only = (process.argv.find((a) => a.startsWith('--only=')) || '').split('=')[1] || '';

/* ============ storybook-ui.html ============ */
if (!only || only === 'doc') {
  const doc = read('storybook-ui.html');

  // 锚点闭合
  {
    const ids = new Set([...doc.matchAll(/\bid="([\w-]+)"/g)].map((m) => m[1]));
    const dead = [...new Set([...doc.matchAll(/href="#([\w-]+)"/g)].map((m) => m[1]))].filter((h) => !ids.has(h));
    if (dead.length) E('UI-01', `锚点指向不存在的 id：${dead.join(', ')}`);
  }

  // 已删章节的死样式 / 死脚本
  const DEAD = ['hero-piece', 'hero-pieces', 'hero-light', 'hero-mat', 'hero-room', 'hero-row', 'stage-phone',
    'object-cell', 'object-card', 'object-footnote', 'frame-strip', 'frame-pair', 'frame-cell', 'scene-art'];
  {
    const hit = DEAD.filter((k) => doc.includes('.' + k) || doc.includes('#' + k));
    if (hit.length) E('UI-02', `死样式残留：${hit.join(', ')}`);
  }
  for (const s of ['portrait.js', 'objects.js']) {
    if (doc.includes(`src="${s}"`)) E('UI-03', `仍加载 ${s}，对应章节已删`);
  }

  // 章节 tab：R116 起 topnav 是「章名 + 条目数」，不再用 01/02/03 编号（spec §658 定两章）
  const navChaps = [...doc.matchAll(/<button[^>]*data-chapter="([\w-]+)"[\s\S]{0,320}?<\/button>/g)]
    .map((m) => ({ id: m[1], count: (/<em>(\d+)<\/em>/.exec(m[0]) || [])[1] }));
  {
    if (navChaps.map((c) => c.id).join(',') !== 'foundations,components') {
      E('UI-04', `章节 tab 应依次为 foundations / components，实测 ${navChaps.map((c) => c.id).join('/') || '无'}`);
    }
    const noCount = navChaps.filter((c) => !c.count);
    if (noCount.length) E('UI-04', `章节 tab 缺条目数：${noCount.map((c) => c.id).join(', ')}`);
  }

  // 页面 chapter 区数量：nav 与正文必须自洽（不再硬编码 3 章）
  const docChapters = (doc.match(/<section id="[^"]+" class="chapter"/g) || []).length;
  if (navChaps.length !== docChapters) {
    E('UI-09', `导航章节 ${navChaps.length} 与正文 chapter 区 ${docChapters} 不一致`);
  }

  // 统计数字自洽
  if (/13 Semantic|13 SEMANTIC/.test(doc)) E('UI-05', '仍有 13 Semantic，与 21 角色行矛盾');
  // 2026-12-20 R113：文案已改为「8 families / N steps / 21 roles」，判据跟真实文案走
  if (!/8 families \/ 50 steps \/ 21 roles/.test(doc)) E('UI-05', 'Foundations 统计行缺「8 families / 50 steps / 21 roles.」');
  // 首屏统计：chapters 数必须与 nav 章节数一致（旧文案 3 Chapters 已随两章制下线）
  {
    const heroChap = /<a class="hero-chapters"[\s\S]{0,200}?<b>(\d+)<\/b>/.exec(doc);
    if (heroChap && +heroChap[1] !== navChaps.length) E('UI-05', `首屏 chapters 写 ${heroChap[1]}，nav 实有 ${navChaps.length} 章`);
    if (!heroChap) notes.push('[NOTE] 首屏无 chapters 统计（.hero-foot 在 workbench 布局被 display:none，见 R116/R120）');
  }

  // 已删章节的词典条目
  {
    const stale = ['"Objects"', '"Scenes"', '"Stacked"', '"Item card"', '"Other scenes"', '"Scene pieces"'].filter((k) => doc.includes(k));
    if (stale.length) E('UI-06', `中文词典仍有已删章节条目：${stale.join(', ')}`);
  }

  // 外壳 token 层必须挂上
  if (!doc.includes('href="design-system/tokens.css"')) E('UI-10', '未加载 tokens-ui.css（新外壳色板/字体层）');
  {
    const ui = read('design-system/tokens.css');
    const keys = (ui.match(/--color-(?:surface|text|border|brand|action|feedback|chrome)-[a-z-]+:/g) || []).map((k) => k.replace(':',''));
    const uniq = new Set(keys);
    // 2026-12-20 R113：R105/R109/R110/R112 增键后实测 30（R109 的 25 → +neutral 用到的 chrome 5 键）
    // 2026-12-21 R182：补缺角色（surface-thumb / surface-selected 三档 / action-strong·soft·soft-hover / text-on-strong·soft）
    // 后实测 39。计数是「成对角色 + 每键至少一处消费」的护栏，不是配额；再加键必须同步重算本行。
    if (uniq.size !== 39) E('UI-10', `tokens-ui.css 语义色应有 39 键，实测 ${uniq.size}`);
  }

  // R182：组件与页面规则不得直挑 L1 原始阶（--color-<族>-<阶>），必须走 L2 语义角色。
  // 豁免：色板演示 swatch 的裸阶名展示、注释、设计规范正文里的 hex 举例（不在规则行内）。
  {
    const bare = /var\(--color-(?:neutral|violet|sand|ink|rose|amber|teal|blue)-[0-9]{2,3}\)/g;
    for (const f of ['design-system/components.css', 'house-app.html', 'storybook-ui.html', 'tweaks.html']) {
      const src = read(f).split('\n');
      src.forEach((line, i) => {
        const code = line.split('/*')[0];
        if (bare.test(code)) {
          // 豁免：swatch/ramp 色板名展示、规范标本（edge-box、material-* 演示面）、hero 冻结插画场景（含 --hero-reveal-* 变量）
          const allow = /swatch|ramp|demo|edge-box|material-|hero|--color-.*:\s*var\(--color-/.test(code);
          if (!allow) E('UI-12', `${f}:${i + 1} 规则直挑 L1 裸阶：${code.trim().slice(0, 80)}`);
        }
      });
    }
  }

  // 标题层级大小写 + 大标题只用英文
  {
    const ui = read('design-system/tokens.css');
    if (!/h1\{text-transform:uppercase\}/.test(ui.replace(/\s/g,'')) && !/text-transform:uppercase/.test(ui)) E('UI-11','tokens-ui.css 缺 h1 全大写规则');
    if (!/h2,h3,h4\{text-transform:lowercase\}/.test(ui.replace(/\s/g,'')) && !/text-transform:lowercase/.test(ui)) E('UI-11','tokens-ui.css 缺 h2/h3/h4 全小写规则');
    const h1 = (doc.match(/<h1[^>]*>([\s\S]*?)<\/h1>/) || [])[1] || '';
    if (/[\u4e00-\u9fff]/.test(h1)) E('UI-11','h1 含中文；大标题只写英文、不翻译');
    if (doc.includes('"The app,":')) E('UI-11','词典仍有 h1 词条，切 zh 会出现中文大标题');
  }

  // 字体层级：≤14 与控件走 DM Mono，像素字在 v2 停用
  {
    const uiCss = read('design-system/tokens.css');
    for (const f of ['storybook-ui.html','house-app.html']) {
      const h = read(f);
      if (!/--type-ui:\s*(14px|var\(--type-size-14\))/.test(uiCss)) E('UI-12', 'tokens-ui.css 缺 --type-ui:14px / var(--type-size-14)');
      if (/font-family:var\(--font-pixel\)/.test(h)) E('UI-12', `${f} 仍在使用像素字（--font-pixel）`);
      
      if (!/design-system\/components\.css/.test(h)) E('UI-12', `${f} 未加载 components-ui.css`);
    }
    if (doc.includes('13 roles')) E('UI-12','统计口径仍写 13 roles');
  }

  // 字体归一：只允许 4 个字族、只允许 token 字号、别名单向映射
  {
    const uiCss = read('design-system/tokens.css');
    for (const f of ['storybook-ui.html','house-app.html']) {
      const h = read(f);
      const fams = [...h.matchAll(/font-family:([^;}"']+)/g)].map(m => m[1].trim());
      const bad = fams.filter(x => !['var(--font-display)','var(--font-text)','var(--font-mono)','var(--font-system)','var(--font-body)','var(--font-label)','var(--font-numeric)'].includes(x));
      if (bad.length) E('UI-13', `${f} 出现字族白名单外的声明：${[...new Set(bad)].join(', ')}`);
      const sizes = [...h.matchAll(/font-size:([^;}"']+)/g)].map(m => m[1].trim());
      const raw = sizes.filter(x => /^\d/.test(x));
      if (raw.length) E('UI-13', `${f} 仍有硬编码字号：${[...new Set(raw)].join(', ')}`);
      if (/var\(--type-pixel-/.test(h)) E('UI-13', `${f} 仍引用 v1 的 --type-pixel-*`);
    }
    if (!/--type-micro:\s*(12px|var\(--type-size-12\))/.test(uiCss)) E('UI-13','tokens-ui.css 缺 --type-micro:12px / var(--type-size-12)');
    if (!/--type-ui:\s*(14px|var\(--type-size-14\))/.test(uiCss)) E('UI-13','tokens-ui.css 缺 --type-ui:14px / var(--type-size-14)');
    // v1 兼容别名只要求存在且页面不引用；具体取值由 v1 基座决定，v2 组件不读它。
  }

  // v2 组件层：只读 token，不出现像素字与硬编码字号
  {
    const c = read('design-system/components.css');
    const fams = [...c.matchAll(/font-family:([^;}"']+)/g)].map(m => m[1].trim());
    const bad = fams.filter(x => !['var(--font-display)','var(--font-text)','var(--font-mono)','var(--font-system)','var(--font-body)','var(--font-label)','var(--font-numeric)'].includes(x));
    if (bad.length) E('UI-14', `components-ui.css 字族越界：${[...new Set(bad)].join(', ')}`);
    if (/font-family:var\(--font-pixel\)|var\(--type-pixel-/.test(c)) E('UI-14','components-ui.css 仍引像素字或 v1 字号');
    if (!/button,input,select,textarea,[\s\S]*?font-size:var\(--type-ui\)/.test(c)) E('UI-14','components-ui.css 控件未指向 --type-ui');
  }

  // 图标：单一来源 pixelarticons，只用登记名
  {
    const iconsUi = read('design-system/icons.js');
    if (!/pixelarticons/.test(iconsUi) || !/MIT/.test(iconsUi)) E('UI-15','icons-ui.js 缺来源/MIT 声明');
    if (!/自动生成，勿手改/.test(iconsUi)) E('UI-15','icons-ui.js 不是生成文件');
    const block = iconsUi.slice(iconsUi.indexOf('UI_ICON_PATHS = {'), iconsUi.indexOf('UI_ICON_REGISTRY'));
    const allowed = [...block.matchAll(/^\s{2}"([a-z0-9-]+)":/gm)].map(m=>m[1]);
    /* 只许增不许减：下界仍是 R195b 时的 31，新增图标不用改门禁。 */
    if (allowed.length < 31) E('UI-15',`icons-ui.js 图标数不得少于 31，实测 ${allowed.length}`);
    for (const must of ['sofa','images','smile','info-box','undo','plus','minus','close','flag','moon','sun','arrow-down','arrow-up','chevron-right','check','home','archive','languages','download','circle-info'])
      if (!allowed.includes(must)) E('UI-15',`icons-ui.js 缺登记图标 ${must}`);
    for (const f of ['storybook-ui.html','house-app.html']) {
      const h = read(f);
      if (!/<script src="design-system\/icons\.js"><\/script>/.test(h)) E('UI-15',`${f} 未加载 icons-ui.js`);
      if (/src="[^"]*icons-(?:ui|v1)\.js"/.test(h)) E('UI-15',`${f} 仍加载旧图标脚本（应只有 design-system/icons.js）`);
      const used = [...h.matchAll(/data-icon="([a-z0-9-]+)"/g)].map(m=>m[1]);
      const bad = used.filter(n=>!allowed.includes(n));
      if (bad.length) E('UI-15',`${f} data-icon 越界：${[...new Set(bad)].join(', ')}`);
    }
    const house = read('house-app.html');
    const tab = (house.match(/<nav class="tabbar"[\s\S]*?<\/nav>/)||[''])[0];
    const group = (tab.match(/<div class="tab-group">[\s\S]*?<\/div>/)||[''])[0];
    const order = [...group.matchAll(/data-icon="([a-z0-9-]+)"/g)].map(m=>m[1]);
    if (order.join('|') !== 'sofa|images|smile') E('UI-16',`底栏三个 tab 应为 sofa / images / smile，实测 ${order.join(' / ')}`);
    if (!/class="tab-add"[^>]*data-icon="plus"|data-icon="plus"[^>]*class="tab-add"/.test(tab) && !/data-icon="plus"/.test(house))
      E('UI-16','缺独立加号 plus');
    if (/data-icon="plus"/.test(group)) E('UI-16','加号混进了 tab-group，应为独立按钮');
    const tools = (house.match(/<div class="tools[^"]*"[\s\S]*?<\/div>\s*<div class="bubble/)?.[0] || '');
    if (!/data-icon="flag"/.test(tools)) E('UI-16','工具栏缺 flag（摆位）');
    const modes = [...tools.matchAll(/data-icon="(sun|moon)"/g)].map(m=>m[1]);
    if (!modes.length) E('UI-16','工具栏缺 Mode moon/sun');
    if (/data-icon="(play|card-text)"/.test(tools)) E('UI-16','工具栏仍有 play / card-text 旧图标');
    const tabLabels = [...group.matchAll(/<span class="[^"]*label[^"]*">([^<]*)<\/span>/g)].map(m=>m[1]);
    if (tabLabels.join('|') !== 'home|memory|me') E('UI-19',`底栏标签应全小写 home / memory / me，实测 ${tabLabels.join(' / ') || '无'}`);
    const sb = read('storybook-ui.html');
    for (const legacy of ['grid','user','home','image','chart-bar','card-text','play'])
      if (new RegExp(`mhIcon\\('${legacy.replace('-','\\-')}'`).test(sb)) E('UI-16',`storybook 仍调用旧图标 ${legacy}`);
  }

  // 线条：卡片无外框、行/样张无分隔线、三档 token 必须存在
  {
    const ui = read('design-system/tokens.css');
    for (const t of ['--line-1','--line-2','--line-accent']) {
      if (!ui.includes(t+':')) E('UI-21',`tokens-ui.css 缺 ${t}`);
    }
    const sb = read('storybook-ui.html');
    if (/\.card\{[^}]*border:\s*(?!0\b)/.test(sb)) E('UI-21','.card 不得有外框');
    if (/(\.row|\.sample)\{{[^}]*border-bottom:/.test(sb)) E('UI-21','.row / .sample 不得画行线');
  }

  // 字体分界：正文 14/20、DM Mono；DM Sans 在 v2 停用
  {
    const ui = read('design-system/tokens.css');
    if (!/--font-text:\s*(?:'DM Mono'|var\(--font-primitive-text\))/.test(ui)) E('UI-20','--font-text 必须指向 DM Mono');
    if (!/--type-body-size:\s*(?:14px|var\(--type-size-14\))/.test(ui)) E('UI-20','--type-body-size 必须为 14px / var(--type-size-14)');
    for (const f of ['design-system/tokens.css','design-system/components.css','storybook-ui.html','house-app.html']) {
      const h = read(f);
      if (/font-family:[^;{}]*DM Sans/.test(h)) E('UI-20',`${f} 仍声明 DM Sans（v2 已停用）`);
    }
  }

  // Typography 三层：L1 原始值必须存在，L2 角色必须指回 L1
  {
    const ui = read('design-system/tokens.css');
    for (const t of ['--font-primitive-display','--font-primitive-text','--font-primitive-mono','--type-size-12','--type-size-14','--type-size-18','--type-size-20','--type-size-30','--type-size-40','--type-size-60','--type-leading-16','--type-leading-18','--type-leading-20','--weight-regular','--weight-bold','--weight-display']) {
      if (!ui.includes(t+':')) E('UI-24',`tokens-ui.css 缺 L1 ${t}`);
    }
    if (!/--font-text:\s*var\(--font-primitive-text\)/.test(ui)) E('UI-24','--font-text 未指向 L1');
    if (!/--type-body-size:\s*var\(--type-size-14\)/.test(ui)) E('UI-24','--type-body-size 未指向 L1');
  }

  // Color ramp：8 族 49 阶必须存在，语义角色不得写 hex
  {
    const ui = read('design-system/tokens.css');
    const prim = (ui.match(/--color-(?:neutral|violet|ink|sand|green|amber|rose|blue)-[0-9]+:/g) || []).length;
    // 2026-12-20 R113：R105 增 --color-neutral-450（昼禁用字）→ 50
    if (prim !== 50) E('UI-25', `颜色 primitive 应有 50 阶，实测 ${prim}`);
    for (const fam of ['neutral','violet','ink','sand','green','amber','rose','blue']) {
      if (!ui.includes(`--color-${fam}-`)) E('UI-25', `颜色 primitive 缺 ${fam} 族`);
    }
  }

  // Motion：时间/曲线只允许从 L1 四档 + 三条曲线派生，L2 语义必须指回
  {
    const ui = read('design-system/tokens.css');
    for (const t of ['--duration-120','--duration-200','--duration-320','--duration-420','--easing-linear','--easing-frame']) {
      if (!ui.includes(t+':')) E('UI-26',`tokens-ui.css 缺 Motion L1 ${t}`);
    }
    for (const t of ['--motion-feedback','--motion-state','--motion-enter','--motion-slide','--motion-page','--motion-frame']) {
      if (!new RegExp(`${t}:\\s*var\\(--duration-`).test(ui)) E('UI-26',`tokens-ui.css 缺 Motion L2 ${t} 指向 L1`);
    }
  }

  // 像素 CJK 不得回到 v2：display/text 链里不许出现 Fusion Pixel / FPF10
  {
    const ui = read('design-system/tokens.css');
    if (/--font-(display|text|mono):[^;]*(Fusion Pixel|FPF10)/.test(ui)) E('UI-22','v2 字体链仍含 Fusion Pixel / FPF10');
    if (!/--font-pixel:\s*var\(--font-mono\)/.test(ui)) E('UI-22','--font-pixel 必须在 tokens-ui.css 单向映射到 DM Mono');
    for (const f of ['storybook-ui.html','house-app.html']) {
      const h = read(f);
      if (/font-family:[^;{}]*(Fusion Pixel|FPF10)/.test(h)) E('UI-22',`${f} 仍声明像素 CJK 字族`);
    }
  }

  // 标题不翻译：h2/h3/h4 与 type-title 的静态文案不得出现在数据表 en 词条里
  {
    const doc = read('storybook-ui.html');
    const tableSrc = read('i18n/messages.js');
    // 数据表已改名 I18N_TABLE（避免词法绑定遮住 window.I18N 的 API），两种名字都认
    const entries = new Function(tableSrc.replace(/const I18N(_TABLE)? =/, 'return'))();
    const enSet = new Set(Object.values(entries).map((e) => e.en));
    const heads = [...doc.matchAll(/<h([2-4])\b[^>]*>([^<]{1,40})<\/h\1>/g)].map((m) => m[2].trim());
    for (const h of heads) {
      if (h && enSet.has(h)) E('UI-23', `标题「${h}」仍进翻译数据表，切中文会变标题`);
    }
  }

  // 材质：界面件只能引 §CHROME token，不另立数值
  {
    const chromeTokens = ['alpha-chrome','alpha-chrome-raised','blur-chrome','blur-chrome-raised','sat-chrome','tex-glass'];
    for (const f of ['design-system/tokens.css','design-system/components.css','storybook-ui.html','house-app.html']) {
      const h = read(f);
      for (const t of chromeTokens) {
        if (new RegExp(`--${t}\\s*:`).test(h) && !['design-system/tokens.css'].includes(f))
          E('UI-18', `${f} 自建 --${t}；材质参数只能定义在 tokens 层`);
      }
      const noSupports = h.replace(/@supports[^{]*\{/g, '');
      if (/backdrop-filter[^;@]*blur\(\s*[0-9]/.test(noSupports)) E('UI-18', `${f} 写了数字 blur()，必须用 var(--blur-chrome)`);
      if (/backdrop-filter/.test(h) && !/var\(--blur-chrome/.test(h)) E('UI-18', `${f} 有模糊但没有引用 --blur-chrome`);
      // --tex-glass 网格已按「UI chrome 不做像素化」拍板下线，此项不再检查
    }
  }

  const probe = `<script>
window.addEventListener('load', () => {
  const o = { err: 0 };
  try {
    o.families = document.querySelectorAll('#primitive-families .ramp-family').length;
    o.ramps = [...document.querySelectorAll('#primitive-families .ramp-family')].reduce((n,e)=>n+(+e.dataset.steps||0),0);
    o.rooms = document.querySelectorAll('#room-grid .swatch').length;
    o.roles = document.querySelectorAll('#role-rows .role-swatch').length;
    o.roleGroups = document.querySelectorAll('#role-rows .role-group').length;
    o.typeRoles = document.querySelectorAll('#type-row .sample').length;
    o.typeMap = document.querySelectorAll('.type-map > span').length;
    o.chapters = document.querySelectorAll('.topnav .nav-toggle').length;
    o.icons = document.querySelectorAll('#icon-grid img, #icon-grid canvas, #icon-row svg, #icon-row img').length;
    o.h2 = [...document.querySelectorAll('h2')].length;
    o.heroFoot = (document.querySelector('.hero-foot') || {}).textContent || '';
    const all = [...document.querySelectorAll('body *')].filter(e => e.childNodes.length === 1 && e.firstChild.nodeType === 3);
    o.pixelNodes = all.filter(e => /^(Silkscreen|Fusion Pixel|FPF10)/.test(getComputedStyle(e).fontFamily.split(',')[0].replace(/"/g,'').trim())).length;
    o.monoBig = all.filter(e => /DM Mono/.test(getComputedStyle(e).fontFamily) && parseFloat(getComputedStyle(e).fontSize) > 14 && !e.classList.contains('mono-heading') && !e.classList.contains('menu__label') && !e.classList.contains('menu__cancel')).length;
    o.monoBigList = all.filter(e => /DM Mono/.test(getComputedStyle(e).fontFamily) && parseFloat(getComputedStyle(e).fontSize) > 14 && !e.classList.contains('mono-heading') && !e.classList.contains('menu__label') && !e.classList.contains('menu__cancel')).map(e => (e.className || e.tagName) + '|' + e.textContent.trim().slice(0,24) + '|' + getComputedStyle(e).fontSize).join(' ; ');
    const f = document.querySelector('.field');
    const fc = f ? getComputedStyle(f) : null;
    o.fieldFam = fc ? fc.fontFamily : '';
    o.fieldSize = fc ? fc.fontSize : '';
  } catch (e) { o.error = String(e.message || e); }
  document.title = 'DOC' + JSON.stringify(o) + 'DOC';
});
</script>`;
  const r = runProbe(doc, probe, 'doc');
  if (!r) E('UI-07', '探针无返回，页面可能报错');
  else {
    if (r.error) E('UI-07', `探针异常：${r.error}`);
    if (r.families !== 8) E('UI-08', `Primitive 应有 8 族，实测 ${r.families}`);
    if (r.ramps !== 50) E('UI-08', `Primitive ramp 应有 50 阶，实测 ${r.ramps}`);
    if (r.rooms !== 20) E('UI-08', `Room art 应有 20 格，实测 ${r.rooms}`);
    if (r.pixelNodes) E('UI-17', `仍有 ${r.pixelNodes} 个文本节点落在像素字（Silkscreen / Fusion Pixel）`);
    if (r.monoBig) E('UI-17', `DM Mono 有 ${r.monoBig} 个节点超过 14px（mono 只到 14）：${r.monoBigList || ''}`);
    if (!/DM Mono/.test(r.fieldFam)) E('UI-17', `输入框字族不是 DM Mono：${r.fieldFam}`);
    if (parseFloat(r.fieldSize) !== 14) E('UI-17', `输入框字号应为 14，实测 ${r.fieldSize}`);
    if (r.roles !== 21) E('UI-08', `语义角色应有 21 行，实测 ${r.roles}`);
    if (r.roleGroups !== 6) E('UI-08', `语义角色应分 6 组，实测 ${r.roleGroups}`);
    if (r.typeRoles !== 8) E('UI-08', `字体角色应有 8 行，实测 ${r.typeRoles}`);
    if (r.typeMap !== 8) E('UI-08', `组件映射应有 8 条，实测 ${r.typeMap}`);
    // R116：期望值取自 storybook 正文的 chapter 区数量，不再硬编码 3
    if (r.chapters !== docChapters) E('UI-09', `导航章节 ${r.chapters} 与正文 chapter 区 ${docChapters} 不一致`);
    notes.push(`ramp ${r.ramps} 阶 / room ${r.rooms} 格 / 语义 ${r.roles} 行 ${r.roleGroups} 组 / 字体 ${r.typeRoles} 角色 ${r.typeMap} 映射 / 章 ${r.chapters} 个 / h2 ${r.h2} 个`);
  }
}

/* ============ house-app.html ============ */
if (!only || only === 'house') {
  const house = read('house-app.html');
  if (!/data-scope="ui-only"/.test(house)) E('HU-01', '缺 data-scope="ui-only" 作用域声明');
  if (!/const ART=\{/.test(house)) E('HU-02', '缺 ART 冻结表');
  {
    const night = (house.match(/night:\s*\{([^}]*)\}/) || [])[1] || '';
    const day = (house.match(/day:\s*\{([^}]*)\}/) || [])[1] || '';
    const nN = (night.match(/#[0-9a-fA-F]{6}/g) || []).length;
    const nD = (day.match(/#[0-9a-fA-F]{6}/g) || []).length;
    if (nN !== 20 || nD !== 20) E('HU-03', `ART 夜/昼各应 20 色，实测 ${nN}/${nD}`);
    notes.push(`ART ${nN} 夜 / ${nD} 昼`);
  }
  // recolor 不得再读 --palette-*
  {
    const seg = house.slice(house.indexOf('function recolor'), house.indexOf('function recolor') + 1200);
    const hit = (seg.match(/--palette-/g) || []).length;
    if (hit) E('HU-04', `recolor() 仍读 --palette-* ${hit} 处，画面未与 token 解耦`);
  }
  const canvases = [...house.matchAll(/<canvas[^>]*>/g)].length;
  if (canvases < 2) E('HU-05', `画布数量异常：${canvases}`);
  notes.push(`画布 ${canvases} 个`);

  const probe = `<script>
window.addEventListener('load', () => {
  const o = {};
  try {
    o.canvas = [...document.querySelectorAll('canvas')].filter(c => c.width > 0).length;
  } catch (e) { o.error = String(e.message || e); }
  document.title = 'HU' + JSON.stringify(o) + 'HU';
});
</script>`;
  const r = runProbe(house, probe, 'hu');
  if (!r) E('HU-06', '探针无返回');
  else {
    if (r.error) E('HU-06', `探针异常：${r.error}`);
    notes.push(`运行时画布 ${r.canvas} 个`);
  }

  // R176 P1-1：focus 环进断言。键盘遍历实测（390×844 昼/夜，真实 Tab 键）可达 8 个控件全部
  // 3px 紫环 + offset 2px；这里挡「样式被删 / 被改成 inset / 被换成无 offset」三种回归。
  {
    const comp = read('design-system/components.css');
    const m = /\.btn:focus-visible[^{]*\{([^}]*)\}/.exec(comp);
    if (!m) E('HU-07', '.btn 缺 :focus-visible 规则（键盘焦点不可见）');
    else {
      const body = m[1].replace(/\s+/g, ' ');
      if (!/outline:var\(--focus-width\) solid var\(--focus-color\)/.test(body)) {
        E('HU-07', `.btn:focus-visible 必须是 --focus-width solid --focus-color，实测 ${body.trim()}`);
      }
      if (!/outline-offset:var\(--space-focus-offset\)/.test(body)) {
        E('HU-07', '.btn:focus-visible 缺 outline-offset（环会贴边被圆角裁）');
      }
    }
    const tok = read('design-system/tokens.css');
    const fw = /--focus-width:\s*([^;]+);/.exec(tok);
    if (!fw) E('HU-08', 'tokens.css 缺 --focus-width');
    else if (parseFloat(fw[1]) < 2) E('HU-08', `--focus-width 应 ≥2px，实测 ${fw[1].trim()}`);
    notes.push(`focus 环 --focus-width ${fw ? fw[1].trim() : '缺'}`);
  }
}

function runProbe(html, inject, tag) {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'ui-'));
  const f = path.join(tmp, tag + '.html');
  // 文档站需要 base 才能加载相对 CSS；house-ui 是自包含，但注入 base 也无害
  fs.writeFileSync(f, html.replace('<head>', `<head><base href="file://${ROOT}/">`).replace('</head>', inject + '\n</head>'));
  let dom = '';
  // --headless=new + 独立 profile：旧 headless 在 Chrome 159 上关闭时 teardown watchdog 超时，
  // 进程以 exit 2 退出，execFileSync 会把已成功的 dump 也判成失败（实测 code=2 但 stdout 完整）。
  const prof = path.join(tmp, 'prof');
  try {
    dom = execFileSync(CHROME, ['--headless=new', '--disable-gpu', '--hide-scrollbars', '--window-size=1440,900',
      `--user-data-dir=${prof}`, '--no-first-run', '--no-default-browser-check',
      '--virtual-time-budget=4000', '--dump-dom', `file://${f}`], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] });
  } catch (e) { E('RUN', `${tag} 探针启动失败：${e.message}`); return null; }
  finally { try { fs.rmSync(tmp, { recursive: true, force: true }); } catch {} }
  const hit = dom.match(new RegExp(tag.toUpperCase() + '(\\{.*?\\})' + tag.toUpperCase()));
  return hit ? JSON.parse(hit[1]) : null;
}

/* ---------- 输出 ---------- */
for (const n of notes) console.log('· ' + n);
if (!errs.length) { console.log(`check-ui: 0 error / 0 warn（${notes.length} 条记录）`); process.exit(0); }
for (const e of errs) console.error(e);
console.error(`check-ui: ${errs.length} error`);
process.exit(1);
