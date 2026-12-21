/* Roomful · pill tab（L3）行为层。与 components.css 的 .pillbar 段配对，
   storybook-ui.html 与 preview/* 都只引用这一份，不各写一份。
   选中块是共享滑块：量出当前项框，位移 + 改宽，过渡在 CSS 里。

   两条硬约束（2026-11-29 修）：
   1. 量到 0 就是没布局（卡片被隐藏、demo 还在抽屉外），此时不许加 is-ready。
      is-ready 会把选中项自己的底色让给滑块，滑块是 0 宽的话选中项就整块消失，
      读成“少了一项”。宁可先留着项自己的实心块。
   2. 宿主随时会改动节点：故事书的预览抽屉把 demo 搬到右栏、卡片展开/折叠、
      章节切换。靠 ResizeObserver 在尺寸真的变了之后重放一次。

   R185/DS-03：结构（DOM + aria + tabindex 轮转 + 键盘 + 滑块）收进本文件的
   pillTab.build()，页面不再用 innerHTML 拼 .pillbar。build 返回
   { root, tablist, items, thumb, addButton, destroy }。 */
(function(){
  const bound=new WeakSet();

  /* 一条 .pillbar 接线：滑块跟随 + 点选 + 键盘。幂等——同一条只接一次。 */
  function init(list){
    if(bound.has(list))return list;
    bound.add(list);
    const items=[...list.querySelectorAll('.pillbar__item')].filter(item=>!item.disabled);
    const thumb=list.querySelector('.pillbar__thumb');
    const move=()=>{
      const sel=list.querySelector('.pillbar__item[aria-selected="true"]');
      if(!thumb||!sel)return false;
      /* 基准取 thumb 的 offsetParent（.pillbar__scroll），不是 list：thumb 住在滚动内容里，
         用 list 的 rect 会多算轨的 padding，滚动后还会错位。 */
      const lr=(thumb.offsetParent||list).getBoundingClientRect(),r=sel.getBoundingClientRect();
      if(!r.width||!r.height)return false;
      thumb.style.width=r.width+'px';
      thumb.style.height=r.height+'px';
      thumb.style.transform='translate('+(r.left-lr.left)+'px,'+(r.top-lr.top)+'px)';
      if(!list.classList.contains('is-ready'))requestAnimationFrame(()=>list.classList.add('is-ready'));
      return true;
    };
    const select=(index,focus)=>{
      items.forEach((item,i)=>{
        item.tabIndex=i===index?0:-1;
        item.setAttribute('aria-selected',String(i===index));
      });
      move();
      if(focus){items[index].focus();items[index].scrollIntoView({block:'nearest',inline:'nearest'});}
    };
    items.forEach((item,i)=>{
      item.addEventListener('click',()=>select(i,false));
      item.addEventListener('keydown',event=>{
        let next=null;
        if(event.key==='ArrowLeft')next=(i-1+items.length)%items.length;
        else if(event.key==='ArrowRight')next=(i+1)%items.length;
        else if(event.key==='Home')next=0;
        else if(event.key==='End')next=items.length-1;
        else if(event.key===' '||event.key==='Enter'){
          if(!item.disabled){event.preventDefault();select(i,true)}
          return;
        }
        if(next===null)return;
        event.preventDefault();
        select(next,true);
      });
    });
    /* 宿主（故事书预览、外部页面）可以手动重放：预览把节点搬进右栏后调一次。 */
    list._moveThumb=move;
    list._select=select;
    move();
    if('ResizeObserver' in window&&!list._pillObserver){
      list._pillObserver=new ResizeObserver(()=>move());
      list._pillObserver.observe(list);
    }
    window.addEventListener('resize',move);
    window.addEventListener('load',move);
    return list;
  }

  /* 结构 + 行为一次成形。opts：
       items:[{icon,label,ariaLabel,selected,disabled,count,labelHtml,className}]
       size:'sm'|'md'  tone  variant:'pill'|'line'|'bar'  ariaLabel
       iconOnly:true  只留图标（文字退到 aria-label）
       addButton:{label,pressed,icon,parent,iconClass}
       renderIcon(name)->html 字符串（不传则留 data-icon 交给页面补） */
  function build(host,opts){
    opts=opts||{};
    const root=document.createElement('div');
    root.className='pillbar';
    if(opts.iconOnly)root.classList.add('pillbar--icon-only');
    if(opts.size)root.dataset.size=opts.size;
    if(opts.tone)root.dataset.tone=opts.tone;
    if(opts.variant)root.dataset.variant=opts.variant;
    root.setAttribute('role','tablist');
    if(opts.ariaLabel)root.setAttribute('aria-label',opts.ariaLabel);

    const scroll=document.createElement('div');
    scroll.className='pillbar__scroll';
    const thumb=document.createElement('span');
    thumb.className='pillbar__thumb';
    thumb.setAttribute('aria-hidden','true');
    scroll.appendChild(thumb);

    const renderIcon=opts.renderIcon||null;
    const items=(opts.items||[]).map(item=>{
      const btn=document.createElement('button');
      btn.setAttribute('type','button');
      btn.className='pillbar__item';
      if(item.className)btn.className+=' '+item.className;
      btn.setAttribute('role','tab');
      const selected=!!item.selected;
      btn.setAttribute('aria-selected',String(selected));
      btn.tabIndex=selected?0:-1;
      if(item.disabled){btn.setAttribute('aria-disabled','true');btn.disabled=true}
      if(opts.iconOnly&&item.ariaLabel)btn.setAttribute('aria-label',item.ariaLabel);
      if(item.icon){
        const icon=document.createElement('span');
        icon.className='pillbar__icon'+(opts.iconClass?' '+opts.iconClass:'');
        if(renderIcon)icon.innerHTML=renderIcon(item.icon);
        else icon.dataset.icon=item.icon;
        btn.appendChild(icon);
      }
      if(!opts.iconOnly&&item.label!=null){
        const label=document.createElement('span');
        label.className='pillbar__label';
        if(item.labelHtml)label.innerHTML=item.labelHtml;
        else label.textContent=item.label;
        btn.appendChild(label);
      }
      if(item.count!=null){
        const count=document.createElement('span');
        count.className='pillbar__count';
        count.textContent=item.count;
        btn.appendChild(count);
      }
      scroll.appendChild(btn);
      return btn;
    });
    root.appendChild(scroll);
    host.appendChild(root);

    let addButton=null;
    if(opts.addButton){
      addButton=document.createElement('button');
      addButton.setAttribute('type','button');
      addButton.className='tab-add'+(opts.addButton.pressed?' is-pressed':'');
      addButton.setAttribute('aria-label',opts.addButton.label||'Add');
      const glyph=document.createElement('span');
      glyph.className=opts.addButton.iconClass||'glyph';
      if(renderIcon&&opts.addButton.icon)glyph.innerHTML=renderIcon(opts.addButton.icon);
      addButton.appendChild(glyph);
      (opts.addButton.parent||host).appendChild(addButton);
    }

    init(root);
    /* build 常在宿主还没插进文档时被调用（demo 先造后挂），那一刻量不到框、
       也就拿不到 is-ready。挂载后连放两帧重放，ResizeObserver 再补一次。 */
    const replay=()=>{if(root.isConnected&&root._moveThumb)root._moveThumb()};
    requestAnimationFrame(replay);requestAnimationFrame(replay);
    return {
      root, tablist:root, items, thumb, addButton,
      select(i,focus){if(root._select)root._select(i,focus)},
      move(){if(root._moveThumb)root._moveThumb()},
      destroy(){
        if(root._pillObserver)root._pillObserver.disconnect();
        root.remove();
        if(addButton)addButton.remove();
      }
    };
  }

  /* 提前加载时（脚本在 head）静态条目还没解析出来，等 DOM 就绪再扫一遍。 */
  function boot(){
    document.querySelectorAll('.pillbar').forEach(init);
    if(document.fonts&&document.fonts.ready)document.fonts.ready.then(()=>document.querySelectorAll('.pillbar').forEach(l=>l._moveThumb&&l._moveThumb()));
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot);
  else boot();

  window.pillTab={build,init};
})();
