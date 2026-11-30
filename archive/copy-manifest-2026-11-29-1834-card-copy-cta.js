/* copy-manifest.js — Storybook Token / Code copy contract, v1
   Source of truth: this registry + live DOM + component CSS.
   Copy output: scoped token block, scoped component CSS, live markup, behaviour script.
*/
(function () {
  'use strict';

  const COMPONENTS = [
    {key:'icon', card:'icons', title:'Icon', kind:'atom', source:'#icon-row > figure', variant:'default', states:['default'], behavior:['Inline SVG glyph; color comes from the text token, never a fixed fill.'], js:null, events:[], aria:['Decorative glyph is aria-hidden; labelled glyph carries aria-label.']},
    {key:'label', card:'label', title:'Label', kind:'atom', source:'#label-rows > .row', variant:'title', states:['default'], behavior:['Rank comes from type tokens, not weight; no extra casing or tracking.'], js:null, events:[], aria:['Use the semantic heading level of the host page.']},
    {key:'button', card:'button', title:'Button', kind:'atom', source:'#button-states .spec-frame .btn', variant:'current state', states:['default','hover','focus-visible','pressed','disabled','loading'], behavior:['Native button owns Enter / Space.','Pointer press is visual only; the action is an rf:press event.','Disabled and loading block the event; loading exposes aria-busy.'], js:'BTN', events:['rf:press'], aria:['type="button"','disabled uses native disabled','loading sets aria-busy="true"']},
    {key:'input', card:'input', title:'Input', kind:'atom', source:'#input-states .spec-frame .field-stack', variant:'current state', states:['default','focus','filled','error','readonly','disabled'], behavior:['Native input owns focus, selection and keyboard editing.','Error text is tied to the field; do not replace it with a placeholder.'], js:null, events:[], aria:['label or aria-label must be present','error uses aria-invalid and a described note','readonly uses readonly, not disabled']},
    {key:'selection', card:'selection', title:'Selection', kind:'atom', source:'#select-check .spec-frame .choice', variant:'checkbox', states:['default','checked','indeterminate','focus-visible','disabled'], behavior:['Native checkbox / radio owns toggle and keyboard.','The 24px mark is visual; the entire 48px row is the hit area.'], js:null, events:[], aria:['input type="checkbox" / radio','indeterminate is a property, not a visual-only class']},
    {key:'toggle', card:'toggle', title:'Toggle', kind:'atom', source:'.toggle-demo .toggle', variant:'off', states:['default','checked','focus-visible','disabled'], behavior:['Native checkbox with role="switch" owns Space / Enter.','CSS moves the thumb with transform only; no JS listens for resize.'], js:null, events:[], aria:['role="switch"','checked maps to aria-checked through the native input']},
    {key:'slider', card:'slider', title:'Slider', kind:'atom', source:'#slider-states .spec-item .slider', variant:'40%', states:['default','dragging','focus-visible','disabled'], behavior:['Native range owns drag and arrow keys.','The visual rail tracks the value through --pct; the value is never faked with a static fill.'], js:'SLIDER', events:['rf:change'], aria:['aria-label on the range','disabled uses native disabled']},
    {key:'container', card:'container', title:'Container', kind:'atom', source:'#container-states .on-wall .plate', variant:'plate', states:['default'], behavior:['A plate is a surface, not a control: no hover, no focus, no pointer state.','The rule separates rows; it is not another border.'], js:null, events:[], aria:['Structural div only; no role unless it becomes interactive.']},
    {key:'pill-tab', card:'pill-tab', title:'Pill tab', kind:'component', source:'.pill-row .pillbar', variant:'compact · selected', states:['default','hover','focus-visible','selected','disabled'], behavior:['Click selects a tab; arrows move selection and focus.','The thumb is measured from the selected tab, then animated with transform.','Disabled tabs stay out of the roving tab order.'], js:'TABS', events:['rf:select'], aria:['role="tablist" on the bar','role="tab" and aria-selected on each item','one tabIndex=0 at a time']},
    {key:'tab2', card:'tab2', title:'Tab · tier 2', kind:'component', source:'.t2-row .pillbar', variant:'Specimen', states:['default','hover','focus-visible','selected'], behavior:['Line variant has no filled track and no thumb; selection is a 2px baseline indicator.','Arrows move selection and focus.'], js:'TABS', events:['rf:select'], aria:['role="tablist" / role="tab"','aria-selected follows the visible baseline']},
    {key:'tab', card:'tab', title:'Tab bar', kind:'component', source:'#tab-states .phone', variant:'primary · home', states:['default','hover','focus-visible','pressed','selected'], behavior:['The bar is a tablist with one 48px add action.','Click selects; the fill thumb is measured after layout.','The add key is an action, never a fourth tab.'], js:'TABS', events:['rf:select'], aria:['role="tablist" / role="tab"','add button has aria-label','pressed uses is-pressed on pointer down']},
    {key:'menu-dropdown', card:'menu-dropdown', title:'Menu / Dropdown', kind:'molecule', source:'#menu-dropdown-demo .menu', variant:'room menu', states:['default','hover','focus-visible','checked','disabled'], behavior:['Rows are menuitems; checked rows toggle aria-checked.','Escape / outside click belongs to the trigger owner, not the panel.','The panel never uses hover-only to expose a selection.'], js:'MENU', events:['rf:change'], aria:['role="menu"','role="menuitem"','aria-checked for persistent choices','disabled uses native disabled']},
    {key:'menu-context', card:'menu-context', title:'Menu / Long-press', kind:'molecule', source:'#menu-context-demo .ctx', variant:'held', states:['default','pressed','open'], behavior:['A 450ms pointer hold opens the context menu; move or cancel aborts it.','The anchor keeps its held state while the menu is open.','Escape closes and returns focus to the anchor.'], js:'CONTEXT', events:['rf:longpress'], aria:['aria-haspopup="menu" on the anchor','role="menu" on the panel','focus returns to the anchor']},
    {key:'sheet', card:'sheet', title:'Sheet', kind:'component', source:'#sheet .phone.sheet-frame', variant:'open', states:['open','closed'], behavior:['Cancel closes the sheet; Escape does the same.','The panel rises 320ms and falls 200ms; reduced motion removes both.','Focus stays inside the sheet while it is open.'], js:'SHEET', events:['rf:close'], aria:['Cancel is a real button','sheet is modal while open','focus returns to the opener']},
    {key:'list', card:'list', title:'List', kind:'component', source:'#list-states .list--boxed', variant:'selected', states:['default','hover','focus-visible','selected','disabled'], behavior:['A row is a button; click selects and keeps aria-selected in sync.','Disabled rows are skipped; the chevron is the press affordance.','Group labels are static; the rule is a separator, not a box.'], js:'LIST', events:['rf:select'], aria:['aria-selected on selectable rows','disabled uses native disabled','decorative chevron is aria-hidden']},
    {key:'tools', card:'tools', title:'Tools', kind:'component', source:'#tools-states .on-wall', variant:'default', states:['default','hover','focus-visible','pressed','selected'], behavior:['Pointer down sinks the tool 2px; pointer up restores it.','Selected is a persistent aria-pressed state, not a hover style.','The 48px hit area never shrinks with the plate.'], js:'TOOLS', events:['rf:toggle'], aria:['aria-label on icon-only tools','aria-pressed for selected tools','disabled uses native disabled']},
    {key:'hint', card:'hint', title:'Hint', kind:'component', source:'#hint-slot > div', variant:'music box', states:['default','hidden'], behavior:['Hint is a passive, absolutely positioned tip; it has no close action.','It never replaces a Notice when the message must interrupt.'], js:null, events:[], aria:['aria-live is not needed for a passive tip','hidden toggles display through the hidden attribute']},
    {key:'empty', card:'empty', title:'Empty state', kind:'component', source:'.empty-figure .empty-state', variant:'no action', states:['default'], behavior:['One icon, one title, one line; no button stack.','The empty state is a region, not a control.'], js:null, events:[], aria:['Heading level follows the surrounding page','icon is decorative']},
    {key:'notice', card:'notice', title:'Notice', kind:'molecule', source:'.notice-demo .notice--info', variant:'inline · info', states:['default','hover','focus-visible','dismissed'], behavior:['Close dismisses the notice and removes it from layout.','Actions stay 32px tall; the hit area is padded, not the face.','Dismiss never hides a required confirmation without an undo path.'], js:'NOTICE', events:['rf:dismiss'], aria:['role="status" for non-blocking feedback','close button has aria-label="Dismiss"','actions are native buttons']},
    {key:'alert-dialog', card:'alert-dialog', title:'Alert dialog', kind:'overlay', source:'.alert-dialog-demo .alert-dialog', variant:'warning · 2 keys', states:['default','focus-visible','pressed','open','closed'], behavior:['Open is modal; focus enters the dialog and returns to the opener.','Two keys are equal width and 48 high; Escape closes.','Danger is only for destructive actions.'], js:'ALERT', events:['rf:close'], aria:['role="alertdialog" and aria-modal="true"','label the dialog from its title','focus returns to the opener']}
  ];

  const SCRIPTS = {
    BTN: `(() => {
      const root = document.currentScript.closest('[data-rf]');
      if (!root || root.dataset.rfReady) return;
      root.dataset.rfReady = '1';
      root.addEventListener('click', (event) => {
        const button = event.target.closest('button');
        if (!button || button.disabled) return;
        button.dispatchEvent(new CustomEvent('rf:press', {bubbles:true, detail:{label:button.textContent.trim()}}));
      });
    })();`,
    SLIDER: `(() => {
      const root = document.currentScript.closest('[data-rf]');
      if (!root || root.dataset.rfReady) return;
      root.dataset.rfReady = '1';
      const input = root.querySelector('input[type="range"]');
      if (!input) return;
      const sync = () => {
        const shell = input.closest('.slider');
        if (shell) shell.style.setProperty('--pct', input.value + '%');
        input.dispatchEvent(new CustomEvent('rf:change', {bubbles:true, detail:{value:Number(input.value)}}));
      };
      input.addEventListener('input', sync);
      sync();
    })();`,
    TABS: `(() => {
      const root = document.currentScript.closest('[data-rf]');
      if (!root || root.dataset.rfReady) return;
      root.dataset.rfReady = '1';
      const bar = root.querySelector('.pillbar');
      if (!bar) return;
      const items = Array.from(bar.querySelectorAll('.pillbar__item')).filter((item) => item.getAttribute('role') === 'tab' && !item.disabled);
      const thumb = bar.querySelector('.pillbar__thumb');
      const move = () => {
        const selected = bar.querySelector('.pillbar__item[aria-selected="true"]');
        if (!thumb || !selected) return;
        const a = bar.getBoundingClientRect();
        const b = selected.getBoundingClientRect();
        thumb.style.width = b.width + 'px';
        thumb.style.height = b.height + 'px';
        thumb.style.transform = 'translate(' + (b.left - a.left) + 'px,' + (b.top - a.top) + 'px)';
      };
      const select = (index, focus) => {
        items.forEach((item, i) => {
          item.setAttribute('aria-selected', String(i === index));
          item.tabIndex = i === index ? 0 : -1;
        });
        move();
        if (focus) items[index].focus();
        bar.dispatchEvent(new CustomEvent('rf:select', {bubbles:true, detail:{index:index}}));
      };
      items.forEach((item, i) => {
        item.addEventListener('click', () => select(i, false));
        item.addEventListener('keydown', (event) => {
          let next = null;
          if (event.key === 'ArrowLeft') next = (i - 1 + items.length) % items.length;
          if (event.key === 'ArrowRight') next = (i + 1) % items.length;
          if (event.key === 'Home') next = 0;
          if (event.key === 'End') next = items.length - 1;
          if (next === null) return;
          event.preventDefault();
          select(next, true);
        });
      });
      if (typeof ResizeObserver === 'function') new ResizeObserver(move).observe(bar);
      requestAnimationFrame(() => { move(); bar.classList.add('is-ready'); });
    })();`,
    MENU: `(() => {
      const root = document.currentScript.closest('[data-rf]');
      if (!root || root.dataset.rfReady) return;
      root.dataset.rfReady = '1';
      root.querySelectorAll('[role="menuitem"][aria-checked]').forEach((item) => {
        item.addEventListener('click', () => {
          if (item.disabled) return;
          item.setAttribute('aria-checked', String(item.getAttribute('aria-checked') !== 'true'));
          item.dispatchEvent(new CustomEvent('rf:change', {bubbles:true, detail:{checked:item.getAttribute('aria-checked') === 'true'}}));
        });
      });
    })();`,
    CONTEXT: `(() => {
      const root = document.currentScript.closest('[data-rf]');
      if (!root || root.dataset.rfReady) return;
      root.dataset.rfReady = '1';
      const anchor = root.querySelector('.ctx-anchor');
      if (!anchor) return;
      let timer = 0;
      const open = () => {
        timer = 0;
        anchor.classList.add('is-held');
        root.dispatchEvent(new CustomEvent('rf:longpress', {bubbles:true, detail:{anchor:anchor}}));
      };
      const clear = () => { if (timer) { clearTimeout(timer); timer = 0; } };
      anchor.addEventListener('pointerdown', () => { clear(); timer = setTimeout(open, 450); });
      anchor.addEventListener('pointerup', clear);
      anchor.addEventListener('pointercancel', clear);
      anchor.addEventListener('pointerleave', clear);
      anchor.addEventListener('contextmenu', (event) => event.preventDefault());
      anchor.addEventListener('keydown', (event) => {
        if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); open(); }
      });
    })();`,
    SHEET: `(() => {
      const root = document.currentScript.closest('[data-rf]');
      if (!root || root.dataset.rfReady) return;
      root.dataset.rfReady = '1';
      const sheet = root.querySelector('.sheet');
      if (!sheet) return;
      const close = () => {
        sheet.setAttribute('data-open', 'false');
        sheet.dispatchEvent(new CustomEvent('rf:close', {bubbles:true}));
      };
      root.querySelectorAll('.menu__cancel,.sheet__close').forEach((button) => button.addEventListener('click', close));
      root.addEventListener('keydown', (event) => { if (event.key === 'Escape') close(); });
    })();`,
    LIST: `(() => {
      const root = document.currentScript.closest('[data-rf]');
      if (!root || root.dataset.rfReady) return;
      root.dataset.rfReady = '1';
      const rows = Array.from(root.querySelectorAll('.list__row')).filter((row) => !row.disabled);
      rows.forEach((row) => row.addEventListener('click', () => {
        rows.forEach((item) => item.setAttribute('aria-selected', String(item === row)));
        root.dispatchEvent(new CustomEvent('rf:select', {bubbles:true, detail:{label:row.textContent.trim()}}));
      }));
    })();`,
    TOOLS: `(() => {
      const root = document.currentScript.closest('[data-rf]');
      if (!root || root.dataset.rfReady) return;
      root.dataset.rfReady = '1';
      root.querySelectorAll('.demo-tool').forEach((button) => {
        button.addEventListener('pointerdown', () => button.classList.add('is-pressed'));
        button.addEventListener('pointerup', () => button.classList.remove('is-pressed'));
        button.addEventListener('pointercancel', () => button.classList.remove('is-pressed'));
        button.addEventListener('pointerleave', (event) => { if (event.buttons) button.classList.remove('is-pressed'); });
        button.addEventListener('click', () => {
          if (button.disabled) return;
          button.setAttribute('aria-pressed', String(button.getAttribute('aria-pressed') !== 'true'));
          button.dispatchEvent(new CustomEvent('rf:toggle', {bubbles:true, detail:{pressed:button.getAttribute('aria-pressed') === 'true'}}));
        });
      });
    })();`,
    NOTICE: `(() => {
      const root = document.currentScript.closest('[data-rf]');
      if (!root || root.dataset.rfReady) return;
      root.dataset.rfReady = '1';
      const close = root.querySelector('.notice__close');
      if (!close) return;
      close.addEventListener('click', () => {
        root.style.display = 'none';
        root.dispatchEvent(new CustomEvent('rf:dismiss', {bubbles:true}));
      });
    })();`,
    ALERT: `(() => {
      const root = document.currentScript.closest('[data-rf]');
      if (!root || root.dataset.rfReady) return;
      root.dataset.rfReady = '1';
      root.querySelectorAll('.alert-dialog__actions .btn,.alert-dialog__close').forEach((button) => {
        button.addEventListener('click', () => {
          root.style.display = 'none';
          root.dispatchEvent(new CustomEvent('rf:close', {bubbles:true}));
        });
      });
      root.addEventListener('keydown', (event) => { if (event.key === 'Escape') { root.style.display = 'none'; root.dispatchEvent(new CustomEvent('rf:close', {bubbles:true})); } });
    })();`
  };

  /* Resolve SCRIPTS aliases once. */
  COMPONENTS.forEach((entry) => {
    if (entry.js && SCRIPTS[entry.js]) entry.js = SCRIPTS[entry.js];
  });

  const byCard = new Map(COMPONENTS.map((entry) => [entry.card, entry]));
  const root = document.documentElement;
  const mode = () => root.getAttribute('data-mode') === 'day' ? 'day' : 'night';
  const tokenMaps = {night:new Map(), day:new Map()};

  function addRuleTokens(rule, map, isDay) {
    if (!rule || !rule.style) return;
    for (let i = 0; i < rule.style.length; i += 1) {
      const name = rule.style[i];
      if (name.startsWith('--')) {
        const value = rule.style.getPropertyValue(name).trim();
        if (value) map.set(name, value);
      }
    }
  }

  function loadTokenMaps() {
    for (const sheet of Array.from(document.styleSheets)) {
      let rules;
      try { rules = sheet.cssRules; } catch (error) { continue; }
      for (const rule of Array.from(rules || [])) {
        if (!rule.selectorText) continue;
        const selector = rule.selectorText.trim();
        if (selector === ':root') addRuleTokens(rule, tokenMaps.night, false);
        else if (/:root(?:\[data-mode=['"]day['"]\]|\.dark)/.test(selector) || /\[data-mode=['"]day['"]\]/.test(selector)) addRuleTokens(rule, tokenMaps.day, true);
      }
    }
  }

  function resolveToken(name, theme, seen) {
    const depth = seen || 0;
    if (depth > 10) return 'var(' + name + ')';
    let raw = tokenMaps[theme].get(name) || tokenMaps.night.get(name) || '';
    if (!raw) {
      const computed = getComputedStyle(root).getPropertyValue(name).trim();
      raw = computed;
    }
    if (!raw) return 'var(' + name + ')';
    return raw.replace(/var\(\s*(--[a-z0-9-]+)(?:\s*,\s*([^)]*))?\)/g, (match, child, fallback) => {
      const value = resolveToken(child, theme, depth + 1);
      return value === 'var(' + child + ')' && fallback ? fallback.trim() : value;
    });
  }

  function tokenNamesFrom(text) {
    return Array.from(new Set(Array.from(text.matchAll(/var\(\s*(--[a-z0-9-]+)/g)).map((match) => match[1])));
  }

  function localTokenNames(css) {
    const found = new Set();
    // Component CSS declares its own local custom properties (--b-drop, --pct, --card-bg).
    // They are shipped by the CSS rule itself; never emit them as root tokens.
    for (const match of css.matchAll(/(--[a-z0-9-]+)\s*:/g)) found.add(match[1]);
    return found;
  }

  function collectTokenNames(text, theme, exclude) {
    const local = exclude || new Set();
    const found = new Set();
    const queue = tokenNamesFrom(text);
    while (queue.length) {
      const name = queue.shift();
      if (found.has(name) || local.has(name)) continue;
      found.add(name);
      const raw = tokenMaps[theme].get(name) || tokenMaps.night.get(name) || '';
      for (const child of tokenNamesFrom(raw)) if (!found.has(child)) queue.push(child);
    }
    return [...found].sort();
  }

  function tokenBlock(entry, names, theme) {
    const key = entry.key;
    const title = entry.title;
    const values = names.map((name) => '  ' + name + ': ' + resolveToken(name, theme) + ';').join('\n');
    return '/* Roomful · ' + title + ' · ' + theme + ' · tokens */\n[data-rf="' + key + '"]{\n' + values + '\n}';
  }

  function splitSelectors(text) {
    const parts = [];
    let depth = 0;
    let quote = 0;
    let start = 0;
    for (let i = 0; i < text.length; i += 1) {
      const ch = text[i];
      if (ch === '"' || ch === "'") quote = quote === ch ? 0 : (quote || ch);
      if (quote) continue;
      if (ch === '(') depth += 1;
      if (ch === ')') depth = Math.max(0, depth - 1);
      if (ch === ',' && depth === 0) { parts.push(text.slice(start, i)); start = i + 1; }
    }
    parts.push(text.slice(start));
    return parts.map((part) => part.trim()).filter(Boolean);
  }

  function classTokens(selector) {
    return Array.from(selector.matchAll(/\.(-?[_a-zA-Z]+[\w-]*)/g)).map((match) => match[1]);
  }

  function scopeSelector(selector, key) {
    const parts = splitSelectors(selector);
    const scoped = [];
    for (const part of parts) {
      if (/^(html|body|:root)/.test(part)) continue;
      if (part.includes('#')) continue;
      const classes = classTokens(part);
      if (!classes.length) continue;
      scoped.push('[data-rf="' + key + '"] ' + part);
    }
    return scoped.join(', ');
  }

  function cloneForCopy(source) {
    const clone = source.cloneNode(true);
    clone.querySelectorAll('[id]').forEach((el) => el.removeAttribute('id'));
    clone.querySelectorAll('[aria-controls],[aria-labelledby],[aria-describedby],[for]').forEach((el) => {
      el.removeAttribute('aria-controls');
      el.removeAttribute('aria-labelledby');
      el.removeAttribute('aria-describedby');
      el.removeAttribute('for');
    });
    clone.querySelectorAll('[tabindex]').forEach((el) => {
      if (el.getAttribute('role') !== 'tab') el.removeAttribute('tabindex');
    });
    return clone;
  }

  function collectClasses(el) {
    const set = new Set();
    const visit = (node) => {
      if (!node.classList) return;
      node.classList.forEach((name) => set.add(name));
      node.querySelectorAll('*').forEach((child) => child.classList.forEach((name) => set.add(name)));
    };
    visit(el);
    return set;
  }

  function cssFromSource(source, key) {
    const classes = collectClasses(source);
    const rules = [];
    const keyframes = new Map();
    const add = (text) => { if (text && !rules.includes(text)) rules.push(text); };
    const walk = (list) => {
      for (const rule of Array.from(list || [])) {
        if (!rule) continue;
        if (rule.type === 1 && rule.selectorText && rule.style) {
          const pieces = splitSelectors(rule.selectorText).filter((selector) => {
            const names = classTokens(selector);
            return names.length && names.some((name) => classes.has(name));
          });
          if (!pieces.length) continue;
          const scoped = pieces.map((selector) => scopeSelector(selector, key)).filter(Boolean);
          if (scoped.length) add(scoped.join(', ') + '{' + rule.style.cssText + '}');
        } else if (rule.type === 4 && rule.cssRules) {
          const inner = [];
          for (const child of Array.from(rule.cssRules)) {
            if (child.type !== 1 || !child.selectorText) continue;
            const pieces = splitSelectors(child.selectorText).filter((selector) => {
              const names = classTokens(selector);
              return names.length && names.some((name) => classes.has(name));
            });
            const scoped = pieces.map((selector) => scopeSelector(selector, key)).filter(Boolean);
            if (scoped.length) inner.push(scoped.join(', ') + '{' + child.style.cssText + '}');
          }
          if (inner.length) add('@media ' + (rule.conditionText || 'all') + '{' + inner.join('\n') + '}');
        } else if (rule.type === 7) {
          keyframes.set(rule.name, rule.cssText);
        } else if (rule.type === 12 && rule.cssRules) {
          const inner = [];
          for (const child of Array.from(rule.cssRules)) {
            if (child.type !== 1 || !child.selectorText) continue;
            const pieces = splitSelectors(child.selectorText).filter((selector) => {
              const names = classTokens(selector);
              return names.length && names.some((name) => classes.has(name));
            });
            const scoped = pieces.map((selector) => scopeSelector(selector, key)).filter(Boolean);
            if (scoped.length) inner.push(scoped.join(', ') + '{' + child.style.cssText + '}');
          }
          if (inner.length) add('@supports ' + (rule.conditionText || 'all') + '{' + inner.join('\n') + '}');
        }
      }
    };
    for (const sheet of Array.from(document.styleSheets)) {
      let list;
      try { list = sheet.cssRules; } catch (error) { continue; }
      walk(list);
    }
    const css = rules.join('\n').replace(/\s*!important/g, '');
    const frames = [];
    for (const [name, text] of keyframes) if (css.includes(name)) frames.push(text);
    return [
      '[data-rf]{font-family:var(--font-text, "DM Mono", monospace);color:var(--color-text-primary);font-size:var(--type-body-size);line-height:var(--type-body-leading)}',
      '[data-rf] *{box-sizing:border-box}',
      '[data-rf] button,[data-rf] input,[data-rf] select,[data-rf] label{font:inherit;color:inherit}',
      '[data-rf] button{border:0;background:none;padding:0;cursor:pointer}',
      '[data-rf] .rf-copy-stage{position:relative;padding:24px;background:var(--color-surface-sunken);overflow:visible}',
      css,
      frames.join('\n')
    ].filter(Boolean).join('\n');
  }

  function buildCode(entry) {
    const source = document.querySelector(entry.source);
    if (!source) return null;
    const theme = mode();
    const clone = cloneForCopy(source);
    const css = cssFromSource(source, entry.key);
    const names = collectTokenNames(css + clone.outerHTML, theme, localTokenNames(css));
    const tokens = tokenBlock(entry, names, theme);
    const html = clone.outerHTML;
    const script = entry.js ? '\n<script>\n' + entry.js + '\n</script>' : '';
    const state = entry.states.map((item) => '  - ' + item).join('\n');
    const behavior = entry.behavior.map((item) => '  - ' + item).join('\n');
    const aria = entry.aria.map((item) => '  - ' + item).join('\n');
    return [
      '<!-- Roomful · ' + entry.title + ' · ' + entry.variant + ' · v1 -->',
      '<div data-rf="' + entry.key + '" data-mode="' + theme + '">',
      '<style>',
      tokens,
      css,
      '</style>',
      '<div class="rf-copy-stage">',
      html,
      '</div>',
      script,
      '<!--',
      '  Behaviour:',
      behavior,
      '  States:',
      state,
      '  Aria:',
      aria,
      '-->',
      '</div>'
    ].filter(Boolean).join('\n');
  }

  function buildTokenPayload(card, entry) {
    const source = entry ? document.querySelector(entry.source) || card : card;
    const key = entry ? entry.key : card.id;
    const title = entry ? entry.title : (card.querySelector('h3') || {}).textContent || card.id;
    const theme = mode();
    let css = '';
    try { css = cssFromSource(source, key); } catch (error) { css = ''; }
    const names = entry
      ? collectTokenNames(css + source.outerHTML, theme, localTokenNames(css))
      : [...new Set([...tokenMaps[theme].keys(), ...tokenMaps.night.keys()])].sort();
    if (!names.length) return '/* Roomful · ' + title + ' · ' + theme + ' · no tokens */';
    return tokenBlock({key, title}, names, theme);
  }

  async function writeClipboard(text) {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(text);
        return true;
      }
    } catch (error) { /* fall through */ }
    const area = document.createElement('textarea');
    area.value = text;
    area.setAttribute('readonly', '');
    area.style.position = 'fixed';
    area.style.left = '-9999px';
    document.body.appendChild(area);
    area.select();
    let ok = false;
    try { ok = document.execCommand('copy'); } catch (error) { ok = false; }
    area.remove();
    return ok;
  }

  let toastTimer = 0;
  function toast(message) {
    let node = document.getElementById('copy-toast');
    if (!node) {
      node = document.createElement('div');
      node.id = 'copy-toast';
      node.setAttribute('role', 'status');
      node.setAttribute('aria-live', 'polite');
      document.body.appendChild(node);
    }
    node.textContent = message;
    node.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => node.classList.remove('is-visible'), 1800);
  }

  function installCopyUI() {
    loadTokenMaps();
    const style = document.createElement('style');
    style.id = 'copy-ui-style';
    style.textContent = `
.card-copy{display:flex;justify-content:flex-end;gap:4px;margin-top:auto;padding-top:8px;z-index:6}
.card-copy button{display:inline-flex;align-items:center;gap:4px;box-sizing:border-box;height:32px;padding:0 5px;border:var(--line-w1) solid var(--line-3);background:var(--color-surface-overlay);color:var(--color-text-primary);font-family:var(--font-mono);font-size:var(--type-micro);line-height:1;letter-spacing:.02em;cursor:copy;white-space:nowrap;transition:background-color var(--motion-feedback),color var(--motion-feedback),border-color var(--motion-feedback),translate var(--motion-feedback)}
.card-copy button:active{translate:0 1px}
.card-copy button.is-copied{border-color:var(--color-action-primary);color:var(--color-action-primary)}
.card-copy button.is-blocked{border-color:var(--color-feedback-danger,#c95b5b);color:var(--color-feedback-danger,#c95b5b)}
.card-copy button:hover{border-color:var(--color-action-primary);color:var(--color-action-primary)}
.card-copy button:focus-visible{outline:var(--focus-width) solid var(--focus-color);outline-offset:var(--space-focus-offset)}
.card-copy__icon{display:block;flex:0 0 16px;width:16px;height:16px;color:var(--color-text-secondary)}
.card-copy__icon svg{display:block;width:16px;height:16px}
.card-copy button:hover .card-copy__icon,.card-copy button.is-copied .card-copy__icon{color:var(--color-action-primary)}
#copy-toast{position:fixed;left:50%;bottom:24px;z-index:90;transform:translate(-50%,8px);padding:8px 12px;background:var(--color-surface-overlay);color:var(--color-text-primary);border:var(--line-w1) solid var(--line-3);font-family:var(--font-mono);font-size:var(--type-micro);line-height:16px;opacity:0;pointer-events:none;transition:opacity var(--motion-state),transform var(--motion-state)}
#copy-toast.is-visible{opacity:1;transform:translate(-50%,0)}
@media (max-width:719px){.card-copy{top:12px;right:12px}.card-copy button{height:28px;padding:0 6px}}
`;
    document.head.appendChild(style);

    document.querySelectorAll('.bento > article.card').forEach((card) => {
      if (!card.id || card.querySelector('.card-copy')) return;
      const entry = byCard.get(card.id);
      const bar = document.createElement('div');
      bar.className = 'card-copy';
      const copyIcon = typeof window.mhIcon === 'function' ? window.mhIcon('copy') : '';
      const copyButton = (mode,label) => '<button type="button" data-copy-mode="' + mode + '" aria-label="Copy ' + card.id + ' ' + mode + '" title="Copy ' + label.toLowerCase() + ' for ' + card.id + '"><span class="card-copy__icon" aria-hidden="true">' + copyIcon + '</span><span class="card-copy__label">' + label + '</span></button>';
      bar.innerHTML = copyButton('tokens','Tokens') + (entry ? copyButton('code','Code') : '');
      card.appendChild(bar);
      bar.addEventListener('click', async (event) => {
        const button = event.target.closest('button[data-copy-mode]');
        if (!button) return;
        event.preventDefault();
        event.stopPropagation();
        const target = byCard.get(card.id);
        const text = button.dataset.copyMode === 'code'
          ? (target ? buildCode(target) : null)
          : buildTokenPayload(card, target);
        if (!text) { toast('Copy unavailable'); return; }
        const ok = await writeClipboard(text);
        const label = button.dataset.label || button.querySelector('.card-copy__label').textContent;
        const labelEl = button.querySelector('.card-copy__label');
        const iconEl = button.querySelector('.card-copy__icon');
        const zh = document.documentElement.dataset.lang === 'zh';
        button.dataset.label = label;
        labelEl.textContent = ok ? (zh ? '已复制' : 'Copied') : (zh ? '复制失败' : 'Blocked');
        if (iconEl) iconEl.innerHTML = window.mhIcon ? window.mhIcon(ok ? 'check' : 'close') : '';
        button.classList.toggle('is-copied', ok);
        button.classList.toggle('is-blocked', !ok);
        clearTimeout(button._copyTimer);
        button._copyTimer = setTimeout(() => {
          labelEl.textContent = label;
          if (iconEl) iconEl.innerHTML = window.mhIcon ? window.mhIcon('copy') : '';
          button.classList.remove('is-copied', 'is-blocked');
        }, ok ? 1200 : 1600);
        toast(ok
          ? (button.dataset.copyMode === 'code'
            ? (zh ? '代码已复制' : 'Code copied')
            : (zh ? 'Token 已复制' : 'Tokens copied'))
          : (zh ? '复制失败' : 'Copy blocked'));
      });
    });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', installCopyUI, {once:true});
  else installCopyUI();

  window.ROOMFUL_COPY = {schema:'roomful.copy-manifest', version:1, source:'storybook-ui.html', components:COMPONENTS};
})();
