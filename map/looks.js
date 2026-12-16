/* Two ways to draw the same map. Each look paints the sea, land, borders and towns, then its own pins and labels.
   c = {g,T,W,H,l,land,regs,towns,lakes,P,ctry}. world(c,fn) draws in map space; pattern fills stay screen-sized. */
window.LOOKS=(()=>{
const mk=(w,h,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);return c};
const rnd=s=>()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const memo={},once=(k,f)=>memo[k]??=f();
const world=(c,f)=>{const {g,T}=c;g.save();g.translate(T.x,T.y);g.scale(T.k,T.k);g.lineJoin='round';f(g,1/T.k);g.restore()};
/* A tile that keeps its size on screen; z = tile pixels per screen pixel */
const pat=(c,k,f,z=2,inWorld=true)=>{const p=c.g.createPattern(once(k,f),'repeat'),s=1/z/(inWorld?c.T.k:1);p.setTransform(new DOMMatrix().scale(s));return p};
const sea=(c,f)=>{const {g,W,H}=c;g.fillStyle=f;g.fillRect(0,0,W,H)};
const seaPat=(c,k,f,z)=>{const p=c.g.createPattern(once(k,f),'repeat'),s=1/(z||2);p.setTransform(new DOMMatrix().translate(c.T.x,c.T.y).scale(s));sea(c,p)};
const fill=(c,cols)=>world(c,g=>{for(const q of c.land){g.fillStyle=cols[q.c%cols.length];g.fill(q.p)}});
const flat=(c,f,dx=0,dy=0)=>{const {g}=c;g.save();g.translate(dx,dy);world(c,g=>{g.fillStyle=f;g.fill(c.P)});g.restore()};
const line=(c,s,w,o={})=>{const {g}=c;g.save();g.translate(o.x||0,o.y||0);world(c,(g,u)=>{g.strokeStyle=s;g.lineWidth=w*u;if(o.dash)g.setLineDash(o.dash.map(v=>v*u));if(o.cap)g.lineCap=o.cap;g.stroke(o.p||c.P)});g.restore()};
const regs=(c,s,w,o={})=>{if(c.l)world(c,(g,u)=>{g.strokeStyle=s;g.lineWidth=w*u;if(o.dash)g.setLineDash(o.dash.map(v=>v*u));for(const q of c.regs){if(o.tint&&q.c){g.fillStyle=typeof o.tint==='string'?o.tint:o.tint[q.c%o.tint.length];g.globalAlpha=o.a?o.a*q.c:1;g.fill(q.p);g.globalAlpha=1}g.stroke(q.p)}})};
const lakes=(c,f)=>{if(c.lakes)world(c,(g,u)=>{g.fillStyle=typeof f==='function'?f(g,u):f;g.fill(c.lakes)})};
const towns=(c,f,s,w=1.4,o={})=>{if(c.l===2)world(c,(g,u)=>{g.lineWidth=w*u;if(o.dash)g.setLineDash(o.dash.map(v=>v*u));for(const q of c.towns)if(q.u){if(f){g.fillStyle=typeof f==='function'?f(q):f;g.fill(q.p)}g.strokeStyle=s;g.stroke(q.p)}})};
const grain=(a,n=256,seed=3)=>()=>mk(n,n,(g)=>{const r=rnd(seed),d=g.createImageData(n,n);for(let i=0;i<d.data.length;i+=4){const v=r()*255;d.data[i]=d.data[i+1]=d.data[i+2]=v;d.data[i+3]=a*255*r()}g.putImageData(d,0,0)});
/* Soft seamless colour clouds */
const clouds=(cols,n=512,k=26,seed=5,size=.34)=>()=>mk(n,n,g=>{const r=rnd(seed);g.fillStyle=cols[0];g.fillRect(0,0,n,n);for(let i=0;i<k;i++){const x=r()*n,y=r()*n,R=n*(size*.6+r()*size*.7),col=cols[i%cols.length];for(const a of[-n,0,n])for(const b of[-n,0,n]){const q=g.createRadialGradient(x+a,y+b,0,x+a,y+b,R);q.addColorStop(0,col);q.addColorStop(1,col.slice(0,7)+'00');g.fillStyle=q;g.fillRect(0,0,n,n)}}});
const dots=(r,gap,col,bg)=>()=>mk(gap*2,gap*2,g=>{if(bg){g.fillStyle=bg;g.fillRect(0,0,gap*2,gap*2)}g.fillStyle=col;for(const [x,y] of[[.5,.5],[1.5,1.5]]){g.beginPath();g.arc(x*gap,y*gap,r,0,7);g.fill()}});
const grid=(c,gap,col,w=1)=>{const {g,T,W,H}=c;g.strokeStyle=col;g.lineWidth=w;g.beginPath();for(let x=((T.x%gap)+gap)%gap;x<W;x+=gap){g.moveTo(x,0);g.lineTo(x,H)}for(let y=((T.y%gap)+gap)%gap;y<H;y+=gap){g.moveTo(0,y);g.lineTo(W,y)}g.stroke()};
const photo={};const pic=(c,f)=>{if(photo[f]===undefined){photo[f]=null;const i=new Image();i.onload=()=>{photo[f]=i;c.redo()};i.onerror=()=>{photo[f]=0};i.src=f}if(photo[f])world(c,g=>{g.imageSmoothingQuality='high';const i=photo[f],n=i.naturalWidth;for(const x of[-1000,0,1000]){g.fillStyle='#0a1c46';g.fillRect(x,-400,1001,401);g.fillStyle='#eceff3';g.fillRect(x,999,1001,401);g.drawImage(i,x,0,1000.5,1000)}})};
let contour=null;const contours=c=>{if(contour)return contour;if(!contours.on){contours.on=1;FM.get('contours.json').then(a=>{contour=a.map(p=>new Path2D(p));c.redo()}).catch(()=>{})}return []};
/* Pins */
const disc=(g,x,y,r)=>{g.beginPath();g.arc(x,y,r,0,7)};
const drop=(g,x,y,r,col='rgba(15,40,65,.2)',dy=4)=>{g.fillStyle=col;disc(g,x,y+dy,r+1);g.fill()};
const plain=(f,s,w=2.5,sh)=>(g,x,y,r)=>{if(sh!==0)drop(g,x,y,r,sh||'rgba(10,20,40,.28)');g.fillStyle=f;g.strokeStyle=s;g.lineWidth=r>9?w:Math.min(w,2);disc(g,x,y,r);g.fill();g.stroke()};
const JK="'Plus Jakarta Sans',sans-serif";
const L=[];const add=(name,say,o)=>L.push(Object.assign({name,say,font:JK,ink:'#12202c',halo:'rgba(255,255,255,.92)',quiet:'#48606f',num:'#fff',me:'#12202c',ring:'224,38,29',bg:'#5fb8ea'},o));
const DARK={ink:'#fff',halo:'rgba(6,12,28,.85)',quiet:'#c3cede',me:'#fff',meNum:'#12202c'};

add('Road Atlas','The one you have now: bright, friendly, easy to read.',{base(c){sea(c,this.bg);line(c,'rgba(255,255,255,.35)',7);fill(c,['#ffe066','#ffb8d4','#a6e07c','#ffc67d','#c8b2f7']);regs(c,'rgba(255,255,255,.95)',1.2,{tint:'#fff',a:.13});lakes(c,this.bg);line(c,'#41607a',c.l?1.6:.8);towns(c,'rgba(255,255,255,.62)','rgba(18,32,44,.8)')},pin(g,x,y,r,me){plain(me?'#12202c':'#e0261d','#fff')(g,x,y,r)}});
add('Real Earth','The actual planet, from NASA satellite photos.',{...DARK,bg:'#0b1a3a',base(c){sea(c,'#0a1838');pic(c,'earth.jpg');if(c.l===2)world(c,g=>{g.fillStyle='rgba(88,112,70,.35)';g.fill(c.P)});if(c.l)lakes(c,'#12305e');regs(c,'rgba(255,255,255,.55)',1);line(c,'rgba(255,255,255,.6)',c.l?1.5:.7);towns(c,'rgba(255,255,255,.26)','rgba(255,255,255,.95)',1.6)},pin(g,x,y,r,me){plain(me?'#fff':'#e0261d',me?'#e0261d':'#fff',2.5,'rgba(0,0,0,.4)')(g,x,y,r)}});
return L})();
