const $=id=>document.getElementById(id), main=$('screenBody'), head=$('head')
function date(m){let [mo,d]=m.day.split('/');return (m.year==='2025'?2025:+mo<7?2027:2026)+'-'+mo.padStart(2,'0')+'-'+d.padStart(2,'0')}
const day=m=>date(m).replaceAll('-','/'), side=m=>m.away?'AWAY':'HOME', key=m=>date(m),result=m=>!m.s?'予定':m.s[m.away]>m.s[1-m.away]?'WIN':m.s[m.away]<m.s[1-m.away]?'LOSE':'DRAW'
const score=m=>m.s?m.s[m.away]+' - '+m.s[1-m.away]:'VS'
const sorted=()=>games.slice().sort((a,b)=>date(b).localeCompare(date(a)))
const menu=(icon,title,desc,url)=>`<a class="menu card" href="${url}"><span>${icon}</span><span><b>${title}</b><small>${desc}</small></span></a>`
function home(){
head.innerHTML='<div><b>URAWA REDS</b>MATCH CENTER<small style="color:white">UNOFFICIAL FAN APP</small></div>'
const today=new Date(Date.now()+32400000).toISOString().slice(0,10)
const next=sorted().reverse().find(m=>!m.s&&date(m)>=today)
main.innerHTML='<h2>NEXT MATCH</h2>'+(next?`<a class="card next" href="#detail/${key(next)}/matches"><small>次回対戦カード</small><b>浦和レッズ</b><p class="red">VS ${next.op}</p><small>${day(next)}　${next.kick}　${side(next)}</small><small>${next.place}</small></a>`:'<section class="next">次戦の情報は未登録です</section>')+'<h2>MATCH MENU</h2>'+
menu('⚽','試合一覧','最新の試合・試合予定','#matches')+menu('📊','試合分析','スタッツ・フォーメーション','#analysis')+menu('📚','過去の試合','過去の試合結果・データ','#past')+menu('📰','ニュース','浦和レッズ関連情報','https://www.urawa-reds.co.jp/topteamtopics/')+
'<details><summary class="muted">ホーム画面への追加・データについて</summary><section>Safariの共有メニュー、またはChromeのメニューから「ホーム画面に追加」を選択してください。<br>2025年と2026/27年のJ1を収録。試合詳細は2026/27年第19節まで。配置は推定です。</section></details>'
}
function bar(title,back='',label='戻る'){head.innerHTML=`<div class="bar"><a href="#${back}">‹ ${label}</a>${title}<a href="#">ホーム</a></div>`}
function card(m,from){return `<a class="card item" id="m${key(m)}" href="#detail/${key(m)}/${from}"><small>${day(m)}　J1 第${m.round}節　${side(m)}</small><div class="line"><div><b>浦和レッズ</b><span>vs ${m.op}</span></div><strong>${m.s?score(m):m.kick}</strong><span class="${result(m).toLowerCase()}">${result(m)}</span></div><small class="red">タップして試合詳細を見る ›</small></a>`}
function list(p){
const past=p==='past',a=sorted(),done=a.filter(x=>x.s),future=a.filter(x=>!x.s).reverse()
bar(past?'過去の試合':'試合一覧')
main.innerHTML='<h2>MATCH RESULTS</h2>'+(past?'<select id="year" aria-label="シーズン"><option>2025</option><option>2026/27</option></select><div id="pastRows" style="display:contents"></div>':'<small>最近の試合</small>'+done.filter(m=>m.year!='2025').slice(0,5).map(m=>card(m,p)).join('')+'<a class="red" href="#past/current">すべての結果を見る ›</a><h2>試合予定</h2>'+future.map(m=>card(m,p)).join(''))
if(past){const y=$('year');y.selectedIndex=location.hash.includes('current')?1:0;y.onchange=()=>{history.replaceState(null,'',y.selectedIndex?'#past/current':'#past');$('pastRows').innerHTML=done.filter(m=>m.year===y.value).map(m=>card(m,y.selectedIndex?'current':'past')).join('')};y.onchange()}
}
const labels={S:'交代',G:'得点',Y:'警告',R:'退場'}
function stats(m){return '<h2>MATCH STATISTICS</h2><section><div class="line"><small>浦和レッズ</small><small>'+m.op+'</small></div>'+m.stats.map(([n,...v])=>`<div class="stat line"><b>${v[m.away]}</b>${n}<b>${v[1-m.away]}</b></div>`).join('')+'</section>'}
function detail(m,from){
bar('試合詳細',from==='current'?'past/current':from,'一覧に戻る')
main.innerHTML=`<section class="next"><small>${day(m)}　${m.kick}　J1 第${m.round}節</small><small>${side(m)}　${m.place}</small><b>浦和レッズ</b><div class="score">${score(m)}</div><h3>${m.op}</h3></section>`+(m.p?`<a class="action" href="#pitch/${key(m)}/${from}">フォーメーションを見る ›</a>`+stats(m)+'<h2>MATCH TIMELINE</h2><section>'+m.e.map(([t,i,k,n])=>`<div class="event"><b>${t==='HT'?t:t+'′'}</b><small class="${k}">${labels[k]}　${i===m.away?'浦和レッズ':m.op}</small>${n}</div>`).join('')+'</section>':'<section>詳細データは未登録です。</section>')+`<a class="red" href="${m.url}" target="_blank" rel="noopener">公式記録・日程 ↗</a>`
}
function analysis(m,from){
bar('フォーメーション',from?'detail/'+key(m)+'/'+from:'')
main.innerHTML='<h2>PLAYER POSITION</h2><small>浦和レッズ　時間別ポジション</small><select aria-label="試合選択" id="choose">'+sorted().filter(x=>x.p).map(x=>`<option value="${key(x)}" ${x===m?'selected':''}>${day(x)}　vs ${x.op}</option>`).join('')+'</select><section><div class="line"><b>試合時間</b><output id="clock"></output></div><input id="range" aria-label="試合時間" type="range" min="0" max="91" value="0"><div class="labels line">'+[0,15,30,45,60,75,90].map(n=>'<button data-t="'+n+'">'+n+'′</button>').join('')+'</div></section><section><div class="line"><small>相手ゴール方向 ↑</small><b class="red">推定配置</b></div><div id="field"></div><small>交代・退場を反映。選手の位置は推定です。</small></section><section id="player"></section><h3>選手一覧（タップで詳細）</h3><section class="roster" id="roster"></section>'+stats(m)
$('choose').onchange=e=>location.hash='analysis/'+e.target.value
const slider=$('range'),field=$('field'),player=$('player')
document.querySelectorAll('[data-t]').forEach(b=>b.onclick=()=>{slider.value=b.dataset.t;draw()})
function draw(){
let v=+slider.value,active=m.p.slice(),numbers=m.year==='2025'?old:shirts
$('clock').textContent=v===91?'終了':v+'分'
for(let [t,i,k,n] of m.e){
if(i!==m.away||v<(t==='HT'?46:t.includes('+')?parseInt(t)+1:+t))continue
let [o,z]=n.split(' → '),j=active.findIndex(p=>p?.[1]===o)
if(j>=0&&k==='S')active[j]=[numbers[z],z]
if(j>=0&&k==='R')active[j]=null
}
player.textContent='ピッチ上または選手一覧の選手をタップすると、個人記録を表示します。'
field.innerHTML='<svg viewBox="0 0 100 100" preserveAspectRatio="none" fill="none" stroke="#fff9" stroke-width=".4"><path d="M3 3H97V97H3ZM3 50H97M25 3V18H75V3M25 97V82H75V97M39 3V9H61V3M39 97V91H61V97"/><circle cx="50" cy="50" r="10"/></svg>'
$('roster').replaceChildren()
let pos=[[50,89],[86,69],[62,69],[38,69],[14,69],[64,49],[36,49],[82,29],[50,29],[18,29],[50,10]]
active.forEach((a,j)=>{
if(!a)return
let [id,n]=a,[x,y]=pos[j],b=document.createElement('button'),r=document.createElement('button')
b.style.cssText='left:'+x+'%;top:'+y+'%';b.innerHTML='<i>'+id+'</i>'+(n.includes('サヴィオ')?'サヴィオ':n.split(' ')[0]);b.title=n;r.innerHTML='<i>'+id+'</i>'+n
b.onclick=r.onclick=()=>{
field.querySelector('.active')?.classList.remove('active');b.classList.add('active')
let events=m.e.filter(e=>e[1]===m.away&&e[3].split(' → ').includes(n))
player.innerHTML='<div class="line"><h3>#'+id+'　'+n+'</h3><button class="red">閉じる</button></div><p>'+(m.p.some(p=>p[1]===n)?'先発':'途中出場')+'　得点 '+events.filter(e=>e[2]==='G').length+'</p>'+events.map(([t,,k,name])=>'<p>'+t+'　'+labels[k]+'　'+name+'</p>').join('')
player.querySelector('button').onclick=()=>{draw();field.scrollIntoView({block:'center'})}
player.scrollIntoView({block:'nearest',behavior:'smooth'})
}
field.append(b);$('roster').append(r)
})}
slider.oninput=draw;draw()
}
function route(){
const [p,id,origin]=location.hash.slice(1).split('/'),from=['current','past','matches'].includes(origin)?origin:'',m=games.find(x=>key(x)===id)
if(p==='matches'||p==='past')list(p)
else if(p==='detail'&&m)detail(m,from)
else if(p==='analysis'||p==='pitch')analysis(m?.p?m:sorted().find(x=>x.p),from)
else home()
scrollTo(0,0)
}
onhashchange=route;route()
if('serviceWorker' in navigator)navigator.serviceWorker.register('./sw.js').catch(()=>{})
fetch('./latest.json',{cache:'no-store'}).then(r=>r.json()).then(rows=>{
if(!Array.isArray(rows))return
let changed=false
for(let x of rows){
 let m=games.find(g=>key(g)===date(x)&&g.away===x.away)
 if(m&&!m.p&&Array.isArray(x.s)&&x.s.length===2&&x.s.every(Number.isInteger)){m.s=x.s;changed=true}
}
if(changed&&!location.hash)home()
}).catch(()=>{})
