window.track=function(n,p){try{if(window.gtag)gtag('event',n,p)}catch(_){}};
{
const POSTS=window.POSTS||[];
const TOP={all:'전체',bark:'짖음',potty:'배변',sep:'분리불안',bite:'공격성',social:'사회성',puppy:'퍼피',walk:'산책',hotel:'애견호텔',senior:'노령견 호텔',etc:'훈련 이야기'};
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const $=id=>document.getElementById(id);
const POOL={bark:3,hotel:7,senior:2,walk:3,social:3,puppy:2,potty:2,bite:2,sep:2,etc:3};
const pos={};POSTS.forEach(p=>{pos[p[3]]=(pos[p[3]]||0);p.ix=pos[p[3]]++});
const local=p=>`images/th-${p[3]}-${p.ix%(POOL[p[3]]||1)}.jpg`;
const tcard=p=>{const t=p[0].replace(/^\[[^\]]*\]\s*/,'');const tag=(p[0].match(/^\[([^\]]*)\]/)||[])[1]||TOP[p[3]];const src=p[4]||local(p);return `<li><a href="https://blog.naver.com/prodog94130/${esc(p[2])}"><img src="${esc(src)}" data-fb="${local(p)}" alt="" loading="lazy" referrerpolicy="no-referrer"><div class="tx"><i>${esc(tag)}</i><b>${esc(t)}</b><span>${esc(p[1].replace(/-/g,'.'))}</span></div></a></li>`};
document.addEventListener('error',e=>{const t=e.target;if(t.tagName==='IMG'&&t.dataset.fb&&t.src.indexOf(t.dataset.fb)<0)t.src=t.dataset.fb},true);
const card=p=>{const t=p[0].replace(/^\[[^\]]*\]\s*/,'');const tag=(p[0].match(/^\[([^\]]*)\]/)||[])[1]||TOP[p[3]];return `<li><a href="https://blog.naver.com/prodog94130/${esc(p[2])}"><b>${esc(t)}</b><small><i>${esc(tag)}</i><span>${esc(p[1].replace(/-/g,'.'))}</span></small></a></li>`};

/* photo strip */
if($('track')){const STRIP=['도보와 람보','호텔 방','창가 훈련','호텔 휴식','매트 훈련','리드줄 훈련','훈련 후 휴식','도보·람보·보키'];const s=STRIP.map((l,i)=>`<div class="ph${i===7?' w':''}" data-src="images/strip-${i+1}.jpg" data-label="${l} 사진"></div>`).join('');$('track').innerHTML=s+s}

/* photos */
document.querySelectorAll('.ph[data-src]').forEach(el=>{const im=new Image();im.onload=()=>{el.style.backgroundImage=`url("${el.dataset.src}")`;el.classList.add('on')};im.src=el.dataset.src});

/* five rooms */
if($('rooms')){const DOGS=[['lie','#e8dcc6'],['sit','#c9a27a'],['curl','#f3eee5'],['sit','#e8dcc6'],['lie','#5a4436']];let r='';for(let i=0;i<5;i++){const x=40+i*108,[k,c]=DOGS[i];const dog=k==='sit'?`<use href="#sit" color="${c}" transform="translate(22 92) scale(.3)"/>`:`<use href="#${k}" color="${c}"/>`;r+=`<g transform="translate(${x} 214)"><line x1="50" y1="-74" x2="50" y2="-34" stroke="#c39a55" stroke-opacity=".45"/><path d="M38 -34h24l6 14h-36z" fill="#c39a55"/><ellipse cx="50" cy="-18" rx="16" ry="5" fill="#f6dfaa" opacity=".8"/><use href="#arch" fill="#0e271c"/><use href="#arch" fill="url(#room)" transform="translate(8 10) scale(.84 .94)"/>${dog}<rect x="-6" y="168" width="112" height="6" fill="#c39a55" opacity=".7"/></g>`}r+='<rect y="140" width="600" height="280" fill="url(#glow)"/>';$('rooms').innerHTML=r}

