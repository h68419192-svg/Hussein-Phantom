const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],fa=n=>new Intl.NumberFormat('fa-IR').format(n);
const KEY='nikto_esports_v1';
const tournaments=[
{id:'NK-101',name:'نبرد انفرادی',mode:'solo',label:'تک‌نفره',map:'Isolated',date:'جمعه • ۱۸:۰۰',slots:64,joined:21,desc:'رقابت انفرادی بتل رویال؛ مناسب بازیکنان مستقل.'},
{id:'NK-102',name:'دوئل تیمی',mode:'duo',label:'دونفره',map:'Blackout',date:'شنبه • ۲۰:۰۰',slots:32,joined:12,desc:'با یک هم‌تیمی وارد رقابت شو.'},
{id:'NK-103',name:'قهرمانان اسکواد',mode:'squad',label:'چهارنفره',map:'Isolated',date:'یکشنبه • ۱۹:۳۰',slots:24,joined:8,desc:'تیم چهار نفره خود را آماده کن.'},
{id:'NK-104',name:'چالش آخر هفته',mode:'solo',label:'تک‌نفره',map:'Nuketown',date:'دوشنبه • ۱۷:۰۰',slots:48,joined:30,desc:'یک رقابت دوستانه برای محک‌زدن مهارت‌ها.'}
];
const fresh=()=>({name:'بازیکن',uid:Array.from({length:19},()=>Math.floor(Math.random()*10)).join(''),codmId:'',joined:[],teams:[]});
let state;try{state=JSON.parse(localStorage.getItem(KEY))||fresh()}catch(e){state=fresh()}if(!/^\d{19}$/.test(String(state.uid||''))){state.uid=Array.from({length:19},()=>Math.floor(Math.random()*10)).join('');localStorage.setItem(KEY,JSON.stringify(state))}
function save(){localStorage.setItem(KEY,JSON.stringify(state))}
function page(id){$$('.page').forEach(p=>p.classList.toggle('show',p.id===id));$$('[data-page]').forEach(b=>b.classList.toggle('active',b.dataset.page===id));$('.drawer').classList.remove('open');$('#scrim').classList.remove('show');window.scrollTo(0,0);render()}
$$('[data-page]').forEach(b=>b.addEventListener('click',()=>page(b.dataset.page)));
$('#menuBtn').onclick=()=>{$('.drawer').classList.add('open');$('#scrim').classList.add('show')};$('#closeDrawer').onclick=$('#scrim').onclick=()=>{$('.drawer').classList.remove('open');$('#scrim').classList.remove('show')};$('#profileBtn').onclick=()=>page('profile');
function card(t){const joined=state.joined.includes(t.id);return '<article class="arena-feature-card"><div class="arena-feature-art"><span class="feature-tag">'+t.label+'</span><b class="feature-title">'+t.name+'</b></div><div class="arena-feature-body"><div class="arena-feature-meta"><span>◷ '+t.date+'</span><span>⌖ '+t.map+'</span><span>● ظرفیت '+fa(t.slots)+'</span></div><div class="arena-reward"><span>🏆</span><b>جایزه: '+fa(1000)+' امتیاز فصل</b><span>✦</span></div><button class="'+(joined?'secondary':'primary')+' full" data-join="'+t.id+'">'+(joined?'لغو ثبت‌نام آزمایشی':'ثبت‌نام در مسابقه')+'</button><button class="secondary full" data-details="'+t.id+'">جزئیات مسابقه</button></div></article>'}

