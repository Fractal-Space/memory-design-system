/* Roomful · pill tab（L3）行为层。与 components.css 的 .pillbar 段配对，
   storybook-ui.html 与 preview/* 都只引用这一份，不各写一份。
   选中块是共享滑块：量出当前项框，位移 + 改宽，过渡在 CSS 里。

   两条硬约束（2026-11-29 修）：
   1. 量到 0 就是没布局（卡片被隐藏、demo 还在抽屉外），此时不许加 is-ready。
      is-ready 会把选中项自己的底色让给滑块，滑块是 0 宽的话选中项就整块消失，
      读成“少了一项”。宁可先留着项自己的实心块。
   2. 宿主随时会改动节点：故事书的预览抽屉把 demo 搬到右栏、卡片展开/折叠、
      章节切换。靠 ResizeObserver 在尺寸真的变了之后重放一次。 */
(function(){
  const lists=[...document.querySelectorAll('.pillbar')];
  lists.forEach(list=>{
    const items=[...list.querySelectorAll('.pillbar__item')].filter(item=>!item.disabled);
    const thumb=list.querySelector('.pillbar__thumb');
    const move=()=>{
      const sel=list.querySelector('.pillbar__item[aria-selected="true"]');
      if(!thumb||!sel)return false;
      const lr=list.getBoundingClientRect(),r=sel.getBoundingClientRect();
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
    move();
    if('ResizeObserver' in window)new ResizeObserver(()=>move()).observe(list);
    window.addEventListener('resize',move);
    window.addEventListener('load',move);
  });
  if(document.fonts&&document.fonts.ready)document.fonts.ready.then(()=>lists.forEach(l=>l._moveThumb&&l._moveThumb()));
})();
