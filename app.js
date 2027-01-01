{
const $=i=>document.getElementById(i),esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const ic=(d,c='')=>`<svg class="i ${c}" viewBox="0 0 24 24" aria-hidden="true">${d}</svg>`;
const STAR='<path d="m12 4 2.5 5.2 5.7.8-4.1 4 1 5.600L12 16.900l-5.1 2.7 1-5.6-4.1-4 5.7-.8z"/>'.replace(/00/g,'');
const I={x:ic('<path d="m6 6 12 12M18 6 6 18"/>'),sel:ic('<circle cx="6" cy="7.5" r="2.5"/><circle cx="6" cy="16.5" r="2.5"/><path d="M12 7.5h8M12 16.5h8"/>'),del:ic('<path d="M5 7h14M10 7V4.5h4V7M7 7l.8 12.5h8.400L17 7"/>'),mv:ic('<path d="M3.5 7.5v10a2 2 0 0 0 2 2h13a2 2 0 0 0 2-2v-8a2 2 0 0 0-2-2H12l-2-2.5H5.5a2 2 0 0 0-2 2z"/><path d="M9 13.5h6M12.5 11l2.5 2.5-2.5 2.5"/>'),star:ic(STAR,'sv'),eye:ic('<path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"/><circle cx="12" cy="12" r="2.8"/>'),out:ic('<path d="M12 15V3.5M8 7l4-3.5L16 7M7 11H5.5v9.5h13V11H17"/>'),
copy:ic('<rect x="8" y="8" width="12" height="12" rx="2.5"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/>'),full:ic('<path d="M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5"/>'),edit:ic('<path d="m4 20 1-4.5L16.5 4 20 7.5 8.5 19z"/>'),ok:ic('<path d="m6 12.5 4 4 8-9"/>'),down:ic('<path d="m8 10 4 4 4-4"/>'),right:ic('<path d="m10 7 5 5-5 5"/>'),
'リンク':ic('<path d="M10 14a4 4 0 0 0 5.7 0l3-3A4 4 0 0 0 13 5.300l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3A4 4 0 0 0 11 18.700l1-1"/>'),'文字':ic('<path d="M5 7V5h14v2M12 5v14M9 19h6"/>'),'連絡先':ic('<circle cx="12" cy="8.5" r="3.5"/><path d="M5 20c.5-4 3.5-6 7-6s6.5 2 7 6"/>'),'Wi-Fi':ic('<path d="M3.5 9.5a12 12 0 0 1 17 0M6.5 13a8 8 0 0 1 11 0M9.5 16.200a3.6 3.6 0 0 1 5 0M12 19v.1"/>'),'メール':ic('<rect x="3.5" y="5.5" width="17" height="13" rx="2"/><path d="m4 7 8 6 8-6"/>'),'SMS':ic('<path d="M4 6.5a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-7l-4.5 3.5v-3.5H6a2 2 0 0 1-2-2z"/>'),'電話':ic('<path d="M7.5 4H5a1 1 0 0 0-1 1.200A18 18 0 0 0 18.8 20a1 1 0 0 0 1.2-1v-2.800l-4-1.7-2 2a13 13 0 0 1-6.5-6.5l2-2z"/>'),'位置':ic('<path d="M12 21s6.5-6 6.5-11a6.5 6.5 0 0 0-13 0c0 5 6.5 11 6.5 11z"/><circle cx="12" cy="10" r="2.3"/>'),'予定':ic('<rect x="4" y="5.5" width="16" height="14.5" rx="2"/><path d="M4 10h16M8.5 3.5v4M15.5 3.5v4"/>'),'バーコード':ic('<path d="M4 6v12M7 6v12M11 6v12M13.5 6v12M17 6v12M20 6v12"/>'),'暗号':ic('<rect x="5" y="10.5" width="14" height="9.5" rx="2"/><path d="M8 10.5V8a4 4 0 0 1 8 0v2.5"/>'),'パスキー':ic('<circle cx="8.5" cy="9" r="4"/><path d="m11.5 12 8 8M16 16.5l2-2"/>')};
document.querySelectorAll('.x').forEach(b=>b.innerHTML=I.x);$('logx').innerHTML=I.x;$('r-sel').innerHTML=I.sel;for(const k of['del','mv','star','eye','out'])$('r-'+k).innerHTML=I[k];
document.querySelectorAll('.bk').forEach(b=>b.innerHTML=ic('<path d="m14 6-6 6 6 6"/>'));
const LS=(k,v)=>{try{if(v===undefined)return JSON.parse(localStorage.getItem(k));localStorage.setItem(k,JSON.stringify(v));return true}catch(e){return v===undefined?null:false}};
{const y=new Date().getFullYear();if(y>2026)document.querySelectorAll('.cr').forEach(e=>e.textContent=`© 2026–${y} eduwithdai. All rights reserved.`)}
const inClaude=!!window.claude?.use;

Object.assign(I,{'SNS':ic('<circle cx="9" cy="9" r="3.2"/><path d="M3 19c.4-3.6 3-5.5 6-5.5s5.6 1.9 6 5.5M15 6.2a3 3 0 0 1 0 5.6M17.5 14c2 .7 3.2 2.4 3.5 5"/>'),'動画':ic('<rect x="3.5" y="5.5" width="17" height="13" rx="3"/><path d="m10.5 9.5 4 2.5-4 2.5z"/>'),'検索':ic('<circle cx="11" cy="11" r="6.5"/><path d="m16 16 4 4"/>'),'住所':ic('<path d="M6 21V4M6 5c4-2 7 2 12 0v8.5c-5 2-8-2-12 0"/>'),'アプリ':ic('<path d="m12 3.5 7.5 4.2v8.6L12 20.5l-7.5-4.2V7.7zM4.5 7.7 12 12l7.5-4.3M12 12v8.5"/>'),'支払い':ic('<circle cx="12" cy="12" r="8.5"/><path d="m8.5 7.5 3.5 5 3.5-5M12 12.5V17M9 12.5h6M9 15h6"/>'),'FaceTime':ic('<rect x="3" y="6.5" width="12.5" height="11" rx="2.5"/><path d="m15.5 11 5-3v8l-5-3"/>'),'ショートカット':ic('<path d="M13 3.5 5.5 13H11l-1 7.5L18 11h-5.5z"/>')});
/* ---- 設定 ---- */
let col=null,open=false,pane='',sub='';
const TYPES={QRCode:'QRコード',MicroQRCode:'マイクロQRコード',RMQRCode:'rMQRコード',DataMatrix:'データマトリクス',Aztec:'アステカコード',PDF417:'PDF417',EAN13:'EAN-13',EAN8:'EAN-8',UPCA:'UPC-A',UPCE:'UPC-E',Code39:'Code 39',Code93:'Code 93',Code128:'Code 128',Codabar:'Codabar',ITF:'ITF',DataBar:'GS1 DataBar',DataBarExp:'GS1 DataBar Expanded',DataBarLtd:'GS1 DataBar Limited'};
const MATRIX=['QRCode','MicroQRCode','RMQRCode','DataMatrix','Aztec','PDF417'],LINEAR=Object.keys(TYPES).filter(t=>!MATRIX.includes(t)&&t!=='DataBarExp');
const S={off:[],auto:true,vib:true,snd:true,fps:30,v4:0,boost:true,copy:true,jump:true,dest:true,log:true,sync:true,lock:'',exp:'CSV',cnt:false,purge:true,age:6,stock:false,api:'',ec:'M',px:1200,margin:4,theme:0,pal:1,pics:true,rot:0,own:'#5b6f8f',...LS('qrnote.set')};
if(!S.v4){S.v4=1;S.fps=30;S.boost=true;LS('qrnote.set',S)}
const HERE=['sync','jump','at'];
const saveS=()=>{S.at=Date.now();LS('qrnote.set',S);pushS();qSync()},pushS=()=>{if(!col)return;const d={...S};for(const k of HERE.slice(0,2))delete d[k];col.doc('_set').set(d).catch(()=>{})};
const THEMES=[['赤','#f91644'],['コーラル','#ff6b6b'],['水色','#6acbd8'],['青','#2f5cfe'],['うすい青','#c8d6f3'],['紺','#0a1128']];
if(!S.th6){S.th6=1;if(S.theme>0)S.theme=[0,1,1,0,0,0,0,0,0,2,3,3,3,3,3,3,3,3,4,4,4,4,4,4,5,5,5][S.theme]||0;LS('qrnote.set',S)}
const lum=h=>{const[r,g,b]=[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)/255);return .3*r+.59*g+.11*b};
const PALS=[['#f91644','#e3f2fd','#2f5cfe'],['#448aff','#676363','#ff5252'],['#e91e4a','#3aafed','#75789a'],['#afb2be','#f23459','#2196f3'],['#ed2a2a','#00a2e8','#0a1128'],['#e8f0fe','#4d96ff','#ff6b6b'],['#e0d8da','#6acbd8','#bb2c44'],['#4433f7','#e81e46','#c8d6f3'],['#ff3366','#1e90ff','#3e3e41']];
const rgb=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)),wl=c=>{const[r,g,b]=c.map(v=>(v/=255)<=.04045?v/12.92:((v+.055)/1.055)**2.4);return .2126*r+.7152*g+.0722*b},cr=(a,b)=>{const x=wl(a),y=wl(b);return(Math.max(x,y)+.05)/(Math.min(x,y)+.05)};
const onto=c=>cr(rgb(c),[25,25,27])>=cr(rgb(c),[255,255,255])?'#19191b':'#ffffff';
const legible=(c,bg,to)=>{let x=rgb(c),i=0;while(cr(x,bg)<4.6&&i++<40)x=x.map((v,k)=>v+(to[k]-v)*.06);return`rgb(${x.map(Math.round).join()})`};
const dots=(id,on)=>$(id).innerHTML=PALS.map((p,i)=>`<button type="button" data-p="${i+1}" aria-pressed="${on===i+1}" aria-label="配色 ${i+1}">${p.map(c=>`<i style="--c:${c}"></i>`).join('')}</button>`).join('');
const tint=i=>S.pal?`--k:var(--c${i%3+1});--ko:var(--o${i%3+1})`:'';
function theme(){const root=document.documentElement,r=root.style,c=S.theme<0?S.own:(THEMES[S.theme]||THEMES[0])[1];for(const p of['--acc','--fill','--on','--mark'])r.removeProperty(p);root.classList.toggle('pal',!!S.pal);
  if(S.pal){const p=PALS[S.pal-1],q=p.map((_,i)=>p[(i+S.rot)%3]),d=[...p].sort((a,b)=>wl(rgb(a))-wl(rgb(b))).find(c=>Math.max(...rgb(c))-Math.min(...rgb(c))>40);
    q.forEach((c,i)=>{r.setProperty('--c'+(i+1),c);r.setProperty('--o'+(i+1),onto(c))});r.setProperty('--acc',`light-dark(${legible(d,[255,255,255],[0,0,0])},${legible(d,[22,22,23],[255,255,255])})`)}
  else{r.setProperty('--fill',c);r.setProperty('--on',onto(c));r.setProperty('--mark',onto(c));r.setProperty('--acc',`light-dark(${legible(c,[255,255,255],[0,0,0])},${legible(c,[22,22,23],[255,255,255])})`)}
  document.querySelector('meta[name=theme-color]')?.setAttribute('content',S.pal?PALS[S.pal-1][S.rot%3]:c);dots('pals',S.pal);$('rot').hidden=!S.pal;
  $('themes').innerHTML=THEMES.map((t,i)=>`<button data-th="${i}" style="--c:${t[1]||'#f4f4f3'}" aria-pressed="${!S.pal&&i===S.theme}" aria-label="${t[0]}"><i></i></button>`).join('')+`<label class="${!S.pal&&S.theme<0?'on':''}" style="--c:${esc(S.own)}"><i></i><input type="color" id="ownth" value="${esc(S.own)}" aria-label="自由な色"></label>`;
  $('ownth').onchange=e=>{S.own=e.target.value;S.theme=-1;S.pal=0;retheme()}}
const retheme=()=>{saveS();theme();draw();form()};
$('pals').onclick=e=>{const b=e.target.closest('[data-p]');if(b){S.pal=+b.dataset.p;S.rot=0;retheme()}};$('rot').onclick=()=>{S.rot=(S.rot+1)%3;retheme()};
$('themes').onclick=e=>{const b=e.target.closest('[data-th]');if(b){S.theme=+b.dataset.th;S.pal=0;retheme()}};
$('b-color').onclick=()=>$('color').showModal();

/* ---- 押した感触 ---- */
const calm=()=>matchMedia('(prefers-reduced-motion:reduce)').matches;let held=null;
addEventListener('pointerdown',e=>{const el=e.target.closest('button,.btn,label.set,summary,.sw label');if(!el||el.disabled)return;navigator.vibrate?.(8);if(calm()){el.animate([{opacity:.5},{opacity:1}],200);return}
  const b=el.getBoundingClientRect(),d=2.2*Math.max(b.width,b.height),s=document.createElement('span');s.className='rip';s.style.cssText=`width:${d}px;height:${d}px;left:${e.clientX-b.left}px;top:${e.clientY-b.top}px`;el.append(s);setTimeout(()=>s.remove(),600);
  const k=b.width>200?.965:.88;held={el,k,a:el.animate([{transform:'none'},{transform:`scale(${k})`}],{duration:90,fill:'forwards',easing:'ease-out'})}},true);
const lift=()=>{if(!held)return;const{el,k,a}=held;held=null;a.cancel();el.animate([{transform:`scale(${k})`},{transform:`scale(${1+(1-k)*.45})`,offset:.45},{transform:'none'}],{duration:280,easing:'ease-out'})};
addEventListener('pointerup',lift,true);addEventListener('pointercancel',lift,true);

/* ---- 動き（部品：Motion）---- 何が起きたかを伝える分だけ。0.3秒までで、次の操作を待たせない。部品が読めなくても、動きがないだけで使える */
const move2=(el,from,sec=.26)=>{if(calm()||!window.PARTS)return;try{PARTS.animate(el,from,{type:PARTS.spring,bounce:0,duration:sec})}catch(e){}};
/* 履歴の行：消すと下の行がつまり、戻すと間があく */
const lineY=()=>{const m=new Map,L=$('list');if(calm()||!window.PARTS||$('p-log').hidden)return m;const b=L.getBoundingClientRect();for(const e of L.children){if(!e.dataset.line)continue;const r=e.getBoundingClientRect();if(r.top>b.bottom)break;if(r.bottom>=b.top)m.set(e.dataset.line,r.top)}return m};
const settle=was=>{if(!was.size)return;let d=0;for(const[id,y]of lineY()){const e=$('list').querySelector(`[data-line="${CSS.escape(id)}"]`),o=was.get(id);if(o!==undefined){d=o-y;if(Math.abs(d)>1)move2(e,{transform:[`translateY(${d}px)`,'translateY(0px)']})}else if(d>1)move2(e,{transform:[`translateY(${d}px)`,'translateY(0px)']});else move2(e,{opacity:[0,1]})}};
/* 結果やメニューは下からすっと出る（出ている途中でも押せる） */
document.querySelectorAll('dialog:not(#full)').forEach(d=>{const o=d.showModal.bind(d);d.showModal=()=>{o();move2(d,{transform:['translateY(48px)','translateY(0px)'],opacity:[.4,1]},.22)}});

/* 2本指での拡大・縮小を止める（iPhoneは指定だけでは止まらないため） */
for(const t of['gesturestart','gesturechange','gestureend'])document.addEventListener(t,e=>e.preventDefault(),{passive:false});
for(const t of['touchstart','touchmove'])document.addEventListener(t,e=>{if(e.touches.length>1&&e.cancelable)e.preventDefault()},{passive:false,capture:true});

/* ---- 小さな部品 ---- */
let tt;function toast(m,undo){const t=$('toast'),b=t.lastElementChild;t.firstElementChild.textContent=m;b.hidden=!undo;b.onclick=()=>{t.hidePopover();undo()};try{t.hidePopover()}catch(e){}t.showPopover();clearTimeout(tt);tt=setTimeout(()=>t.hidePopover(),undo?6000:2600)}
document.querySelectorAll('dialog').forEach(d=>{d.addEventListener('click',e=>{const b=d.getBoundingClientRect(),out=e.target===d&&(e.clientX||e.clientY)&&(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom);if(out&&!('keep'in d.dataset)||e.target.closest('.x'))d.close()})});
function pick(t,opts){return new Promise(ok=>{const d=$('menu');d.querySelector('span').textContent=t;$('mlist').innerHTML=opts.map((o,i)=>o.file?`<label class="mi btn fi"><span>${esc(o.label)}</span><input type="file" accept="${o.file}" aria-label="${esc(o.label)}"></label>`:`<button class="mi" data-i="${i}"><span>${esc(o.label)}</span>${o.on?I.ok:''}</button>`).join('');let v;
  /* ファイル選択は、iPhoneでは指で直接押さないと開かない。メニューの行そのものをファイル選択にする */
  $('mlist').onchange=e=>{const f=e.target.files?.[0];if(f){v=f;d.close()}};$('mlist').onclick=e=>{const b=e.target.closest('[data-i]');if(b){v=opts[b.dataset.i].v;d.close()}};d.onclose=()=>ok(v);d.showModal()})}
function ask(label,{type='text',value='',note='',mode=''}={}){return new Promise(ok=>{const d=$('ask'),i=$('askv');$('askl').textContent=label;$('askn').textContent=note;i.type=type;i.value=value;i.inputMode=mode;d.returnValue='';$('askx').onclick=()=>d.close('');d.onclose=()=>{const v=i.value;i.value='';ok(d.returnValue==='ok'?v:undefined)};d.showModal();i.focus()})}
const copy=async(t,m='コピーしました')=>{try{await navigator.clipboard.writeText(t);toast(m);return true}catch(e){if(m)toast('コピーできませんでした')}};
async function saveFile(filename,blob){
  if(inClaude){const d=await claude.use('downloads');if(d)try{await d.save({filename,data:blob});return true}catch(e){if(e?.code!=='declined')toast(e?.code==='rate_limited'?'少し待ってから、もう一度押してください':blob.type==='image/png'?'ここでは保存できません。全画面にして画像を長押ししてください':'ここでは保存できません');return}toast(blob.type==='image/png'?'全画面にして、画像を長押しすると保存できます':'ここでは保存できません');return}
  const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=filename;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000);return true}

