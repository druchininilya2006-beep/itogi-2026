{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const fmt=n=>String(n).replace('.',',').replace(/\B(?=(\d{3})+(?!\d))/g,'\u00a0');
const plural=(n,a,b,c)=>n%10==1&&n%100!=11?a:n%10>1&&n%10<5&&(n%100<10||n%100>20)?b:c;

/* ---------- котики ---------- */
let cid=0;
const cat=(mood,body)=>{const D='#383838',id='cc'+cid++,h=body?200:182;
 const line=d=>`<path d="${d}" stroke="${D}" stroke-width="5.5" fill="none" stroke-linecap="round"/>`;
 const eye=x=>`<circle cx="${x}" cy="112" r="11" fill="${D}"/><circle cx="${x+4}" cy="108" r="3.5" fill="#fff"/>`;
 const eyes={joy:line('M63 114q12-16 24 0M133 114q12-16 24 0'),zzz:line('M63 108q12 12 24 0M133 108q12 12 24 0')}[mood]||`<g class="look"><g class="blink">${eye(75)}${eye(145)}</g></g>`+(mood=='sad'?`<path d="M62 94q12-8 24-4M158 94q-12-8-24-4" stroke="${D}" stroke-width="4" fill="none" stroke-linecap="round"/><path class="tear" d="M150 131q-9 14 0 18q9-4 0-18" fill="#9CCBEA"/>`:'');
 const head='M22 60C18 30 24 8 34 6C46 4 66 24 74 34Q110 24 146 34C154 24 174 4 186 6C196 8 202 30 198 60Q214 84 212 120C210 '+(body?'150 214 180 214 200L6 200C6 180 10 150 8 120':'160 170 174 110 174C50 174 10 160 8 120')+'Q6 84 22 60Z';
 return `<svg viewBox="0 -36 220 ${h+36}" aria-hidden="true"><clipPath id="${id}"><path d="${head}"/></clipPath><path d="${head}" fill="#FFF5EE" stroke="${D}" stroke-width="3"/><path clip-path="url(#${id})" d="M136 0Q140 66 214 88L230 0Z" fill="#F0A78F"/><path class="ear" d="M36 48Q34 24 40 22Q50 26 62 40Q46 42 36 48Z" fill="#FFD0BC"/><path class="ear" d="M184 48Q186 24 180 22Q170 26 158 40Q174 42 184 48Z" fill="#FFD0BC"/><path d="M98 46l-5 16M111 44l-3 18M124 46l-2 16" stroke="${D}" stroke-width="4.5" stroke-linecap="round"/>${eyes}<ellipse cx="54" cy="133" rx="13" ry="8" fill="#FF9A9A"/><ellipse cx="166" cy="133" rx="13" ry="8" fill="#FF9A9A"/><path d="${mood=='sad'?'M100 134q10-12 20 0':'M98 126q6 9 12 0q6 9 12 0'}" stroke="${D}" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M20 122l18 3M22 138l16-3M200 122l-18 3M198 138l-16-3" stroke="${D}" stroke-width="3.5" stroke-linecap="round"/><g class="hat" stroke="${D}" stroke-width="3" stroke-linejoin="round"><path d="M72 32C78 0 104-26 150-18C142-10 140-4 142 4C146 14 148 22 148 32Z" fill="#D65A50"/><rect x="62" y="22" width="96" height="19" rx="9.5" fill="#fff"/><circle cx="153" cy="-17" r="11" fill="#fff"/></g></svg>`};
$$('[data-cat]').forEach(e=>{const [m,b]=e.dataset.cat.split(' ');e.innerHTML=cat(m,b)});
const looks=$$('.look');
if(!calm)addEventListener('pointermove',e=>looks.forEach(l=>{const r=l.getBoundingClientRect();if(r.bottom<0||r.top>innerHeight)return;const x=e.clientX-r.left-r.width/2,y=e.clientY-r.top-r.height/2,d=Math.hypot(x,y)||1;l.style.transform=`translate(${x/d*5}px,${y/d*5}px)`}),{passive:true});

/* ---------- обложка ---------- */
let li=0;$$('[data-l]').forEach(e=>e.innerHTML=[...e.dataset.l].map(c=>`<i style="animation-delay:${li++*55}ms">${c}</i>`).join(''));
const rnd=(a,b)=>a+Math.random()*(b-a);
$$('.snow').forEach((e,n)=>e.innerHTML=Array.from({length:n?14:26},()=>`<i style="--x:${rnd(2,98)}%;--s:${rnd(4,11)}px;--t:${rnd(9,20)}s;--dl:-${rnd(0,20)}s;--dx:${rnd(-70,70)}px"></i>`).join(''));
$('#rain').innerHTML=Array.from({length:34},()=>`<i style="--x:${rnd(0,100)}%;--t:${rnd(1.6,3)}s;--dl:-${rnd(0,3)}s"></i>`).join('');

/* ---------- блоки из данных ---------- */
$('#duel').innerHTML=DUEL.map(([t,a,b])=>`<div class="du"><p><b>${fmt(a)}</b><span>${t}</span><b>${fmt(b)}</b></p><div class="sp"><i style="--v:${a/(a+b)*100}%"></i></div></div>`).join('');
$('#months').innerHTML=MONTHS.map((v,i)=>`<div class="${i>2&&i<7?'lo':''}" style="--k:${i}"><span>${fmt(v)}</span><i style="--v:${v/12749*82}%"></i>${MON[i]}</div>`).join('');
$('#wlist').innerHTML=WORDS.map(([w,a,b,t])=>`<div class="wd r"><div class="t"><h3>${w}</h3><b data-n="${a+b}">${fmt(a+b)}</b></div><div class="sp"><i style="--v:${a/(a+b)*100}%"></i></div><p>${t}</p></div>`).join('');
$('#food').innerHTML=FOOD.map(([t,n],k)=>`<div class="fd">${t}<span><i style="--v:${n/33*100}%;--k:${k}">${n}</i></span></div>`).join('');
$('#aw').innerHTML=AWARDS.map(([h,t])=>`<div class="card r"><h3>${h}</h3><p>${t}</p></div>`).join('');
$('#tl').innerHTML=LINE.map(([h,t])=>`<li class="r"><h3>${h}</h3><p>${t}</p></li>`).join('');
$('#photos').innerHTML=PHOTOS.map(([n,t],i)=>`<figure style="--a:${[-2,1.5,-1,2][i%4]}deg"><img src="img/${n}.jpg" alt="${t}"><figcaption>${t}</figcaption></figure>`).join('');
const ph=$('#photos'),go=d=>ph.scrollBy({left:d*(ph.firstChild.offsetWidth+22),behavior:calm?'auto':'smooth'});
$('#prev').onclick=()=>go(-1);$('#next').onclick=()=>go(1);

/* ---------- карта дней ---------- */
const ML=[31,28,31,30,31,30,31,31,30,31,30,31],MG=['января','февраля','марта','апреля','мая','июня','июля','августа','сентября','октября','ноября','декабря'];
const tone=(v,i)=>v==null?'transparent':v==0?(i>192&&i<213?'#F2CB7A':'#BFD9E6'):v<100?'#FAD5C6':v<250?'#F0A78F':v<450?'#D0745A':v<600?'#93432F':'#383838';
let di=0;$('#heat').innerHTML=ML.map((n,m)=>`<div class="hm">${MON[m]}${Array.from({length:n},(_,d)=>{const v=DAYS[di];return `<i data-d="${d+1} ${MG[m]}" data-i="${di}" data-v="${v??''}" style="--q:${tone(v,di)};--k:${di++}"></i>`}).join('')}</div>`).join('');
let sel;const pick=e=>{const c=document.elementFromPoint(e.clientX,e.clientY);if(!c?.dataset?.d||c.dataset.v==='')return;sel?.classList.remove('sel');(sel=c).classList.add('sel');const v=+c.dataset.v;$('#heatout').textContent=`${c.dataset.d}: ${v?fmt(v)+' '+plural(v,'сообщение','сообщения','сообщений'):+c.dataset.i>192&&+c.dataset.i<213?'были вместе в поездке':'болтали в ВК'}`};
$('#heat').addEventListener('pointermove',pick);$('#heat').addEventListener('pointerdown',pick);
sel=$('#heat [data-v="789"]');sel.classList.add('sel');

/* ---------- часы ---------- */
{const P=(r,a)=>[200+r*Math.sin(a),200-r*Math.cos(a)].map(x=>x.toFixed(1)).join(' '),T=Math.PI/12;
$('#clock').innerHTML=`<svg viewBox="-14 0 428 400" role="img" aria-label="Сообщения по часам суток: пик в полночь">${HOURS.map((v,h)=>{const r=62+Math.sqrt(v/7878)*106,a=h*T+.02,b=(h+1)*T-.02;return `<path style="--k:${h}" fill="${h<5?'#F0A78F':'#FFF5EE'}" d="M${P(56,a)}L${P(r,a)}A${r} ${r} 0 0 1 ${P(r,b)}L${P(56,b)}A56 56 0 0 0 ${P(56,a)}Z"/>`}).join('')}${[0,6,12,18].map(h=>{const [x,y]=P(186,h*T).split(' ');return `<text x="${x}" y="${y}">${h}:00</text>`}).join('')}</svg>`}

/* ---------- маршрут ---------- */
{const C=['Ереван','Тбилиси','Батуми','Стамбул','Алматы'],X=[36,108,180,252,324],Y=[88,48,88,48,88];
const d='M36 88C60 88 84 48 108 48S156 88 180 88S228 48 252 48S300 88 324 88';
$('#route').innerHTML=`<svg viewBox="0 0 360 124" style="max-width:900px;margin:auto" role="img" aria-label="Маршрут: ${C.join(', ')}"><path d="${d}" stroke="#EBD9CD" stroke-width="5" fill="none" stroke-linecap="round"/><path class="ln" pathLength="1" d="${d}" stroke="#F0A78F" stroke-width="5" fill="none" stroke-linecap="round"/>${C.map((c,i)=>`<circle cx="${X[i]}" cy="${Y[i]}" r="7" fill="#383838"/><text x="${X[i]}" y="${Y[i]+(i%2?-17:26)}">${c}</text>`).join('')}<g id="plane"><path d="M16 0C16-3 10-4 5-4L-3-14H-7L-3-4H-9L-13-8H-15L-13 0L-15 8H-13L-9 4H-3L-7 14H-3L5 4C10 4 16 3 16 0Z" fill="#B9583A" stroke="#FFF5EE" stroke-width="1.5"/><animateMotion id="fly" dur="4s" begin="indefinite" fill="freeze" rotate="auto" calcMode="spline" keyTimes="0;1" keySplines=".42 0 .58 1" path="${d}"/></g></svg>`;
if(calm)$('#plane').setAttribute('transform','translate(324 88)')}

/* ---------- города ---------- */
{const tabs=$('#ctabs'),box=$('#city');tabs.innerHTML=CITIES.map(c=>`<button>${c[0]}</button>`).join('');
const go=i=>{const [n,ph,q,w]=CITIES[i];[...tabs.children].forEach((b,j)=>b.setAttribute('aria-pressed',j==i));
box.innerHTML=`<div class="cph">${ph.map(([f,t],k)=>`<figure style="--a:${[-1.5,1.5,-1][k]}deg;--k:${k}"><img src="img/${f}.jpg" alt="${n}: ${t}"${['batumi-1','noch'].includes(f)?' class="w"':''}><figcaption>${t}</figcaption></figure>`).join('')}</div><p class="cq"><b>«${q}»</b><small>${w}</small></p>`};
[...tabs.children].forEach((b,i)=>b.onclick=()=>go(i));
document.querySelectorAll('#route text').forEach((t,i)=>{t.style.cursor='pointer';t.onclick=()=>go(i)});
go(0);addEventListener('load',()=>CITIES.forEach(c=>c[1].forEach(p=>{new Image().src=`img/${p[0]}.jpg`})))}

/* ---------- скучаю ---------- */
{const W=720,H=260,x=i=>34+i*(W-68)/11,y=v=>205-v/32*160;let d=`M${x(0)} ${y(MISS[0])}`;for(let i=1;i<12;i++){const c=(x(i)+x(i-1))/2;d+=`C${c} ${y(MISS[i-1])} ${c} ${y(MISS[i])} ${x(i)} ${y(MISS[i])}`}
const nar=innerWidth<600,fs=nar?25:17;
$('#miss').innerHTML=`<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Пик в августе: 32 раза, второй в ноябре: 19"><path d="${d}L${x(11)} 205L${x(0)} 205Z" fill="#9CCBEA" opacity=".14"/><path class="ln" pathLength="1" d="${d}" stroke="#9CCBEA" stroke-width="6" fill="none" stroke-linecap="round"/>${MON.map((m,i)=>`<text style="font-size:${fs-1}px" x="${x(i)}" y="238">${nar&&i%2?'':m}</text>`).join('')}<text style="font-size:${fs}px" x="${x(7)}" y="${y(32)-20}">32, разлука после отпуска</text><text style="font-size:${fs}px" x="${x(10)}" y="${y(19)-20}">19, Кемерово</text></svg>`}

/* ---------- суперсилы ---------- */
$('#flip').innerHTML=POWERS.map(([w,a,b])=>`<button class="r" aria-pressed="false"><span><span><small>${w}</small>${a}</span><span class="bk"><small>Но…</small>${b}</span></span></button>`).join('');
$('#flip').onclick=e=>{const b=e.target.closest('button');if(b)b.setAttribute('aria-pressed',b.classList.toggle('f'))};

/* ---------- барабан ---------- */
let spinning=0,prev='пупсик';
const spin=()=>{if(spinning)return;spinning=1;const n=$('#nick');let k=0,last=prev;const step=()=>{let w;do w=NAMES[Math.random()*NAMES.length|0];while(w==last);last=w;n.textContent=w;n.className='';void n.offsetWidth;if(++k<(calm?1:20)){n.className='tick';setTimeout(step,45+k*k*.75)}else{n.className='win';prev=w;spinning=0}};step()};
$('#spin').onclick=spin;

/* ---------- диалоги ---------- */
let run=0,ci=0;
const talk=async()=>{const me=++run,b=$('#msgs'),w=t=>new Promise(r=>setTimeout(r,calm?0:t));b.innerHTML='';for(const [s,t] of CHATS[ci][2]){const m=document.createElement('div');m.className='ms '+s+' dots';m.innerHTML='<i></i><i></i><i></i>';b.append(m);await w(380+t.length*11);if(me!=run)return;m.className='ms '+s;m.textContent=t;await w(420);if(me!=run)return}};
const head=()=>{$('#ctitle').textContent=CHATS[ci][0];$('#cdate').textContent=CHATS[ci][1];$$('#cdots button').forEach((d,i)=>d.setAttribute('aria-current',i==ci))};
$('#cdots').innerHTML=CHATS.map((c,i)=>`<button aria-label="${c[0]}" data-c="${i}"></button>`).join('');
const pickChat=i=>{ci=(i+CHATS.length)%CHATS.length;head();talk()};
$('#cprev').onclick=()=>pickChat(ci-1);$('#cnext').onclick=()=>pickChat(ci+1);
$('#cdots').onclick=e=>{const d=e.target.closest('button');if(d)pickChat(+d.dataset.c)};
let sx=null;$('#msgs').addEventListener('pointerdown',e=>sx=[e.clientX,e.clientY]);
$('#msgs').addEventListener('pointerup',e=>{if(!sx)return;const dx=e.clientX-sx[0],dy=e.clientY-sx[1];sx=null;if(Math.abs(dx)>50&&Math.abs(dx)>2*Math.abs(dy))pickChat(ci+(dx<0?1:-1))});
$('#msgs').innerHTML=CHATS[0][2].map(([s,t])=>`<div class="ms ${s}">${t}</div>`).join('');head();

/* ---------- прозвища Ксюши ---------- */
$('#hers').innerHTML=HERS.map(([w,n],k)=>`<span style="--k:${k};--z:${(17+Math.sqrt(n)*1.75).toFixed(1)}px">${w}<b>${n}</b></span>`).join('');

/* ---------- ёлка и подарки ---------- */
{const C=['#F2CB7A','#FF9A9A','#FFF5EE','#D65A50','#9CCBEA'],B=[[150,92],[122,122],[172,128],[104,170],[148,160],[194,176],[84,226],[128,214],[170,222],[216,230],[66,284],[112,274],[156,284],[200,272],[236,286]];
$('#tree').innerHTML=`<svg viewBox="0 0 300 350" aria-hidden="true"><rect x="134" y="300" width="32" height="42" rx="6" fill="#8A5A44"/>${[[196,308,122],[128,238,96],[60,168,68]].map(([t,b,w],i)=>`<path d="M150 ${t-14}Q${150+w*.45} ${b-34} ${150+w} ${b}Q${150+w*.5} ${b+16} 150 ${b+4}Q${150-w*.5} ${b+16} ${150-w} ${b}Q${150-w*.45} ${b-34} 150 ${t-14}Z" fill="${['#4F8062','#5B9070','#69A07F'][i]}"/>`).join('')}${B.map(([x,y],i)=>`<circle class="bulb" style="--k:${i}" cx="${x}" cy="${y}" r="7.5" fill="${C[i%5]}"/>`).join('')}<path class="star" d="M150 10l9 20 22 2-17 15 5 22-19-12-19 12 5-22-17-15 22-2z" fill="#F2CB7A"/></svg>`;
const R=['#D65A50','#F0A78F','#F2CB7A'];let op=0;
$('#gl').innerHTML=GIFTS.map((_,i)=>`<button class="r" aria-label="Открыть подарок ${i+1}"><svg viewBox="0 0 120 112" aria-hidden="true"><rect x="16" y="50" width="88" height="56" rx="8" fill="${R[i%3]}"/><rect x="53" y="50" width="14" height="56" fill="#FFF5EE"/><g class="lid"><rect x="8" y="32" width="104" height="24" rx="8" fill="${R[i%3]}" stroke="#2F4A3D" stroke-width="3"/><rect x="53" y="33" width="14" height="22" fill="#FFF5EE"/><path d="M60 32C40 2 20 14 34 28Q44 34 60 32C80 2 100 14 86 28Q76 34 60 32Z" fill="none" stroke="#FFF5EE" stroke-width="7" stroke-linejoin="round"/></g></svg></button>`).join('');
$('#gl').onclick=e=>{const b=e.target.closest('button');if(!b||b.classList.contains('open'))return;const i=[...$('#gl').children].indexOf(b),[w,t,d]=GIFTS[i];b.classList.add('open');b.removeAttribute('aria-label');
 setTimeout(()=>{b.innerHTML=`<span class="gq"><small>${w}</small><strong>${t}</strong><small>${d}</small></span>`},calm?0:480);if(++op==GIFTS.length)setTimeout(()=>salute(),700)}}

/* ---------- тест ---------- */
let qi=0,ok=0;const q=$('#qz');
const ask=()=>{if(qi>=QUIZ.length){q.innerHTML=`<h3>${ok} из ${QUIZ.length}</h3><blockquote>${ok==8?'Вы читаете мысли. И даже не вслух.':ok>5?'Почти телепатия. Пупсик одобряет.':ok>3?'Неплохо, но переписку пора перечитать.':'Пипяу. Срочно созвониться.'}</blockquote><div class="bt"><button id="re">Ещё раз</button></div>`;$('#re').onclick=()=>{qi=ok=0;ask()};if(ok>5)salute();return}
 const [t]=QUIZ[qi];q.innerHTML=`<small>${qi+1} из ${QUIZ.length}</small><blockquote>«${t}»</blockquote><div class="bt"><button data-a="i">Илья</button><button data-a="k">Ксюша</button></div>`;q.querySelectorAll('[data-a]').forEach(b=>b.onclick=()=>{const [,r,d]=QUIZ[qi++],y=b.dataset.a==r;ok+=y;q.innerHTML=`<h3 class="${y?'':'no'}">${y?'Верно!':'А вот и нет!'}</h3><p>Это ${r=='i'?'Илья':'Ксюша'}, ${d}.</p><div class="bt"><button id="nx">${qi<QUIZ.length?'Дальше':'Результат'}</button></div>`;$('#nx').onclick=ask;$('#nx').focus({preventScroll:true})})};ask();

/* ---------- правила ---------- */
$('#rl').innerHTML=RULES.map((t,i)=>`<label class="r"><input type="checkbox" id="rule${i}">${t}</label>`).join('');
$('#rl').onchange=()=>{const n=$$('#rl :checked').length;$('#rs').textContent=n==RULES.length?'Договор подписан. Обжалованию не подлежит!':`Принято ${n} из ${RULES.length}`;if(n==RULES.length)salute()};

/* ---------- обратный отсчёт ---------- */
const ny=new Date(2027,0,1);let party=0;
const cd=()=>{const s=Math.max(0,Math.ceil((ny-Date.now())/1000));if(!s){$('#cdt').textContent='2027 год уже наступил';$('#cd').innerHTML='';clearInterval(ct);if(party)salute();return}party=1;const v=[s/86400|0,(s/3600|0)%24,(s/60|0)%60,s%60];$('#cd').innerHTML=[['день','дня','дней'],['час','часа','часов'],['минута','минуты','минут'],['секунда','секунды','секунд']].map((w,i)=>`<div><b>${v[i]}</b>${plural(v[i],...w)}</div>`).join('')};
const ct=setInterval(()=>cd(),1000);cd();

/* ---------- салют ---------- */
const fx=$('#fx'),g=fx.getContext('2d');let ps=[],raf=0,lt=0;
function salute(){if(calm)return;const r=Math.min(2,devicePixelRatio||1);fx.width=innerWidth*r;fx.height=innerHeight*r;g.setTransform(r,0,0,r,0,0);
 for(let b=0;b<5;b++)setTimeout(()=>{const x=rnd(.15,.85)*innerWidth,y=rnd(.15,.5)*innerHeight;for(let i=0;i<44;i++){const a=rnd(0,6.28),v=rnd(2,9);ps.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-2,l:1,s:rnd(5,11),r:rnd(0,6),c:['#F0A78F','#FF9A9A','#FFD0BC','#9CCBEA','#B9583A'][i%5]})}if(!raf){lt=performance.now();raf=requestAnimationFrame(draw)}},b*260)}