/* reviews */
if($('rvt')&&window.REVIEWS){
const R=window.REVIEWS;
const rc=(r,i)=>`<button type="button" class="rc" data-i="${i}"><img src="images/review-${i+1}.jpg" alt="" loading="lazy"><span class="rcb"><i>${esc(r.s)}</i><b>${esc(r.h)}</b><span class="rct">${esc(r.t)}</span><small>네이버 지도 리뷰 · ${esc(r.n)}님 · ${esc(r.d)}</small></span></button>`;
const html=R.map(rc).join('');$('rvt').innerHTML=html+html.replace(/<button /g,'<button tabindex="-1" aria-hidden="true" ');
const open=i=>{const r=R[i];$('rvmi').src=`images/review-${i+1}.jpg`;$('rvms').textContent=r.s;$('rvmh').textContent=r.h;$('rvmt').textContent=r.t;$('rvmn').textContent=`네이버 지도 리뷰 · ${r.n}님 · ${r.d}`;$('rvm').hidden=false;$('rvx').focus()};
const close=()=>{$('rvm').hidden=true};
$('rvt').addEventListener('click',e=>{const b=e.target.closest('.rc');if(b)open(+b.dataset.i)});
$('rvx').addEventListener('click',close);
$('rvm').addEventListener('click',e=>{if(e.target===$('rvm'))close()});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!$('rvm').hidden)close()});
}

/* latest on home */
if($('latest'))$('latest').innerHTML=POSTS.slice(0,6).map(tcard).join('');

/* issue shortcuts */
if($('issues')){const ICON={"bark": "<g transform=\"translate(-3.2 .5) scale(.95)\"><path d=\"M8 8.5C8 6.3 9.8 5 12 5s4 1.3 4 3.5v3.8c0 1-.4 1.8-1 2.4L13.4 17h-2.8L9 14.7c-.6-.6-1-1.4-1-2.4z\"/><path d=\"M8.3 6.3C5.8 5.6 3.8 7.2 4.2 10.8c.3 2.3 1.5 3.2 3.4 2.7M15.7 6.3c2.5-.7 4.5.9 4.1 4.5-.3 2.3-1.5 3.2-3.4 2.7\"/><circle cx=\"10.3\" cy=\"9.8\" r=\".75\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"13.7\" cy=\"9.8\" r=\".75\" fill=\"currentColor\" stroke=\"none\"/><ellipse cx=\"12\" cy=\"13.6\" rx=\"1.3\" ry=\".9\" fill=\"currentColor\" stroke=\"none\"/></g><path d=\"M17.3 8.5a5 5 0 0 1 0 6.5M19.8 6a8.5 8.5 0 0 1 0 11.5\"/>", "potty": "<rect x=\"4\" y=\"5\" width=\"16\" height=\"14\" rx=\"2\"/><path d=\"M4 12h16M12 5v14\" stroke-dasharray=\"1.5 2\"/>", "sep": "<path d=\"M3 11l9-7 9 7\"/><path d=\"M5 10v10h14V10\"/><circle cx=\"12\" cy=\"14\" r=\"3.2\"/><path d=\"M12 12.4V14l1.2.8\"/>", "bite": "<path d=\"M12 3.5L21 19.5H3z\"/><path d=\"M12 9.5v4.5\"/><circle cx=\"12\" cy=\"16.8\" r=\".7\" fill=\"currentColor\"/>", "social": "<g transform=\"translate(-4.2 .5) scale(.78)\"><path d=\"M8 8.5C8 6.3 9.8 5 12 5s4 1.3 4 3.5v3.8c0 1-.4 1.8-1 2.4L13.4 17h-2.8L9 14.7c-.6-.6-1-1.4-1-2.4z\"/><path d=\"M8.3 6.3C5.8 5.6 3.8 7.2 4.2 10.8c.3 2.3 1.5 3.2 3.4 2.7M15.7 6.3c2.5-.7 4.5.9 4.1 4.5-.3 2.3-1.5 3.2-3.4 2.7\"/><circle cx=\"10.3\" cy=\"9.8\" r=\".75\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"13.7\" cy=\"9.8\" r=\".75\" fill=\"currentColor\" stroke=\"none\"/><ellipse cx=\"12\" cy=\"13.6\" rx=\"1.3\" ry=\".9\" fill=\"currentColor\" stroke=\"none\"/></g><g transform=\"translate(9.5 .5) scale(.78)\"><path d=\"M8 8.5C8 6.3 9.8 5 12 5s4 1.3 4 3.5v3.8c0 1-.4 1.8-1 2.4L13.4 17h-2.8L9 14.7c-.6-.6-1-1.4-1-2.4z\"/><path d=\"M8.3 6.3C5.8 5.6 3.8 7.2 4.2 10.8c.3 2.3 1.5 3.2 3.4 2.7M15.7 6.3c2.5-.7 4.5.9 4.1 4.5-.3 2.3-1.5 3.2-3.4 2.7\"/><circle cx=\"10.3\" cy=\"9.8\" r=\".75\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"13.7\" cy=\"9.8\" r=\".75\" fill=\"currentColor\" stroke=\"none\"/><ellipse cx=\"12\" cy=\"13.6\" rx=\"1.3\" ry=\".9\" fill=\"currentColor\" stroke=\"none\"/></g>", "puppy": "<path d=\"M10 3.5h4M10.5 3.5v2h3v-2\"/><path d=\"M9 7.5h6l.5 1.5v10a1.5 1.5 0 0 1-1.5 1.5h-4A1.5 1.5 0 0 1 8.5 19V9z\"/><path d=\"M8.5 12h3M8.5 15h3\"/>", "walk": "<circle cx=\"5.5\" cy=\"4.5\" r=\"1.8\"/><path d=\"M5.5 6.5v7M5.5 13.5l-2 6.5M5.5 13.5l2 6.5M5.5 9l3 2\"/><path d=\"M8.5 11l7.5 2.5\"/><path d=\"M13.5 15.5h5.5M14 15.5v4M18.5 15.5v4M19 15.5l.5-2.5 1.8-.6M13.5 15.5l-1.5-2\"/>"};
const ISS=[['bark','짖음'],['potty','배변'],['sep','분리불안'],['bite','공격성'],['social','사회성'],['puppy','퍼피'],['walk','산책']];
$('issues').innerHTML=ISS.map(([k,l])=>`<a href="stories.html#${k}"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICON[k]}</svg>${l} 후기</a>`).join('')}