function render(){const joined=tournaments.filter(t=>state.joined.includes(t.id));$('#joinedCount').textContent=fa(joined.length);$('#score').textContent='۰';$('#profileName').textContent=state.name;$('#profileAvatar').textContent=(state.name[0]||'N').toUpperCase();$('#profileBtn').textContent=(state.name[0]||'N').toUpperCase();$('#userId').textContent=fa(state.uid);$('#nameInput').value=state.name;$('#codmId').value=state.codmId||'';$('#featured').innerHTML=tournaments.slice(0,2).map(card).join('');renderTournamentList('all');bindJoins();$('#teamList').innerHTML=state.teams.length?state.teams.map(t=>'<div class="activity-row"><div class="row-icon">♙</div><div class="row-main"><b>'+escapeHtml(t.name)+'</b><small>شناسه تیم: '+t.id+'</small></div></div>').join(''):'<div class="empty">هنوز تیمی نساختی.</div>';$('#leaderboardList').innerHTML=[{n:state.name,s:0},{n:'بازیکن نمونه ۱',s:0},{n:'بازیکن نمونه ۲',s:0}].map((p,i)=>'<div class="activity-row"><div class="row-icon">'+(i+1)+'</div><div class="row-main"><b>'+escapeHtml(p.n)+'</b><small>امتیاز نمایشی</small></div><div class="row-value">'+fa(p.s)+'</div></div>').join('');$('#adminTournaments').textContent=fa(tournaments.length);$('#adminJoins').textContent=fa(state.joined.length)}
function escapeHtml(s){return String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
let currentTournamentFilter='all',currentTournamentQuery='';
function renderTournamentList(filter){currentTournamentFilter=filter;const list=tournaments.filter(t=>(filter==='all'||t.mode===filter)&&[t.name,t.map,t.id,t.label].join(' ').toLowerCase().includes(currentTournamentQuery));$('#tournamentList').innerHTML=list.slice(0,3).map(card).join('')||'<div class="empty">مسابقه‌ای با این جستجو پیدا نشد.</div>';$('#tournamentMore').innerHTML=list.slice(3).map(card).join('');bindJoins()}

function bindJoins(){$('[data-join]').forEach(b=>b.onclick=()=>{const id=b.dataset.join;if(state.joined.includes(id))state.joined=state.joined.filter(x=>x!==id);else state.joined.push(id);save();render();toast(state.joined.includes(id)?'ثبت‌نام آزمایشی انجام شد.':'ثبت‌نام آزمایشی لغو شد.')});$('[data-details]').forEach(b=>b.onclick=()=>showTournamentDetails(b.dataset.details))}
$$('[data-filter]').forEach(b=>b.onclick=()=>{$$('[data-filter]').forEach(x=>x.classList.toggle('active',x===b));renderTournamentList(b.dataset.filter)});
$('#searchFilter').onclick=()=>document.querySelector('.arena-filters').scrollIntoView({behavior:'smooth',block:'center'});
$('#tournamentSearch').addEventListener('input',e=>{currentTournamentQuery=e.target.value.trim().toLowerCase();renderTournamentList(currentTournamentFilter)});
$('#showAllTournaments').onclick=()=>{currentTournamentQuery='';$('#tournamentSearch').value='';renderTournamentList('all');$('#tournamentMore').innerHTML=tournaments.map(card).join('');bindJoins()};
$$('[data-arena-mode]').forEach(b=>b.onclick=()=>{$$('[data-arena-mode]').forEach(x=>x.classList.toggle('active',x===b));const ticker=$('.arena-ticker b');if(ticker)ticker.textContent=b.dataset.arenaMode==='br'?'چالش هفتگی بتل رویال':'چالش هفتگی مولتی'});
$$('[data-arena-tab]').forEach(b=>b.onclick=()=>{const ticker=$('.arena-ticker b');if(ticker)ticker.textContent='اطلاع‌رسانی مسابقات NIKTO'});
$('#createTeam').onclick=()=>{const name=$('#teamName').value.trim();if(name.length<2){$('#teamMessage').textContent='نام تیم حداقل دو حرف باشد.';return}state.teams.push({id:'TEAM-'+Date.now().toString().slice(-6),name});save();$('#teamName').value='';$('#teamMessage').textContent='تیم به‌صورت آزمایشی ساخته شد.';render();toast('تیم روی همین دستگاه ذخیره شد.')};
$('#saveProfile').onclick=()=>{const name=$('#nameInput').value.trim();if(!name){$('#profileMessage').textContent='نام نمایشی را وارد کن.';return}state.name=name;state.codmId=$('#codmId').value.trim();save();$('#profileMessage').textContent='پروفایل روی همین دستگاه ذخیره شد.';render();toast('پروفایل ذخیره شد.')};
render();
function showUidMessage(message){const el=$('#uidMessage');if(el)el.textContent=message}
$('#copyUid').onclick=async()=>{try{await navigator.clipboard.writeText(state.uid);showUidMessage('UID کپی شد.')}catch(e){const input=document.createElement('textarea');input.value=state.uid;document.body.appendChild(input);input.select();try{document.execCommand('copy');showUidMessage('UID کپی شد.')}catch(err){showUidMessage('کپی خودکار ممکن نیست؛ UID را نگه دار و کپی کن.')}input.remove()}};
$('#changeUid').onclick=()=>{state.uid=Array.from({length:19},()=>Math.floor(Math.random()*10)).join('');save();render();showUidMessage('UID جدید ساخته شد.')};
$('#refreshUid').onclick=()=>{render();showUidMessage('اطلاعات UID به‌روزرسانی شد.')};

/* Wallet demo controls: virtual, non-cashable credits only */
$('#walletAdd').onclick=()=>alert('این نسخه فقط پیش‌نمایش کیف پول است؛ افزایش اعتبار واقعی فعال نیست.');
$('#walletHistory').onclick=()=>$('#walletTransactions').scrollIntoView({behavior:'smooth',block:'center'});
$('#giftCodeBtn').onclick=()=>alert('بخش کد هدیه در نسخه آزمایشی هنوز فعال نیست.');
$('#myCardsBtn').onclick=()=>alert('کارت‌های پرداخت در این نسخه پشتیبانی نمی‌شوند.');
$$('[data-wallet-filter]').forEach(btn=>btn.addEventListener('click',()=>{
  $$('[data-wallet-filter]').forEach(x=>x.classList.toggle('active',x===btn));
  const mode=btn.dataset.walletFilter;
  $$('.wallet-transaction').forEach((row,i)=>row.style.display=mode==='all'||(mode==='in'&&i===1)||(mode==='out'&&i===0)||(mode==='reward'&&i===2)?'flex':'none');
}));


// Detail sheet and non-blocking feedback
let toastTimer;
function toast(message){const el=$('#toast');if(!el)return;el.textContent=message;el.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>el.classList.remove('show'),2300)}
function showTournamentDetails(id){const t=tournaments.find(x=>x.id===id);if(!t)return;const joined=state.joined.includes(id);let modal=$('#detailBackdrop');if(!modal){modal=document.createElement('div');modal.id='detailBackdrop';modal.className='detail-backdrop';modal.innerHTML='<section class="detail-sheet" role="dialog" aria-modal="true" aria-labelledby="detailTitle"><button class="detail-close" aria-label="بستن">×</button><span class="eyebrow">NIKTO ARENA • جزئیات رقابت</span><h2 id="detailTitle"></h2><p id="detailDescription"></p><div class="detail-grid"><div class="detail-cell"><small>حالت رقابت</small><b id="detailMode"></b></div><div class="detail-cell"><small>نقشه</small><b id="detailMap"></b></div><div class="detail-cell"><small>زمان شروع</small><b id="detailDate"></b></div><div class="detail-cell"><small>ظرفیت</small><b id="detailSlots"></b></div></div><p class="detail-note">این مسابقه در نسخه فعلی نمونه است؛ ثبت‌نام فقط روی همین دستگاه ذخیره می‌شود.</p><button id="detailJoin" class="primary full"></button></section>';document.body.appendChild(modal);modal.addEventListener('click',e=>{if(e.target===modal||e.target.closest('.detail-close'))modal.remove()})}$('#detailTitle').textContent=t.name;$('#detailDescription').textContent=t.desc;$('#detailMode').textContent=t.label;$('#detailMap').textContent=t.map;$('#detailDate').textContent=t.date;$('#detailSlots').textContent=fa(t.slots)+' نفر';const action=$('#detailJoin');action.textContent=joined?'لغو ثبت‌نام آزمایشی':'ثبت‌نام آزمایشی';action.onclick=()=>{if(state.joined.includes(id))state.joined=state.joined.filter(x=>x!==id);else state.joined.push(id);save();modal.remove();render();toast(state.joined.includes(id)?'ثبت‌نام آزمایشی انجام شد.':'ثبت‌نام آزمایشی لغو شد.')}}
document.addEventListener('keydown',e=>{if(e.key==='Escape')$('#detailBackdrop')?.remove()});
