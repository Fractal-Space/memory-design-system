/* Closer drawing of the room rabbit for the item card.
   Indexed palette, nearest neighbor. Not a scale-up of the 13×8 floor sprite. */
function paintRabbitPortrait(canvas, token){
  const ctx=canvas.getContext('2d');
  const W=canvas.width,H=canvas.height;
  const pal=ch=>token('--palette-'+ch);
  const cell=new Array(W*H).fill('n');
  const set=(x,y,c)=>{if(x>=0&&x<W&&y>=0&&y<H)cell[y*W+x]=c};
  const get=(x,y)=>(x>=0&&x<W&&y>=0&&y<H)?cell[y*W+x]:'n';
  const fill=(x,y,w,h,c)=>{for(let j=0;j<h;j++)for(let i=0;i<w;i++)set(x+i,y+j,c)};
  const clear=(x,y)=>set(x,y,y>=72?'k':'n');
  const cut=(x,y,w,h)=>{for(let j=0;j<h;j++)for(let i=0;i<w;i++)clear(x+i,y+j)};
  const shade=(x,y,w,h)=>{for(let j=0;j<h;j++)for(let i=0;i<w;i++)if(get(x+i,y+j)==='W')set(x+i,y+j,'w')};

  fill(0,72,W,H-72,'k');
  fill(18,74,92,12,'p');
  fill(18,74,92,1,'A');fill(18,85,92,1,'A');
  fill(18,74,1,12,'A');fill(109,74,1,12,'A');

  const x0=36,y0=2;
  function ear(x){
    fill(x,y0,12,34,'W');
    cut(x,y0,3,1);cut(x+9,y0,3,1);
    cut(x,y0+1,2,1);cut(x+10,y0+1,2,1);
    cut(x,y0+2,1,1);cut(x+11,y0+2,1,1);
    fill(x+3,y0+5,6,22,'P');
    fill(x+3,y0+5,2,22,'p');
    shade(x,y0,2,32);
  }
  ear(x0+6);
  ear(x0+38);

  fill(x0,y0+28,56,26,'W');
  cut(x0,y0+28,5,1);cut(x0+51,y0+28,5,1);
  cut(x0,y0+29,3,1);cut(x0+53,y0+29,3,1);
  cut(x0,y0+30,2,1);cut(x0+54,y0+30,2,1);
  cut(x0,y0+31,1,1);cut(x0+55,y0+31,1,1);
  shade(x0,y0+28,6,26);

  function eye(x,y){
    fill(x,y,8,8,'k');
    cut(x,y,2,1);cut(x+6,y,2,1);
    cut(x,y+1,1,1);cut(x+7,y+1,1,1);
    cut(x,y+7,2,1);cut(x+6,y+7,2,1);
    cut(x,y+6,1,1);cut(x+7,y+6,1,1);
    set(x+2,y+2,'Y');set(x+3,y+2,'Y');set(x+2,y+3,'Y');
  }
  eye(x0+10,y0+36);
  eye(x0+36,y0+36);

  fill(x0+24,y0+47,8,5,'P');
  cut(x0+24,y0+47,1,1);cut(x0+31,y0+47,1,1);
  set(x0+25,y0+49,'p');set(x0+26,y0+49,'p');
  set(x0+29,y0+49,'p');set(x0+30,y0+49,'p');
  set(x0+27,y0+53,'p');set(x0+28,y0+53,'p');
  set(x0+25,y0+54,'w');set(x0+26,y0+54,'w');
  set(x0+29,y0+54,'w');set(x0+30,y0+54,'w');
  fill(x0+12,y0+48,3,2,'P');
  fill(x0+41,y0+48,3,2,'P');
  for(let i=0;i<8;i++){
    set(x0-1-i,y0+46,'S');
    set(x0-1-i,y0+49,'S');
    set(x0-2-i,y0+52,'S');
    set(x0+56+i,y0+46,'S');
    set(x0+56+i,y0+49,'S');
    set(x0+57+i,y0+52,'S');
  }

  fill(x0+6,y0+50,44,20,'W');
  shade(x0+6,y0+50,7,20);
  fill(x0+46,y0+54,10,8,'W');
  cut(x0+46,y0+54,2,1);cut(x0+54,y0+54,2,1);
  cut(x0+46,y0+61,2,1);cut(x0+54,y0+61,2,1);
  shade(x0+46,y0+54,2,8);

  function paw(x,y){
    fill(x,y,12,9,'W');
    cut(x,y+8,2,1);cut(x+10,y+8,2,1);
    shade(x,y,2,8);
    set(x+3,y+6,'P');set(x+4,y+6,'P');
    set(x+7,y+6,'P');set(x+8,y+6,'P');
    set(x+5,y+7,'p');set(x+6,y+7,'p');
  }
  paw(x0+10,y0+64);
  paw(x0+32,y0+64);

  function foot(x,y){
    fill(x,y,14,7,'W');
    cut(x,y+6,2,1);cut(x+12,y+6,2,1);
    shade(x,y,2,6);
    set(x+3,y+4,'P');set(x+6,y+4,'P');set(x+9,y+4,'P');
  }
  foot(x0+8,y0+72);
  foot(x0+32,y0+72);

  for(let y=0;y<H;y++)for(let x=0;x<W;x++){
    ctx.fillStyle=pal(cell[y*W+x]);
    ctx.fillRect(x,y,1,1);
  }

}