/* schedule */
if($('tl')){const SCH=[['9:00','아침 산책과 운동'],['10:00','식사 후 휴식'],['11:00','실내 훈련'],['12:00','휴식과 놀이'],['13:00','실내 훈련, 산책 훈련'],['15:00','휴식과 놀이'],['16:00','실내 훈련, 어질리티'],['18:00','휴식과 놀이'],['19:00','빗질, 귀 청소, 발톱 등 위생 관리'],['20:00','저녁 산책과 운동'],['21:00','식사 후 취침']];$('tl').innerHTML=SCH.map(([t,w])=>`<li><b>${t}</b><span>${w}</span></li>`).join('')}

/* calculator */
if($('calc')){
const HOL=new Set(['2026-12-25','2027-01-01','2027-02-06','2027-02-07','2027-02-08','2027-02-09','2027-03-01','2027-05-05','2027-05-13','2027-06-06','2027-08-15','2027-08-16','2027-09-14','2027-09-15','2027-09-16','2027-10-03','2027-10-04','2027-10-09','2027-10-11','2027-12-25','2027-12-27']);
const pad=n=>String(n).padStart(2,'0');
const ymd=d=>`${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}`;
const won=n=>n.toLocaleString('ko-KR')+'원';
const WD='일월화수목금토';
const fmt=d=>`${d.getMonth()+1}월 ${d.getDate()}일 (${WD[d.getDay()]})`;
const now=new Date();const today=new Date(now.getFullYear(),now.getMonth(),now.getDate());
let s=new Date(today.getFullYear(),today.getMonth(),today.getDate()+((5-today.getDay()+7)%7||7));
let e=new Date(s.getFullYear(),s.getMonth(),s.getDate()+2);
let view=new Date(s.getFullYear(),s.getMonth(),1);
const n={s:1,l:0};let msg='',gaT;
const isWe=d=>d.getDay()===0||d.getDay()===6||HOL.has(ymd(d));
const months=()=>matchMedia('(min-width:640px)').matches?2:1;
function month(m){
  const y=m.getFullYear(),mo=m.getMonth(),first=new Date(y,mo,1).getDay(),days=new Date(y,mo+1,0).getDate();
  let h=`<div class="mon"><h4>${y}년 ${mo+1}월</h4><div class="g7">`+[...WD].map(w=>`<span class="dw">${w}</span>`).join('');
  for(let i=0;i<first;i++)h+='<span></span>';
  for(let dd=1;dd<=days;dd++){const d=new Date(y,mo,dd),k=ymd(d),c=[];
    if(d.getDay()===0)c.push('sun');else if(d.getDay()===6)c.push('sat');if(HOL.has(k))c.push('hol');
    if(s&&+d===+s)c.push('s');if(e&&+d===+e)c.push('e');if(s&&e&&d>s&&d<e)c.push('in');
    h+=`<button type="button" class="dy ${c.join(' ')}" data-k="${k}" ${d<today?'disabled':''} aria-label="${fmt(d)}${HOL.has(k)?' 공휴일':''}" aria-pressed="${c.includes('s')||c.includes('e')}">${dd}</button>`}
  return h+'</div></div>';
}
function drawCal(){
  const k=months();let h='';for(let i=0;i<k;i++)h+=month(new Date(view.getFullYear(),view.getMonth()+i,1));
  $('cal').innerHTML=h;
  $('calPrev').disabled=view<=new Date(today.getFullYear(),today.getMonth(),1);
}
function calc(){
  drawCal();
  $('tIn').textContent=s?fmt(s):'날짜 선택';$('tOut').textContent=e?fmt(e):'날짜 선택';
  $('wbIn').classList.toggle('on',!s||(s&&e));$('wbOut').classList.toggle('on',!!s&&!e);
  $('nS').textContent=n.s;$('nL').textContent=n.l;
  document.querySelectorAll('.stp button').forEach(b=>{b.disabled=b.dataset.d==='-1'?n[b.dataset.k]===0:n.s+n.l>=5});
  const rows=[];let days=0,we=0;msg='';$('smsBtn').href='sms:01082566934';
  if(s&&e){for(let d=new Date(s);d<=e;d.setDate(d.getDate()+1)){days++;if(isWe(d))we++}}
  const wd=days-we,dogs=n.s+n.l;
  if(!s||!e){$('rSum').textContent='예상 요금';$('rTotal').textContent='—';$('rRows').innerHTML=`<tr><td>${s?'데려가는 날을 눌러 주세요':'맡기는 날을 눌러 주세요'}</td><td></td></tr>`;return}
  if(!dogs){$('rSum').textContent=`예상 요금 · ${days}일`;$('rTotal').textContent='—';$('rRows').innerHTML='<tr><td>반려견을 1마리 이상 골라 주세요</td><td></td></tr>';return}
  const add=(lab,c,d,p)=>{if(c&&d)rows.push([`${lab} ${c}마리 × ${d}일 × ${p/10000}만원`,c*d*p])};
  add('소형견 평일',n.s,wd,60000);add('소형견 주말·공휴일',n.s,we,70000);
  add('대형견 평일',n.l,wd,70000);add('대형견 주말·공휴일',n.l,we,80000);
  if($('optTrain').checked)add('훈련 추가',dogs,days,30000);
  const sub=rows.reduce((t,r)=>t+r[1],0);
  const rate=days>=20?20:days>=10?10:0;
  const disc=Math.round(sub*rate/100);
  if(rate)rows.push([`장기 할인 ${rate}% (${rate===20?'20':'10'}일 이상)`,-disc]);
  const total=sub-disc;
  $('rRows').innerHTML=rows.map(r=>`<tr${r[1]<0?' class="disc"':''}><td>${r[0]}</td><td>${r[1]<0?'−'+won(-r[1]):won(r[1])}</td></tr>`).join('');
  $('rTotal').textContent=won(total);
  $('rSum').textContent=`예상 요금 · ${days}일 (평일 ${wd}일, 주말·공휴일 ${we}일)`;
  const md=d=>`${d.getMonth()+1}/${d.getDate()}(${WD[d.getDay()]})`;
  const dogTxt=[n.s?`소형견 ${n.s}마리`:'',n.l?`대형견 ${n.l}마리`:''].filter(Boolean).join(', ');
  msg=`[프로독 애견호텔 문의]\n날짜: ${md(s)} ~ ${md(e)} (${days}일)\n반려견: ${dogTxt}${$('optTrain').checked?'\n훈련 추가: 예':''}\n예상 요금: ${won(total)}${rate?` (장기 할인 ${rate}% 적용)`:''}\n\n반려견 이름/견종/나이:\n몸무게:\n전달 사항:`;
  $('smsBtn').href='sms:01082566934?&body='+encodeURIComponent(msg);
  clearTimeout(gaT);gaT=setTimeout(()=>track('hotel_calc',{checkin:ymd(s),checkout:ymd(e),days,small:n.s,large:n.l,training:$('optTrain').checked?'yes':'no',value:total,discount:rate,currency:'KRW'}),2500);
}
$('cal').addEventListener('click',ev=>{const b=ev.target.closest('.dy');if(!b||b.disabled)return;const [y,m,d]=b.dataset.k.split('-').map(Number);const t=new Date(y,m-1,d);
  if(!s||e){s=t;e=null}else if(t<s){s=t}else{e=t}calc()});
$('wbIn').addEventListener('click',()=>{s=null;e=null;calc()});
$('wbOut').addEventListener('click',()=>{if(s){e=null;calc()}});
$('calPrev').addEventListener('click',()=>{view=new Date(view.getFullYear(),view.getMonth()-1,1);drawCal()});
$('calNext').addEventListener('click',()=>{view=new Date(view.getFullYear(),view.getMonth()+1,1);drawCal()});
document.querySelector('.dogs').addEventListener('click',ev=>{const b=ev.target.closest('button');if(!b)return;const v=n[b.dataset.k]+Number(b.dataset.d);if(v<0||(Number(b.dataset.d)>0&&n.s+n.l>=5))return;n[b.dataset.k]=v;calc()});
$('optTrain').addEventListener('change',calc);
$('smsBtn').addEventListener('click',ev=>{if(!msg){ev.preventDefault();return}track('hotel_sms',{})});
$('copyBtn').addEventListener('click',async()=>{const m=msg||'[프로독 애견호텔 문의]\n날짜:\n반려견:';try{await navigator.clipboard.writeText(m)}catch(_){const a=document.createElement('textarea');a.value=m;document.body.append(a);a.select();document.execCommand('copy');a.remove()}$('copyMsg').hidden=false;track('hotel_copy',{})});
const mq=matchMedia('(min-width:640px)');const onMq=()=>drawCal();mq.addEventListener?mq.addEventListener('change',onMq):mq.addListener(onMq);
calc();
}

