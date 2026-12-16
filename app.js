function team(n,i){return '<div><small>'+(i?'AWAY':'HOME')+'</small><svg viewBox="0 0 80 72"><path fill="'+(n==='浦和レッズ'?'#ed002c':'#51b7ec')+'" stroke="white" stroke-width="2" d="M29 6Q40 20 51 6L66 12 78 30 64 38 59 32V65H21V32L16 38 2 30 14 12Z"/><path fill="#161921" d="M29 6Q40 19 51 6Q40 30 29 6M21 56H59V61H21Z"/></svg>'+escapeName(n)+'</div>'}
let match,mode=0,remote=[]
const symbols={S:'⇄ 交代',G:'⚽ 得点',Y:'🟨 警告',R:'🟥 退場'}
function date(m){let [mo,d]=m.day.split('/');return (m.year==='2025'?2025:+mo<7?2027:2026)+'-'+mo.padStart(2,'0')+'-'+d.padStart(2,'0')}
function all(){
 let a=games.filter(m=>m.year===season.value)
 for(let x of remote.filter(m=>m.year===season.value)){
 let j=a.findIndex(m=>date(m)==date(x)&&m.away==x.away)
 if(j<0)a.push(x)
 else if(!a[j].p&&x.s)a[j]={...a[j],s:x.s,api:true}
 }
 return a.sort((a,b)=>date(a).localeCompare(date(b)))
}
function row(m,parent){
 let b=document.createElement('button')
 b.innerHTML='<small></small><b></b><span></span><small></small> ›'
 let [d,h,n,s]=b.children;d.textContent=m.day;h.textContent=m.away?'A':'H';n.textContent=m.op;s.textContent=m.s?m.s[m.away]+' − '+m.s[1-m.away]:m.kick
 if(date(m)==date(match))b.className='selected'
 b.onclick=()=>{list.close();openMatch(m);scrollTo(0,0)}
 parent.append(b)
}
pick.onclick=()=>{rows.replaceChildren();all().forEach(m=>row(m,rows));list.showModal();rows.querySelector('.selected')?.scrollIntoView({block:'center'})}
function openMatch(m){
 match=m;minute.value=0
 const {away,op,s,year,day,round,kick,place}=m
 let teams=away?[op,'浦和レッズ']:['浦和レッズ',op]
 next.replaceChildren()
 let upcoming=all().find(x=>!x.s&&date(x)>=new Date(Date.now()+32400000).toISOString().slice(0,10))
 if(upcoming&&date(m)!=date(upcoming)){row(upcoming,next);next.firstChild.firstChild.prepend('次戦　')}
 hero.style.backgroundImage='linear-gradient(120deg,#0002 18%,transparent 18% 80%,#0002 80%),linear-gradient('+(away?250:110)+'deg,#ab001c,#420c19 33%,#171921 62%,#194773)'
 hero.innerHTML='<small></small><div id=score>'+team(teams[0],0)+'<div><small>'+(s?'試合終了':'試合予定')+'</small><b>'+(s?s.join(' - '):'VS')+'</b><small>'+(away?'AWAY':'HOME')+'</small></div>'+team(teams[1],1)+'</div><small></small>'
 hero.firstChild.textContent=(m.api?'Goal API　':'')+year+(round?' J1 第'+round+'節':'')+'　'+day+'　'+kick
 hero.lastChild.textContent=place
 source.href=m.url;bodyGrid.hidden=!m.p
 if(m.p){pitch();tab(mode)}
}
function start(){let a=all();openMatch(a.filter(m=>m.s).at(-1)||a[0])}
function pitch(){
 let m=+minute.value,live=match.p.slice(),numbers=match.year==='2025'?old:shirts
 for(let [t,side,k,n] of match.e){
 if(side!=match.away||m<(t==='HT'?46:t.includes('+')?(parseInt(t)==45?46:91):+t))continue
 let [o,z]=n.split(' → '),j=live.findIndex(p=>p?.[1]===o)
 if(j>=0&&k==='S')live[j]=[numbers[z],z]
 if(j>=0&&k==='R')live[j]=null
 }
 time.value=m===91?'終了':m?m+' 分':'先発'
 field.innerHTML='<svg viewBox="0 0 100 100" fill="none" stroke="#fff7" stroke-width=".4"><path d="M3 3H97V97H3ZM3 50H97M25 3V18H75V3M25 97V82H75V97M39 3V9H61V3M39 97V91H61V97"/><circle cx="50" cy="50" r="10"/></svg>'
 const pos=[[50,88],[87,68],[62,68],[38,68],[13,68],[65,49],[35,49],[82,29],[50,29],[18,29],[50,11]]
 for(let j=10;j>=0;j--){
 if(!live[j])continue
 let [id,n]=live[j],b=document.createElement('button')
 b.style.left=pos[j][0]+'%';b.style.top=pos[j][1]+'%'
 b.innerHTML='<i>'+id+'</i>'+(n.split(' ').find(x=>x==='サヴィオ')||n.split(' ')[0]);b.title=n
 b.onclick=()=>{info.innerHTML='<h2>#'+id+' '+n+'</h2><p>浦和レッズ　'+(match.p.some(p=>p[1]==n)?'先発':'途中出場')+'</p>'+match.e.filter(e=>e[1]==match.away&&e[3].includes(n)).map(([t,,k,name])=>'<p>'+t+'　'+symbols[k]+'　'+name+'</p>').join('');detail.showModal()}
 field.append(b)
 }}
function tab(v){
 mode=v;document.querySelectorAll('nav button').forEach((b,i)=>b.classList.toggle('on',i===v))
 let teams=match.away?[match.op,'浦和']:['浦和',match.op]
 panel.style.setProperty('--home',match.away?'#296395':'#d10022');panel.style.setProperty('--away',match.away?'#d10022':'#296395')
 panel.className=v?'':'event'
 panel.innerHTML=v?'<p class=line><b>'+teams[0]+'</b><b>'+teams[1]+'</b></p>'+match.stats.map(([n,a,b])=>'<div class="line stat"><b>'+a+'</b>'+n+'<b>'+b+'</b></div><div class=bar><div style="flex:'+parseInt(a)+'"></div><div style="flex:'+parseInt(b)+'"></div></div>').join(''):match.e.map(([t,i,k,n])=>'<div class=line><b>'+t+(t==='HT'?'':'′')+'</b><span><small style="color:'+(i===match.away?'#c60022':'#20618c')+'">'+teams[i]+'　'+symbols[k]+'</small>'+n+'</span></div>').join('')
 panel.scrollTop=0}
minute.oninput=pitch;season.onchange=start;start()
if('serviceWorker' in navigator)navigator.serviceWorker.register('./sw.js').catch(()=>{})
function escapeName(n){let el=document.createElement('span');el.textContent=n;return el.innerHTML}
fetch('./latest.json',{cache:'no-store'}).then(r=>r.json()).then(a=>{if(Array.isArray(a)&&a.length){remote=a;start()}}).catch(()=>{})
