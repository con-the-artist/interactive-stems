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
F.API='https://script.google.com/macros/s/AKfycbwh8cfkT70OSqwvf8I2GbFjqEXOMlc1bG2A9bv9eL0b5_43wWpqd-ZzCUVH41kB5BLe/exec';
F.live=async()=>{if(F.API==='demo')return;const j=await fetch(F.API).then(r=>r.json());if(j.ok&&!F.mine&&Object.keys(j.counts).length){F.counts=j.counts;return true}};
F.save=async fan=>{if(F.API==='demo')return{ok:true};try{const j=await fetch(F.API,{method:'POST',body:JSON.stringify(fan)}).then(r=>r.json());return j}catch{return{ok:false}}};

F.err=(id,t)=>{const f=$(id).closest('.f');f.querySelector('.err')?.remove();f.classList.toggle('bad',!!t);$(id).setAttribute('aria-invalid',!!t);
  if(t){const p=F.el('p',t,'err');p.id=id+'-err';f.append(p);$(id).setAttribute('aria-describedby',p.id)}else $(id).removeAttribute('aria-describedby');return !!t};
F.pick=c=>{F.picked=c;$('city').value=c.n+', '+F.where(c);F.err('city');const cc=$('cc');if(!$('phone').value&&[...cc.options].some(o=>o.value===c.cc))cc.value=c.cc};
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
  for(const id of ['first','last','email','phone','ig'])$(id).addEventListener('input',()=>F.err(id));$('ok').onchange=()=>F.err('ok');
  const igOff=()=>{const no=$('noig').checked;$('ig').disabled=no;$('ig').placeholder=no?'No Instagram, no problem':'@yourhandle';if(no)$('ig').value='';F.err('ig')};$('noig').onchange=igOff;$('cc').onchange=()=>F.err('phone');
  $('form').onsubmit=async e=>{e.preventDefault();if($('website').value)return;const v=id=>$(id).value.trim(),ig=v('ig').replace(/^https?:\/\/(www\.)?instagram\.com\//i,'').replace(/^@+/,'').replace(/[/?].*$/,''),ph=tel();
    const bad=[['city',F.picked?'':'Pick your city from the list.'],['first',v('first')?'':'Add your first name.'],['last',v('last')?'':'Add your last name.'],['email',/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v('email'))?'':'That email doesn’t look right.'],['phone',ph?'':'Check the number and the country code.'],['ig',$('noig').checked||/^[A-Za-z0-9._]{1,30}$/.test(ig)?'':ig?'That handle doesn’t look right.':'Add your handle, or tick “I don’t have Instagram”.'],['ok',$('ok').checked?'':'Tick this box to continue.']].filter(([i,t])=>F.err(i,t));
    if(bad.length){$(bad[0][0]).focus();return}
    const c=F.picked,go=$('form').querySelector('.go');if(go.disabled)return;go.disabled=true;go.textContent='Dropping your pin…';$('fail').hidden=true;
    const r=await F.save({city:c.id,first:v('first'),last:v('last'),email:v('email'),phone:ph,ig:$('noig').checked?'':ig,noig:$('noig').checked,consent:true});go.disabled=false;go.textContent='Drop my pin';
    if(!r.ok){$('fail').hidden=false;return}
    F.counts[c.id]=r.n||(F.counts[c.id]||0)+1;F.mine=c.id;const n=F.counts[c.id];
    $('rank').textContent=`Thanks for putting ${c.n} on it.`;$('form').hidden=true;$('done').hidden=false;$('done').focus({preventScroll:true});onDone(c,n)};
  $('again').onclick=()=>{$('form').reset();igOff();F.picked=null;$('done').hidden=true;$('form').hidden=false;$('city').focus()};
  $('copy').onclick=async()=>{const b=$('copy'),t=b.textContent;try{await navigator.clipboard.writeText(`I just put ${F.byId[F.mine].n} on the CON THE ARTIST map. Add your city: contheartist.com/map`);b.textContent='Copied'}catch{b.textContent='Couldn’t copy'}setTimeout(()=>b.textContent=t,1600)}};
return F})();
