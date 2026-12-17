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
  for(const c of F.cities)F.byId[c.id]=c;F.counts={...ct}};
F.top=()=>Object.entries(F.counts).filter(([id,n])=>n&&F.byId[id]).sort((a,b)=>b[1]-a[1]).map(([id,n])=>({c:F.byId[id],n}));
F.total=()=>Object.values(F.counts).reduce((a,b)=>a+b,0);
/* Sign-ups go to Con's private Google Sheet. The only thing that comes back is how many fans each city has. */
F.API='https://script.google.com/macros/s/AKfycbyIPJBA17-QCovlYblhs5y7oxsTZjaQ29msgaIuXXeAoIWXY2P4P2Gi7TOibrHeV1mtfg/exec';
F.live=async()=>{if(F.API==='demo')return;const j=await fetch(F.API).then(r=>r.json());if(j.ok&&!F.mine&&Object.keys(j.counts).length){F.counts=j.counts;return true}};
F.DM=true;   // the Instagram step on the thank-you screen: turn on only once the auto-reply and the song are ready
F.MAIL=true;   // the 'email's been sent' line: turn on only once every fan gets the thank-you email
F.save=async fan=>{if(F.API==='demo')return{ok:true,k:'demo'};try{const j=await fetch(F.API,{method:'POST',keepalive:true,body:JSON.stringify(fan)}).then(r=>r.json());return j}catch{return{ok:false}}};

F.err=(id,t)=>{const f=$(id).closest('.f');f.querySelector('.err')?.remove();f.classList.toggle('bad',!!t);$(id).setAttribute('aria-invalid',!!t);
  if(t){const p=F.el('p',t,'err');p.id=id+'-err';f.append(p);$(id).setAttribute('aria-describedby',p.id)}else $(id).removeAttribute('aria-describedby');return !!t};
F.pick=c=>{F.picked=c;$('city').value=c.n+', '+F.where(c);F.err('city');const cc=$('cc');if(!$('phone').value&&[...cc.options].some(o=>o.value===c.cc))cc.value=c.cc};
/* The optional questions after sign-up. One at a time; every answer saves the moment it is given. */
F.QS=[{id:'song',q:'What’s your favourite song of mine?',pick:["SOMETHING BEAUTIFUL","CRAZY","SORRWHY?","DELETE YOU.","SO COLD","WHERE’S YOUR GIRLFRIEND","READ YOUR MIND","ONLY YOU","THIS IS THE SOUND","DIRTY LAUNDRY","DOG CATCHER","HAND ME DOWN","THE LAST SONG","SPIDER SONG","REST OF YOUR LIFE"]},
 {id:'live',q:'Have you seen me live?',pick:['Yes','Not yet'],more:'Where? City or venue'},
 {id:'found',q:'How did you find me?',pick:['Instagram','TikTok','YouTube','Facebook','Spotify or Apple Music','A friend','At a show','Radio','Somewhere else']},
 {id:'breakup',q:'Which song got you through your breakup?',ph:'Song and artist'}];