/* ---- 履歴の保存 ---- */
let dead=LS('qrnote.dead')||{},fAt=LS('qrnote.fat')||0;
let items=LS('qrnote.items')||[],folders=LS('qrnote.folders')||[],gone=LS('qrnote.gone')||[],unsub=null,link=0,metaP=0;
let full1=false;const local=()=>{if(!LS('qrnote.items',items)&&!full1&&items.length){full1=true;if(!col)setTimeout(()=>toast('この端末に保存できませんでした。CSVで書き出しておくと安心です'),300)}LS('qrnote.folders',folders);LS('qrnote.gone',gone);if(!inClaude)LS('qrnote.dead',dead);qSync()};
const push=async it=>{const c=col;if(!c)return;const{p,...d}=it;try{await c.doc(it.id).set(d);if(items.includes(it)){delete it.p;local()}}catch(e){}};
const wipe=async id=>{const c=col;if(!c)return;try{await c.doc(id).delete();gone=gone.filter(x=>x!==id);local()}catch(e){}};
const put=(...a)=>{for(const it of a){it.p=1;it.u=Date.now();delete dead[it.id];const i=items.findIndex(x=>x.id===it.id);if(i<0)items.push(it);else items[i]=it;gone=gone.filter(x=>x!==it.id)}items.sort((x,y)=>y.at-x.at);local();draw();a.forEach(push)};
const drop=(...a)=>{const s=new Set(a.map(x=>x.id));items=items.filter(x=>!s.has(x.id));if(inClaude)gone.push(...s);else s.forEach(id=>dead[id]=Date.now());local();draw();s.forEach(wipe)};
const saveF=()=>{fAt=Date.now();LS('qrnote.fat',fAt);folders=[...new Set(folders)].sort((a,b)=>a.localeCompare(b,'ja'));local();draw();if(col){metaP++;col.doc('_meta').set({folders}).catch(()=>{}).finally(()=>setTimeout(()=>metaP--,800))}};
const purge=()=>{if(!S.purge)return;const d=new Date;d.setMonth(d.getMonth()-S.age);const a=items.filter(x=>!x.fav&&x.at<+d);if(a.length)drop(...a)};
async function connect(){unsub?.();unsub=null;col=null;const me=++link;draw();if(!S.sync||!inClaude){purge();return}
  try{const[db,user]=await Promise.all([claude.use('db'),claude.use('user')]);if(me!==link)return;if(!db||!user){purge();return}const id=await user.id();if(me!==link)return;if(!id){purge();return}
    col=db.collection('data/users/'+id);for(const g of[...gone])await wipe(g);for(const it of items.filter(x=>x.p))await push(it);if(me!==link)return;let first=true;draw();
    unsub=col.onSnapshot(s=>{if(s.metadata?.fromCache||me!==link)return;const m=new Map;
      for(const d of s.docs){const v=d.data();if(d.id==='_set'){if((v.at||0)>(S.at||0)){const{sync,jump}=S;Object.assign(S,v,{sync,jump});LS('qrnote.set',S);theme();if(pane!=='make')form();if(!$('p-set').hidden)settings();if(S.lock&&!open&&pane==='log')go('')}}else if(d.id==='_meta'){if(Array.isArray(v.folders)&&!metaP)folders=first?[...new Set([...v.folders,...folders])]:[...v.folders]}else if(typeof v.text==='string'&&!gone.includes(d.id))m.set(d.id,{...v,id:d.id})}
      items.filter(x=>x.p).forEach(x=>m.set(x.id,x));items=[...m.values()].sort((a,b)=>b.at-a.at);local();draw();if(first){first=false;purge();if(S.at&&!s.docs.some(d=>d.id==='_set'))pushS()}},()=>{})}catch(e){}}

/* ---- GitHubの非公開リポジトリで同期（Claudeの外で使うときだけ）。端末の中で暗号化してから送る ---- */
let gc=null,gTimer=0,gBusy=false,gMore=false,gApply=false,gLast=0,gErr='',gBase=LS('qrnote.fbase');const GF='qrnote.json';
const kv=(()=>{let d;const db=()=>d??=new Promise((ok,ng)=>{const q=indexedDB.open('qrnote-sync',1);q.onupgradeneeded=()=>q.result.createObjectStore('kv');q.onsuccess=()=>ok(q.result);q.onerror=()=>ng(q.error)});const go=(m,f)=>db().then(x=>new Promise((ok,ng)=>{const q=f(x.transaction('kv',m).objectStore('kv'));q.onsuccess=()=>ok(q.result);q.onerror=()=>ng(q.error)}));return{get:()=>go('readonly',s=>s.get('cfg')),set:v=>go('readwrite',s=>v?s.put(v,'cfg'):s.delete('cfg'))}})();
const b64=u=>{let s='';for(let i=0;i<u.length;i+=32768)s+=String.fromCharCode(...u.subarray(i,i+32768));return btoa(s)},ub64=s=>Uint8Array.from(atob(s.replace(/\s/g,'')),c=>c.charCodeAt(0));
const canon=v=>Array.isArray(v)?'['+v.map(canon).join()+']':v&&typeof v==='object'?'{'+Object.keys(v).filter(k=>v[k]!==undefined).sort().map(k=>JSON.stringify(k)+':'+canon(v[k])).join()+'}':JSON.stringify(v===undefined?null:v);
const gkey=async(pw,salt)=>crypto.subtle.deriveKey({name:'PBKDF2',salt,iterations:600000,hash:'SHA-256'},await crypto.subtle.importKey('raw',new TextEncoder().encode(pw.normalize('NFKC')),'PBKDF2',false,['deriveKey']),{name:'AES-GCM',length:256},false,['encrypt','decrypt']);
class GE extends Error{}
async function api(c,path,o={}){let r;try{r=await fetch('https://api.github.com'+path,{cache:'no-store',referrerPolicy:'no-referrer',...o,headers:{Authorization:'Bearer '+c.token,Accept:'application/vnd.github+json','X-GitHub-Api-Version':'2022-11-28',...o.headers}})}catch(e){throw new GE('GitHubにつながりません。電波を確かめてください')}
  if(r.status===401)throw new GE('トークンが正しくないか、期限が切れています');if(r.status===403||r.status===429)throw new GE('GitHubに断られました。トークンの権限（Contentsの読み書き）を確かめてください');return r}
async function gPull(c){const r=await api(c,`/repos/${c.repo}/contents/${GF}`);if(r.status===404)return null;if(!r.ok)throw new GE('GitHubから読めませんでした（'+r.status+'）');const j=await r.json();let t;if(j.content)t=new TextDecoder().decode(ub64(j.content));else{const b=await api(c,`/repos/${c.repo}/git/blobs/${j.sha}`,{headers:{Accept:'application/vnd.github.raw+json'}});if(!b.ok)throw new GE('GitHubから読めませんでした（'+b.status+'）');t=await b.text()}
  let f;try{f=JSON.parse(t);if(!f.salt||!f.iv||!f.data)throw 0}catch(e){throw new GE('リポジトリの '+GF+' がこわれています')}return{sha:j.sha,...f}}
const gOpen=async(k,f)=>{let t;try{t=new Uint8Array(await crypto.subtle.decrypt({name:'AES-GCM',iv:ub64(f.iv)},k,ub64(f.data)))}catch(e){throw new GE('合言葉がちがいます。もう一台と同じものを入れてください')}return JSON.parse(await unzip(t))};
/* 2台の中身を合わせる。同じ記録は新しく直した方、消した記録は消した方を優先 */
const uOf=x=>x.u||x.at||0,isDead=(D,x)=>D[x.id]>=uOf(x);
function gMerge(R){const D={...dead},old=Date.now()-180*864e5;for(const k in R.dead||{})D[k]=Math.max(D[k]||0,R.dead[k]);for(const k in D)if(D[k]<old)delete D[k];
  const m=new Map,strip=({p,...x})=>x;for(const x of[...(R.items||[]),...items.map(strip)]){if(isDead(D,x))continue;const o=m.get(x.id);if(!o||uOf(x)>uOf(o)||uOf(x)===uOf(o)&&canon(x)>canon(o))m.set(x.id,x)}
  const g=new Map;for(const x of m.values()){const k=(x.made?'m'+x.at+x.fmt:'s')+x.text;g.has(k)?g.get(k).push(x):g.set(k,[x])}
  for(const a of g.values())if(a.length>1){a.sort((x,y)=>uOf(y)-uOf(x)||(x.id<y.id?-1:1));const[w,...l]=a,n={...w,n:w.made?w.n:a.reduce((s,x)=>s+(x.n||1),0),at:Math.max(...a.map(x=>x.at)),u:Date.now()};for(const f of['name','memo','folder','fav'])if(!n[f]){const h=l.find(x=>x[f]);if(h)n[f]=h[f]}for(const x of l){m.delete(x.id);D[x.id]=Math.max(Date.now(),uOf(x))}m.set(w.id,n)}
  const rf=R.folders,lf={list:folders,at:fAt};let F;if(!rf)F=lf;else if(gBase!=null&&lf.at<=gBase)F=rf;else if(gBase!=null&&rf.at<=gBase)F=lf;else{const u=[...new Set([...rf.list,...folders])].sort((a,b)=>a.localeCompare(b,'ja'));F=canon(u)===canon(rf.list)?rf:{list:u,at:Date.now()}}
  const mine={...S};delete mine.sync;delete mine.jump;const T=R.set&&(R.set.at||0)>=(S.at||0)?R.set:S.at?mine:R.set||null;return{items:[...m.values()].sort((a,b)=>b.at-a.at),dead:D,folders:F,set:T}}
function gTake(o){gApply=true;try{const same=canon(items.map(({p,...x})=>x))===canon(o.items)&&canon(folders)===canon(o.folders.list);items=o.items.map(x=>({...x}));dead=o.dead;folders=[...o.folders.list];fAt=o.folders.at;LS('qrnote.fat',fAt);gBase=fAt;LS('qrnote.fbase',gBase);local();
    if(o.set&&(o.set.at||0)>(S.at||0)){const{sync,jump}=S;Object.assign(S,o.set,{sync,jump});LS('qrnote.set',S);theme();if(pane!=='make')form();if(!$('p-set').hidden&&sub!=='端末間の同期')settings();if(S.lock&&!open&&(pane==='log'||pane==='photo'))go('')}
    if(!same&&!document.querySelector('.line .slide[style*="translate"]'))draw()}finally{gApply=false}}
async function gRun(){if(!gc||inClaude)return;if(gBusy){gMore=true;return}gBusy=true;gMore=false;clearTimeout(gTimer);const c=gc;gShow();
  try{for(let i=0;;i++){const f=await gPull(c);if(gc!==c)return;if(f&&f.salt!==c.salt)throw new GE('保存先が作り直されています。いちど切って、つなぎ直してください');const R=f?await gOpen(c.key,f):{};if(gc!==c)return;const o=gMerge(R),t=canon(o);gTake(o);if(f&&t===canon(R))break;
      const iv=crypto.getRandomValues(new Uint8Array(12)),data=b64(new Uint8Array(await crypto.subtle.encrypt({name:'AES-GCM',iv},c.key,await zip(t)))),w={name:'qr-note',email:c.mail},r=await api(c,`/repos/${c.repo}/contents/${GF}`,{method:'PUT',body:JSON.stringify({message:'sync',content:btoa(JSON.stringify({v:1,salt:c.salt,iv:b64(iv),data})),committer:w,author:w,...(f&&{sha:f.sha})})});
      if(r.ok)break;if((r.status===409||r.status===422)&&i<5){await new Promise(k=>setTimeout(k,300+Math.random()*900*(i+1)));continue}throw new GE(r.status===404?'リポジトリが見つからないか、書きこむ権限がありません':'GitHubに保存できませんでした（'+r.status+'）')}
    gErr='';gLast=Date.now()}catch(e){if(gc===c)gErr=e instanceof GE?e.message:'同期できませんでした'}finally{gBusy=false;gShow();if(gMore&&gc){gMore=false;gTimer=setTimeout(gRun,1500)}}}
