/* contheartist.com/link : CON THE ARTIST's own link page.
   Links and bio come from his private dashboard's sheet; the copy below shows instantly and is the fallback.
   Counting: page views and taps, never names. No visitor id is kept, and nothing is stored or looked up by city for UK/Europe. */
(()=>{
const me=document.currentScript,BASE=me.src.replace(/link\.js.*$/,''),API=me.dataset.api||'https://script.google.com/macros/s/AKfycby1JabmpQWp-V91oS3O0Tdfp-YcmpNP5_u9MYFotR_h91Ma_wjYZ3zmK8Pj4JeWI9J9/exec';
const FALL={"settings": {"name": "CON THE ARTIST", "bio": "💿 debut album out now · 🎸 acoustic version coming soon"}, "links": [{"id": "album", "title": "THIS IS A BREAKUP ALBUM", "url": "https://lnk.to/BREAKUPALBUM", "image": "album.jpg", "style": "big"}, {"id": "acoustic", "title": "PRE-SAVE ACOUSTIC EP", "url": "https://lnk.to/acousticbreakup", "image": "acoustic.jpg", "style": "row"}, {"id": "map", "title": "📍 Where should I tour next?", "url": "https://www.contheartist.com/map", "image": "map.jpg", "style": "row"}, {"id": "friends", "title": "💬 Get closer: join CON & FRIENDS", "url": "https://www.instagram.com/channel/AbZ1HrQCHca3BIph/", "image": "friends.jpg", "style": "row"}, {"id": "arcade", "title": "🕹️ ARCADE", "url": "https://www.contheartist.com/playground", "image": "arcade.jpg", "style": "row"}, {"id": "fanwall", "title": "📸 Post to fan wall", "url": "https://www.contheartist.com/fan-wall", "image": "fanwall.jpg", "style": "row"}, {"id": "shirt", "title": "THIS IS A BREAKUP ALBUM SHIRT", "url": "https://www.contheartist.com/merch", "image": "shirt.jpg", "style": "row"}, {"id": "tour", "title": "🎟️ See me live: spring tour tickets", "url": "https://www.contheartist.com/tour", "image": "tour.jpg", "style": "big"}, {"id": "website", "title": "WEBSITE", "url": "https://www.contheartist.com", "image": "", "style": "row"}, {"id": "message", "title": "Message me!", "url": "https://ig.me/m/contheartist", "image": "message.jpg", "style": "row"}, {"id": "innercircle", "title": "Join the Inner Circle", "url": "https://www.contheartist.com/innercircle", "image": "", "style": "row"}, {"id": "shop-shirt", "title": "THIS IS A BREAKUP ALBUM SHIRT", "url": "https://www.contheartist.com/merch", "image": "shirt.jpg", "style": "shop big"}, {"id": "shop-all", "title": "See full shop", "url": "https://www.contheartist.com/merch", "image": "", "style": "shop row"}]};
const SOC=[['spotify','Spotify','https://open.spotify.com/artist/7LVgykYWodtSi56b9cf9nz','M12 0a12 12 0 1 0 0 24 12 12 0 0 0 0-24zm5.5 17.3a.75.75 0 0 1-1 .25c-2.8-1.7-6.4-2.1-10.6-1.150a.75.75 0 1 1-.33-1.460c4.6-1.050 8.5-.6 11.7 1.330.36.22.47.69.25 1.030zm1.470-3.270a.94.94 0 0 1-1.290.31c-3.2-2-8.2-2.550-12-1.4a.94.94 0 1 1-.54-1.790c4.4-1.330 9.8-.69 13.5 1.6.44.26.58.84.31 1.280zm.13-3.4C15.2 8.3 8.8 8.1 5.1 9.2a1.120 1.120 0 1 1-.65-2.150c4.250-1.290 11.3-1.040 15.7 1.590a1.120 1.120 0 1 1-1.150 1.930z'],
['apple','Apple Music','https://music.apple.com/ca/artist/con-the-artist/1663559600','M5.5 0h13A5.5 5.5 0 0 1 24 5.5v13a5.5 5.5 0 0 1-5.5 5.5h-13A5.5 5.5 0 0 1 0 18.5v-13A5.5 5.5 0 0 1 5.5 0zm11.9 4.3-7.6 1.550c-.5.1-.8.45-.8.95v8.050c0 .3-.2.5-.5.560l-1.3.27c-1.3.27-2 1.070-2 2.020 0 1.1.9 1.9 2.1 1.750 1.7-.2 2.9-1.450 2.9-3.2V9.9l6.3-1.280v4.650c0 .3-.2.5-.5.560l-1.3.27c-1.3.27-2 1.070-2 2.020 0 1.1.9 1.9 2.1 1.750 1.7-.2 2.9-1.450 2.9-3.2V5c0-.5-.3-.8-.8-.7z'],
['youtube','YouTube','https://www.youtube.com/channel/UC5OUpQWPjQ5015SP-Y4SYtg','M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2C0 8.1 0 12 0 12s0 3.9.5 5.8a3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1c.5-1.9.5-5.8.5-5.8s0-3.9-.5-5.8zM9.6 15.6V8.4l6.3 3.6-6.3 3.6z'],
['instagram','Instagram','https://instagram.com/contheartist','M7 0h10a7 7 0 0 1 7 7v10a7 7 0 0 1-7 7H7a7 7 0 0 1-7-7V7a7 7 0 0 1 7-7zm0 2.3A4.7 4.7 0 0 0 2.3 7v10A4.7 4.7 0 0 0 7 21.7h10a4.7 4.7 0 0 0 4.7-4.7V7A4.7 4.7 0 0 0 17 2.3H7zm5 3.550a6.150 6.150 0 1 1 0 12.3 6.150 6.150 0 0 1 0-12.3zm0 2.3a3.850 3.850 0 1 0 0 7.7 3.850 3.850 0 0 0 0-7.7zm6.4-4a1.440 1.440 0 1 1 0 2.880 1.440 1.440 0 0 1 0-2.880z'],
['tiktok','TikTok','https://tiktok.com/@itscontheartist','M16.6 0h-4.1v16.4a3.450 3.450 0 1 1-3.450-3.450c.35 0 .7.050 1 .15V8.9a7.6 7.6 0 1 0 6.550 7.5V8.1a9.6 9.6 0 0 0 5.6 1.8V5.8A5.7 5.7 0 0 1 16.6 0z'],
['facebook','Facebook','https://www.facebook.com/itscontheartist','M24 12a12 12 0 1 0-13.9 11.850v-8.4H7.1V12h3V9.350c0-3 1.8-4.670 4.530-4.670 1.310 0 2.690.24 2.690.24v2.950h-1.520c-1.490 0-1.950.93-1.950 1.870V12h3.330l-.53 3.470h-2.8v8.4A12 12 0 0 0 24 12z'],
['soundcloud','SoundCloud','https://www.soundcloud.com/contheartistofficial','M0 14.5c0-.9.4-1.7 1-2.2v4.9a2.9 2.9 0 0 1-1-2.7zm2-2.7h1v6H2zm2-2h1v8H4zm2 .6h1v7.4H6zm2-3h1v10.4H8zm2-1.6h1v12h-1zm2-.9a6 6 0 0 1 7.7 5.1 3.950 3.950 0 1 1 .55 7.8H12z']];
const Q=new URLSearchParams(location.search),tz=(()=>{try{return Intl.DateTimeFormat().resolvedOptions().timeZone||''}catch(e){return ''}})();
/* Europe, UK included, plus unknown: no storage, no city lookup */
const strict=!tz||/^(Europe\/|Atlantic\/(Canary|Madeira|Azores|Reykjavik|Faroe)|Arctic\/|Africa\/Ceuta|Asia\/Nicosia|Asia\/Famagusta|UTC|Etc)/.test(tz);
const TZC={'Europe/London':'GB','Europe/Belfast':'GB','Europe/Dublin':'IE','Europe/Paris':'FR','Europe/Berlin':'DE','Europe/Amsterdam':'NL','Europe/Brussels':'BE','Europe/Madrid':'ES','Europe/Rome':'IT','Europe/Lisbon':'PT','Europe/Stockholm':'SE','Europe/Oslo':'NO','Europe/Copenhagen':'DK','Europe/Helsinki':'FI','Europe/Vienna':'AT','Europe/Zurich':'CH','Europe/Warsaw':'PL','Europe/Prague':'CZ','Europe/Budapest':'HU','Europe/Athens':'GR','Europe/Bucharest':'RO','Europe/Istanbul':'TR'};
const ls={get(k){try{return localStorage.getItem(k)}catch(e){return null}},set(k,v){try{localStorage.setItem(k,v)}catch(e){}}};
/* His own visits: opening /link?me=1 once keeps that phone or computer out of the numbers */
if(Q.get('me')==='1')ls.set('cta-link-me','1');if(Q.get('me')==='0')ls.set('cta-link-me','0');
const mine=ls.get('cta-link-me')==='1'||navigator.webdriver||window!==window.top||/squarespace\.com$/.test(location.hostname);
const clean=(v,n)=>(v||'').toLowerCase().replace(/[^a-z0-9-]/g,'').slice(0,n);
const SRC={ig:'instagram',tt:'tiktok',fb:'facebook',yt:'youtube'};
const source=(()=>{let s=clean(Q.get('s')||Q.get('utm_source'),24);if(s)return SRC[s]||s;
 const u=navigator.userAgent,r=document.referrer;
 if(/Instagram/i.test(u))return 'instagram';if(/musical_ly|BytedanceWebview|TikTok|trill/i.test(u))return 'tiktok';if(/FBAN|FBAV|FB_IAB/i.test(u))return 'facebook';
 let h='';try{h=new URL(r).hostname.replace(/^(www|m|l|lm|out)\./,'')}catch(e){}
 if(!h)return 'direct';
 for(const [k,v] of [['instagram','instagram'],['threads','threads'],['tiktok','tiktok'],['facebook','facebook'],['youtube','youtube'],['youtu.be','youtube'],['google','google'],['bing','bing'],['duckduckgo','duckduckgo'],['spotify','spotify'],['t.co','x'],['twitter','x'],['x.com','x'],['reddit','reddit'],['linktr.ee','linktree'],['contheartist','website']])if(h===k||h.includes(k)&&k.length>4)return v;
 return h.slice(0,40)})();
const content=clean(Q.get('c')||Q.get('utm_content')||Q.get('utm_campaign'),60);
const ua=navigator.userAgent,device=/iPad|Tablet/i.test(ua)?'tablet':/iPhone|iPod/i.test(ua)?'iphone':/Android/i.test(ua)?'android':'computer';
const visit=Math.random().toString(36).slice(2,10);let back='';if(!strict){back=ls.get('cta-link-seen')?'returning':'new';ls.set('cta-link-seen','1')}
let place={country:TZC[tz]||'',region:'',city:''};
const send=(type,link)=>{if(mine||!API)return;const b=JSON.stringify({type,link:link||'',visit,source,content,device,back,...place});
 try{if(navigator.sendBeacon&&navigator.sendBeacon(API,b))return}catch(e){}
 try{fetch(API,{method:'POST',body:b,mode:'no-cors',keepalive:true})}catch(e){}};
const located=strict||mine?Promise.resolve():Promise.race([fetch('https://get.geojs.io/v1/ip/geo.json').then(r=>r.json()).then(j=>{place={country:j.country_code||'',region:j.region||'',city:j.city||''}}).catch(()=>{}),new Promise(z=>setTimeout(z,1500))]);
let viewed=false;const view=()=>{if(!viewed){viewed=true;send('view')}};located.then(view);

const css=`#cta-link{position:fixed;inset:0;z-index:2147483000;overflow-y:auto;-webkit-overflow-scrolling:touch;background:#95cfff;color:#090d16;font:400 16px/1 Belanosima,"Trebuchet MS",sans-serif;text-align:center;-webkit-font-smoothing:antialiased}
#cta-link *{box-sizing:border-box;margin:0;letter-spacing:normal;text-transform:none}#cta-link a{color:inherit;text-decoration:none;border:0}#cta-link button{border:0;padding:0;background:none;color:inherit;font:inherit;cursor:pointer}
#cta-link .w{position:relative;max-width:580px;min-height:100%;margin:0 auto;padding-bottom:48px;background:#95cfff}
#cta-link .hw{overflow:hidden;pointer-events:none;will-change:transform,opacity;-webkit-mask-image:var(--m);mask-image:var(--m);--m:radial-gradient(110.26% 96% at 50% 0%,#000 50%,rgba(0,0,0,.97) 58.79%,rgba(0,0,0,.9) 65.61%,rgba(0,0,0,.79) 71.2%,rgba(0,0,0,.65) 76.25%,rgba(0,0,0,.48) 81.48%,rgba(0,0,0,.3) 87.6%,rgba(0,0,0,.1) 95.32%,transparent 100%)}#cta-link .h{display:block;width:100%;aspect-ratio:1/1;height:auto;object-fit:cover;will-change:transform}#cta-link .w{animation:ctaIn .45s ease-out}@keyframes ctaIn{0%{opacity:0}}
#cta-link .t{position:absolute;top:14px;right:14px;display:flex;gap:6px}#cta-link .t a,#cta-link .t button{display:grid;place-items:center;height:40px;min-width:40px;border-radius:16px;color:#000;background:rgba(255,255,255,.5);-webkit-backdrop-filter:blur(16px) brightness(1.4);backdrop-filter:blur(16px) brightness(1.4);font:500 14px/1 Figtree,Arial,sans-serif}#cta-link .t a{padding:0 16px}
#cta-link h1{position:relative;margin-top:-85px;padding:5px 0;font:400 min(40px,10vw)/48px "Gasoek One",Impact,sans-serif;white-space:nowrap;color:#090d16}
#cta-link .b{padding:0 32px;font-size:16px;line-height:24px;text-wrap:balance}
#cta-link .s{display:flex;justify-content:center;margin:7px 0 32px}#cta-link .s a{display:grid;place-items:center;width:48px;height:48px;transition:transform .22s cubic-bezier(.34,1.56,.64,1)}#cta-link .t a,#cta-link .t button,#cta-link .g button{transition:transform .15s}#cta-link .s svg{width:29px;height:29px;fill:currentColor}
#cta-link .g{display:flex;justify-content:center;gap:8px;margin:-14px 0 24px}#cta-link .g[hidden]{display:none}#cta-link .g button{min-height:40px;padding:0 22px;border-radius:999px;background:rgba(255,255,255,.5);font-size:14px}#cta-link .g button[aria-pressed=true]{background:#090d16;color:#e5f3ff}
#cta-link ul{list-style:none;padding:0 14px;display:grid;gap:14px}
#cta-link li{position:relative;border-radius:8px;background:#e5f3ff;color:#000;box-shadow:.3px .5px .7px rgba(17,17,17,.02),.9px 1.8px 2.5px -.6px rgba(17,17,17,.027),2px 4px 5.5px -1.2px rgba(17,17,17,.03),4.6px 9.3px 12.8px -1.7px rgba(17,17,17,.035);transition:transform .075s,box-shadow .075s}
#cta-link li:active{transform:scale(.985)}@media(hover:hover){#cta-link li:hover{transform:scale(1.02)}#cta-link .s a:hover{transform:translateY(-3px) scale(1.2)}#cta-link .s a:active{transform:scale(1.1)}#cta-link .t a:hover,#cta-link .t button:hover,#cta-link .g button:hover{transform:scale(1.05)}}
#cta-link li a{display:flex;align-items:center;justify-content:center;min-height:64px;padding:12px 64px;font-size:14px;line-height:16.8px;letter-spacing:-.2px}#cta-link li span{overflow-wrap:anywhere;letter-spacing:-.2px}
#cta-link li img{position:absolute;left:8px;top:8px;width:48px;height:48px;border-radius:4px;object-fit:cover}
#cta-link li.big a{display:block;padding:14px 14px 0}#cta-link li.big img{position:static;display:block;width:100%;height:auto;aspect-ratio:334/190}#cta-link li.big span{display:grid;place-items:center;min-height:64px;padding:12px 32px}
#cta-link li button{position:absolute;right:2px;bottom:10px;width:44px;height:44px;display:grid;place-items:center;border-radius:50%}#cta-link li button svg,#cta-link .t svg{display:block}
#cta-link :focus-visible{outline:3px solid #090d16;outline-offset:2px}#cta-link .p{margin:56px 24px 0;font:400 12px/18px Figtree,Arial,sans-serif}#cta-link .p a{display:inline-block;padding:13px 6px}#cta-link .p a:hover{text-decoration:underline}
html.cta-link-on,html.cta-link-on body{overflow:hidden!important}
@media(min-width:640px){#cta-link{background:#6992b4;padding-top:40px}#cta-link .w,#cta-link .hw{border-radius:24px 24px 0 0}#cta-link ul{padding:0 28px}}
@media(prefers-reduced-motion:reduce){#cta-link *{transition:none!important;animation:none!important}#cta-link li:hover,#cta-link li:active,#cta-link .s a:hover,#cta-link .s a:active,#cta-link .t a:hover,#cta-link .t button:hover,#cta-link .g button:hover{transform:none}}`;
const E=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e};
const okUrl=u=>/^https:\/\//i.test(u||'');
const img=v=>okUrl(v)?v:/^[\w-]+\.(jpe?g|png|webp|gif)$/i.test(v||'')?BASE+v:'';
const link=(u,id)=>{const a=E('a');let inside=false;try{inside=/(^|\.)contheartist\.com$/.test(new URL(u).hostname)}catch(e){}
 a.href=u;if(!inside){a.target='_blank';a.rel='noopener'}
 a.addEventListener('click',()=>{view();send('tap',id)});a.addEventListener('auxclick',e=>{if(e.button===1){view();send('tap',id)}});return a};
const svg=(w,h,vb,inner)=>`<svg aria-hidden="true" width="${w}" height="${h}" viewBox="${vb}">${inner}</svg>`;
const DOTS=svg(4,16,'0 0 4 16','<circle cx="2" cy="2.5" r="1.5"/><circle cx="2" cy="8" r="1.5"/><circle cx="2" cy="13.5" r="1.5"/>'),TICK=svg(16,16,'0 0 16 16','<path d="M2 8.5 6 12.5 14 3.5" fill="none" stroke="currentColor" stroke-width="2"/>'),UP=svg(16,18,'0 0 16 18','<path d="M8 12V1.5M4.5 5 8 1.5 11.5 5M4 7.5H1.5v9h13v-9H12" fill="none" stroke="currentColor" stroke-width="1.5"/>');
const doShare=async(b,icon,title,url)=>{try{if(navigator.share){await navigator.share({title,url});return}}catch(e){return}
 try{await navigator.clipboard.writeText(url);b.innerHTML=TICK;b.setAttribute('aria-label','Link copied');setTimeout(()=>{b.innerHTML=icon;b.setAttribute('aria-label','Share '+title)},1600)}catch(e){}};
const share=l=>{const b=E('button');b.type='button';b.setAttribute('aria-label','Share '+l.title);b.innerHTML=DOTS;b.onclick=()=>doShare(b,DOTS,l.title,l.url);return b};
let root,bio,list,tabs,cfg=null,page='home',shown='';
const pgOf=l=>/^shop /.test(l.style||'')?'shop':'home';
const today=()=>{const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
function paint(c){const t=today(),on=c.links.filter(l=>okUrl(l.url)&&(!l.from||l.from<=t)&&(!l.until||l.until>=t)),k=JSON.stringify([c.settings,on,page]);if(k===shown||!on.length)return;shown=k;cfg=c;
 const shop=on.some(l=>pgOf(l)==='shop');if(!shop)page='home';tabs.hidden=!shop;for(const b of tabs.children)b.setAttribute('aria-pressed',b.dataset.p===page);
 bio.textContent=(c.settings||{}).bio||'';
 list.replaceChildren(...on.filter(l=>pgOf(l)===page).map(l=>{const li=E('li',/big$/.test(l.style||'')?'big':''),a=link(l.url,l.id),i=img(l.image);if(i){const m=E('img');m.alt='';m.src=i;m.onerror=()=>m.remove();a.append(m)}a.append(E('span','',l.title));li.append(a,share(l));return li}))}
function start(){
 root=document.getElementById('cta-link');if(!root||root.dataset.on)return;root.dataset.on='1';root.replaceChildren();document.body.append(root);document.documentElement.classList.add('cta-link-on');
 const f=E('link');f.rel='stylesheet';f.href='https://fonts.googleapis.com/css2?family=Belanosima:wght@400;600&family=Figtree:wght@400;500&family=Gasoek+One&display=swap';const st=E('style');st.textContent=css;document.head.append(f,st);
 const w=E('main','w'),h=E('img','h');h.src=BASE+'hero.jpg';h.alt='CON THE ARTIST sitting against a tiled wall in the sun';h.width=989;h.height=989;
 bio=E('p','b');list=E('ul');tabs=E('div','g');tabs.hidden=true;
 for(const [p,n] of [['home','Home'],['shop','Shop']]){const b=E('button','',n);b.type='button';b.dataset.p=p;b.onclick=()=>{if(page===p||!cfg)return;page=p;if(p==='shop'){view();send('tap','tab-shop')}paint(cfg)};tabs.append(b)}const s=E('nav','s');s.setAttribute('aria-label','CON THE ARTIST on other apps');
 for(const [id,n,u,d] of SOC){const a=link(u,'icon-'+id);a.setAttribute('aria-label',n);const v=document.createElementNS('http://www.w3.org/2000/svg','svg'),p=document.createElementNS('http://www.w3.org/2000/svg','path');v.setAttribute('viewBox','0 0 24 24');v.setAttribute('aria-hidden','true');p.setAttribute('d',d);v.append(p);a.append(v);s.append(a)}
 const p=E('p','p',API?'I count visits and taps on this page, never who you are.':''),pa=E('a','','Privacy');pa.href='https://www.contheartist.com/privacy';p.append(pa);
 const t=E('div','t'),ms=link('https://ig.me/m/contheartist','message-top'),sh=E('button');ms.textContent='Message';sh.type='button';sh.setAttribute('aria-label','Share this page');sh.innerHTML=UP;sh.onclick=()=>doShare(sh,UP,'CON THE ARTIST','https://www.contheartist.com/link');t.append(ms,sh);
 const hw=E('div','hw');hw.append(h);w.append(hw,t,E('h1','','CON THE ARTIST'),bio,s,tabs,list,p);
 /* the photo drifts, grows a touch and fades as the page scrolls */
 const still=matchMedia('(prefers-reduced-motion:reduce)');let tick=0;const drift=()=>{tick=0;const far=Math.min(innerHeight*.5,w.clientWidth),k=still.matches?0:Math.max(0,Math.min(1,(root.scrollTop-40)/Math.max(1,far-40)));hw.style.opacity=String(1-k);hw.style.transform=k?'translateY('+100*k+'px) scale('+(1+.01*k)+')':'';h.style.transform=k?'translateY('+(-50*k)+'px) scale('+(1+.1*k)+')':''};
 root.addEventListener('scroll',()=>{if(!tick)tick=requestAnimationFrame(drift)},{passive:true});root.append(w);
 let c=null;try{c=JSON.parse(ls.get('cta-link-cfg')||'null')}catch(e){}
 paint(c&&c.links&&c.links.length?c:FALL);
 /* Short links: /link?to=album counts the visit and the tap, then goes straight to that button's page */
 const to=clean(Q.get('to'),40),jump=f=>{const l=f&&f.links&&f.links.find(x=>x.id===to&&okUrl(x.url));if(!l)return false;Promise.race([located,new Promise(z=>setTimeout(z,700))]).then(()=>{view();send('tap',l.id);setTimeout(()=>location.replace(l.url),150)});return true};
 let jumped=!!to&&(jump(c)||jump(FALL));
 if(API)fetch(API).then(r=>r.json()).then(j=>{if(j&&j.links&&j.links.length){if(to&&!jumped)jumped=jump(j);paint(j);if(!strict)ls.set('cta-link-cfg',JSON.stringify(j))}}).catch(()=>{});
}
document.readyState==='loading'?document.addEventListener('DOMContentLoaded',start):start();
})();