F.quiz=key=>{const box=$('funq'),form=$('fun'),B=(t,k,f)=>{const b=F.el('button',t,k);b.type='button';if(f)b.onclick=f;return b};let n=0,given=0,left=[],line=Promise.resolve();
  const send=(q,answer)=>{given++;const job={ask:key,q,answer};line=line.then(async()=>{let r=await F.save(job);if(!r.ok)r=await F.save(job);if(!r.ok)left.push(job)})};
  const end=async()=>{$('funn').textContent='';$('funp').hidden=true;const p=F.el('p',given?'Saving…':'No worries. Thanks for being here!');p.setAttribute('role','status');p.style.margin='0';p.style.fontWeight='600';box.replaceChildren(p);if(!given)return;await line;
    if(left.length){p.textContent='Some of that didn’t save.';box.append(B('Try again','skip',()=>{const l=left;left=[];given=0;l.forEach(j=>send(j.q,j.answer));end()}))}else p.textContent='Got it. Thank you for sharing that with me!'};
  const next=()=>{n++;n<F.QS.length?ask(true):end();box.focus({preventScroll:true})};
  const ask=moved=>{const Q=F.QS[n];$('funp').hidden=!!moved;$('funn').textContent=`${n+1} of ${F.QS.length}`;box.setAttribute('aria-label',Q.q);const t=F.el('b',Q.q,'qq'),out=[t];form.onsubmit=e=>e.preventDefault();
    const field=(ph,pre)=>{const r=F.el('div',null,'row'),i=F.el('input'),s=F.el('button','Next','snd');i.maxLength=180;i.autocomplete='off';i.placeholder=ph;i.setAttribute('aria-label',pre?'Where did you see me live?':Q.q);form.onsubmit=e=>{e.preventDefault();const v=i.value.trim();if(!v&&!pre)return i.focus();send(Q.id,pre?pre+(v?': '+v:''):v);next()};r.append(i,s);return r};
    if(Q.pick){const c=F.el('div',null,'ch');c.append(...Q.pick.map(v=>B(v,'',e=>{if(Q.more&&v==='Yes'){if(box.querySelector('.row'))return;e.currentTarget.setAttribute('aria-pressed',true);const r=field(Q.more,v);c.after(r);r.firstChild.focus();return}send(Q.id,v);next()})));out.push(c)}else out.push(field(Q.ph));
    out.push(B(n<F.QS.length-1?'Skip':'No thanks','skip',next));box.replaceChildren(...out)};
  box.tabIndex=-1;box.setAttribute('role','group');ask()};