/* stories */
if($('cats')){
const ORDER=['bark','potty','sep','bite','social','puppy','walk','hotel','senior'];
const cnt={};POSTS.forEach(p=>cnt[p[3]]=(cnt[p[3]]||0)+1);
const CATIMG={};
$('cats').innerHTML=ORDER.filter(k=>cnt[k]).map(k=>`<a class="catc${CATIMG[k]?' ztop':''}" href="#${k}"><img src="${CATIMG[k]||`images/th-${k}-0.jpg`}" referrerpolicy="no-referrer" onerror="this.onerror=null;this.parentNode.classList.remove('ztop');this.src='images/th-${k}-0.jpg'" alt=""><div><b>${TOP[k]}</b><span>${cnt[k]}개의 이야기</span></div></a>`).join('');
let list=[],shown=12;
const render=()=>{$('plist').innerHTML=list.slice(0,shown).map(tcard).join('');$('empty').hidden=list.length>0;$('more').hidden=list.length<=shown};
const route=()=>{
  const q=$('q').value.trim().toLowerCase(),k=location.hash.slice(1);
  if(q){list=POSTS.filter(p=>p[0].toLowerCase().includes(q));$('lvTitle').textContent=`‘${$('q').value.trim()}’ 검색 결과`;}
  else if(TOP[k]&&k!=='all'){list=POSTS.filter(p=>p[3]===k);$('lvTitle').textContent=`${TOP[k]} 이야기`;}
  else{$('catView').hidden=false;$('listView').hidden=true;return}
  $('lvCount').textContent=`${list.length}개의 글`;$('catView').hidden=true;$('listView').hidden=false;shown=12;render();
};
$('back').addEventListener('click',e=>{e.preventDefault();$('q').value='';try{history.replaceState(null,'',location.pathname)}catch(_){location.hash=''}route()});
$('more').addEventListener('click',()=>{shown+=12;render()});
$('q').addEventListener('input',route);
window.addEventListener('hashchange',()=>{$('q').value='';route();scrollTo({top:$('q').getBoundingClientRect().top+scrollY-90})});
route();
}
}