function qSync(){if(gApply||!gc)return;if(gBusy){gMore=true;return}clearTimeout(gTimer);gTimer=setTimeout(gRun,2000)}
const gState=()=>!gc?'オフ':gBusy?'同期中':gErr?'止まっています':'オン',gShow=()=>{const e=$('gstat');if(e)e.textContent=gErr||(gBusy?'同期しています':gLast?new Date(gLast).toLocaleTimeString('ja-JP',{hour:'2-digit',minute:'2-digit'})+' に同期しました':'まだ同期していません')};
async function gJoin(repo,token,pw){repo=repo.trim().replace(/^https?:\/\/github\.com\//i,'').replace(/(\.git)?\/*$/,'');token=token.trim();if(!/^[\w.-]+\/[\w.-]+$/.test(repo))throw new GE('保存先は「ユーザー名/リポジトリ名」の形で入れてください');if(!token)throw new GE('トークンを入れてください');if([...pw].length<8)throw new GE('合言葉は8文字以上にしてください');
  const c={repo,token},r=await api(c,'/repos/'+repo);if(!r.ok)throw new GE('リポジトリが見つかりません。名前と、トークンの対象を確かめてください');const j=await r.json();if(!j.private)throw new GE('このリポジトリは公開されています。非公開のものを使ってください');
  let u={};try{u=await(await api(c,'/user')).json()}catch(e){}c.mail=u.id?`${u.id}+${u.login}@users.noreply.github.com`:repo.split('/')[0]+'@users.noreply.github.com';
  const f=await gPull(c),salt=f?ub64(f.salt):crypto.getRandomValues(new Uint8Array(16));c.salt=b64(salt);c.key=await gkey(pw,salt);if(f)await gOpen(c.key,f);await kv.set(c);gBase=null;LS('qrnote.fbase',null);gErr='';gLast=0;gc=c;navigator.storage?.persist?.().catch(()=>{});await gRun()}
if(!inClaude){kv.get().then(c=>{if(c){gc=c;gRun()}}).catch(()=>{});addEventListener('online',()=>gRun());document.addEventListener('visibilitychange',()=>{if(!gc)return;if(document.hidden){if(gTimer)gRun()}else gRun()});setInterval(()=>{if(gc&&!document.hidden)gRun()},60000)}
if(!inClaude&&document.querySelector('link[rel=manifest]')&&'serviceWorker'in navigator)navigator.serviceWorker.register('sw.js').catch(()=>{});

/* ---- 圧縮と暗号 ---- */
const B='0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ $%*+-./:';
const b45=u=>{let s='';for(let i=0;i<u.length;i+=2){let n=i+1<u.length?u[i]*256+u[i+1]:u[i];for(let k=i+1<u.length?3:2;k--;){s+=B[n%45];n=n/45|0}}return s};
const u45=s=>{const o=[];for(let i=0;i<s.length;i+=3){const c=[...s.slice(i,i+3)].map(x=>B.indexOf(x)),n=c[0]+c[1]*45+(c[2]||0)*2025;if(c.includes(-1)||!(n<65536))throw 0;c.length>2?o.push(n>>8,n&255):o.push(n)}return new Uint8Array(o)};
const pipe=async(u,t)=>new Uint8Array(await new Response(new Blob([u]).stream().pipeThrough(t)).arrayBuffer());
const zip=t=>pipe(new TextEncoder().encode(t),new CompressionStream('deflate-raw')),unzip=async u=>new TextDecoder().decode(await pipe(u,new DecompressionStream('deflate-raw')));
const key=async(pw,salt)=>crypto.subtle.deriveKey({name:'PBKDF2',salt,iterations:200000,hash:'SHA-256'},await crypto.subtle.importKey('raw',new TextEncoder().encode(pw),'PBKDF2',false,['deriveKey']),{name:'AES-GCM',length:256},false,['encrypt','decrypt']);
const seal=async(t,pw)=>{const s=crypto.getRandomValues(new Uint8Array(16)),iv=crypto.getRandomValues(new Uint8Array(12)),c=new Uint8Array(await crypto.subtle.encrypt({name:'AES-GCM',iv},await key(pw,s),await zip(t)));const o=new Uint8Array(28+c.length);o.set(s);o.set(iv,16);o.set(c,28);return'QRNE:'+b45(o)};
const unseal=async(t,pw)=>{const u=u45(t.slice(5));return unzip(new Uint8Array(await crypto.subtle.decrypt({name:'AES-GCM',iv:u.slice(16,28)},await key(pw,u.slice(0,16)),u.slice(28))))};

/* ---- 中身の見分け ---- */
const wifi=t=>{const o={};for(const m of t.slice(5).matchAll(/([A-Z]):((?:\\.|[^;\\])*);/g))o[m[1]]=m[2].replace(/\\(.)/g,'$1');return o};
const host=u=>{try{return new URL(u).hostname}catch(e){return u}};
const kind=it=>{const t=it.text.trim();for(const[r,k]of[[/^https?:\/\//i,'リンク'],[/^WIFI:/i,'Wi-Fi'],[/^mailto:|^MATMSG:/i,'メール'],[/^sms(to)?:/i,'SMS'],[/^tel:/i,'電話'],[/^geo:/i,'位置'],[/^BEGIN:VCARD|^MECARD:/i,'連絡先'],[/^BEGIN:(VEVENT|VCALENDAR)/i,'予定'],[/^facetime(-audio)?:/i,'FaceTime'],[/^shortcuts:/i,'ショートカット'],[/^FIDO:/i,'パスキー'],[/^QRNE:/,'暗号']])if(r.test(t))return k;return LINEAR.concat('DataBarExp').includes(it.fmt)||/^(EAN|UPC|ISBN|Code|Data[Bb]ar|ITF)/.test(it.fmt||'')?'バーコード':'文字'};
/* パスキー用のコード（FIDO:/＋数字）。処理できるのは端末のOSだけ。iPhoneはWebアプリからのFIDO:リンクを受けつけない（実機で確認）ので、何のコードかを伝えて案内する。一度きりの合図なので、履歴・コピー・写真には残さない */
const isKey=t=>/^FIDO:/i.test(t.trim());
function keyInfo(t){const m=t.trim().match(/^FIDO:\/(\d{20,1200})$/i);if(!m)return null;const o={at:0,op:''},B=[],L={3:1,5:2,8:3,10:4,13:5,15:6,17:7};
  try{for(let i=0;i<m[1].length;i+=17){const c=m[1].slice(i,i+17),n=L[c.length];if(!n)throw 0;let v=BigInt(c);for(let k=0;k<n;k++){B.push(Number(v&255n));v>>=8n}if(v)throw 0}
    let i=0;const rd=()=>{const b=B[i++],T=b>>5;let n=b&31;if(b===undefined||n>27&&T!==7)throw 0;if(n>=24&&n<=27){const k=1<<n-24;n=0;for(let j=0;j<k;j++)n=n*256+B[i++]}if(T===0)return n;if(T===1)return-1-n;if(T===2||T===3){const a=B.slice(i,i+=n);return T===3?String.fromCharCode(...a):a}if(T===4)return Array.from({length:n},rd);if(T===5){const q={};for(let j=0;j<n;j++){const k=rd();q[k]=rd()}return q}return b===0xf5?true:b===0xf4?false:null};
    const q=rd();if(typeof q[3]==='number')o.at=q[3]*1000;if(typeof q[5]==='string')o.op=q[5]}catch(e){}return o}
const KN=['リンク','文字','連絡先','Wi-Fi','メール','SMS','電話','位置','予定','バーコード','暗号','パスキー','FaceTime','ショートカット'];
const cutName=t=>{try{return new URL(t).searchParams.get('name')||t}catch(e){return t}};
const un=s=>s.replace(/\\n/gi,'\n').replace(/\\(.)/g,'$1');
const card=t=>{const o={};if(/^MECARD:/i.test(t)){const g=k=>un((t.match(new RegExp('[:;]'+k+':((?:\\\\.|[^;])*)','i'))||[])[1]||'');Object.assign(o,{name:g('N').replace(',',' '),tel:g('TEL'),mail:g('EMAIL'),org:g('ORG'),url:g('URL')})}else{const g=k=>un((t.match(new RegExp('^(?:item\\d+\\.)?'+k+'(?:;[^:\\n]*)?:(.*)$','mi'))||[])[1]||'').trim();Object.assign(o,{name:g('FN')||g('N').split(';').filter(Boolean).join(' '),org:g('ORG').replace(/;/g,' '),tel:g('TEL').replace(/^tel:/i,''),mail:g('EMAIL'),url:g('URL')})}return o};
const ev=t=>{const g=k=>un((t.match(new RegExp('^'+k+'(?:;[^:\\n]*)?:(.*)$','mi'))||[])[1]||'').trim(),d=s=>{const m=s.match(/^(\d{4})(\d\d)(\d\d)(?:T(\d\d)(\d\d)(\d\d)?(Z?))?/);if(!m)return s;const x=m[7]?new Date(Date.UTC(+m[1],m[2]-1,+m[3],+m[4],+m[5])):new Date(+m[1],m[2]-1,+m[3],+(m[4]||0),+(m[5]||0));return x.toLocaleString('ja-JP',{year:'numeric',month:'long',day:'numeric',weekday:'short',...(m[4]&&{hour:'2-digit',minute:'2-digit'})})};return{t:g('SUMMARY'),s:d(g('DTSTART')),e:d(g('DTEND')),l:g('LOCATION')}};
const sms=t=>{const m=t.match(/^sms(?:to)?:([^:?]*)(?::([\s\S]*)|\?(?:.*&)?body=([^&]*))?/i)||[];let b=m[2]||'';if(m[3])try{b=decodeURIComponent(m[3])}catch(e){b=m[3]}return{n:m[1]||'',b}};
const mail=t=>{if(/^mailto:/i.test(t))return{href:t,txt:(()=>{try{const u=new URL(t);return`${decodeURIComponent(u.pathname)}${u.searchParams.get('subject')?'\n件名　'+u.searchParams.get('subject'):''}${u.searchParams.get('body')?'\n'+u.searchParams.get('body'):''}`}catch(e){return t}})()};const g=k=>(t.match(new RegExp(k+':((?:\\\\.|[^;])*);','i'))||[])[1]||'';return{href:`mailto:${g('TO')}?subject=${encodeURIComponent(un(g('SUB')))}&body=${encodeURIComponent(un(g('BODY')))}`,txt:`${g('TO')}\n件名　${un(g('SUB'))}\n${un(g('BODY'))}`}};
const read=it=>{const t=it.text.trim(),k=kind(it),L=a=>a.filter(x=>x[1]).map(x=>x.join('　')).join('\n');
  if(k==='Wi-Fi'){const w=wifi(t);return`ネットワーク　${w.S||''}\nパスワード　${w.P||'なし'}`}
  if(k==='連絡先'){const c=card(t);return L([['名前',c.name],['所属',c.org],['電話',c.tel],['メール',c.mail],['サイト',c.url]])||t}
  if(k==='予定'){const e=ev(t);return L([['予定',e.t],['開始',e.s],['終了',e.e],['場所',e.l]])||t}
  if(k==='SMS'){const s=sms(t);return s.n+(s.b?'\n'+s.b:'')}if(k==='メール')return mail(t).txt;if(k==='FaceTime'){let x=t.replace(/^[^:]*:(\/\/)?/,'');try{x=decodeURIComponent(x)}catch(e){}return x+(/^facetime-audio/i.test(t)?'\n音声だけ':'')}if(k==='ショートカット')return cutName(t);if(k==='電話')return t.slice(4);if(k==='位置')return t.slice(4).split('?')[0].replace(',','、');
  if(k==='暗号')return'パスワードで守られています';if(k==='パスキー'){const q=keyInfo(t);return q?q.op==='mc'?'パスキーを登録するコード':q.op==='ga'?'パスキーでログインするコード':'パスキー用のコード':'パスキー用のコードですが、中身がこわれています'}return t};
const title=it=>it.name||(kind(it)==='リンク'?host(it.text.trim()):read(it).split('\n')[0].slice(0,60));
const stamp=a=>{const d=new Date(a),z=n=>String(n).padStart(2,'0');return`${d.getFullYear()}/${z(d.getMonth()+1)}/${z(d.getDate())} ${z(d.getHours())}:${z(d.getMinutes())}`};
const SHORT=/^(bit\.ly|tinyurl\.com|t\.co|goo\.gl|ow\.ly|is\.gd|buff\.ly|x\.gd|qr\.paps\.jp|onl\.(la|tl|sc|bz|jp)|ux\.nu|00m\.in|urx\d?\.\w+|rebrand\.ly|cutt\.ly|lnkd\.in|youtu\.be|amzn\.to|lin\.ee|qr\.quel\.jp|me-qr\.com|qrco\.de|v\.gd|t\.ly)$/i;
function look(u){const w=[];let p;try{p=new URL(u)}catch(e){return{w:['リンクの形が正しくありません'],to:''}}let to='';
  if(SHORT.test(p.hostname)){w.push('短縮URLです。ひらくまで行き先がわかりません');if(p.hostname==='bit.ly')to=u.replace(/[?#].*$/,'')+'+';if(p.hostname==='tinyurl.com')to='https://preview.tinyurl.com'+p.pathname}
  if(p.protocol==='http:')w.push('暗号化されていない通信です（http）');if(/xn--/.test(p.hostname))w.push('まぎらわしい文字がサイト名に入っているかもしれません');if(/^[\d.]+$|^\[/.test(p.hostname))w.push('サイト名がなく、数字の住所だけです');if(p.username)w.push('@より前は、本当のサイト名ではありません');
  for(const v of p.searchParams.values())if(/^https?:\/\//i.test(v)&&host(v)!==p.hostname)w.push('別のサイトへ移るかもしれません：'+host(v));return{w,to}}

/* ---- 履歴の画面 ---- */
let fol='',favOnly=false,view='',selOn=false,sel=new Set;
const shown=()=>{const q=$('q').value.trim().toLowerCase();return items.filter(it=>(!fol||it.folder===fol)&&(!favOnly||it.fav)&&(!view||(view==='memo'?!!it.memo:(view==='made')===!!it.made))&&(!q||(title(it)+' '+(it.memo||'')+' '+it.text+' '+read(it)+' '+kind(it)).toLowerCase().includes(q)))};
const writeMemo=async it=>{const v=await ask('ひとことメモ',{value:it.memo||'',note:title(it)});if(v===undefined)return;const now=items.find(x=>x.id===it.id);if(!now)return;const n={...now,memo:v.trim()};if(!n.memo)delete n.memo;put(n);toast(n.memo?'メモを残しました':'メモを消しました');return n};
/* ホーム：最後に読んだものへメモを書く入口。読むときの流れは止めない */
/* ホームの「さっき読み取ったコード」。読むと出て、下へスワイプでしまい、上へスワイプでまた出る */
const newest=()=>items.reduce((a,x)=>x.made||a&&a.at>=x.at?a:x,null),setLast=(it,on)=>LS('qrnote.last',{k:it.id+it.at,on,t:Date.now()});let lkey='';
function lastOne(peek){const it=newest(),m=LS('qrnote.last'),ok=!!it&&(!S.lock||open)&&(peek===true||m?.on&&m.k===it.id+it.at&&Date.now()-m.t<864e5);$('last').hidden=!ok;$('grab').hidden=!it;$('grab').setAttribute('aria-expanded',ok);if(!ok)return false;
  $('last-w').innerHTML=`<span>${esc(title(it))}<small>${it.memo?esc(it.memo):esc(kind(it)==='リンク'?'URL':kind(it))+'　'+stamp(it.at).slice(-5)}</small></span>`;$('last-w').onclick=()=>show(it,'');$('last-m').innerHTML=I.edit;$('last-m').onclick=()=>writeMemo(it);$('last-q').onclick=()=>full(it);
  const key=[it.id,it.text,it.fmt].join('|');if(key!==lkey){lkey=key;const q=$('last-q');q.innerHTML=I[kind(it)]||I.scan||'';const f=TYPES[it.fmt]&&it.fmt!=='DataBarExp'?it.fmt:'QRCode';paint(it.text,{...PLAIN,...it.look,fmt:f},240).then(c=>{if(key===lkey){const i=new Image;i.alt='';i.src=c.toDataURL();q.replaceChildren(i)}}).catch(()=>{})}return true}
function draw(){lastOne();
  if(fol&&!folders.includes(fol))fol='';for(const s of sel)if(!items.some(x=>x.id===s))sel.delete(s);
  $('folder').innerHTML=(fol?I.mv:'')+`<span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${esc(fol||'すべて')}</span>`+I.down;
  const a=shown(),was=quick?new Map:lineY();$('list').innerHTML=a.slice(0,300).map(it=>{const k=kind(it),s=sel.has(it.id);return`<div class="line" data-line="${esc(it.id)}"><span class="bh bl">${ic(STAR)}${it.fav?'はずす':'お気に入り'}</span><span class="bh br">削除${I.del}</span><div class="slide"><button class="row ${s?'sel':''}" data-id="${esc(it.id)}" ${selOn?`aria-pressed="${s}"`:''}><span class="ic" style="${tint(KN.indexOf(k))}">${s?I.ok:I[k]}</span><span><em>${k==='リンク'?'URL':k}</em>${it.name?`<b>${esc(it.name)}</b>`:''}<p>${esc(read(it))}</p>${it.memo?`<p class="mm">${esc(it.memo)}</p>`:''}<small>${stamp(it.at)} • ${it.made?'作成':'スキャン'}${S.cnt?` • ${it.n||1}回`:''}</small></span></button><button class="star" data-star="${esc(it.id)}" aria-pressed="${!!it.fav}" aria-label="お気に入り">${ic(STAR,'sv')}</button></div></div>`}).join('')+(a.length>300?`<p class="none">ほか${a.length-300}件は検索で出せます</p>`:'')||`<p class="none">${items.length?'あてはまる履歴はありません':'まだ履歴はありません'}</p>`;
  $('r-sel').setAttribute('aria-pressed',selOn);const n=sel.size;$('r-del').disabled=$('r-mv').disabled=!n;$('r-star').disabled=selOn&&!n;$('r-star').setAttribute('aria-pressed',!selOn&&favOnly);$('r-star').setAttribute('aria-label',selOn?'お気に入りに入れる・はずす':'お気に入りだけ表示');$('r-eye').setAttribute('aria-pressed',!!view);$('r-out').disabled=selOn&&!n;settle(was)}
let quick=false;$('q').oninput=()=>{quick=true;try{draw()}finally{quick=false}};
const pop=el=>calm()||el?.animate([{transform:'scale(.4) rotate(-40deg)'},{transform:'scale(1.45) rotate(8deg)',offset:.55},{transform:'none'}],{duration:420,easing:'ease-out'});
$('list').onclick=e=>{const st=e.target.closest('[data-star]');if(st){const it=items.find(x=>x.id===st.dataset.star);put({...it,fav:!it.fav});if(!it.fav)pop(document.querySelector(`[data-star="${CSS.escape(it.id)}"] svg`));return}const b=e.target.closest('[data-id]');if(!b)return;const id=b.dataset.id;if(selOn){sel.has(id)?sel.delete(id):sel.add(id);draw()}else show(items.find(x=>x.id===id))};
const chosen=()=>items.filter(x=>sel.has(x.id)),endSel=()=>{selOn=false;sel.clear();draw()};
$('r-sel').onclick=()=>{selOn=!selOn;sel.clear();draw()};
$('r-del').onclick=()=>{const a=chosen();endSel();drop(...a);toast(a.length+'件を削除しました',()=>put(...a))};
$('r-star').onclick=()=>{if(!selOn){favOnly=!favOnly;draw();return}const a=chosen(),v=!a.every(x=>x.fav);endSel();put(...a.map(x=>({...x,fav:v})))};
$('r-eye').onclick=async()=>{const v=await pick('表示',[['','すべて'],['scan','スキャンしたもの'],['made','作成したもの'],['memo','メモがあるもの']].map(([v,label])=>({v,label,on:v===view})));if(v!==undefined){view=v;draw()}};
$('r-out').onclick=async()=>{const a=selOn?chosen():shown();if(selOn){exportAs(a);return}const v=await pick('履歴のファイル',[...(a.length?[{v:'out',label:`書き出す（${a.length}件・${S.exp==='TXT'?'テキスト':S.exp}）`}]:[]),{file:'.csv,.json,.txt,text/csv,application/json,text/plain',label:'ファイルから読みこむ'}]);if(v==='out')exportAs(a);if(v instanceof File)importFile(v)};
const newF=async()=>{const v=(await ask('フォルダの名前'))?.trim();if(v){folders.push(v);saveF()}return v};
$('folder').onclick=async()=>{const v=await pick('フォルダ',[{v:'',label:'すべて',on:!fol},...folders.map(f=>({v:f,label:`${f}（${items.filter(x=>x.folder===f).length}）`,on:f===fol})),{v:1,label:'新しいフォルダ'},...(fol?[{v:2,label:`「${fol}」の名前を変える`},{v:3,label:`「${fol}」をなくす（中身は残る）`}]:[])]);
  if(v===undefined)return;const swap=n=>{const a=items.filter(x=>x.folder===fol).map(x=>({...x,folder:n}));folders=folders.filter(x=>x!==fol);if(n)folders.push(n);fol=n;if(a.length)put(...a);saveF()};
  if(v===1){const n=await newF();if(n)fol=n}else if(v===2){const n=(await ask('フォルダの名前',{value:fol}))?.trim();if(n&&n!==fol)swap(n)}else if(v===3)swap('');else fol=v;draw()};
async function move(a){const v=await pick('フォルダに移動',[{v:'',label:'フォルダに入れない'},...folders.map(f=>({v:f,label:f,on:a.length===1&&a[0].folder===f})),{v:1,label:'新しいフォルダ'}]);if(v===undefined)return;const f=v===1?await newF():v;if(f===undefined||v===1&&!f)return;put(...a.map(x=>({...x,folder:f})));toast(f?`「${f}」に移しました`:'フォルダから出しました');return true}
$('r-mv').onclick=async()=>{if(await move(chosen()))endSel()};
function exportAs(a){const c=s=>'"'+String(s).replace(/"/g,'""')+'"',H=['日時','名前','種類','コード','中身','フォルダ','お気に入り','回数','状態','メモ'],R=a.map(i=>[stamp(i.at),i.name||'',kind(i),TYPES[i.fmt]||i.fmt||'',i.text,i.folder||'',i.fav?'○':'',i.n||1,i.made?'作成':'スキャン',i.memo||'']);
  const[x,m,t]=S.exp==='JSON'?['json','application/json',JSON.stringify(R.map((r,k)=>{const{p,...full}=a[k];return{...Object.fromEntries(r.map((v,i)=>[H[i],v])),_:full}}),null,1)]:S.exp==='TXT'?['txt','text/plain',a.map(i=>i.text).join('\n')]:['csv','text/csv','\ufeff'+[H,...R].map(r=>r.map(c).join(',')).join('\r\n')];
  saveFile('qr-note.'+x,new Blob([t],{type:m})).then(r=>r&&toast(a.length+'件を書き出しました'))}

/* ---- 1件の表示 ---- */
let cur=null;
let plain='';
const memoBtn=()=>{const b=$('t-memo');b.hidden=!items.some(x=>x.id===cur.id);b.className=cur.memo?'':'no';b.innerHTML=I.edit+`<span>${esc(cur.memo||'ひとことメモ')}</span>`};$('t-memo').onclick=async()=>{const n=await writeMemo(cur);if(n){cur=n;memoBtn()}};
/* パスキー：標準カメラをひらく公式のリンクはないので、本人が作ったショートカットを動かしてカメラをひらく（コードの中身は渡さない） */
const CAMCUT='カメラをひらく';
/* Wi-Fi：Webアプリからは直接つなげないので、読んだ中身を画像のコードで出し、iPhoneの「画像のQRコードを長押し」の機能にまかせる */
let hseq=0;async function hold(it,cap){const me=++hseq,f=$('hold');f.hidden=!cap;f.replaceChildren();if(!cap)return;const i=new Image,c=document.createElement('figcaption');i.alt='長押しするQRコード';i.width=i.height=160;i.draggable=false;c.textContent=cap;f.append(i,c);
  try{const v=await paint(it.text.trim(),{...PLAIN,fmt:'QRCode'},704);if(me===hseq)i.src=v.toDataURL()}catch(e){if(me===hseq)f.hidden=true}}
function show(it,head){cur=it;plain='';memoBtn();const k=kind(it),t=it.text.trim();
  $('meta').textContent=head||`${k==='リンク'?'URL':k}　${TYPES[it.fmt]||''}　${stamp(it.at)}`;$('name').value=it.name||'';$('name').placeholder=title({...it,name:''});$('body').textContent=read(it);
  const btn=(h,x,q)=>`<a class="btn ${q?'quiet':'dark'}" target="_blank" rel="noopener noreferrer" href="${esc(h)}">${x}</a>`,ac=(id,x)=>`<button class="quiet" data-a="${id}">${x}</button>`;let g='',w='';
  if(k==='リンク'){g=btn(t,'ひらく');if(S.dest){const r=look(t);w=`<li class="dest">行き先　<b>${esc(host(t))}</b></li>`+r.w.map(x=>`<li>${esc(x)}</li>`).join('');if(r.to)g+=btn(r.to,'行き先を先に見る',1);if(r.w.length)g+=btn('https://transparencyreport.google.com/safe-browsing/search?url='+encodeURIComponent(t),'Googleで安全か調べる',1)}}
  if(k==='バーコード')g=btn('https://www.google.com/search?q='+encodeURIComponent(t),'Webで調べる');
  if(k==='電話')g=btn(t,'電話をかける');if(k==='FaceTime')g=btn(t,'FaceTimeをかける');if(k==='ショートカット')g=btn(t,'ショートカットを動かす');if(k==='メール')g=btn(mail(t).href,'メールを書く');if(k==='SMS'){const s=sms(t);g=btn(`sms:${s.n}${s.b?'?&body='+encodeURIComponent(s.b):''}`,'メッセージを書く')}
  if(k==='位置'){const q=encodeURIComponent(t.slice(4).split('?')[0]);g=btn('https://www.google.com/maps/search/?api=1&query='+q,'Googleマップで見る')+btn('https://maps.apple.com/?q='+q,'Appleマップで見る',1)}
  if(k==='Wi-Fi'&&wifi(t).P)g=ac('pw','パスワードをコピー');if(k==='予定')g=ac('ics','カレンダー用ファイルを保存');if(k==='暗号')g=ac('open','パスワードを入れてひらく');
  if(k==='連絡先'){const c=card(t);g=(inClaude?'':ac('vcf','連絡先ファイルを保存'))+(c.tel?btn('tel:'+c.tel,'電話をかける',1):'')+(c.mail?btn('mailto:'+c.mail,'メールを書く',1):'')+(inClaude&&c.tel?ac('ctel','電話番号をコピー'):'')}
  const key=k==='パスキー';if(key){const q=keyInfo(t),old=q?.at&&Date.now()-q.at>6e5;w=q?`${old?'<li>時間がたっているので、使えないかもしれません。相手の画面でコードを出しなおしてください。</li>':''}<li>自分の目の前の画面に出したコードだけに使ってください。</li>`:'';if(q&&!inClaude){w+=`<li>カメラがひらかないときは、ショートカットアプリに「${CAMCUT}」があるか確かめてください。</li>`;g=`<a class="btn dark" href="shortcuts://run-shortcut?name=${encodeURIComponent(CAMCUT)}">iPhoneのカメラで読み取る</a>`}}
  $('sheet').classList.toggle('key',key&&!items.some(x=>x.id===it.id));
  hold(it,inClaude?'':k==='Wi-Fi'&&wifi(t).S?'コードを長押しして、出てきたメニューからつなぐ':'');
  $('warn').innerHTML=w;$('go').innerHTML=g;
  for(const[i,c,l]of[['copy','copy','コピー'],['full','full','全画面'],['mv','mv','フォルダ'],['qr','edit','編集'],['del','del','削除']])$('t-'+i).innerHTML=I[c]+l;star();if(!$('sheet').open)$('sheet').showModal()}
const star=()=>{const b=$('t-star');b.innerHTML=ic(STAR,'sv')+'お気に入り';b.firstChild.style.color=cur.fav?'var(--acc)':'';b.setAttribute('aria-pressed',!!cur.fav)};
$('go').onclick=async e=>{const a=e.target.closest('[data-a]')?.dataset.a,t=cur.text.trim();if(a==='ctel')copy(card(t).tel,'電話番号をコピーしました');if(a==='pw')copy(wifi(t).P,'パスワードをコピーしました');
  if(a==='ics')saveFile('event.ics',new Blob([/^BEGIN:VCAL/i.test(t)?t:`BEGIN:VCALENDAR\r\nVERSION:2.0\r\nPRODID:-//QRnote//JA\r\n${t.replace(/\r?\n/g,'\r\n')}\r\nEND:VCALENDAR`],{type:'text/calendar'}));
  if(a==='vcf'){const c=card(t);saveFile('contact.vcf',new Blob([/^BEGIN/i.test(t)?t:vcard({cn:c.name,ctel:c.tel,cmail:c.mail,corg:c.org,curl:c.url})],{type:'text/vcard'}))}
  if(a==='open'){const pw=await ask('パスワード',{type:'password'});if(pw)try{const p=await unseal(t,pw);plain=p;$('body').textContent=p;$('go').innerHTML=/^https?:\/\//i.test(p)?`<a class="btn dark" target="_blank" rel="noopener noreferrer" href="${esc(p)}">ひらく</a>`:''}catch(x){toast('ひらけませんでした。パスワードをたしかめてください')}}};
const edit=o=>{cur={...cur,...o};if(items.some(x=>x.id===cur.id))put(cur)};
$('name').onchange=()=>edit({name:$('name').value.trim()});$('name').onkeydown=e=>{if(e.key==='Enter'&&!e.isComposing)e.target.blur()};
$('t-copy').onclick=()=>copy(plain||cur.text);$('sheet').onclose=()=>{const v=$('name').value.trim();plain='';if(cur&&v!==(cur.name||''))edit({name:v})};$('t-star').onclick=()=>{edit({fav:!cur.fav});star();if(cur.fav)pop($('t-star').firstChild)};$('t-mv').onclick=async()=>{const c=cur;if(await move([c]))cur=items.find(x=>x.id===c.id)||c};
$('t-del').onclick=()=>{const it=cur;$('name').value=it.name||'';$('sheet').close();drop(it);toast('削除しました',()=>put(it))};
$('t-full').onclick=()=>full(cur);let fit0=null,fullF='QRCode',fseq=0;$('fullb').onclick=()=>$('full').close();
function full(it){fit0=it;const f=TYPES[it.fmt]&&it.fmt!=='DataBarExp'?it.fmt:'QRCode',o=[...new Set([f,...MATRIX,'Code128','Code39','EAN13','EAN8','Codabar','ITF'])];fullF=f;$('fullf').onclick=async()=>{const v=await pick('コードの種類',o.map(x=>({v:x,label:TYPES[x],on:x===fullF})));if(v){fullF=v;fullDraw()}};$('full').showModal();$('full').querySelector('.x').focus();fullDraw();if(!calm())$('fulli').animate([{transform:'scale(.6)',opacity:0},{transform:'none',opacity:1}],{duration:260,easing:'cubic-bezier(.2,1.3,.4,1)'})}
async function fullDraw(){const cur=fit0,f=fullF,i=$('fulli'),me=++fseq;$('fullf').innerHTML=TYPES[f]+'<span style="color:#666">種類を変える</span>';$('fullt').textContent=title(cur);try{const c=await paint(cur.text,f===cur.fmt||!cur.fmt?{...PLAIN,...cur.look,fmt:f}:{...PLAIN,fmt:f},1200);if(me!==fseq)return;i.src=c.toDataURL();i.hidden=false;i.alt=TYPES[f]}catch(e){if(me!==fseq)return;i.hidden=true;$('fullt').textContent=`この中身は、${TYPES[f]}では表せません`}}


/* ---- 読み取りの部品 ---- */
let zx;const engine=()=>zx??=new Promise((ok,ng)=>{const s=document.createElement('script');s.src='zxing-wasm.js';s.onload=()=>{try{const b=atob(window.ZXING_WASM),u=new Uint8Array(b.length);for(let i=0;i<b.length;i++)u[i]=b.charCodeAt(i);delete window.ZXING_WASM;ZXingWASM.prepareZXingModule({overrides:{wasmBinary:u.buffer},fireImmediately:true}).then(()=>ok(ZXingWASM),ng)}catch(e){ng(e)}};s.onerror=ng;document.body.append(s)}).catch(e=>{zx=null;throw e});
const opts=(n,all)=>({formats:Object.keys(TYPES).filter(t=>all||!S.off.includes(t)),maxNumberOfSymbols:n});
/* カメラ用：2つの裏方が交代で、見る範囲と読み方を変えながら探す */
let crew=null;const hire=()=>crew??=(async()=>{const mk=()=>new Promise(ok=>{let w;try{w=new Worker('scan-worker.js')}catch(e){return ok(null)}const t=setTimeout(()=>{w.terminate();ok(null)},12000),wait=new Map;let id=0;w.onerror=()=>{clearTimeout(t);wait.forEach(f=>f([]));ok(null)};
  w.onmessage=e=>{if('ready'in e.data){clearTimeout(t);ok(e.data.ready?{run:(im,o)=>new Promise(f=>{const k=++id;wait.set(k,f);setTimeout(()=>{if(wait.delete(k)){f([]);crew=null}},6000);w.postMessage({id:k,buf:im.data.buffer,w:im.width,h:im.height,o},[im.data.buffer])})}:null);return}wait.get(e.data.id)?.(e.data.r);wait.delete(e.data.id)}});
  const a=(await Promise.all([mk(),mk()])).filter(Boolean);if(a.length)return a;const z=await engine();return[{run:async(im,o)=>(await z.readBarcodes(im,o)).filter(r=>r.isValid&&r.text)}]})();
/* c＝枠（正方形）のうち調べる割合、m＝調べる大きさ。1回に調べる量を増やしすぎると遅くなる（tests/speed.mjs で測る） */
const LOOKS=[{c:1,m:960},{c:.7,m:1000,h:1},{c:1,m:1440,h:1},{c:.5,m:1080,h:1,b:'GlobalHistogram'},{c:1,m:800,h:1,d:1},{c:.45,m:1300,h:1}];
const scan=async(cv,n,all)=>{const z=await engine(),f=Object.keys(TYPES).filter(t=>all||!S.off.includes(t)),h=all||S.boost;if(!f.length)return[];return(await z.readBarcodes(cv.getContext('2d',{willReadFrequently:true}).getImageData(0,0,cv.width,cv.height),{formats:f,tryHarder:h,tryRotate:h,tryInvert:h,tryDownscale:h,maxNumberOfSymbols:n})).filter(r=>r.isValid&&r.text)};
let ac;const wake=()=>{try{ac??=new AudioContext;if(ac.state==='suspended')ac.resume()}catch(e){}};addEventListener('pointerdown',wake,true);
function signal(){if(S.vib)navigator.vibrate?.(60);if(S.snd&&ac)try{const o=ac.createOscillator(),g=ac.createGain(),t=ac.currentTime;o.frequency.value=1040;g.gain.setValueAtTime(.16,t);g.gain.exponentialRampToValueAtTime(.001,t+.14);o.connect(g).connect(ac.destination);o.start(t);o.stop(t+.15)}catch(e){}}
async function take(r){let text=r.text,z;if(text.startsWith('QRNZ:'))try{text=await unzip(u45(text.slice(5)));z=true}catch(e){}
  const f=String(r.format),fmt=TYPES[f]?f:Object.keys(TYPES).sort((a,b)=>b.length-a.length).find(t=>f.replace(/[-_ ]/g,'').toLowerCase().includes(t.toLowerCase()))||f,old=items.find(x=>x.text===text&&!x.made);
  const it=old?{...old,at:Date.now(),n:(old.n||1)+1}:{id:crypto.randomUUID(),text,fmt,at:Date.now(),n:1,...(z&&{z}),...(fol&&!S.lock&&{folder:fol})};if(S.log&&!isKey(text)){setLast(it,true);put(it)}return it}
let later1='';addEventListener('click',e=>{if(!later1)return;const t=later1;later1='';if(e.target.closest('#t-copy,[data-a=pw]'))return;navigator.clipboard?.writeText(t).then(()=>toast('コピーしました'),()=>{})},true);
async function found(rs){signal();const fk=rs.find(r=>isKey(r.text));if(fk)rs=[fk];const a=[];for(const r of rs)a.push(await take(r));const it=a[0];if(S.copy&&!fk&&kind(it)!=='暗号')navigator.clipboard?.writeText(a.map(x=>x.text).join('\n')).then(()=>toast('コピーしました'),()=>{later1=a.map(x=>x.text).join('\n');toast('画面にふれるとコピーします')});
  show(it,a.length>1?`${a.length}件スキャンしました（ほかは履歴にあります）`:'');
  if(a.length===1&&S.jump&&!inClaude&&kind(it)==='リンク'&&!(S.dest&&look(it.text.trim()).w.length))setTimeout(()=>location.assign(it.text.trim()),300)}

/* ---- カメラ ---- */
let stream=null,run=0,fails=LS('qrnote.fails')||0,multi=false,tally=new Map;
const halt=s=>{s?.getTracks?.().forEach(t=>{t.onended=t.onmute=t.onunmute=null;t.stop()});if(s)halted=performance.now()};let halted=-1e4,asking=0,asked=null,redo=[];
function stop(){run++;zoom.tr=null;halt(stream);stream=null;const v=$('video');v.classList.remove('on');v.srcObject=null;$('prep').hidden=true}
async function send(code){if(!S.api)return'';try{await fetch(S.api.replaceAll('{CODE}',encodeURIComponent(code)),{mode:'no-cors'});return'送信ずみ'}catch(e){return'送信できません'}}
function runDraw(){const R=$('run'),old=new Map([...R.children].map(e=>[e._k,e]));R.hidden=!tally.size;
  for(const[t,v]of tally){let e=old.get(t);old.delete(t);if(!e){e=document.createElement('div');e._k=t;e.innerHTML='<span></span><b><number-flow></number-flow><i></i></b>';e._f=e.querySelector('number-flow');if(e._f.update){e._f.transformTiming=e._f.spinTiming={duration:280,easing:'ease-out'};e._f.opacityTiming={duration:160,easing:'ease-out'}}}
    if(R.firstElementChild!==e&&[...tally.keys()].pop()===t||!e.isConnected)R.prepend(e);
    e.firstElementChild.textContent=title(v.it);if(e._n!==v.n){e._n=v.n;e._f.update?e._f.update(v.n):e._f.textContent=v.n}e.querySelector('i').textContent=v.s?'　'+v.s:''}
  old.forEach(e=>e.remove())}
const block=(t,why='')=>{$('nocam').hidden=false;const first=t==='first';$('n-msg').textContent=first?'ボタンを押すと、カメラが始まります。':fails<2?'カメラの映像を始められませんでした。許可したあとは「もう一度ためす」を押してください。写真を撮っても読み取れます。':'ここではカメラの映像を使えません。写真を撮れば読み取れます。';if(why)$('n-msg').textContent=why;$('n-shot').innerHTML=ic('<path d="M4.5 7.5h2.8l1.5-2.5h6.4l1.5 2.5h2.8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-15a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2z"/><circle cx="12" cy="13" r="3.8"/>')+(first?'カメラをはじめる':'撮ってスキャン');$('n-shot').onclick=first?()=>start():()=>$('shot').click();$('n-retry').textContent=first?'写真を撮って読む':'映像をもう一度ためす';$('n-retry').onclick=first?()=>$('shot').click():()=>start()};
/* カメラを開くのは1回だけ。前に見つけた良いレンズは覚えておき、はじめからそれで開く（途中で切りかえない） */
const grab=safe=>navigator.mediaDevices.getUserMedia({audio:false,video:safe?{facingMode:{ideal:'environment'},width:{ideal:1920},height:{ideal:1080}}:{...(S.boost&&LS('qrnote.lens')?{deviceId:{ideal:LS('qrnote.lens')}}:{}),facingMode:{ideal:'environment'},width:{ideal:S.boost?3840:1920},height:{ideal:S.boost?2160:1080},frameRate:{ideal:+S.fps}}});
const nap=ms=>new Promise(k=>setTimeout(k,ms));
/* 許可を待っている間などに重ねて頼まれても、カメラへの依頼は1つにまとめる。閉じた直後は少し間をあける */
const ask1=safe=>asked??=(async()=>{const w=350-(performance.now()-halted);if(w>0)await nap(w);return grab(safe)})().finally(()=>asked=null);
const lens=async()=>{try{const d=(await navigator.mediaDevices.enumerateDevices()).filter(x=>x.kind==='videoinput'),p=d.find(x=>/triple|トリプル/i.test(x.label))||d.find(x=>/dual wide|デュアル広角/i.test(x.label));if(p?.deviceId)LS('qrnote.lens',p.deviceId)}catch(e){}};
/* 本当に映像が届くまで待つ。大きさが落ち着いてから見せる */
const frame=(v,ms)=>new Promise(k=>{let done=false;const end=x=>{if(done)return;done=true;clearTimeout(t);clearInterval(i);k(x)},t=setTimeout(()=>end(false),ms),c=v.currentTime,i=setInterval(()=>{if(v.videoWidth&&v.currentTime>0&&v.currentTime!==c)end(true)},50);v.requestVideoFrameCallback?.(()=>end(true))});
async function live(v,s,ms){v.srcObject=s;v.play().catch(()=>{});if(!await frame(v,ms))return false;const tr=s.getVideoTracks()[0],t0=performance.now();let z='',at=t0;
  while(performance.now()-t0<1500){const n=[v.videoWidth,v.videoHeight,v.clientWidth,v.clientHeight,tr.getSettings?.().zoom].join();if(n!==z){z=n;at=performance.now()}else if(performance.now()-at>300)break;await nap(40)}return v.videoWidth>0}
/* ズーム：2本指で広げる・つまむ。カメラ自身のズームを使い、使えないときは映像を大きく切り出す（読み取りも同じ範囲を見る） */
const zoom={z:1,max:5,soft:1,tr:null,z0:1,busy:false,want:1,done:1};
function zoomTo(z){z=Math.min(zoom.max,Math.max(1,z));if(z<1.04)z=1;zoom.z=z;const b=$('zoom');b.setAttribute('aria-pressed',z>1);b.textContent=(z>1?z.toFixed(1).replace('.0',''):2)+'倍';b.setAttribute('aria-label',z>1?`いま${b.textContent}。1倍にもどす`:'2倍にする');
  if(!zoom.tr){zoom.soft=z;return}zoom.want=z;if(zoom.busy||z===zoom.done)return;zoom.busy=true;(async()=>{const tr=zoom.tr;try{while(zoom.tr===tr&&zoom.done!==zoom.want){const d=zoom.done=zoom.want;await tr.applyConstraints({advanced:[{zoom:zoom.z0*d}]})}}catch(e){if(zoom.tr===tr){zoom.tr=null;zoom.soft=zoom.z}}zoom.busy=false;if(zoom.tr&&zoom.tr!==tr&&zoom.z>1)zoomTo(zoom.z)})()}
{const P=$('p-scan'),gap=e=>Math.hypot(e.touches[0].clientX-e.touches[1].clientX,e.touches[0].clientY-e.touches[1].clientY);let g=null;
  P.addEventListener('touchstart',e=>{g=e.touches.length===2&&$('video').classList.contains('on')?{d:Math.max(30,gap(e)),z:zoom.z}:null;if(g)lift()},{passive:true});
  P.addEventListener('touchmove',e=>{if(g&&e.touches.length===2)zoomTo(g.z*gap(e)/g.d)},{passive:true});
  for(const t of['touchend','touchcancel'])P.addEventListener(t,()=>g=null)}
/* iPhoneは映像の部品を小さい状態から広げて見せることがあるので、部品は隠し、いつも画面いっぱいの板に1コマずつ描く */
function mirror(v,me){const c=$('view');let g,last=-1,was=1;try{g=c.getContext('2d',{alpha:false})}catch(e){}if(!g){$('p-scan').classList.add('raw');return}
  const draw=()=>{if(me!==run)return;requestAnimationFrame(draw);const W=v.videoWidth,H=v.videoHeight,k=Math.min(devicePixelRatio||1,2),w=Math.round(c.clientWidth*k),h=Math.round(c.clientHeight*k);if(!W||!w)return;const size=c.width!==w||c.height!==h;if(!size&&v.currentTime===last&&was===zoom.soft)return;last=v.currentTime;was=zoom.soft;if(size){c.width=w;c.height=h}
    const q=Math.max(w/W,h/H)*zoom.soft;try{g.drawImage(v,(w-W*q)/2,(h-H*q)/2,W*q,H*q)}catch(e){$('p-scan').classList.add('raw')}};draw()}
async function start(){stop();const me=run;hire();wake();tally.clear();runDraw();const many=()=>S.stock||multi;$('multi').setAttribute('aria-pressed',multi);$('multi').hidden=S.stock;$('stockmark').hidden=!S.stock;$('nocam').hidden=$('torch').hidden=$('zoom').hidden=true;let s;$('nocam').hidden=true;$('prep').textContent='カメラを準備しています';setTimeout(()=>{if(me===run&&!$('video').classList.contains('on')&&$('nocam').hidden)$('prep').hidden=false},700);
  try{if(!navigator.mediaDevices?.getUserMedia)throw 0;LS('qrnote.asked',Date.now());const v=$('video');
    for(let i=0;;i++){let e0;s=null;asking++;try{s=await ask1(i>1)}catch(e){e0=e}finally{asking--}
      if(me!==run){if(!asking)halt(s);return}
      if(s){stream=s;if(await live(v,s,i?5000:3500))break;if(me!==run)return;halt(s);stream=null;v.srcObject=null}
      if(i>1||e0&&/NotAllowed|Security|NotFound|NotSupported|TypeError/.test(e0.name))throw e0||Object.assign(new Error,{name:'NoFrame'});
      $('prep').textContent='カメラを始めなおしています';await nap(400+i*500);if(me!==run)return}
    if(me!==run)return;fails=0;LS('qrnote.fails',0);LS('qrnote.camok',1);
    const tr=s.getVideoTracks()[0],cap=tr.getCapabilities?.()||{};lens();
    /* 途中で映像が止まったら自動で始めなおす（30秒に3回まで） */
    const again1=()=>{if(me!==run||document.hidden)return;const n=Date.now();redo=redo.filter(x=>n-x<30000);if(redo.push(n)>3){stop();block('','カメラが何度も止まりました。少し待ってから「もう一度ためす」を押してください。');return}start()};
    tr.onended=again1;tr.onmute=()=>setTimeout(()=>{if(tr.muted)again1()},2500);
    if(cap.focusMode?.includes?.('continuous'))tr.applyConstraints({advanced:[{focusMode:'continuous'}]}).catch(()=>{});
    let lit=false;$('torch').hidden=!cap.torch;$('torch').setAttribute('aria-pressed',false);$('torch').onclick=()=>{lit=!lit;$('torch').setAttribute('aria-pressed',lit);tr.applyConstraints({advanced:[{torch:lit}]}).catch(()=>{})};
    const z0=tr.getSettings?.().zoom||1,own=cap.zoom?.max>=z0*2;Object.assign(zoom,{tr:own?tr:null,z0,soft:1,want:1,done:1,max:own?Math.min(cap.zoom.max/z0,8):5});zoomTo(1);$('zoom').hidden=false;$('zoom').onclick=()=>zoomTo(zoom.z>1?1:2);
    mirror(v,me);$('prep').hidden=true;requestAnimationFrame(()=>{if(me===run)v.classList.add('on')});
    const team=await Promise.race([hire(),new Promise(r=>setTimeout(r,6000)).then(async()=>{const z=await engine();return[{run:async(im,o)=>(await z.readBarcodes(im,o)).filter(r=>r.isValid&&r.text)}]})]),last=new Map;let turn=0;
    const work=async w=>{const cv=document.createElement('canvas'),g=cv.getContext('2d',{willReadFrequently:true});
      while(me===run){const W=v.videoWidth,H=v.videoHeight;if(!W){await new Promise(r=>setTimeout(r,40));continue}
        const L=S.boost?LOOKS[turn++%LOOKS.length]:LOOKS[0],q=Math.min(W,H)/zoom.soft*L.c,cw=q,ch=q,k=Math.min(L.c/zoom.soft<.5?zoom.soft>1?3:2:1,L.m/Math.max(cw,ch));cv.width=cw*k|0;cv.height=ch*k|0;g.drawImage(v,(W-cw)/2,(H-ch)/2,cw,ch,0,0,cv.width,cv.height);
        const r=await w.run(g.getImageData(0,0,cv.width,cv.height),{...opts(many()?8:1),tryHarder:!!L.h,tryRotate:!!L.h||L.c===1&&S.boost,tryInvert:!!L.h,tryDownscale:true,tryDenoise:!!L.d,binarizer:L.b||'LocalAverage'});if(me!==run)return;
        const fk=many()&&r.find(x=>isKey(x.text));if(fk){stop();await go('');found([fk]);return}
        if(r.length&&!many()){stop();await go('');found(r);return}
        for(const x of r){const n=Date.now(),was=last.get(x.text)||0;last.set(x.text,n);if(n-was<2200)continue;signal();const it=await take(x),o=tally.get(it.text)||{n:0};tally.delete(it.text);const e={it,n:o.n+1,s:''};tally.set(it.text,e);runDraw();if(S.stock)send(it.text).then(s=>{e.s=s;runDraw()})}
        await new Promise(r=>setTimeout(r,8))}};
    team.forEach(work);
  }catch(e){if(me!==run){halt(s);return}stop();halt(s);const no=/NotAllowed|Security/.test(e?.name);if(inClaude){LS('qrnote.camok',0);fails++;LS('qrnote.fails',fails);block()}
    else block('',no?'カメラが許可されていません。「もう一度ためす」を押して、許可してください。聞かれないときは、アプリを一度終了してひらき直してください。':'カメラの映像が届きませんでした。「もう一度ためす」を押してください。くり返すときは、アプリを一度終了してひらき直してください。')}}
if(!inClaude&&fails){fails=0;LS('qrnote.fails',0)}
$('b-cam').onclick=()=>{if(fails>=2)$('shot').click();else go('scan')};$('video').onclick=()=>stream?.getVideoTracks()[0].applyConstraints({advanced:[{focusMode:'continuous'}]}).catch(()=>{});
$('multi').onclick=()=>{multi=!multi;$('multi').setAttribute('aria-pressed',multi)};$('s-photo').onclick=()=>$('photo').click();$('b-photo').onclick=()=>pics.length?go('photo'):$('photo').click();
const pic=f=>new Promise((ok,ng)=>{const i=new Image,u=URL.createObjectURL(f);i.onload=()=>{URL.revokeObjectURL(u);ok(i)};i.onerror=()=>{URL.revokeObjectURL(u);ng()};i.src=u});
const fit=(im,max)=>{const s=Math.min(1,max/Math.max(im.naturalWidth,im.naturalHeight)),c=document.createElement('canvas');c.width=Math.max(1,im.naturalWidth*s|0);c.height=Math.max(1,im.naturalHeight*s|0);c.getContext('2d',{willReadFrequently:true}).drawImage(im,0,0,c.width,c.height);return c};
$('photo').onchange=$('shot').onchange=async e=>{const fs=[...e.target.files];e.target.value='';if(!fs.length)return;toast('読み取っています');const lib=e.target.id==='photo',all=new Map;let broke=false,kept=0;
  for(const f of fs)try{const im=await pic(f);let r=[],c;for(const m of[1600,3200,800,480]){c=fit(im,m);r=await scan(c,20);if(r.length)break}r.forEach(x=>all.set(x.text,x));if(lib&&S.pics&&S.log&&!r.some(x=>isKey(x.text))){await keepPic(im,r,c);kept++}}catch(x){broke=true}
  if(kept)drawPics();
  if(all.size){$('toast').hidePopover();if(!$('p-scan').hidden)await go('');found([...all.values()])}else toast(broke?'画像を読みこめませんでした':'コードが見つかりませんでした。大きく写してみてください')};

/* ---- アプリに残した写真（この端末だけ） ---- */
let pics=[],pdb=null,urls=new Map;const MAXP=60;
const pstore=m=>pdb&&pdb.transaction('photos',m).objectStore('photos'),jpg=(c,q)=>new Promise(k=>c.toBlob(k,'image/jpeg',q));
const purl=(p,k)=>{const n=p.id+k;if(!urls.has(n))urls.set(n,URL.createObjectURL(p[k]));return urls.get(n)},pfree=p=>{for(const k of['thumb','full']){const n=p.id+k;if(urls.has(n)){URL.revokeObjectURL(urls.get(n));urls.delete(n)}}};
const pput=p=>{try{const t=pstore('readwrite');if(t){const q=t.put(p);q.onerror=e=>{e.preventDefault();toast('写真をこの端末に残せませんでした')}}}catch(e){}},pdel=p=>{pfree(p);try{pstore('readwrite')?.delete(p.id)}catch(e){}};
async function keepPic(im,rs,c){const p={id:crypto.randomUUID(),at:Date.now()+pics.length/1e3,full:await jpg(fit(im,1600),.85),thumb:await jpg(fit(im,320),.8),codes:rs.map(x=>{const q=x.position;return{text:x.text,format:String(x.format),pts:q?[q.topLeft,q.topRight,q.bottomRight,q.bottomLeft].map(v=>[v.x/c.width*100,v.y/c.height*100]):null}})};if(!p.full||!p.thumb)return;pics.unshift(p);pput(p);while(pics.length>MAXP)pdel(pics.pop())}
function drawPics(){$('pgrid').innerHTML=pics.map(p=>`<button data-pic="${p.id}" aria-label="${new Date(p.at).toLocaleDateString('ja-JP')}の写真、${p.codes.length?'コード'+p.codes.length+'件':'コードなし'}"><img alt="" src="${purl(p,'thumb')}">${p.codes.length?`<span>${I.qr1}${p.codes.length>1?p.codes.length:''}</span>`:''}</button>`).join('');$('pnone').hidden=!!pics.length;$('pclear').hidden=!pics.length}
I.qr1=ic('<path d="M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h2.5v2.5H14zM20 14v6h-6"/>');
let pcur=null;const ptitle=c=>{const o=items.find(x=>x.text===c.text&&!x.made);return title(o||{text:c.text,fmt:c.format})};
function openPic(p){pcur=p;$('pimg').src=purl(p,'full');const C=p.codes;$('pmark').innerHTML=C.map((c,i)=>c.pts?`<polygon data-c="${i}" points="${c.pts.map(v=>v.join()).join(' ')}"/>`:'').join('');$('pcodes').innerHTML=C.length?C.map((c,i)=>`<button class="${i?'quiet':'dark'}" data-c="${i}"><span>${esc(ptitle(c))}</span></button>`).join(''):'<p class="note" style="margin:0;text-align:center">この写真にコードは見つかりませんでした</p>';if(!$('pv').open)$('pv').showModal()}
$('pgrid').onclick=e=>{const b=e.target.closest('[data-pic]'),p=b&&pics.find(x=>x.id===b.dataset.pic);if(p)openPic(p)};
$('pv').addEventListener('click',e=>{const b=e.target.closest('[data-c]');if(!b||!pcur)return;const c=pcur.codes[b.dataset.c],o=items.find(x=>x.text===c.text&&!x.made);$('pv').close();if(o)show(o,'');else found([c])});$('pv').onclose=()=>{$('pimg').removeAttribute('src')};
$('pdel').onclick=()=>{const p=pcur,i=pics.indexOf(p);$('pv').close();if(i<0)return;pics.splice(i,1);pdel(p);drawPics();toast('写真を消しました',()=>{pics.splice(i,0,p);pput(p);drawPics()})};
$('pclear').onclick=async()=>{if(!await pick(`アプリに残した${pics.length}枚を消します`,[{v:1,label:'消す'},{v:0,label:'やめる'}]))return;const old=pics;pics=[];old.forEach(pdel);drawPics();toast('写真をすべて消しました',()=>{const back=old.slice(0,MAXP-pics.length);pics=[...pics,...back];back.forEach(pput);drawPics()})};$('padd').onclick=()=>$('photo').click();
try{const q=indexedDB.open('qrnote',1);q.onupgradeneeded=()=>q.result.createObjectStore('photos',{keyPath:'id'});q.onsuccess=()=>{pdb=q.result;const g=pstore('readonly').getAll();g.onsuccess=()=>{const have=new Set(pics.map(x=>x.id));pics.forEach(pput);pics=[...pics,...g.result.filter(x=>!have.has(x.id))].sort((a,b)=>b.at-a.at);drawPics()}}}catch(e){}

/* ---- コード作成 ---- */
qrcode.stringToBytes=qrcode.stringToBytesFuncs['UTF-8'];
const PLAIN={fg:'#222224',bg:'#ffffff',ey:'',shape:'しかく',eyes:'しかく',logo:null,back:null,fmt:'QRCode'};
let mk={...PLAIN,k:'リンク',v:{sec:'WPA'},lin:'Code128',zip:false,pw:'',name:'',src:null,ed:false,done:false},made=null,seq=0;
const T=(n,l,t='text',p='',o)=>({n,l,t,p,o});
const SNS={'X':'https://x.com/','Instagram':'https://www.instagram.com/','Facebook':'https://www.facebook.com/','YouTube':'https://www.youtube.com/@','TikTok':'https://www.tiktok.com/@','Threads':'https://www.threads.com/@','LINE':'https://line.me/ti/p/~','note':'https://note.com/','GitHub':'https://github.com/','LinkedIn':'https://www.linkedin.com/in/'},MOV={'YouTube':'https://www.youtube.com/watch?v=','Vimeo':'https://vimeo.com/'},FIND={'Google':'https://www.google.com/search?q=','Yahoo! JAPAN':'https://search.yahoo.co.jp/search?p=','Bing':'https://www.bing.com/search?q=','YouTube':'https://www.youtube.com/results?search_query=','Amazon':'https://www.amazon.co.jp/s?k='},MAPS={'Googleマップ':'https://www.google.com/maps/search/?api=1&query=','Appleマップ':'https://maps.apple.com/?q='},SHOP={'App Store':1,'Google Play':2},FT={'ビデオ':'facetime:','音声だけ':'facetime-audio:'},PAYS={'リンクを貼る（PayPayなど）':'','PayPal':'https://paypal.me/'},O=x=>Object.keys(x);
const F={'リンク':[T('url','リンク','url','https://')],'文字':[T('text','文字','area')],'連絡先':[T('cn','名前'),T('ctel','電話','tel'),T('cmail','メール','email'),T('corg','所属'),T('curl','サイト','url')],'Wi-Fi':[T('ssid','ネットワーク名'),T('pass','パスワード'),T('sec','暗号化','sec')],'メール':[T('to','あて先','email'),T('sub','件名'),T('mb','本文','area')],'SMS':[T('sn','電話番号','tel'),T('sb','本文','area')],'電話':[T('tel','電話番号','tel')],'位置':[T('geo','緯度, 経度','text','36.3706, 140.4760')],'予定':[T('et','予定の名前'),T('es','開始','datetime-local'),T('ee','終了','datetime-local'),T('el','場所')],'SNS':[T('so','サービス','sel','',O(SNS)),T('su','ユーザー名')],'動画':[T('vo','サービス','sel','',O(MOV)),T('vu','リンクかID')],'検索':[T('qo','検索先','sel','',O(FIND)),T('qu','ことば')],'住所':[T('ao','地図','sel','',O(MAPS)),T('ad','住所・場所の名前')],'アプリ':[T('po','お店','sel','',O(SHOP)),T('pu','リンクかID')],'支払い':[T('mo','サービス','sel','',O(PAYS)),T('mu','リンクかユーザー名')],'FaceTime':[T('fo','種類','sel','',O(FT)),T('fu','電話番号かメール')],'ショートカット':[T('cu','ショートカットの名前'),T('cb','わたす文字（なくてもよい）')],'バーコード':[T('bar','番号・文字')]};
const HINT={'位置':'「36.37, 140.47」のように入れてください','予定':'名前と開始を入れてください','アプリ':'お店のリンク、App Storeの数字のID、Google Playのパッケージ名のどれかを入れてください','支払い':'https:// で始まるリンクを入れてください','動画':'動画のリンクかIDを入れてください'};
const we=s=>s.replace(/([\\;,:"])/g,'\\$1'),ve=s=>s.replace(/([\\;,])/g,'\\$1').replace(/\n/g,'\\n');
const vcard=v=>['BEGIN:VCARD','VERSION:3.0',`N:${ve(v.cn||'')};;;;`,`FN:${ve(v.cn||'')}`,v.corg&&`ORG:${ve(v.corg)}`,v.ctel&&`TEL:${v.ctel}`,v.cmail&&`EMAIL:${v.cmail}`,v.curl&&`URL:${v.curl}`,'END:VCARD'].filter(Boolean).join('\r\n');
const data=()=>{const v=Object.fromEntries(Object.entries(mk.v).map(([k,x])=>[k,String(x)])),g=k=>(v[k]||'').trim();switch(mk.k){
  case'リンク':{const u=g('url');return u&&!/^[a-z][a-z0-9+.-]*:/i.test(u)?'https://'+u:u}case'文字':return g('text')?v.text:'';case'連絡先':return g('cn')?vcard(v):'';
  case'Wi-Fi':return v.ssid?`WIFI:T:${v.sec};S:${we(v.ssid)};${v.sec==='nopass'?'':`P:${we(v.pass||'')};`};`:'';
  case'メール':{const q=[g('sub')&&'subject='+encodeURIComponent(v.sub),g('mb')&&'body='+encodeURIComponent(v.mb)].filter(Boolean).join('&');return g('to')?`mailto:${g('to')}${q?'?'+q:''}`:''}
  case'SMS':return g('sn')?`SMSTO:${g('sn')}:${v.sb||''}`:'';case'電話':return g('tel')?'tel:'+g('tel').replace(/\s/g,''):'';case'位置':{const m=g('geo').match(/^(-?\d+(?:\.\d+)?)[,、\s]+(-?\d+(?:\.\d+)?)$/);return m?`geo:${m[1]},${m[2]}`:''}
  case'予定':{const d=s=>s.replace(/[-:]/g,'')+'00';return g('et')&&g('es')?['BEGIN:VEVENT',`SUMMARY:${ve(v.et)}`,`DTSTART:${d(v.es)}`,g('ee')&&`DTEND:${d(v.ee)}`,g('el')&&`LOCATION:${ve(v.el)}`,'END:VEVENT'].filter(Boolean).join('\r\n'):''}case'バーコード':return g('bar');
  case'SNS':{const u=g('su').replace(/^[@＠]/,'');return!u?'':/^https?:\/\//i.test(u)?u:SNS[v.so]+encodeURIComponent(u)}case'動画':{const u=g('vu');return!u?'':/^https?:\/\//i.test(u)?u:/^[\w-]+$/.test(u)?MOV[v.vo]+u:''}
  case'検索':return g('qu')?FIND[v.qo]+encodeURIComponent(g('qu')):'';case'住所':return g('ad')?MAPS[v.ao]+encodeURIComponent(g('ad')):'';
  case'アプリ':{const u=g('pu');return/^https:\/\//i.test(u)?u:v.po==='App Store'?(/^(id)?\d+$/.test(u)?'https://apps.apple.com/jp/app/id'+u.replace('id',''):''):/^\w+(\.\w+)+$/.test(u)?'https://play.google.com/store/apps/details?id='+u:''}
  case'支払い':{const u=g('mu');return/^https:\/\/\S+$/i.test(u)?u:PAYS[v.mo]&&/^[\w.-]+$/.test(u)?PAYS[v.mo]+u:''}
  case'FaceTime':return g('fu')?FT[v.fo]+g('fu').replace(/[\s()-]/g,m=>/@/.test(g('fu'))&&m==='-'?m:''):'';case'ショートカット':return g('cu')?'shortcuts://run-shortcut?name='+encodeURIComponent(g('cu'))+(g('cb')?'&input=text&text='+encodeURIComponent(v.cb):''):''}};
const NOTE={QRCode:'スマホの標準カメラで読めます',MicroQRCode:'専用アプリが必要なことがあります',RMQRCode:'専用アプリが必要なことがあります',DataMatrix:'専用アプリが必要なことがあります',Aztec:'専用アプリが必要なことがあります',PDF417:'専用アプリが必要なことがあります'};
let step=0,mtab='配色',tgt='fg';
function setStep(n){step=n;$('st0').hidden=n!==0;$('form').hidden=n!==1;$('st2').hidden=n!==2;$('mk-back').hidden=n===0;$('mk-h').textContent=['コード作成',mk.k,'しあげ'][n];$('ferr').textContent='';$('p-make').scrollTop=0;$('keep').textContent=mk.ed?'履歴を更新':'履歴に残す';if(n===2)render()}
$('mk-back').onclick=()=>setStep(step-1);
$('stage').onclick=()=>{if(made)full({text:made.raw,name:mk.name.trim()||title({text:made.t,fmt:made.o.fmt}),fmt:made.o.fmt,look:made.o})};
function form(){$('kinds').innerHTML=Object.keys(F).map((k,i)=>`<button style="${tint(i)}" data-k="${k}">${I[k]}${k}</button>`).join('');
  const bar=mk.k==='バーコード',wideF=['url','text','cn','ssid','to','sub','mb','sn','sb','tel','geo','et','el','bar','curl','cu','cb'],sl=(id,l,o,v)=>`<label class="field w"><span>${l}</span><select id="${id}">${o.map(x=>`<option value="${x}" ${x===v?'selected':''}>${TYPES[x]}</option>`).join('')}</select></label>`;
  $('fields').innerHTML=F[mk.k].map(({n,l,t,p,o})=>`<label class="field ${wideF.includes(n)?'w':''}"><span>${l}</span>${t==='area'?`<textarea id="f-${n}" rows="3"></textarea>`:t==='sel'?`<select id="f-${n}">${o.map(x=>`<option>${esc(x)}</option>`).join('')}</select>`:t==='sec'?`<select id="f-sec"><option value="WPA">WPA / WPA2 / WPA3</option><option value="WEP">WEP</option><option value="nopass">なし</option></select>`:`<input id="f-${n}" type="${t==='url'?'text':t}" ${t==='url'?'inputmode="url"':''} autocapitalize="off" autocorrect="off" spellcheck="false" placeholder="${p}">`}</label>`).join('')+(bar?sl('f-lin','コードの種類',LINEAR,mk.lin):sl('f-fmt','コードの種類',MATRIX,mk.fmt))+(bar?'':'<p class="note w" id="fnote" style="margin:-4px 0 0"></p>');
  F[mk.k].forEach(({n,t,o})=>{const e=$('f-'+n);if(t==='sel'&&!o.includes(mk.v[n]))mk.v[n]=o[0];e.value=mk.v[n]||'';e.oninput=()=>{mk.v[n]=e.value;if(!mk.ed)mk.src=null;$('ferr').textContent=''}});const f=$(bar?'f-lin':'f-fmt'),nt=()=>{if($('fnote'))$('fnote').textContent=NOTE[mk.fmt]};nt();f.onchange=()=>{mk[bar?'lin':'fmt']=f.value;nt();dress()};$('f-name').value=mk.name;$('f-name').oninput=e=>mk.name=e.target.value;
  $('pack').hidden=bar;$('pack').innerHTML=`<label class="set" style="min-height:42px"><span>圧縮する</span><input class="tg" type="checkbox" id="z" ${mk.zip?'checked':''}></label><label class="set" style="min-height:42px;border:0"><span>パスワードをつける<small style="color:var(--sub);display:block;line-height:1.2">どちらもQRノートだけで読めます</small></span><input class="tg" type="checkbox" id="e" ${mk.pw?'checked':''}></label>`;
  $('z').onchange=e=>{mk.zip=e.target.checked;if(!mk.ed)mk.src=null;later()};$('e').onchange=async e=>{mk.pw=e.target.checked?await ask('パスワード',{type:'password',note:'忘れると、ひらけなくなります。'})||'':'';e.target.checked=!!mk.pw;if(!mk.ed)mk.src=null;later()};dress()}
const FG=['#222224','#c4432c','#7a4a2e','#5d6b3f','#6b4a78'],BG=['#ffffff','#f6efe6','#f8e9e6','#edf0e6'];
$('mkpal').onclick=e=>{const b=e.target.closest('[data-p]');if(!b)return;const n=+b.dataset.p,p=[...PALS[n-1]].sort((a,b)=>wl(rgb(a))-wl(rgb(b))),ok=p.filter(c=>cr(rgb(c),[255,255,255])>=2.7);
  Object.assign(mk,{pal:n,fg:ok[0]||'#222224',ey:ok[1]||'',bg:ok.length?'#ffffff':p[2]});dress();later()};
function dress(){dots('mkpal',mk.pal);const P=mk.pal?PALS[mk.pal-1]:null,qr=mk.k!=='バーコード'&&mk.fmt==='QRCode',TB=['配色','色',...(qr?['形','画像']:[]),'詳細'];if(!TB.includes(mtab))mtab='配色';if(!qr&&tgt==='ey')tgt='fg';
  $('mtabs').innerHTML=TB.map(t=>`<button type="button" data-m="${t}" aria-pressed="${t===mtab}">${t}</button>`).join('');document.querySelectorAll('[data-tab]').forEach(d=>d.hidden=d.dataset.tab!==mtab);
  $('target').innerHTML=[['fg','コード'],['bg','背景'],...(qr?[['ey','目']]:[])].map(([k,l])=>`<button type="button" data-g="${k}" aria-pressed="${k===tgt}">${l}</button>`).join('');
  const key=tgt,A={fg:P?['#222224',...P]:FG,bg:P?['#ffffff',...P]:BG,ey:P?['','#222224',...P]:['',...FG]}[key],own=!A.includes(mk[key]);
  $('colors').innerHTML=A.map(c=>`<button type="button" data-c="${c}" style="--c:${c||mk.fg}" aria-pressed="${c===mk[key]}" aria-label="${c?'色 '+c:'コードと同じ色'}"><i></i></button>`).join('')+`<label class="${own?'on':''}" style="--c:${esc(mk[key]||'#888')}"><i></i><input type="color" id="owncol" value="${esc(mk[key]||'#888888')}" aria-label="自由な色"></label>`;
  $('owncol').oninput=e=>{mk[key]=e.target.value;later()};$('owncol').onchange=dress;
  for(const[id,o]of[['shape',['しかく','まる','たてつなぎ','ひしがた']],['eyes',['しかく','まるみ','まる']]])$(id).innerHTML=o.map(s=>`<button type="button" data-s="${s}" aria-pressed="${s===mk[id]}">${s}</button>`).join('');
  $('x-logo').hidden=!mk.logo;$('x-back').hidden=!mk.back}
$('mtabs').onclick=e=>{const b=e.target.closest('[data-m]');if(b){mtab=b.dataset.m;dress()}};$('target').onclick=e=>{const b=e.target.closest('[data-g]');if(b){tgt=b.dataset.g;dress()}};$('colors').onclick=e=>{const b=e.target.closest('[data-c]');if(b){mk[tgt]=b.dataset.c;dress();later()}};
$('kinds').onclick=e=>{const b=e.target.closest('[data-k]');if(b){mk.k=b.dataset.k;mk.src=null;mk.ed=false;form();setStep(1)}};for(const id of['shape','eyes'])$(id).onclick=e=>{const b=e.target.closest('[data-s]');if(b){mk[id]=b.dataset.s;dress();later()}};
$('form').onsubmit=e=>{e.preventDefault();if(!data()){$('ferr').textContent=HINT[mk.k]||'中身を入れてください';return}if(mk.k==='予定'&&mk.v.ee&&mk.v.ee<mk.v.es){$('ferr').textContent='終了が開始より前になっています';return}document.activeElement?.blur();setStep(2)};
for(const[id,px,ty]of[['logo',240,'image/png'],['back',500,'image/jpeg']]){$(id).onchange=async e=>{const f=e.target.files[0];e.target.value='';if(!f)return;try{mk[id]=fit(await pic(f),px).toDataURL(ty,.8);dress();later()}catch(x){toast('画像を読みこめませんでした')}};$('x-'+id).onclick=()=>{mk[id]=null;dress();later()}}
const im=async u=>{const i=new Image;i.src=u;await i.decode();return i};
async function matrix(t,o){if(o.fmt==='QRCode'){const q=qrcode(0,o.logo||o.back?'H':S.ec);q.addData(t,/^[0-9A-Z $%*+\-.\/:]+$/.test(t)?'Alphanumeric':'Byte');q.make();const n=q.getModuleCount();return{w:n,h:n,d:(x,y)=>q.isDark(y,x)}}
  const r=await(await engine()).writeBarcode(t,{format:o.fmt});if(r.error||!r.symbol)throw 0;const{data,width,height}=r.symbol;return{w:width,h:height,d:(x,y)=>!data[y*width+x]}}
async function paint(t,o,size){const m=await matrix(t,o),lin=!MATRIX.includes(o.fmt),M=lin?10:+S.margin,H=lin?Math.round(m.w*.36):m.h,foot=lin?Math.round(m.w*.1):0,u=Math.max(1,Math.floor(size/(Math.max(m.w,H)+2*M))),c=document.createElement('canvas');c.width=(m.w+2*M)*u;c.height=(H+(lin?8+foot:2*M))*u;const g=c.getContext('2d',{willReadFrequently:true}),W=c.width;
  g.fillStyle=o.bg;g.fillRect(0,0,W,c.height);
  if(o.back&&o.fmt==='QRCode'){const b=await im(o.back),k=W/Math.min(b.width,b.height);g.drawImage(b,(W-b.width*k)/2,(W-b.height*k)/2,b.width*k,b.height*k);g.globalAlpha=.68;g.fillRect(0,0,W,W);g.globalAlpha=1}
  g.fillStyle=o.fg;
  if(lin){for(let x=0;x<m.w;x++)if(m.d(x,0))g.fillRect((x+M)*u,4*u,u,H*u);g.font=`500 ${foot*u}px "Zen Kaku Gothic New",sans-serif`;g.textAlign='center';g.textBaseline='top';g.fillText(t,W/2,(H+5.5*1)*u,m.w*u);return c}
  const qr=o.fmt==='QRCode',n=m.w,eye=(x,y)=>qr&&((x<7&&y<7)||(x>=n-7&&y<7)||(x<7&&y>=n-7)),D=(x,y)=>x>=0&&y>=0&&x<n&&y<m.h&&m.d(x,y)&&!eye(x,y);
  for(let y=0;y<m.h;y++)for(let x=0;x<n;x++)if(D(x,y)){const X=(x+M)*u,Y=(y+M)*u;g.beginPath();
    if(!qr||o.shape==='しかく')g.rect(X,Y,u,u);else if(o.shape==='まる')g.arc(X+u/2,Y+u/2,u*.47,0,7);else if(o.shape==='ひしがた'){g.moveTo(X+u/2,Y-u*.06);g.lineTo(X+u*1.06,Y+u/2);g.lineTo(X+u/2,Y+u*1.06);g.lineTo(X-u*.06,Y+u/2)}else{const a=D(x,y-1)?0:u*.42,b=D(x,y+1)?0:u*.42;g.roundRect(X+u*.08,Y,u*.84,u,[a,a,b,b])}g.fill()}
  if(qr)for(const[a,b]of[[0,0],[n-7,0],[0,n-7]]){const X=(a+M)*u,Y=(b+M)*u,R={'しかく':[0,0,0],'まるみ':[2,1.3,.9],'まる':[3.5,2.5,1.5]}[o.eyes]||[0,0,0],col=o.ey||o.fg;g.fillStyle=col;g.beginPath();g.roundRect(X,Y,7*u,7*u,R[0]*u);g.roundRect(X+u,Y+u,5*u,5*u,R[1]*u);g.fill('evenodd');g.beginPath();g.roundRect(X+2*u,Y+2*u,3*u,3*u,R[2]*u);g.fill()}
  if(qr&&o.logo){const i=await im(o.logo),b=n*u*.22,p=u*.8,k=b/Math.max(i.width,i.height),w=i.width*k,h=i.height*k;g.fillStyle=o.bg;g.beginPath();g.roundRect(W/2-w/2-p,W/2-h/2-p,w+2*p,h+2*p,u);g.fill();g.drawImage(i,W/2-w/2,W/2-h/2,w,h)}return c}
let lt;const later=()=>{clearTimeout(lt);lt=setTimeout(()=>step===2&&render(),180)},msg=(t,b)=>{$('check').textContent=t;$('check').className=b?'bad':''};
async function render(){const me=++seq,t=data();made=null;$('save').disabled=$('keep').disabled=true;const blank=(s,b)=>{$('stage').className='';$('stage').textContent='';msg(s,b)};if(!t){blank('');return}
  const bar=mk.k==='バーコード',o={fg:mk.fg,bg:mk.bg,ey:mk.ey,shape:mk.shape,eyes:mk.eyes,logo:mk.logo,back:mk.back,fmt:bar?mk.lin:mk.fmt};let c,raw=t;
  try{if(!bar&&mk.pw)raw=await seal(t,mk.pw);else if(!bar&&mk.zip)raw='QRNZ:'+b45(await zip(t));c=await paint(raw,o,+S.px)}catch(e){if(me===seq)blank(bar?`この文字は、${TYPES[mk.lin]}では使えません`:mk.fmt==='QRCode'?'文字が多すぎて、1つのコードに入りません':`${TYPES[mk.fmt]}には入りません`,1);return}if(me!==seq)return;
  const i=new Image;i.alt='作成したコード';i.src=c.toDataURL('image/png');$('stage').className='on';$('stage').replaceChildren(i);made={c,raw,t:mk.pw&&!bar?raw:t,o};$('save').disabled=$('keep').disabled=false;msg('');
  try{const s=document.createElement('canvas'),k=Math.min(1,700/c.width);s.width=c.width*k;s.height=c.height*k;s.getContext('2d',{willReadFrequently:true}).drawImage(c,0,0,s.width,s.height);let r=await scan(s,1,1);if(!r.length)r=await scan(c,1,1);if(me!==seq)return;const got=r[0]?.text;if(bar&&got&&got!==raw){const c39=o.fmt==='Code39'&&/[a-z]/.test(raw);msg(c39?'Code 39は大文字だけです。小文字はCode 128を選んでください':`読み取ると「${got}」になります。タップで全画面`,c39);return}
    got===raw?msg(mk.zip&&!mk.pw&&!bar?`読み取れます。タップで全画面（${new TextEncoder().encode(t).length}→${Math.ceil(raw.length*5.5/8)}バイト）`:'読み取れます。タップで全画面'):msg('このままだと読み取れません。色や画像を変えてみてください',1)}catch(e){}}
const keep=()=>{const o=items.find(x=>x.id===mk.src&&x.made),{fmt,...lk}=made.o,it={...(o||{id:crypto.randomUUID(),made:true,n:0}),n:(o?.n||0)+1,text:made.t,fmt,name:mk.name.trim(),at:Date.now(),look:lk};delete it.fm;if(!mk.pw&&F[mk.k].some(x=>x.t==='sel'))it.fm={k:mk.k,v:Object.fromEntries(F[mk.k].map(x=>[x.n,mk.v[x.n]||'']))};mk.done=true;if(S.log){put(it);mk.src=it.id}};
$('keep').onclick=()=>{if(!S.log){toast('設定で履歴が止まっています');return}keep();toast(mk.ed?'履歴を更新しました':'履歴に残しました')};$('save').onclick=()=>{const m=made;keep();m.c.toBlob(async b=>{if(await saveFile('qr-'+(mk.name.trim().replace(/[^\p{L}\p{N}_-]+/gu,'-')||'code')+'.png',b))toast('保存しました')},'image/png')};
$('t-qr').onclick=()=>{$('sheet').close();const k=kind(cur),t=cur.text.trim(),v={sec:'WPA'};let K=k;
  if(cur.made&&cur.fm&&F[cur.fm.k]){K=cur.fm.k;Object.assign(v,cur.fm.v)}else if(k==='ショートカット'){v.cu=cutName(t);try{v.cb=new URL(t).searchParams.get('text')||''}catch(e){}}else if(k==='FaceTime'){v.fo=/^facetime-audio/i.test(t)?'音声だけ':'ビデオ';v.fu=read(cur).split('\n')[0]}else if(k==='リンク')v.url=t;else if(k==='Wi-Fi'){const w=wifi(t);Object.assign(v,{ssid:w.S||'',pass:w.P||'',sec:/WPA|SAE/i.test(w.T||'')?'WPA':/WEP/i.test(w.T||'')?'WEP':w.P?'WPA':'nopass'})}else if(k==='電話')v.tel=t.slice(4);else if(k==='SMS'){const s=sms(t);v.sn=s.n;v.sb=s.b}else if(k==='位置')v.geo=t.slice(4).split('?')[0];else if(k==='連絡先'){const c=card(t);Object.assign(v,{cn:c.name,ctel:c.tel,cmail:c.mail,corg:c.org,curl:c.url})}else if(k==='バーコード')v.bar=t;else{K='文字';v.text=cur.text}
  mk={...PLAIN,...cur.look,k:K,v,fmt:MATRIX.includes(cur.fmt)?cur.fmt:'QRCode',lin:LINEAR.includes(cur.fmt)?cur.fmt:'Code128',zip:false,pw:'',name:cur.name||'',src:cur.made?cur.id:null,ed:!!cur.made,done:true};if(mk.pal&&!PALS[mk.pal-1]?.includes(mk.fg))mk.pal=0;form();setStep(1);go('make')};

/* ---- 設定の画面 ---- */
const hash=async s=>[...new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode('qrnote:'+s)))].map(x=>x.toString(16).padStart(2,'0')).join('');
const unlock=async()=>{if(!S.lock||open)return true;const v=await ask('履歴のパスコード',{type:'password',mode:'numeric'});if(v===undefined)return false;if(await hash(v)===S.lock){open=true;lastOne();return true}toast('パスコードがちがいます');return false};
function settings(){const tg=(k,l,x='')=>`<label class="set"><span>${l}</span><input class="tg" type="checkbox" role="switch" data-k="${k}" ${S[k]&&x!=='disabled'?'checked':''} ${x}></label>`,se=(k,l,o)=>`<label class="set"><span>${l}</span><select data-k="${k}">${o.map(([v,t])=>`<option value="${v}" ${String(v)===String(S[k])?'selected':''}>${t}</option>`).join('')}</select></label>`,C=(...a)=>`<div class="card">${a.join('')}</div>`,N=t=>`<p class="note">${t}</p>`,L=(p,l,v='')=>`<button class="set" data-p="${p}"><span>${l}</span><span style="display:flex;align-items:center;color:var(--sub)">${v}${I.right}</span></button>`,vib=!!navigator.vibrate,on=Object.keys(TYPES).length-S.off.length;
  const P={'':()=>C(L('カメラ','カメラ'),L('スキャンのあと','スキャンのあと'),L('履歴','履歴'),L('コードの画像','コードの画像'),L('在庫スキャナー','在庫スキャナー',S.stock?'オン':'オフ'),'<button class="set" data-a="color"><span>テーマの色</span>'+I.right+'</button>'),
  'カメラ':()=>C(L('有効なコードタイプ','有効なコードタイプ',on+'種類'),tg('auto','起動後すぐスキャン'),tg('boost','強化スキャン'),se('fps','カメラフレーム/秒',[[24,24],[25,25],[30,30],[60,60]]),tg('snd','スキャン時にサウンド'),tg('vib','スキャン時に振動',vib?'':'disabled'),fails>=2?'<button class="set" data-a="cam"><span>カメラの映像をもう一度ためす</span></button>':'')+N((fails?'いまの開き方ではカメラの映像を使えないため、起動後は「撮ってスキャン」の画面になります。':'')+(vib?'':'振動は、この端末のブラウザーでは使えません。')+'強化スキャンは、小さい・遠い・傾いたコードに強くなります。'),
  '有効なコードタイプ':()=>`<div class="types">${Object.entries(TYPES).map(([k,l])=>`<button data-t="${k}" aria-pressed="${!S.off.includes(k)}">${I.ok}${l}</button>`).join('')}</div>`+N('<br>使わないものを切ると、読み取りが速くなることがあります。'),
  'スキャンのあと':()=>C(tg('copy','スキャン結果をコピー'),tg('jump','スキャンして進む',inClaude?'disabled':''),tg('dest','宛先URLを表示'),tg('pics','えらんだ写真をアプリに残す'))+N('コピーをブラウザーが止めたときは、次に画面にふれたときにコピーします。')+N(inClaude?'「スキャンして進む」は、Claudeの中では使えません。結果の「ひらく」を押してください。':'「スキャンして進む」は、URLを自動でひらきます。注意したいリンクのときは止まります。')+N('「宛先URLを表示」は、サイト名と、短縮URLなどの注意を出します。'),
  '履歴':()=>C(tg('log','履歴を有効にする'),(inClaude?tg('sync','端末間で同期'):L('端末間の同期','端末間の同期',gState())),`<label class="set"><span>パスコード</span><input class="tg" type="checkbox" role="switch" id="lock" ${S.lock?'checked':''}></label>`,tg('cnt','スキャン/作成の回数を表示'),se('exp','書き出しの形式',[['CSV','CSV'],['TXT','テキスト'],['JSON','JSON']]),tg('purge','古いデータを自動消去'),se('age','消去の対象',[[1,'1ヶ月より前'],[3,'3ヶ月より前'],[6,'6ヶ月より前'],[12,'1年より前']]))+N('お気に入りは自動で消えません。'+(inClaude?'同期すると、履歴と設定をClaudeの自分専用の場所にも保存します。':gc?'履歴と設定は、暗号化して自分の非公開リポジトリにも保存します。':'履歴はこの端末だけに保存します。')),
  '端末間の同期':()=>gc?C(`<div class="set"><span>保存先</span><span class="v" style="overflow-wrap:anywhere;text-align:right">${esc(gc.repo)}</span></div>`,'<div class="set"><span id="gstat" role="status"></span></div>','<button class="set" data-a="gnow"><span>いま同期する</span></button>','<button class="set" data-a="gcut"><span>この端末の同期を切る</span></button>')+N('アプリをひらいたとき、履歴や設定を変えたとき、ひらいている間は1分ごとに同期します。写真は同期しません。')
    :`<form id="gform" autocomplete="off"><label class="field"><span>保存先のリポジトリ（非公開）</span><input id="g-repo" placeholder="ユーザー名/リポジトリ名" autocapitalize="off" autocorrect="off" spellcheck="false" value="${esc(LS('qrnote.grepo')||'')}"></label><label class="field"><span>GitHubのトークン</span><input id="g-tok" type="password" autocomplete="off" placeholder="github_pat_…"></label><label class="field"><span>合言葉（8文字以上）</span><input id="g-pw" type="password" autocomplete="off"></label><p id="g-err" role="status" style="color:var(--acc);font-size:14px;margin:0 0 8px"></p><button class="dark" style="width:100%;min-height:54px" id="g-go">つなぐ</button></form>`+N('<br>合言葉は履歴の暗号化に使います。もう一台にも同じ合言葉を入れてください。忘れると、GitHubに置いた履歴は読めなくなります（端末の中の履歴は残ります）。'),
  'コードの画像':()=>C(se('ec','誤り訂正',[['L','低（L）'],['M','中（M）'],['Q','高（Q）'],['H','最高（H）']]),se('px','画像の大きさ',[[600,'600px'],[1200,'1200px'],[2400,'2400px']]),se('margin','まわりの余白',[[2,'せまい'],[4,'標準'],[6,'広い']]))+N('誤り訂正を高くすると、よごれに強くなり、点は細かくなります。ロゴや背景の画像があるときは、自動で最高になります。'),
  '在庫スキャナー':()=>C(tg('stock','在庫スキャナーモード'),S.stock?`<button class="set" data-a="api"><span>APIのURL</span><span class="v" style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${esc(S.api||'なし')}</span></button>`:'')+N('続けてスキャンして数を数え、スキャンごとに決めたURLを呼び出します。'+(inClaude?'Claudeの中では数えるだけで、送信はできません。':''))};
  if(!P[sub])sub='';$('settings').innerHTML=P[sub]();$('set-h').textContent=sub||'設定';$('set-back').hidden=!sub;gShow();const gf=$('gform');if(gf)gf.onsubmit=async e=>{e.preventDefault();const b=$('g-go');if(b.disabled)return;b.disabled=true;b.textContent='つないでいます';$('g-err').textContent='';const repo=$('g-repo').value;try{await gJoin(repo,$('g-tok').value,$('g-pw').value);LS('qrnote.grepo',gc.repo);settings();toast(gErr||'つながりました')}catch(x){if($('g-err'))$('g-err').textContent=x instanceof GE?x.message:'つなげませんでした';b.disabled=false;b.textContent='つなぐ'}}}
$('set-back').onclick=()=>{sub=sub==='有効なコードタイプ'?'カメラ':sub==='端末間の同期'?'履歴':'';settings()};
$('settings').onchange=async e=>{const t=e.target,k=t.dataset.k;
  if(t.id==='lock'){if(S.lock){open=false;if(await unlock())S.lock=''}else{const v=await ask('新しいパスコード',{type:'password',mode:'numeric',note:'履歴をひらくときに聞きます。中身の暗号化はしません。'});if(v){S.lock=await hash(v);open=false}}saveS();settings();return}
  if(!k)return;const was=S[k];S[k]=t.type==='checkbox'?t.checked:isNaN(t.value)?t.value:+t.value;if((k==='purge'||k==='age')&&S.purge){const d=new Date;d.setMonth(d.getMonth()-S.age);const n=items.filter(x=>!x.fav&&x.at<+d).length;if(n&&!await pick(`いま${n}件の履歴が消えます`,[{v:1,label:'消す'},{v:0,label:'やめる'}])){S[k]=was;settings();return}}saveS();if(k==='sync')connect();if(k==='purge'||k==='age')purge();if(k==='stock')settings();if(['ec','px','margin'].includes(k))later();draw()};
$('settings').onclick=async e=>{const pg=e.target.closest('[data-p]'),ty=e.target.closest('[data-t]');if(pg){sub=pg.dataset.p;settings();return}
  if(ty){const k=ty.dataset.t,off=S.off.includes(k);if(!off&&Object.keys(TYPES).length-S.off.length===1){toast('1つは残してください');return}S.off=off?S.off.filter(x=>x!==k):[...S.off,k];saveS();ty.setAttribute('aria-pressed',off);return}
  if(e.target.closest('[data-a=color]')){$('color').showModal();return}const a=e.target.closest('[data-a]')?.dataset.a;if(a==='gnow'){await gRun();toast(gErr||'同期しました')}if(a==='gcut'&&await pick('この端末の同期を切ります。履歴は残ります',[{v:1,label:'切る'},{v:0,label:'やめる'}])){gc=null;gErr='';clearTimeout(gTimer);await kv.set(null).catch(()=>{});settings()}
  if(a==='cam'){fails=0;LS('qrnote.fails',0);go('scan')}
  if(a==='api'){const v=await ask('APIのURL',{value:S.api,note:'{CODE} のところに、読み取った中身が入ります。'});if(v===undefined)return;if(v&&!/^https:\/\//.test(v.trim())){toast('https:// で始まるURLにしてください');return}S.api=v.trim();saveS();settings()}};

/* ---- 履歴の行を横にすべらせる ---- */
{let g=null;const L=$('list'),end=(e,cancel)=>{if(!g)return;const o=g;g=null;if(!o.on)return;const s=o.s,go=!cancel&&Math.abs(o.x)>84;const eat=x=>{x.stopPropagation();x.preventDefault()};addEventListener('click',eat,true);setTimeout(()=>removeEventListener('click',eat,true),60);
    const it=items.find(x=>x.id===o.id);s.style.transition='transform .18s';if(go&&it&&o.x<0){s.style.transform='translateX(-110%)';setTimeout(()=>{drop(it);toast('削除しました',()=>put(it))},170)}else{s.style.transform='';setTimeout(()=>{o.l.classList.remove('sw-l','sw-r','hit');if(go&&it){put({...it,fav:!it.fav});if(!it.fav)pop(document.querySelector(`[data-star="${CSS.escape(it.id)}"] svg`))}},180)}};
  L.addEventListener('pointerdown',e=>{const l=e.target.closest('.line');if(!l||selOn||e.button>0||!e.isPrimary)return;g={l,s:l.querySelector('.slide'),id:l.dataset.line,x0:e.clientX,y0:e.clientY,x:0,p:e.pointerId}});
  L.addEventListener('pointermove',e=>{if(!g||e.pointerId!==g.p)return;const dx=e.clientX-g.x0,dy=e.clientY-g.y0;if(!g.on){if(Math.abs(dy)>10&&Math.abs(dy)>Math.abs(dx)){g=null;return}if(Math.abs(dx)<10)return;g.on=true;lift();try{L.setPointerCapture(g.p)}catch(x){}g.s.style.transition='none'}
    g.x=dx;g.s.style.transform=`translateX(${dx}px)`;g.l.classList.toggle('sw-l',dx<0);g.l.classList.toggle('sw-r',dx>0);const hit=Math.abs(dx)>84;if(hit!==g.l.classList.contains('hit')){g.l.classList.toggle('hit',hit);if(hit)navigator.vibrate?.(12)}});
  L.addEventListener('pointerup',e=>end(e));L.addEventListener('pointercancel',e=>end(e,1))}

/* ---- 履歴の読みこみ ---- */
function csv(t){t=t.replace(/^\ufeff/,'');const first=t.replace(/"(?:[^"]|"")*"/g,'').split(/\r?\n/)[0],sep=[',','\t',';'].sort((a,b)=>first.split(b).length-first.split(a).length)[0],R=[];let r=[],c='',q=false;
  for(let i=0;i<t.length;i++){const x=t[i];if(q){if(x==='"'){if(t[i+1]==='"'){c+='"';i++}else q=false}else c+=x}else if(x==='"'&&c==='')q=true;else if(x===sep){r.push(c);c=''}else if(x==='\n'||x==='\r'){if(x==='\r'&&t[i+1]==='\n')i++;r.push(c);R.push(r);r=[];c=''}else c+=x}
  if(c!==''||r.length){r.push(c);R.push(r)}return R.filter(r=>r.some(x=>x.trim()))}
const when=s=>{const t=String(s||'').trim();if(!t)return 0;if(/^\d{13}$/.test(t))return+t;if(/^\d{10}$/.test(t))return t*1000;const m=t.match(/^(\d{4})[\/.年-](\d{1,2})[\/.月-](\d{1,2})日?(?:[ T　]+(\d{1,2}):(\d{2})(?::(\d{2}))?)?/);if(m&&!/[zZ]|[+-]\d\d:?\d\d$/.test(t))return+new Date(m[1],m[2]-1,m[3],m[4]||0,m[5]||0,m[6]||0);return Date.parse(t)||0};
const COLS={memo:/^(メモ|memo|note|comment)/i,text:/^(中身|内容|データ|content|contents|data|text|value|result|code|url|raw)/i,at:/^(日時|日付|date|time|created|timestamp|scanned)/i,name:/^(名前|タイトル|name|title|label)/i,folder:/^(フォルダ|folder|category)/i,fav:/^(お気に入り|fav|star)/i,n:/^(回数|count)/i,made:/^(状態|作成|source|origin)/i,fmt:/^(コード|format|code ?type|type|種類|symbology)/i};
const fmtOf=s=>{const t=String(s||'');return Object.keys(TYPES).find(k=>k===t||TYPES[k]===t)||(/qr/i.test(t)?'QRCode':'')};
async function parseLog(name,t){
  if(/\.json$/i.test(name)||/^\s*[\[{]/.test(t)){const j=JSON.parse(t),a=Array.isArray(j)?j:j.items||[];return a.map(o=>{if(o?._&&typeof o._.text==='string')return{...o._};const g=k=>{const f=Object.keys(o||{}).find(x=>COLS[k].test(x));return f?o[f]:''};return{text:g('text'),at:when(g('at')),name:g('name'),folder:g('folder'),fav:g('fav'),n:g('n'),memo:g('memo'),made:/作成|make|made|create|generat/i.test(g('made')),fmt:fmtOf(o?.['コード']||g('fmt'))}})}
  if(/\.txt$/i.test(name))return t.replace(/^\ufeff/,'').split(/\r?\n/).filter(x=>x.trim()).map(text=>({text}));
  const R=csv(t);if(!R.length)return[];let H=R[0].map(x=>x.trim()),B=R.slice(1);const ix={};for(const k in COLS)ix[k]=H.findIndex((h,i)=>COLS[k].test(h)&&!Object.values(ix).includes(i));if(H.includes('コード'))ix.fmt=H.indexOf('コード');
  if(ix.text<0){const known=ix.at>=0||ix.name>=0;if(!known)B=R;if(H.length===1)ix.text=0;else{const v=await pick('読みこむ中身はどの列ですか',H.map((h,i)=>({v:i,label:`${h||i+1}　${(B[0]?.[i]||'').slice(0,24)}`})));if(v===undefined)return null;ix.text=v}}
  return B.map(r=>{const g=k=>ix[k]>=0?r[ix[k]]||'':'';return{text:g('text'),at:when(g('at')),name:g('name'),folder:g('folder'),fav:g('fav'),n:g('n'),memo:g('memo'),made:/作成|make|made|create|generat/i.test(g('made')),fmt:fmtOf(g('fmt'))}})}
async function importFile(f){let a;try{a=await parseLog(f.name,await f.text())}catch(x){toast('このファイルは読みこめませんでした');return}if(!a)return;
  const seen=new Set(items.map(x=>(x.made?'m':'s')+x.text)),now=Date.now();let dup=0,N=[];
  a.forEach((o,i)=>{if(typeof o.text!=='string'||!o.text.trim())return;const k=(o.made?'m':'s')+o.text;if(seen.has(k)){dup++;return}seen.add(k);const it={id:crypto.randomUUID(),text:o.text,fmt:o.fmt||'QRCode',at:Math.min(+o.at||now-i,now),n:Math.max(1,parseInt(o.n)||1)};const nm=String(o.name||'').trim();if(nm)it.name=nm;const fo=String(o.folder||'').trim();if(fo)it.folder=fo;if(o.fav===true||/^(○|1|true|yes|★)$/i.test(String(o.fav||'').trim()))it.fav=true;if(o.made)it.made=true;const me=String(o.memo||'').trim();if(me)it.memo=me;if(o.look&&typeof o.look==='object')it.look=o.look;N.push(it)});
  if(!N.length){toast(dup?'すべて履歴にあるものでした':'読みこめる中身がありませんでした');return}
  const lim=new Date;lim.setMonth(lim.getMonth()-S.age);const old=S.purge?N.filter(x=>!x.fav&&x.at<+lim).length:0,note=dup?`（重なる${dup}件は除く）`:'';
  const v=await pick(`${N.length}件を読みこみます${note}`,old?[{v:'keep',label:'自動消去を切って、すべて読みこむ'},{v:'new',label:`古い${old}件は入れずに読みこむ`},{v:0,label:'やめる'}]:[{v:'all',label:'読みこむ'},{v:0,label:'やめる'}]);if(!v)return;
  if(v==='keep'){S.purge=false;saveS()}if(v==='new')N=N.filter(x=>x.fav||x.at>=+lim);if(!N.length){toast('読みこむものがありませんでした');return}
  N.forEach(x=>x.p=1);items=[...items,...N].sort((x,y)=>y.at-x.at);const fs=[...new Set(N.map(x=>x.folder).filter(x=>x&&!folders.includes(x)))];if(fs.length){folders.push(...fs);saveF()}local();draw();toast(N.length+'件を読みこみました',()=>drop(...N));for(const x of N)if(items.includes(x))await push(x)};

/* ---- 画面の切りかえ ---- */
const wide=()=>innerWidth>=800&&innerHeight>480;
async function go(p){if((p==='log'||p==='photo')&&!await unlock())return;if(p!=='scan')stop();if(p!=='log')endSel();pane=p||(wide()&&(!S.lock||open)?'log':'');for(const k of['scan','log','photo','make','set','about'])$('p-'+k).hidden=k!==pane;$('logx').hidden=wide();if(p==='set'){sub='';settings()}if(p==='scan')await start()}
document.addEventListener('click',e=>{const g=e.target.closest('[data-go]');if(g)go(g.dataset.go);if(e.target.closest('[data-close]'))go('')});$('b-make').onclick=()=>{if(mk.done){const{fg,bg,ey,pal,shape,eyes}=mk;mk={...PLAIN,fg,bg,ey,pal,shape,eyes,k:'リンク',v:{sec:'WPA'},lin:'Code128',zip:false,pw:'',name:'',src:null,ed:false,done:false};form()}setStep(0);go('make')};
addEventListener('keydown',e=>{if(e.key==='Escape'&&pane&&!document.querySelector('dialog[open]'))go('')});let ww=wide();addEventListener('resize',()=>{if(ww!==wide()){ww=wide();if(!pane||pane==='log')go(ww?'':pane)}});
let again=false,left=0;
/* iPhone Duoのホーム画面アプリは、幅が74ptほどにつぶれて渡されることがある（ふつうは377pt）。
   iPhoneで300ptより狭くなることはないので、気づいたら ①測り直させる ②幅を数字で伝える ③高さも数字で伝える の順に直す。
   数字で伝えたあとに開閉や回転があったら、ふつうの伝え方に戻して確かめる */
const slim={low:300,now:()=>document.documentElement.clientWidth,get bad(){return slim.on&&slim.now()<slim.low},on:(navigator.standalone===true||matchMedia('(display-mode:standalone)').matches)&&/iPhone/.test(navigator.userAgent)};
if(slim.on){const M=document.querySelector('meta[name=viewport]'),base=M.content,tail=base.replace('width=device-width',''),D=document.documentElement;let busy=false,fixed=false,quiet=0,tries=0;
  const size=()=>{const a=Math.min(screen.width,screen.height),b=Math.max(screen.width,screen.height),duo=a===466&&b===678,side=/^landscape/.test(screen.orientation?.type||'')||Math.abs(window.orientation||0)===90;return side?[duo?604:Math.max(b,480),a]:[duo?377:Math.max(a,320),b]};
  const put=async c=>{M.content=c;void D.offsetWidth;for(let i=0;i<6;i++){await new Promise(k=>setTimeout(k,40));if(!slim.bad)return true}return false};
  const mend=async()=>{if(busy||document.hidden||!slim.bad)return;if(tries>=5)return;busy=true;tries++;const from=slim.now(),[w,h]=size();let how=0;
    if(await put(base+',viewport-fit=auto'))how=1;else if(await put('width='+w+tail))how=2;else if(await put(`width=${w},height=${h}`+tail))how=3;
    else M.content=base;fixed=how>1;if(how)tries=0;const o=LS('qrnote.slim')||{n:0};LS('qrnote.slim',{n:o.n+1,from,to:slim.now(),how});quiet=performance.now()+900;busy=false;if(how)dispatchEvent(new Event('resize'))};
  const look1=async real=>{if(busy)return;if(slim.bad)return mend();if(real&&fixed&&performance.now()>quiet&&!document.hidden){busy=true;fixed=false;const ok=await put(base);busy=false;quiet=performance.now()+900;if(!ok||slim.bad)mend()}};
  const again2=()=>{if(busy||performance.now()<quiet)return;tries=0;look1(true)};
  for(const e of['resize','orientationchange','pageshow'])addEventListener(e,()=>again2());document.addEventListener('visibilitychange',()=>again2());new ResizeObserver(()=>look1()).observe(D);setInterval(look1,1000);look1()}

/* iPhoneのホーム画面アプリは、キーボードやリンクのあとに画面の高さが縮んだまま戻らないことがある。
   いちばん高かったときを覚えておき、縮んだら測り直させ、それでも戻らなければその高さで描く */
{const app=navigator.standalone===true||matchMedia('(display-mode:standalone)').matches,R=document.documentElement,rec=new Map,typing=()=>/^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement?.tagName||'')&&!/^(checkbox|radio|range|color|file)$/.test(document.activeElement.type);let was='';
  /* iPhoneでは同じ幅のまま高さだけ本当に変わることはないので、同じ幅でいちばん高かった値を信じる。
     iPadは複数ウインドウで本当に小さくなるので、100lvhも変わったら記録しなおす */
  const pad=/iPad/.test(navigator.userAgent)||/Macintosh/.test(navigator.userAgent)&&navigator.maxTouchPoints>1;
  const set=(h,gap)=>{const v=h?h+'px|'+gap:'';if(v===was)return;was=v;if(h){R.style.setProperty('--h',h+'px');R.style.setProperty('--gap',gap+'px')}else{R.style.removeProperty('--h');R.style.removeProperty('--gap')}};
  const check=()=>{if(document.hidden||typing()||slim.bad)return;if(scrollX||scrollY||visualViewport?.offsetTop>0)scrollTo(0,0);const w=innerWidth,l=$('lvh').offsetHeight;let o=rec.get(w);if(!o||pad&&Math.abs(o.l-l)>2)rec.set(w,o={h:0,l,fix:false,g:0});o.h=Math.max(o.h,innerHeight);
    let gap=o.h-innerHeight;if(gap>4&&gap<220&&gap!==o.g){o.g=gap;const H=$('home'),d=H.style.display;H.style.display='none';void H.offsetHeight;H.style.display=d;void H.offsetHeight;gap=o.h-innerHeight}
    if(gap<=4)gap=o.g=0;if(gap>=220){set(0,0);return}if(gap)o.fix=true;set(o.fix?o.h:0,gap)};
  if(app){let ts=[];const soon=()=>{ts.forEach(clearTimeout);ts=[0,120,400,900,1600].map(t=>setTimeout(check,t))};for(const e of['resize','pageshow','orientationchange','focusout'])addEventListener(e,soon);visualViewport?.addEventListener('resize',soon);document.addEventListener('visibilitychange',soon);document.addEventListener('close',soon,true);setInterval(check,1500);soon()}
  document.addEventListener('click',e=>{if(e.target.closest('[data-go=about]'))setTimeout(()=>{const o=rec.get(innerWidth);$('dim').textContent=`画面 ${innerWidth}×${innerHeight}`+(o?`（最大${o.h}・${o.l}）`:'')+(LS('qrnote.slim')?(q=>`　幅の直し ${q.n}回（${q.from}→${q.to}・${q.how||'×'}）`)(LS('qrnote.slim')):'')},300)})}

/* ホームの白いシート：上へスワイプでさっき読み取ったコードを出し、下へスワイプでしまう。結果は下へスワイプでとじる */
{const B=$('base'),E=$('last'),EZ='cubic-bezier(.2,.8,.2,1)';let g=null,eat=false;
  const fold=p=>{const gap=parseFloat(getComputedStyle(B).rowGap)||0;E.style.cssText=p?`height:${g.h*(1-p)}px;margin-top:${-gap*p}px;opacity:${Math.max(0,1-p*1.3)};overflow:hidden;border-width:${1-p}px`:''},rise=y=>B.style.transform=y?`translateY(${y}px)`:'';
  const slide=(el,a,b,ms)=>calm()?Promise.resolve():el.animate([{transform:a},{transform:b}],{duration:ms,easing:EZ}).finished.catch(()=>{});
  const run1=(from,to,ms,f)=>new Promise(k=>{if(calm()){f(to);k();return}const t0=performance.now(),st=()=>{const t=Math.min(1,(performance.now()-t0)/ms);f(from+(to-from)*(1-(1-t)**3));t<1?requestAnimationFrame(st):k()};st()});
  B.addEventListener('pointerdown',e=>{if(e.isPrimary&&!e.button&&!g?.end&&newest())g={x:e.clientX,y:e.clientY,t:e.timeStamp,h:E.hidden?0:E.offsetHeight,p:e.pointerId,d:0}});
  B.addEventListener('pointermove',e=>{if(!g||g.end||e.pointerId!==g.p)return;const dx=e.clientX-g.x,dy=e.clientY-g.y;if(!g.on){if(Math.abs(dx)>12&&Math.abs(dx)>Math.abs(dy)){g=null;return}if(Math.abs(dy)<9)return;g.on=true;lift();try{B.setPointerCapture(g.p)}catch(x){}
      if(dy<0&&!g.h&&lastOne(true)){g.h=E.offsetHeight;g.up=true}}
    g.d=dy;if(g.up){const p=Math.min(1,Math.max(0,1+dy/g.h));fold(p||.001);rise(-dy>g.h?Math.max(-14,(dy+g.h)*.12):0)}else if(dy>0&&g.h){rise(0);fold(Math.min(1,dy/g.h))}else{if(g.h)fold(0);rise(Math.max(-14,Math.min(12,dy*.12)))}});
  const hide=()=>{const it=newest();if(it)setLast(it,false);lastOne()},reveal=async()=>{if(!newest()||!await unlock())return false;setLast(newest(),true);return lastOne()};
  const grow=async()=>{if(!await reveal())return;g={h:E.offsetHeight,end:true};await run1(1,0,200,fold);fold(0);g=null};
  $('grab').onclick=async()=>{if(g?.end)return;if(E.hidden){await grow();return}g={h:E.offsetHeight,end:true};await run1(0,1,170,fold);hide();fold(0);g=null};
  const done=async e=>{if(!g||g.end||e.pointerId!==g.p)return;if(!g.on){g=null;return}g.end=true;eat=true;setTimeout(()=>eat=false,60);const v=g.d/Math.max(1,e.timeStamp-g.t),ok=e.type==='pointerup';rise(0);
    if(g.up){const p=Math.min(1,Math.max(0,1+g.d/g.h)),yes=ok&&(p<.55||v<-.4);await run1(p,yes?0:1,170,fold);if(yes)setLast(newest(),true);lastOne();fold(0)}
    else if(g.d>0&&g.h){const p=Math.min(1,g.d/g.h),no=ok&&(p>.45||v>.45);await run1(p,no?1:0,170,fold);if(no)hide();fold(0)}
    else if(ok&&g.d<-40&&!g.h){g=null;await grow();return}
    g=null};
  B.addEventListener('pointerup',done);B.addEventListener('pointercancel',done);B.addEventListener('click',e=>{if(eat){e.stopPropagation();e.preventDefault();eat=false}},true);
  /* スキャン結果のシート：上の部分を下へ */
  const D=$('sheet'),H=D.querySelector('.dt');let k=null;H.addEventListener('pointerdown',e=>{if(e.isPrimary&&!e.target.closest('button'))k={y:e.clientY,t:e.timeStamp,p:e.pointerId,d:0};if(k)try{H.setPointerCapture(k.p)}catch(x){}});
  H.addEventListener('pointermove',e=>{if(k&&e.pointerId===k.p){k.d=Math.max(0,e.clientY-k.y);D.style.transform=k.d?`translateY(${k.d}px)`:''}});
  const fin=async e=>{const q=k;k=null;if(!q)return;const v=q.d/Math.max(1,e.timeStamp-q.t),f=`translateY(${q.d}px)`;if(e.type==='pointerup'&&(q.d>90||q.d>30&&v>.5)){await slide(D,f,'translateY(100%)',190);D.close()}else await slide(D,f,'none',150);D.style.transform=''};H.addEventListener('pointerup',fin);H.addEventListener('pointercancel',fin)}
document.addEventListener('visibilitychange',()=>{if(!document.hidden){const dlg=document.querySelector('dialog[open]');if(!dlg&&pane===(wide()&&!S.lock?'log':'')&&(again||S.auto&&LS('qrnote.camok')&&Date.now()-left>60000))go('scan');again=false;return}left=Date.now();if(S.lock)setTimeout(lastOne,0);{if(stream||asking){again=true;go('')}if(S.lock){open=false;if(pane==='log'||pane==='photo'){pane='';$('p-log').hidden=$('p-photo').hidden=true;if($('pv').open)$('pv').close();if($('sheet').open)$('sheet').close()}}}});
{const a=t=>{$('atabs').innerHTML=['できること','対応コード','できないこと'].map(x=>`<button data-b="${x}" aria-pressed="${x===t}">${x}</button>`).join('');document.querySelectorAll('[data-ab]').forEach(u=>u.hidden=u.dataset.ab!==t)};a('できること');$('atabs').onclick=e=>{const b=e.target.closest('[data-b]');if(b)a(b.dataset.b)}}
const restore=d=>{if(d?.mk){mk={...mk,...d.mk};form();setStep(d.pane==='make'?d.step||0:0)}if(d?.q)$('q').value=d.q;if(d?.pane&&d.pane!=='scan'&&!((d.pane==='log'||d.pane==='photo')&&S.lock))go(d.pane)};
window.claude?.hot?.snapshot?.(()=>({pane,step,q:$('q').value,mk:{...mk,pw:'',v:{...mk.v,pass:''}}}));
theme();form();setStep(0);
/* 起動後すぐスキャン：映像が使えるなら始め、まだ許可がない・使えないときは大きなボタンを出す */
go('').then(()=>{if(inClaude&&fails===1&&Date.now()-(LS('qrnote.asked')||0)<90000){go('scan');return}if(!S.auto)return;if(!inClaude&&fails<2||LS('qrnote.camok')){go('scan');return}stop();pane='scan';for(const k of['log','photo','make','set','about'])$('p-'+k).hidden=true;$('p-scan').hidden=false;block(fails?'':'first')});
window.claude?.hot?.ready?.(restore);connect();setTimeout(()=>{engine().catch(()=>{});hire()},500);
}