F.form=({onPick=()=>{},onDone})=>{
  const ci=$('city'),list=$('list');let opts=[],at=-1;
  const shut=()=>{list.hidden=true;ci.setAttribute('aria-expanded','false');ci.removeAttribute('aria-activedescendant');at=-1};
  const mark=i=>{at=i;[...list.children].forEach((l,j)=>l.setAttribute('aria-selected',j===i));i<0?ci.removeAttribute('aria-activedescendant'):ci.setAttribute('aria-activedescendant','o'+i)};
  const choose=c=>{F.pick(c);shut();onPick(c)};
  ci.oninput=()=>{F.picked=null;const q=F.fold(ci.value);if(q.length<2)return shut();opts=[];const more=[];
    for(const c of F.cities){if(c.f.startsWith(q)){opts.push(c);if(opts.length>5)break}else if(more.length<5&&c.full.startsWith(q))more.push(c)}
    opts=[...opts,...more].slice(0,5);
    list.replaceChildren(...(opts.length?opts.map((c,i)=>{const li=F.el('li',c.n+' ');li.id='o'+i;li.setAttribute('role','option');li.append(F.el('small',F.where(c)));li.onpointerdown=e=>e.preventDefault();li.onclick=()=>choose(c);return li}):[F.el('li',F.cities.length?'Can’t find it. Try the nearest bigger city.':'Still loading cities…')]));
    list.hidden=false;ci.setAttribute('aria-expanded','true');mark(opts.length?0:-1)};
  ci.onblur=()=>{if(!F.picked&&!list.hidden&&opts[at]&&F.fold(ci.value)===opts[at].f)choose(opts[at]);else shut()};
  ci.onkeydown=e=>{e.stopPropagation();if(list.hidden||!opts.length)return;if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();mark((at+(e.key==='ArrowDown'?1:-1)+opts.length)%opts.length)}else if(e.key==='Enter'){e.preventDefault();choose(opts[at])}else if(e.key==='Escape')shut()};
  const L=window.libphonenumber;
  if(L){const first=['CA','US','GB','IE','ZA','AU','NZ'],all=L.getCountries().sort((a,b)=>F.cname(a).localeCompare(F.cname(b)));
    $('cc').replaceChildren(...[...first,...all.filter(c=>!first.includes(c))].map(c=>{const o=F.el('option','+'+L.getCountryCallingCode(c)+' '+F.cname(c));o.value=c;return o}))}
  else{$('cc').hidden=true;$('cc').parentNode.style.gridTemplateColumns='1fr';$('phone').placeholder='+1 416 555 0123'}
  const tel=()=>{const v=$('phone').value.trim();if(!L){const d=v.replace(/[\s().-]/g,'');return /^\+\d{8,15}$/.test(d)?d:null}try{const p=L.parsePhoneNumber(v,$('cc').value);return p.isPossible()?p.number:null}catch{return null}};
  for(const id of ['first','last','email','phone','ig'])$(id).addEventListener('input',()=>F.err(id));$('ok').onchange=()=>F.err('ok');$('cc').onchange=()=>F.err('phone');
  $('form').onsubmit=async e=>{e.preventDefault();if($('website').value)return;const v=id=>$(id).value.trim(),ig=v('ig').replace(/^https?:\/\/(www\.)?instagram\.com\//i,'').replace(/^@+/,'').replace(/[/?].*$/,''),ph=tel();
    const bad=[['city',F.picked?'':'Pick your city from the list.'],['first',v('first')?'':'Add your first name.'],['last',v('last')?'':'Add your last name.'],['email',/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v('email'))?'':'That email doesn’t look right.'],['phone',ph?'':'Check the number and the country code.'],['ig',/^[A-Za-z0-9._]{1,30}$/.test(ig)?'':ig?'That handle doesn’t look right.':'Add your Instagram handle.'],['ok',$('ok').checked?'':'Tick this box to continue.']].filter(([i,t])=>F.err(i,t));
    if(bad.length){$(bad[0][0]).focus();return}
    const c=F.picked,go=$('form').querySelector('.go');if(go.disabled)return;go.disabled=true;go.textContent='Dropping your pin…';$('fail').hidden=true;
    const r=await F.save({city:c.id,first:v('first'),last:v('last'),email:v('email'),phone:ph,ig,consent:true});go.disabled=false;go.textContent='Drop my pin';
    if(!r.ok){$('fail').hidden=false;return}
    F.counts[c.id]=r.n||(F.counts[c.id]||0)+1;F.mine=c.id;const n=F.counts[c.id];
    $('cty').textContent=c.n;$('rank').replaceChildren('Thanks for putting ',F.el('b',c.n),' on my fan map.');$('fun').hidden=!r.k;if(r.k)F.quiz(r.k);$('panel').classList.add('thx');$('panel').scrollTop=0;$('form').hidden=true;$('done').hidden=false;$('done').focus({preventScroll:true});onDone(c,n)};
  /* One tap copies the message and opens the chat with CON in the Instagram app. Chat links only work on phones, so computers get his profile. */
  $('mail').hidden=!F.MAIL;if(F.DM){const a=$('dma');$('dm').hidden=false;a.href=matchMedia('(pointer:coarse)').matches?'https://ig.me/m/contheartist':'https://www.instagram.com/contheartist/';
    a.onclick=()=>{const t=F.el('textarea','Let me know when you’re in my city 🌍');t.style.cssText='position:fixed;top:0;left:0;opacity:0;font-size:16px';t.readOnly=true;document.body.append(t);t.select();t.setSelectionRange(0,99);let ok=false;try{ok=document.execCommand('copy')}catch{}t.remove();
      $('dmn').textContent=ok?'Copied. Paste it in the chat and hit send.':'Type that message in the chat and hit send.'}}
  $('again').onclick=()=>{$('form').reset();F.picked=null;$('done').hidden=true;$('panel').classList.remove('thx');$('form').hidden=false;$('city').focus()};
  $('copy').onclick=async()=>{const b=$('copy'),t=b.textContent;try{await navigator.clipboard.writeText(`I just put ${F.byId[F.mine].n} on the CON THE ARTIST map. Add your city: contheartist.com/map`);b.textContent='Copied'}catch{b.textContent='Couldn’t copy'}setTimeout(()=>b.textContent=t,1600)}};
return F})();
