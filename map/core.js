/* Shared by every fan map design: city data, city search, sign-up form. Holds no fan details. */
window.FM=(()=>{
const $=id=>document.getElementById(id),F={$,calm:matchMedia('(prefers-reduced-motion:reduce)').matches,cities:[],byId:{},counts:{},mine:null,picked:null};
const names=new Intl.DisplayNames(['en'],{type:'region'});
F.cname=c=>{try{return names.of(c)}catch{return c}};
F.fold=s=>s.normalize('NFD').replace(/[̀-ͯ]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,' ').trim();
F.where=c=>[c.r,c.cc==='GB'&&c.r?'UK':F.cname(c.cc)].filter(Boolean).join(', ');
F.short=c=>c.r||F.cname(c.cc);
F.fans=n=>n.toLocaleString()+(n===1?' fan':' fans');
F.px=lo=>(lo+180)/360*1000;F.py=la=>500-1000/(2*Math.PI)*Math.log(Math.tan(Math.PI/4+la*Math.PI/360));
F.el=(t,x,k)=>{const e=document.createElement(t);if(x!=null)e.textContent=x;if(k)e.className=k;return e};
const get=f=>fetch(f).then(r=>{if(!r.ok)throw new Error(f);return r.json()});F.get=get;
F.load=async()=>{const [cs,ct]=await Promise.all([get('cities.json'),get('counts.json')]);
  F.cities=cs.map(([n,r,cc,la,lo])=>({id:n+'|'+r+'|'+cc,n,r,cc,la,lo,x:F.px(lo),y:F.py(la),f:F.fold(n),full:F.fold(n+' '+r+' '+F.cname(cc))}));
  for(const c of F.cities){F.byId[c.id]=c;const rk=c.r+'|'+c.cc;if(!F.bigR[rk])F.bigR[rk]=c.id;if(!F.bigC[c.cc])F.bigC[c.cc]=c.id}F.counts=F.roll(ct)};
/* Towns with fewer than 3 fans come back as '*|Region|CC' and count toward that province or state, shown on its biggest city, so nobody can be picked out */
F.bigR={};F.bigC={};F.roll=ct=>{const o={};for(const [k,n] of Object.entries(ct||{})){let id=k;if(k[0]==='*'){const p=k.split('|');id=F.bigR[p[1]+'|'+p[2]]||F.bigC[p[2]];if(!id)continue}o[id]=(o[id]||0)+n}return o};
F.top=()=>Object.entries(F.counts).filter(([id,n])=>n&&F.byId[id]).sort((a,b)=>b[1]-a[1]).map(([id,n])=>({c:F.byId[id],n}));
F.total=()=>Object.values(F.counts).reduce((a,b)=>a+b,0);
/* Sign-ups go to Con's private Google Sheet. The only thing that comes back is how many fans each city has. */
F.API='https://script.google.com/macros/s/AKfycbyIPJBA17-QCovlYblhs5y7oxsTZjaQ29msgaIuXXeAoIWXY2P4P2Gi7TOibrHeV1mtfg/exec';
F.live=async()=>{if(F.API==='demo')return;const j=await fetch(F.API).then(r=>r.json());if(j.ok&&!F.mine&&Object.keys(j.counts).length){F.counts=F.roll(j.counts);return true}};
F.DM=true;   // the Instagram step on the thank-you screen: turn on only once the auto-reply and the song are ready
F.MAIL=true;   // the 'email's been sent' line: turn on only once every fan gets the thank-you email
/* Which sign-up page this is. A new page (album, free song…) loads the form with ?from=Album page, and that name follows the fan into the sheet and Green Room */
/* ?city=circlemap is the link in THE INNER CIRCLE's welcome email */
const Qs=new URLSearchParams(location.search);F.from=Qs.get('from')||(Qs.get('city')==='circlemap'?'Inner Circle':'Fan map');
F.save=async fan=>{if(F.API==='demo')return{ok:true,k:'demo'};try{const hp=document.querySelector('input[name=website]');if(hp&&hp.value)fan.website=hp.value;const j=await fetch(F.API,{method:'POST',keepalive:true,body:JSON.stringify(fan)}).then(r=>r.json());return j}catch{return{ok:false}}};

F.err=(id,t)=>{const f=$(id).closest('.f');f.querySelector('.err')?.remove();f.classList.toggle('bad',!!t);$(id).setAttribute('aria-invalid',!!t);
  if(t){const p=F.el('p',t,'err');p.id=id+'-err';f.append(p);$(id).setAttribute('aria-describedby',p.id)}else $(id).removeAttribute('aria-describedby');return !!t};
/* OFF for now, so everyone gets the one tick box. Set THREE to true to turn it on. All of Europe, UK and Ireland included: a separate, optional choice for each way of getting in touch, never ticked for them. Everywhere else: the one tick box */
const EUROPE='GB IE AD AL AT AX BA BE BG BY CH CY CZ DE DK EE ES FI FO FR GG GI GR HR HU IM IS IT JE LI LT LU LV MC MD ME MK MT NL NO PL PT RO RS RU SE SI SJ SK SM UA VA XK GF GP MF MQ RE YT'.split(' '),THREE=false;F.split=()=>THREE&&EUROPE.includes(F.picked?.cc);const WAYS=['w-email','w-text','w-dm'];
F.swap=()=>{const uk=F.split();if($('ukf').hidden===!uk)return;for(const i of ['ok','age16',...WAYS])$(i).checked=false;F.err('ok');F.err('age16');$('okf').hidden=uk;for(const i of ['ukf','agef','ukl'])$(i).hidden=!uk;if(uk){$('noigf').hidden=true;$('noig').checked=$('ig').disabled=false}for(const i of ['first','last','email','phone','ig'])F.err(i);F.opt()};
/* There, only the city and being 16 or older are needed. A detail is needed only if they tick that way of hearing from CON */
F.opt=()=>{const uk=F.split(),need={email:'w-email',phone:'w-text',ig:'w-dm'};for(const i of ['first','email','phone','ig']){const l=document.querySelector(`label[for=${i}]`),on=uk&&!(need[i]&&$(need[i]).checked);l.querySelector('.op')?.remove();if(on)l.append(F.el('span',' (optional)','op'))}};
F.pick=c=>{F.picked=c;F.swap();$('city').value=c.n+', '+F.where(c);F.err('city');const cc=$('cc');if(!$('phone').value&&[...cc.options].some(o=>o.value===c.cc))cc.value=c.cc};
/* Copies a message and gives the link that opens the chat with CON. Chat links only work on phones, so computers get his profile */
F.copy=m=>{const t=F.el('textarea',m);t.style.cssText='position:fixed;top:0;left:0;opacity:0;font-size:16px';t.readOnly=true;document.body.append(t);t.select();t.setSelectionRange(0,999);let ok=false;try{ok=document.execCommand('copy')}catch{}t.remove();return ok};
F.dmLink=()=>matchMedia('(pointer:coarse)').matches?'https://ig.me/m/contheartist':'https://www.instagram.com/contheartist/';
/* The optional questions after sign-up. One at a time; every answer saves the moment it is given. */
F.QS=[{id:'song',q:'What’s your favourite song of mine?',pick:["SOMETHING BEAUTIFUL","SORRWHY?","DELETE YOU.","WHERE’S YOUR GIRLFRIEND","READ YOUR MIND","SO COLD","THIS IS THE SOUND","DIRTY LAUNDRY","DOG CATCHER","ONLY YOU","HAND ME DOWN","CRAZY","THE LAST SONG","SPIDER SONG","REST OF YOUR LIFE","PEACH","TEACH YOU HOW TO LOVE","BORROWED TIME","BAD GUY","BEST DAYS","ALL MY FRIENDS","ALL IN","LIFE OF THE PARTY","MONEY (on my mind)","ORDINARY (with Kaiya Gamble)"]},
 {id:'live',q:'Have you seen me live?',pick:['Yes','Not yet']},
 {id:'found',q:'How did you find me?',pick:['Instagram','TikTok','YouTube','Facebook','Spotify or Apple Music','A friend','At a show','Radio','Somewhere else']},
 {id:'you',q:'A bit about you',sets:[['gender','Gender',['Male','Female','Other','Prefer not to say']],['age','Age',['16 to 17','18 to 24','25 to 34','35 to 44','45 to 54','55+','Prefer not to say']]]},
 {id:'about',q:'Con wants to get to know you. Anything you would like him to know about you?',ph:'Anything you like'}];
/* Every past show that was confirmed from Con's own emails, calendar, contracts or setlist.fm: [date, venue, what it was]. Add new ones on top of their city. */
const LF='opening for LØLØ',JF='opening for Jamie Fine',AR='opening for Alyssa Reid',DW='opening for Down With Webster',SD='opening for Shawn Desman';
F.GIGS={'Toronto':[['2026-12-11','The Danforth Music Hall',JF],['2026-10-20','The Garrison','opening for Syd Taylor'],['2026-09-17','The Opera House',LF],['2026-09-02','Toronto Metropolitan University','Fiesta del Fuego'],['2026-08-22','Union Station','TikTok x TD pop-up show'],['2026-06-23','Union Station','Union Summer'],['2026-05-09','Division 88','Departure Festival'],['2025-07-29','Longboat Hall','opening for Gabriela Bee'],['2025-05-09','New Fort Hall','Rick and Morty event, Departure Festival'],['2025-05-08','The Rivoli','Departure Festival'],['2025-03-01','Annabel’s Music Hall','opening for Jann'],['2024-10-03','Velvet Underground',AR],['2024-09-12','Lee’s Palace','opening for Jenna Doe'],['2024-06-13','The Painted Lady','NXNE'],['2023-11-09','Supermarket','']],
 'Ottawa':[['2026-12-12','HISTORY',JF],['2025-09-05','Carleton University',''],['2024-11-02','Algonquin Commons Theatre',AR]],
 'Vancouver':[['2026-10-03','The Pearl',LF],['2024-11-04','Hollywood Theatre',AR]],
 'Calgary':[['2026-10-02','Commonwealth Bar & Stage',LF],['2024-11-05','Commonwealth Bar & Stage',AR]],
 'Edmonton':[['2026-10-01','Double Dragon',LF],['2024-11-06','Starlite Room',AR]],
 'Montreal':[['2026-09-18','Les Foufounes Électriques',LF]],
 'Glasgow':[['2026-11-24','King Tut’s Wah Wah Hut',JF]],
 'Dublin':[['2026-11-26','The Workman’s Club',JF]],
 'London, UK':[['2026-11-28','The Lower Third',JF]],
 'Stouffville':[['2026-08-08','Memorial Park','Stouffville Ribfest']],
 'Parry Sound':[['2025-12-02','The Stockey Centre',SD]],
 'Picton':[['2025-08-02','The Drill Hall at Base31',DW]],
 'Barrie':[['2025-08-01','Centennial Park','Kempenfest, '+SD]],
 'Bala':[['2025-07-03','The Kee to Bala',DW]],
 'Richmond Hill':[['2025-07-01','Richmond Green Park','Canada Day']],
 'Oro-Medonte':[['2025-06-29','Burl’s Creek','All Your Friends Fest']],
 'Timmins':[['2025-05-10','McIntyre Arena','opening for Preston Pablo']]};
const day=d=>new Date(d+'T12:00').toLocaleDateString('en-CA',{month:'short',day:'numeric',year:'numeric'}).replace('.','');
/* o.must (THE INNER CIRCLE page): no skipping, except the write-anything one. Nothing is sent; o.done gets all the answers, o.back goes back a step */
/* o.wait: start as one button under the Instagram step. Tapping it, or coming back from Instagram, brings the questions up on their own. Finishing or skipping goes back to the thank-you screen */
F.quiz=(key,home,o={})=>{const fh=$('fun').querySelector('.fh'),box=$('funq'),form=$('fun'),B=(t,k,f)=>{const b=F.el('button',t,k);b.type='button';if(f)b.onclick=f;return b};let n=0,given=0,left=[],line=Promise.resolve();const ans={},got=new Map(),sid=crypto.randomUUID?.()||String(Math.random()).slice(2)+Date.now();
  const send=(q,answer)=>{given++;if(ans[q]===answer)return;ans[q]=answer;if(o.must)return;const job={ask:key,q,answer,sid};line=line.then(async()=>{let r=await F.save(job);if(!r.ok)r=await F.save(job);if(!r.ok)left.push(job)})};
  const end=async()=>{if(o.done)return o.done(ans);$('funn').textContent='';$('funp').hidden=true;if(o.wait){F.dmMin(went);$('panel').classList.remove('qfirst');$('thx2').textContent='You’re on the map!';$('panel').scrollTop=0;F.toPanel?.();if(!given)return rest()}fh.hidden=true;const p=F.el('p',given?'Saving…':'No worries. Thanks for being here!');p.setAttribute('role','status');p.style.margin='0';p.style.fontWeight='600';box.replaceChildren(p);if(!given)return;await line;
    if(left.length){p.textContent='Some of that didn’t save.';box.append(B('Try again','skip',()=>{const l=left;left=[];given=0;l.forEach(j=>{delete ans[j.q];send(j.q,j.answer)});end()}))}else{p.textContent='Got it. Thank you for sharing that with me!';try{localStorage.setItem('cta-answered','1')}catch{}if(o.gift){const a=F.el('a','Listen to hand me down','snd song');a.href='https://www.contheartist.com/thankyou-map';a.target='_blank';a.rel='noopener';box.append(F.el('p','As a thank you, here’s the unreleased acoustic version of hand me down.','hint'),a)}box.append(B('Change my answers','skip',()=>{n=0;if(o.wait)up();else{ask(true);box.focus({preventScroll:true})}}))}};
  const show=(...x)=>{box.replaceChildren(...x);box.focus({preventScroll:true});const y=form.getBoundingClientRect().top;if(y<0)form.scrollIntoView({block:'start'})};
  const foot=(...x)=>{const f=F.el('div',null,'ft');f.append(...x.filter(Boolean));return f};
  const next=()=>{n++;n<F.QS.length?ask(true):end();box.focus({preventScroll:true})};
  const chips=(a,f)=>{const c=F.el('div',null,'ch');c.append(...a.map(v=>B(v,'',()=>f(v))));return c};
  /* Seen me live? Yes > city > the shows there, tick as many as you like, in as many cities as you like */
  const seen=()=>{const C=Object.keys(F.GIGS),mine=home&&C.find(c=>c.split(',')[0]===home.n&&(c==='London, UK'?home.cc==='GB':['CA','GB','IE'].includes(home.cc)));if(mine){C.splice(C.indexOf(mine),1);C.unshift(mine)}
    const done=()=>{send('live','Yes: '+[...got.values()].join('; '));next()},out=()=>{send('live',got.size?'Yes: '+[...got.values()].join('; '):'Yes');next()};
    const go=(h)=>{const b=B('','snd',done),r=()=>{b.textContent=got.size>1?`Next (${got.size} shows)`:'Next';b.disabled=!got.size};r();b.r=r;return b};
    const where=()=>{const c=chips([...C,'Somewhere else'],v=>v==='Somewhere else'?other(''):shows(v)),b=go();[...c.children].forEach(x=>{if([...got.keys()].some(k=>k.startsWith(x.textContent+'#')))x.setAttribute('aria-pressed',true)});
      show(F.el('b',got.size?'Where else?':'Where?','qq'),c,...(got.size?[F.el('p',`${got.size} ${got.size>1?'shows':'show'} picked`,'hint'),b]:[]),foot(B('Back','skip',()=>ask(true)),B(o.must?'I don’t remember':'Skip','skip',out)));box.setAttribute('aria-label','Where did you see me live?')};
    const shows=city=>{const l=F.el('div',null,'gigs'),b=go(),row=(id,top,sub,text)=>{const x=B('','',()=>{got.has(id)?got.delete(id):got.set(id,text);x.setAttribute('aria-pressed',got.has(id));b.r()});x.append(F.el('i'),F.el('span'));x.lastChild.append(F.el('b',top),F.el('small',sub));x.setAttribute('aria-pressed',got.has(id));return x};
      l.append(...F.GIGS[city].map(([d,v,w])=>row(city+'#'+d,day(d),[v,w].filter(Boolean).join(', '),`${city}, ${day(d)}, ${v}`)),row(city+'#x','A different show','I don’t see mine here',`${city}, a different show`));
      const more=F.el('p','Been to more than 1 show? Select more. ','hint');more.append(B('Pick another city','lk',where));
      show(F.el('b','Which show in '+city+'?','qq'),l,more,b,B('Back','skip',where));l.scrollTop=0};
    const other=()=>{const i=F.el('input'),r=F.el('div',null,'row'),s=F.el('button','Add','snd');i.maxLength=100;i.autocomplete='off';i.placeholder='City or venue';i.setAttribute('aria-label','Which city or venue?');form.onsubmit=e=>{e.preventDefault();const v=i.value.trim();if(!v)return i.focus();got.set('Somewhere else#'+v,v);where()};r.append(i,s);show(F.el('b','Which city or venue?','qq'),r,B('Back','skip',where));i.focus({preventScroll:true})};
    where()};
  const ask=moved=>{const Q=F.QS[n];fh.hidden=false;$('funp').hidden=!!moved&&!o.gift;$('funn').textContent=`${n+1} of ${F.QS.length}`;box.setAttribute('aria-label',Q.q);form.onsubmit=e=>e.preventDefault();const out=[F.el('b',Q.q,'qq')];
    if(Q.sets){const sel={},s=F.el('button','','snd'),r=()=>{s.textContent=o.must||Object.values(sel).some(Boolean)?'Next':'Skip';if(o.must)s.disabled=!Object.values(sel).every(Boolean)};for(const [id,name,opts] of Q.sets){sel[id]=ans[id]||'';const c=chips(opts,v=>{sel[id]=sel[id]===v?'':v;paint();r()}),paint=()=>[...c.children].forEach(x=>x.setAttribute('aria-pressed',x.textContent===sel[id]));paint();c.setAttribute('role','group');c.setAttribute('aria-label',name);c.style.marginBottom='14px';out.push(F.el('span',name,'lab'),c)}r();
      form.onsubmit=e=>{e.preventDefault();for(const [id] of Q.sets)if(sel[id])send(id,sel[id]);next()};out.push(s)}
    else if(Q.pick){const was=ans[Q.id]||'',c=chips(Q.pick,v=>{if(Q.id==='live'){if(v==='Yes')return seen();got.clear()}send(Q.id,v);next()});[...c.children].forEach(x=>{if(x.textContent===was||Q.id==='live'&&x.textContent==='Yes'&&was.startsWith('Yes'))x.setAttribute('aria-pressed',true)});out.push(c)}
    else{const i=F.el('textarea'),s=F.el('button','','snd'),r=()=>{s.textContent=o.must?i.value.trim()?'Next':'Skip this one':i.value.trim()?'Send':'Skip and send'};i.value=ans[Q.id]||'';r();i.oninput=r;i.maxLength=800;i.rows=4;i.placeholder=Q.ph;i.setAttribute('aria-label',Q.q);form.onsubmit=e=>{e.preventDefault();const v=i.value.trim();if(v)send(Q.id,v);else if(o.must)delete ans[Q.id];next()};out.push(i,s)}
    const last=n===F.QS.length-1;out.push(foot((n||o.back)&&B('Back','skip',()=>{if(!n)return o.back();n--;ask(true);box.focus({preventScroll:true})}),!last&&!Q.sets&&(!o.must||ans[Q.id])&&B(ans[Q.id]?'Keep my answer':'Skip this one','skip',next),!last&&(o.wait||o.all)&&B('Skip them all','skip',end)));box.replaceChildren(...out)};
  const rest=()=>{$('funn').textContent='';$('funp').hidden=!o.gift;$('funp').textContent='Not on Instagram? Answer these and you’ll get the song here instead.';fh.hidden=false;box.replaceChildren(B('Answer 5 quick questions','snd',()=>up()))};
  const up=back=>{n=0;F.dmMin(true);$('thx2').textContent=back?'Welcome back!':'You’re on the map!';if(o.gift)$('funp').textContent='Answer these and you’ll get the unreleased acoustic version of hand me down.';$('panel').classList.remove('qfirst');void form.offsetWidth;$('panel').classList.add('qfirst');ask();$('panel').scrollTop=0;F.toPanel?.()};
  F.back=()=>{if(o.wait&&!given&&!$('panel').classList.contains('qfirst')&&!$('done').hidden)up(true)};
  if(o.must)F.again=()=>{n=F.QS.length-1;ask(true)};
  box.tabIndex=-1;box.setAttribute('role','group');o.wait?rest():ask()};
/* The Instagram step never disappears: it shrinks to a bar they can tap to open again */
let went=false;F.dmMin=on=>{const d=$('dm'),b=$('dmb');if(!b)return;d.classList.toggle('min',on);b.hidden=!on;$('dmx').hidden=on;b.setAttribute('aria-expanded',false);b.textContent=went?'Didn’t send the DM yet?':'One last step: send me a DM'};
/* They tapped through to Instagram, left this page, and are now looking at it again */
let away=0;document.addEventListener('visibilitychange',()=>{if(document.hidden){if(away===1)away=2}else if(away===2){away=0;F.dmMin(true);F.back?.()}});
/* The thank-you email's questionnaire link: just the questions, saved to that fan's own row by the private code in the link */
F.quizLink=(code,home)=>{$('panel').classList.add('thx','qonly');$('form').hidden=true;$('done').hidden=false;$('fun').hidden=false;$('funp').textContent='Totally optional.';F.quiz(code,home)};
/* The auto DM sends everyone the same link (…/map?city=questions), so ask for the email they signed up with first */
F.quizAsk=()=>{$('panel').classList.add('thx','qonly');$('form').hidden=true;$('done').hidden=false;F.askEmail()};
/* Also used on the song page, so they can answer while hand me down plays */
F.askEmail=()=>{$('fun').hidden=false;$('funp').textContent='Totally optional.';
  const r=F.el('div',null,'row'),i=F.el('input'),s=F.el('button','Start','snd'),e=F.el('p','That email doesn’t look right.','hint');i.type='email';i.autocomplete='email';i.maxLength=120;i.placeholder='you@email.com';i.setAttribute('aria-label','The email you signed up with');e.setAttribute('role','alert');e.hidden=true;r.append(i,s);
  $('funq').replaceChildren(F.el('b','First, what email did you sign up with? So I know it’s you.','qq'),r,e);$('fun').onsubmit=x=>{x.preventDefault();const v=i.value.trim().toLowerCase();if(!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)){e.hidden=false;return i.focus()}F.quiz(v)}};
/* Towns that aren't on the list (like Pringle Bay): the fan keeps their own town and picks the closest bigger city, which is where they show on the map.
   No outside lookup: only the town name they typed is sent, with the city they picked */
F.town=null;
F.townOpt=(q,raw,opts)=>!F.town&&F.cities.length&&q.length>2&&!opts.some(c=>c.f===q)?[{town:1,f:'\u0000',full:'',n:(raw===raw.toLowerCase()?raw.replace(/(^|[\s-])\S/g,m=>m.toUpperCase()):raw).replace(/[|<>]/g,'').replace(/\s+/g,' ').trim().slice(0,60)}]:[];
F.optLi=c=>{if(!c.town){const li=F.el('li',c.n+' ');li.append(F.el('small',F.where(c)));return li}const li=F.el('li','Use “'+c.n+'” as my town ');li.className='twn';li.append(F.el('small','Not on the list'));return li};
F.townNote=(ci,reset)=>{let m=$('townm');if(!m){m=F.el('p','');m.id='townm';m.setAttribute('role','status');m.style.cssText='margin:8px 0 0;font-size:14px;line-height:1.4';$('list').after(m)}
  if(!F.town){m.hidden=true;ci.placeholder='Start typing…';return}
  const b=F.el('button','Change');b.type='button';b.style.cssText='margin-left:6px;padding:0;border:0;background:none;font:inherit;font-weight:700;text-decoration:underline;color:inherit;cursor:pointer';b.onclick=()=>{F.town=null;ci.value='';F.townNote(ci);reset&&reset();ci.focus()};
  const p=F.picked||reset&&reset.picked&&reset.picked();m.replaceChildren(F.el('b',F.town),p?' is grouped with '+p.n+' on the map.':' it is. Now pick the closest bigger city, so you show up on the map.',b);m.hidden=false;ci.placeholder='Closest bigger city…'};
F.noHit=q=>F.cities.length?(q.length>2&&F.town?'Can’t find it. Try another nearby city, or tap Use my location.':'Keep typing…'):'Still loading cities…';
F.form=({onPick=()=>{},onDone})=>{
  const ci=$('city'),list=$('list');let opts=[],at=-1;
  const shut=()=>{list.hidden=true;ci.setAttribute('aria-expanded','false');ci.removeAttribute('aria-activedescendant');at=-1};
  const mark=i=>{at=i;[...list.children].forEach((l,j)=>l.setAttribute('aria-selected',j===i));i<0?ci.removeAttribute('aria-activedescendant'):ci.setAttribute('aria-activedescendant','o'+i)};
  const choose=c=>{if(c.town){F.town=c.n;ci.value='';F.picked=null;shut();F.townNote(ci);return}F.pick(c);shut();onPick(c);F.town&&F.townNote(ci)};
  ci.oninput=()=>{F.picked=null;const q=F.fold(ci.value);if(q.length<2)return shut();opts=[];const more=[];
    for(const c of F.cities){if(c.f.startsWith(q)){opts.push(c);if(opts.length>5)break}else if(more.length<5&&c.full.startsWith(q))more.push(c)}
    opts=[...opts,...more].slice(0,5);opts=[...opts,...F.townOpt(q,ci.value,opts)];
    list.replaceChildren(...(opts.length?opts.map((c,i)=>{const li=F.optLi(c);li.id='o'+i;li.setAttribute('role','option');li.onpointerdown=e=>{e.preventDefault();li.down=1;list.busy=1};li.ontouchstart=e=>{li.down=1;li.moved=0;list.busy=1;li.y=e.touches[0].clientY};li.ontouchmove=e=>{if(Math.abs(e.touches[0].clientY-li.y)>8)li.moved=1};li.ontouchend=e=>{if(!li.moved){e.preventDefault();if(li.done)return;li.done=1;choose(c)}};li.onmousedown=e=>e.preventDefault();li.onpointerleave=()=>li.down=0;li.onpointerup=()=>{if(li.down&&!li.done){li.done=1;choose(c)}};li.onclick=()=>li.done||choose(c);return li}):[F.el('li',F.noHit(q))]));
    list.hidden=false;ci.setAttribute('aria-expanded','true');mark(opts.length?0:-1)};
  ci.onblur=()=>setTimeout(()=>{if(list.busy)return;if(F.picked||list.hidden||!opts.length)return shut();const q=F.fold(ci.value),hit=opts.filter(c=>c.f===q||(q.length>c.f.length&&c.full.startsWith(q)));if(hit.length===1)choose(hit[0]);else if(!hit.length)shut()},250);addEventListener('focusin',e=>{if(e.target!==ci)shut()});addEventListener('pointerup',()=>setTimeout(()=>list.busy=0),true);addEventListener('pointercancel',()=>list.busy=0,true);addEventListener('touchend',()=>setTimeout(()=>list.busy=0),true);
  ci.onkeydown=e=>{e.stopPropagation();if(list.hidden||!opts.length)return;if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();mark((at+(e.key==='ArrowDown'?1:-1)+opts.length)%opts.length)}else if(e.key==='Enter'){e.preventDefault();choose(opts[at])}else if(e.key==='Escape')shut()};
  /* Use my location: the spot stays on their phone. Only the city it lands on goes in the box, and they can still type over it.
     Bigger cities reach further, so someone downtown gets Vancouver and not West End. The list is in order of size */
  const loc=$('loc'),say=t=>{$('locm').textContent=t;$('locm').hidden=!t},lw=loc.querySelector('span'),rad=Math.PI/180;
  const near=(la,lo)=>{let b=null,s=1/0;F.cities.forEach((c,i)=>{const h=Math.sin((c.la-la)*rad/2)**2+Math.cos(la*rad)*Math.cos(c.la*rad)*Math.sin((c.lo-lo)*rad/2)**2,d=12742*Math.asin(Math.min(1,Math.sqrt(h))),v=(d+1)*(i+30)**.55;if(d<150&&v<s){s=v;b=c}});return b};
  const found=(la,lo)=>{const c=near(la,lo);if(c){choose(c);say('Not right? Just type your city.')}else say('Couldn’t find a city near you. Type it in instead.')},idle=()=>{loc.disabled=false;lw.textContent='Use my location'};
  loc.hidden=!navigator.geolocation;
  loc.onclick=()=>{say('');if(!F.cities.length)return say('Still loading cities. Try again in a second.');loc.disabled=true;lw.textContent='Finding you…';
    navigator.geolocation.getCurrentPosition(p=>{idle();found(p.coords.latitude,p.coords.longitude)},e=>{idle();if(F.API==='demo'){found(43.65,-79.38);return say('Preview only: pretending you’re in Toronto.')}say('No problem, just type your city.');ci.focus()},{timeout:10000,maximumAge:600000})};
  ci.addEventListener('input',()=>say(''));
  const L=window.libphonenumber;
  if(L){const first=['CA','US','GB','IE','ZA','AU','NZ'],all=L.getCountries().sort((a,b)=>F.cname(a).localeCompare(F.cname(b)));
    $('cc').replaceChildren(...[...first,...all].map(c=>{const o=F.el('option','+'+L.getCountryCallingCode(c)+' '+F.cname(c));o.value=c;return o}))}
  else{$('cc').hidden=true;$('cc').parentNode.style.gridTemplateColumns='1fr';$('phone').placeholder='+1 416 555 0123'}
  const tel=()=>{const v=$('phone').value.trim();if(!L){const d=v.replace(/[\s().-]/g,'');return /^\+\d{8,15}$/.test(d)?d:null}try{const p=L.parsePhoneNumber(v,$('cc').value);return p.isPossible()?p.number:null}catch{return null}};
  for(const id of ['first','last','email','phone','ig'])$(id).addEventListener('input',()=>F.err(id));$('ok').onchange=()=>F.err('ok');$('age16').onchange=()=>F.err('age16');for(const [w,i] of [['w-email','email'],['w-text','phone'],['w-dm','ig']])$(w).onchange=()=>{F.err(i);F.opt()};
  /* No handle? Ask for it once, and only then offer the way around it */
  const noig=on=>{$('noig').checked=on;$('ig').disabled=on;if(on){$('ig').value='';F.err('ig')}};$('noig').onchange=()=>{noig($('noig').checked);if(!$('noig').checked)$('ig').focus()};$('ig').addEventListener('input',()=>{if($('ig').value)$('noigf').hidden=true});
  $('cc').onchange=()=>F.err('phone');$('phone').addEventListener('change',()=>{const v=$('phone').value.trim();if(!L||v[0]!=='+')return;try{const p=L.parsePhoneNumber(v);if(p.country&&p.isPossible()){if(p.countryCallingCode!==L.getCountryCallingCode($('cc').value))$('cc').value=p.country;$('phone').value=p.formatNational()}}catch{}});
  $('form').onsubmit=async e=>{e.preventDefault();if($('website').value)return;const v=id=>$(id).value.trim(),ig=v('ig').replace(/^https?:\/\/(www\.)?instagram\.com\//i,'').replace(/^@+/,'').replace(/[/?].*$/,''),ph=tel();
    const uk=F.split(),free=(i,w)=>uk&&!v(i)&&!(w&&$(w).checked),ask=(i,w,t)=>uk&&!v(i)&&$(w).checked?t:'';
    const bad=[['city',F.picked?'':F.town?'Pick the closest bigger city from the list.':'Pick your city from the list.'],['first',uk||v('first')?'':'Add your first name.'],['email',ask('email','w-email','Add your email, or untick Email below.')||(free('email','w-email')||/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v('email'))?'':'That email doesn’t look right.')],['phone',ask('phone','w-text','Add your number, or untick Text below.')||(free('phone','w-text')||ph?'':'Check the number and the country code.')],['ig',ask('ig','w-dm','Add your handle, or untick Instagram DM below.')||(free('ig','w-dm')||/^[A-Za-z0-9._]{1,30}$/.test(ig)?'':ig?'That handle doesn’t look right.':$('noig').checked?'':'Put in your Instagram handle.')],['ok',F.split()||$('ok').checked?'':'Tick this box to continue.'],['age16',!F.split()||$('age16').checked?'':'Tick this if you’re 16 or older. You need to be to sign up.']].filter(([i,t])=>F.err(i,t));
    if(!uk&&!ig&&!$('noig').checked)$('noigf').hidden=false;
    if(bad.length){$(bad[0][0]).focus();return}
    const c=F.picked,go=$('form').querySelector('.go');if(go.disabled)return;go.disabled=true;go.textContent='Dropping your pin…';$('fail').hidden=true;
    const ways=uk?WAYS.filter(i=>$(i).checked).map(i=>$(i).value):[];
    const r=await F.save({city:c.id,...(F.town?{town:F.town}:{}),first:v('first'),last:v('last'),email:v('email'),phone:ph||'',ig,noig:!ig,from:F.from,...(uk?{over16:true,ways}:{consent:true})});go.disabled=false;go.textContent='Drop my pin';
    if(!r.ok){$('fail').hidden=false;return}try{localStorage.setItem('cta-signed',JSON.stringify({c:c.n,t:Date.now()}))}catch{}
    F.counts[c.id]=r.n||(F.counts[c.id]||0)+1;F.mine=c.id;const n=F.counts[c.id];
    $('cty').textContent=c.n;$('rank').replaceChildren('Thanks for putting ',F.el('b',c.n),' on my fan map.',...(F.from==='Inner Circle'?[' Now tell me what you think, just reply to my email.']:[]));$('fun').hidden=!r.k;$('dm').hidden=!F.DM;$('mail').replaceChildren(...(r.again?[F.el('b','Looks like you’ve signed up already,'),' but we’ve gone ahead and updated your information 😊']:[MAILED]));$('mail').hidden=!r.again&&(!F.MAIL||(uk&&!ways.includes('Email')));$('panel').classList.add('thx');if(r.k)F.quiz(r.k,c,{wait:true,gift:!ig});$('panel').scrollTop=0;$('form').hidden=true;$('done').hidden=false;$('done').focus({preventScroll:true});onDone(c,n)};
  /* One tap copies the message and opens the chat with CON in the Instagram app. Chat links only work on phones, so computers get his profile. */
  const MAILED=$('mail').textContent;$('mail').hidden=!F.MAIL;if(F.DM){const a=$('dma');$('dm').hidden=false;a.href=F.dmLink();
    a.onclick=()=>{const ok=F.copy('Let me know when you’re in my city 🌍');
      $('dmn').textContent=(ok?'Copied. Paste it in the chat and hit send,':'Type that message in the chat and hit send,')+' then come back here.';away=1;went=true};$('dmb').onclick=()=>{const x=$('dmx'),open=x.hidden;x.hidden=!open;$('dmb').setAttribute('aria-expanded',open)}}
  $('again').onclick=()=>{went=false;F.dmMin(false);say('');$('form').reset();noig(false);$('noigf').hidden=true;F.picked=null;F.swap();$('done').hidden=true;$('panel').classList.remove('thx','qfirst');$('form').hidden=false;$('city').focus()};
  $('copy').onclick=async()=>{const b=$('copy'),t=b.textContent;try{await navigator.clipboard.writeText(`I just put ${F.byId[F.mine].n} on the CON THE ARTIST map. Add your city: contheartist.com/map`);b.textContent='Copied'}catch{b.textContent='Couldn’t copy'}setTimeout(()=>b.textContent=t,1600)}};
return F})();