function draw(t){const k=Math.max(0,Math.min(6,(t-lt)/16.7));lt=t;g.clearRect(0,0,innerWidth,innerHeight);ps=ps.filter(p=>(p.l-=.012*k)>0);for(const p of ps){p.x+=p.vx*k;p.y+=p.vy*k;p.vy+=.13*k;p.vx*=.985**k;p.r+=.12*k;g.save();g.globalAlpha=Math.min(1,p.l*2);g.translate(p.x,p.y);g.rotate(p.r);g.fillStyle=p.c;g.fillRect(-p.s/2,-p.s/3,p.s,p.s*.66);g.restore()}raf=ps.length?requestAnimationFrame(draw):0}
$('#boom').onclick=salute;

/* ---------- появление при прокрутке ---------- */
const count=e=>{if(calm||e.dataset.done)return;e.dataset.done=1;const n=+e.dataset.n,s=e.dataset.s||'',t0=performance.now(),f=t=>{const k=Math.min(1,(t-t0)/1500);e.textContent=fmt(Math.round(n*(1-(1-k)**3)))+s;if(k<1)requestAnimationFrame(f)};requestAnimationFrame(f)};
$$('.nums,.two,.three,#flip,#wlist,#rl,#gl').forEach(p=>[...p.children].forEach((c,i)=>c.classList.contains('r')&&c.style.setProperty('--dl',i%4*.1+'s')));
const show=e=>{e.classList.add('on');(e.matches('[data-n]')?[e]:e.querySelectorAll('[data-n]')).forEach(count);if(e.id=='route'&&!calm)$('#fly').beginElement?.()};
const io=new IntersectionObserver(l=>l.forEach(x=>{if(x.isIntersecting){io.unobserve(x.target);show(x.target)}}),{threshold:.18,rootMargin:'0px 0px -6% 0px'});
$$('.r').forEach(e=>io.observe(e));
const once=(s,f)=>{const o=new IntersectionObserver(l=>{if(l[0].isIntersecting){o.disconnect();f()}},{threshold:.3});o.observe($(s))};
if(!calm){once('#msgs',talk);once('.slot',spin);once('#boom',salute)}
const bar=$('#bar i'),tl=$('#tl');let tk=0;
const sc=()=>{tk=0;const m=document.documentElement;bar.style.transform=`scaleX(${scrollY/(m.scrollHeight-innerHeight)||0})`;if(!calm){const r=tl.getBoundingClientRect();tl.style.setProperty('--g',Math.max(0,Math.min(1,(innerHeight*.65-r.top)/r.height)))}};
addEventListener('scroll',()=>tk||(tk=requestAnimationFrame(sc)),{passive:true});sc();
}
