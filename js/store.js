(() => {
'use strict';
const _0x19b = (s,el = document) => el.querySelector(s);
const _0x1a2 = v => String(v ?? '').replace(/[&<>"']/g,c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const _0x1a9 = (name,size = 20) => '<svg width="'+size+'" height="'+size+'" viewBox="0 0 24 24" fill="none" aria-hidden="true" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round">'+window.MX_GLYPHS[name]+'</svg>';
const _0x1b0 = document.body.hasAttribute('data-admin');
const _0x1b7 = _0x1b0 ? '../' : '';
const _0x1be = _0x19b('#content'), _0x1c5 = _0x19b('#pop');
const _0x1cc=window.MX_LINKS;
function _0x1d3(key,a,raw=_0x1da.email){
const origin=location.protocol==='file:' || ['localhost','127.0.0.1','[::1]'].includes(location.hostname)?'https://media-xource.tech/':new URL(_0x1b7||'./',location.href).href;
const vars=a?{name:a.name,price:_0x1e1(a),currency:_0x1e8,description:a.description,
image:new URL(a.icon||'assets/logo.webp',origin).href,link:origin+'#app/'+encodeURIComponent(a.id)}:{};
return _0x1cc.compose(raw,key,vars);
}
// iPadOS may identify itself as desktop Safari.
const mobileMail=!!navigator.userAgentData?.mobile || /Android|iPhone|iPad|iPod/i.test(navigator.userAgent) ||
  (navigator.maxTouchPoints>1 && /Macintosh|MacIntel/.test(navigator.userAgent+' '+navigator.platform));
function mailAttributes(message){
  if(mobileMail)return 'href="'+_0x1a2(_0x1cc.draftURL(message,'mailto'))+'" data-mobile-mail="'+message.method+'"';
  return 'href="'+_0x1a2(message.href)+'"'+(message.method==='gmail'?' target="_blank" rel="noopener noreferrer"':'');
}
const _0x1ef=(key,a)=>mailAttributes(_0x1d3(key,a));
function _0x1f6(str,id){
const settings=_0x1cc.settings(_0x1da.email);
if(str===window.MX_GUIDES.howto.cards[1]?.[1]&&(mobileMail||settings.order.method==='mailto')){
str='Select Buy Now to prepare an order in your email app. You can also use Copy email to copy the order details.';
}
if(str===window.MX_GUIDES.howto.cards[2]?.[1]&&!settings.order.body.includes('FILL THIS WITH YOUR EMAIL')){
str='Include an email address you check regularly. Review the app name and price, then send your request to {sales}.';
}
if(mobileMail&&str===window.MX_GUIDES.privacy.sections[1]?.[1]){
str='Buy Now and Contact us ask your device to open an email draft. If you choose Gmail on the web, Google receives the draft details. We receive your message only when you send it. Your email address, messages and proof of purchase may remain in our mailbox for fulfillment, record keeping and support.';
}else if(str===window.MX_GUIDES.privacy.sections[1]?.[1]&&[settings.order,settings.contact].some(o=>o.method!=='gmail')){
const gmail=[settings.order,settings.contact].some(o=>o.method==='gmail');
str='Buy Now and Contact us prepare a draft in your email app'+(gmail?' or Gmail. Gmail receives the draft details when it opens.':'.')+' We receive the message only if you send it. Your email address, messages and proof of purchase may remain in our mailbox for fulfillment, record keeping and support.';
}
const sales=id==='howto'||str===window.MX_GUIDES.privacy.cards[2]?.[1];
return _0x1a2(str).replace(/\{(sales|email|refund|support)\}/g,(_,token)=>{
const key=token==='refund'?'refund':token==='sales'||token==='email'&&sales?'order':'contact';
const address=key==='order'?settings.sales:settings.support;
const link=key==='order'?_0x1cc.compose({...settings,support:address,contact:{method:settings.order.method,subject:'Media-Xource sales inquiry',body:''}},'contact'):_0x1d3(key);
return '<a class="link" '+mailAttributes(link)+'>'+_0x1a2(address)+'</a>';
}).replaceAll('\n','<br>');
}
const _0x1fd = s => {
try {
const u = new URL(s);
return u.protocol==='https:' && !u.username && !u.password ? u.href : '';
} catch {return '';}
};
const _0x204='assets/previews/recordvector.mp4';
const _0x20b=s=>_0x1cc.video(s)?.kind||'';
const _0x212 = () => {
try {
const tz=Intl.DateTimeFormat().resolvedOptions().timeZone;
if(tz==='Asia/Manila' || (!tz || tz==='UTC') && /-PH\b/i.test(navigator.language))return 'PHP';
} catch {}
return 'USD';
};
let _0x1e8=_0x212(), _0x219=window.MX_SITE.apps, _0x1da=window.MX_SITE.pages,_0x220='#home',_0x227='', _0x22e=null, _0x235=1, _0x23c='grid', _0x243='', _0x24a='', _0x251, _0x258=0, _0x25f='#home', _0x266=0;
const _0x26d = path => _0x22e?.url(path) || _0x1b7+(path||'assets/logo.webp');
const _0x1e1 = a => a.status==='paid' ? (_0x1e8==='PHP'?'₱':'$')+Number(a[_0x1e8.toLowerCase()]).toLocaleString('en-US',{minimumFractionDigits:2,maximumFractionDigits:2}) : a.status==='free'?'Free':a.status==='foss'?'Free Open Source':'Coming soon';
const _0x274 = a => `<span class="price ${_0x1a2(a.status)}">${_0x1e1(a)}</span>`;
const _0x27b = msg => {
const box=_0x19b('#toast'); box.textContent=msg; box.classList.add('show');
clearTimeout(_0x251); _0x251=setTimeout(()=>box.classList.remove('show'),3800);
};
const _0x282 = () => {_0x1c5.close();_0x1c5.innerHTML='';};
const _0x289 = (title,html,cls='') => {
_0x1c5.className=cls;
_0x1c5.innerHTML=`<div class="pophead"><h2 id="popTitle">${_0x1a2(title)}</h2><button type="button" data-act="close" aria-label="Close" class="square">${_0x1a9('X',22)}</button></div>${html}`;
if(!_0x1c5.open)_0x1c5.showModal();
_0x1c5.scrollTop=0;
};
_0x1c5.addEventListener('cancel',ev=>{ev.preventDefault();_0x282()});
_0x1c5.addEventListener('click',ev=>{
if(ev.target!==_0x1c5 || _0x1c5.classList.contains('editing'))return;
const r=_0x1c5.getBoundingClientRect();
if(ev.clientX<r.left||ev.clientX>r.right||ev.clientY<r.top||ev.clientY>r.bottom)_0x282();
});
const _0x290=['howto','privacy','refund'];
const _0x297=()=>location.hash.slice(1);
const _0x29e=()=>{
const label=document.documentElement.dataset.theme==='dark'?'Switch to light mode':'Switch to dark mode';
return `<button type="button" class="theme-toggle-btn" data-act="theme" title="${label}" aria-label="${label}">${_0x1a9('Moon',18)}${_0x1a9('Sun',18)}</button>`;
};
function _0x2a5(id) {
const data=_0x1da[id];
const fmt=str=>_0x1f6(str,id);
document.title=data.title+' · Media-Xource';
const notice=data.notice.some(Boolean)?`<div class="notice-box ${id==='refund'?'paid-warning':'free-notice'}">${_0x1a9('Info',19)}<div><strong>${fmt(data.notice[0])}</strong> ${fmt(data.notice[1])}</div></div>`:'';
_0x1be.innerHTML=`<div class="wrap"><article class="policy-card">
<div class="topline"><a class="back-btn" href="${_0x220}">${_0x1a9('ChevronLeft',17)}Back to Store</a>${_0x22e?`<button class="secondary" data-guide="${id}">${_0x1a9('Pencil',17)} Edit page</button>`:''}</div>
<div><span class="policy-badge">${fmt(data.badge)}</span></div>
<h1 class="policy-title">${fmt(data.title)}</h1><p class="policy-lead">${fmt(data.lead)}</p>
${id==='refund'?notice:''}
${data.cards.length?`<div class="policy-grid">${data.cards.map(([h,p])=>`<section class="policy-highlight"><h4>${fmt(h)}</h4><p>${fmt(p)}</p></section>`).join('')}</div>`:''}
${data.sections.map(([h,p])=>`<section class="policy-section"><h2>${fmt(h)}</h2>${p.includes('\n')?`<ul class="policy-list">${p.split('\n').filter(Boolean).map(t=>`<li>${fmt(t)}</li>`).join('')}</ul>`:`<p>${fmt(p)}</p>`}</section>`).join('')}
${id==='refund'?'':notice}</article></div>`;
}
function _0x2ac() {
const active=location.hash==='#apps'||location.hash.startsWith('#app/');
_0x19b('#header').innerHTML=`<div class="wrap navbar">
<a href="#home" class="brand" aria-label="Media-Xource home"><img src="${_0x1b7}assets/logo.webp" alt="">Media-Xource</a>
<nav aria-label="Main" id="nav">
<div class="navleft"><a href="#home" ${active||_0x290.includes(_0x297())?'':'aria-current="page"'}>${_0x1a9('House',19)}Home</a>
<a href="#apps" ${active?'aria-current="page"':''}>${_0x1a9('LayoutGrid',18)}Apps</a></div>
<div class="navright"><button data-policy="howto">${_0x1a9('CircleHelp',18)}How to buy?</button>
<button data-policy="privacy">Privacy Policy</button>
<button data-policy="refund">Return / Refund Policy</button></div>
</nav>
<label class="currency">${_0x1a9('Globe',18)} <span>${_0x1e8}</span> ${_0x1a9('ChevronDown',15)}
<select id="currency" aria-label="Currency"><option value="PHP" ${_0x1e8==='PHP'?'selected':''}>PHP · Philippine peso</option><option value="USD" ${_0x1e8==='USD'?'selected':''}>USD · US dollar</option></select></label>
<div class="utilities">${_0x29e()}${_0x22e?.menu()||''}</div><button class="square menu" aria-label="Menu" aria-expanded="false" aria-controls="nav" data-act="menu">${_0x1a9('Menu',23)}</button>
</div>`;
_0x19b('#footer').innerHTML=`<div class="wrap footerbar"><span><button type="button" class="copyright" data-act="editor" aria-label="Store editor">©</button> ${new Date().getFullYear()} Media-Xource</span>${_0x22e?.status()||''}<div><a ${_0x1ef('contact')}>${_0x1a9('Mail',17)}Contact us</a><button data-policy="privacy">Privacy Policy</button><button data-policy="refund">Return / Refund Policy</button></div></div>`;
if(_0x290.includes(_0x297()))_0x19b('#nav [data-policy="'+_0x297()+'"]').setAttribute('aria-current','page');
_0x19b('#currency').onchange=ev=>{_0x1e8=ev.target.value;_0x2b3(false)};
}
const _0x2ba=()=>`<div class="search" role="search">${_0x1a9('Search',23)}
<input id="query" type="search" placeholder="Search for apps" aria-label="Search for apps" autocomplete="off" maxlength="120" value="${_0x1a2(_0x243)}">
<button data-act="clear" aria-label="Clear search" class="square" ${_0x243?'':'hidden'}>${_0x1a9('X')}</button><kbd ${_0x243?'hidden':''}>/</kbd></div>`;
const availability=[
  {key:'',label:'All',title:'All apps'},
  {key:'free',label:'Free',title:'Free apps'},
  {key:'foss',label:'Free Open Source',compact:'Open Source'},
  {key:'paid',label:'Paid',title:'Paid apps'},
  {key:'soon',label:'Coming Soon',compact:'Soon'}
];
function _0x2c1(compact) {
const cats=[...new Set(_0x219.map(a=>a.category))].sort();
if(!cats.includes(_0x24a))_0x24a='';
_0x1be.innerHTML=`<div class="wrap browse">
${compact?`<div class="compact">${_0x2ba()}</div>`:`<div class="hero"><h1>Media-Xource<span>Computer Software Store</span></h1>${_0x2ba()}</div>`}
<section aria-labelledby="resultsTitle"><div class="toolbar">
<div class="title"><h2 id="resultsTitle">All apps</h2><span id="count" aria-live="polite"></span></div>
<div class="tools"><div class="types" role="group" aria-label="Availability">
${availability.map(({key,label,compact})=>`<button type="button" data-type="${key}" aria-label="${label}" aria-controls="results">${compact?`<span class="filter-prefix">${label.slice(0,-compact.length)}</span>${compact}`:label}</button>`).join('')}
</div><label class="filter">${_0x1a9('SlidersHorizontal',17)}<span>${_0x1a2(_0x24a||'All categories')}</span>${_0x1a9('ChevronDown',16)}
<select id="category" aria-label="Filter by category"><option value="">All categories</option>${cats.map(c=>`<option value="${_0x1a2(c)}" ${c===_0x24a?'selected':''}>${_0x1a2(c)}</option>`).join('')}</select></label>
<div class="switch" role="group" aria-label="App view"><button title="Grid view" aria-label="Grid view" data-view="grid">${_0x1a9('Grid2X2',19)}</button><button title="List view" aria-label="List view" data-view="list">${_0x1a9('List',21)}</button></div></div>
</div><div id="results"></div><nav id="pages" aria-label="Pagination"></nav></section></div>`;
_0x19b('#query').oninput=ev=>{_0x243=ev.target.value;_0x235=1;_0x2c8()};
_0x19b('#category').onchange=ev=>{_0x24a=ev.target.value;_0x19b('.filter span').textContent=_0x24a||'All categories';_0x235=1;_0x2c8()};
_0x2c8();
}
// Keep the editor’s catalog order when filtering, searching and paging.
function _0x2c8() {
const words=_0x243.trim().toLowerCase().split(/\s+/);
document.querySelectorAll('[data-type]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.type===_0x227));
const found=_0x219.filter(a=>(!_0x227||_0x227===a.status) && (!_0x24a||a.category===_0x24a) && words.every(w=>[a.name,a.publisher,a.category,a.description,...a.features].join(' ').toLowerCase().includes(w)));
const size=_0x23c==='grid'?15:10;
const total=Math.ceil(found.length/size);
_0x235=Math.max(1,Math.min(_0x235,total));
const selected=availability.find(option=>option.key===_0x227)||availability[0];
_0x19b('#resultsTitle').textContent=_0x243.trim()?'Search results':_0x24a||selected.title||selected.label;
_0x19b('#count').textContent=found.length;
_0x19b('[data-act=clear]').hidden=!_0x243;
_0x19b('kbd').hidden=!!_0x243;
document.querySelectorAll('[data-view]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.view===_0x23c));
const out=_0x19b('#results');out.className=_0x23c;
const visible=found.slice((_0x235-1)*size,_0x235*size);
out.innerHTML=visible.map(a=>`
<article class="card">
<a href="#app/${_0x1a2(a.id)}" class="cardlink">
<img class="appicon" src="${_0x1a2(_0x26d(a.icon))}" alt="">
<div class="meta"><h3>${_0x1a2(a.name)}</h3>${_0x23c==='grid'?`<p>${_0x1a2(a.category)}</p>${_0x274(a)}`:`${_0x274(a)}<p>${_0x1a2(a.description)}</p>`}</div>
${_0x23c==='list'?'<span class="viewbtn">View app</span>':''}
</a>${_0x22e?_0x22e.editButton(a):''}
</article>`).join('')||`<div class="empty">${_0x1a9('PackageOpen',42)}<h3>${_0x219.length?'No matching apps':'No apps yet'}</h3>${_0x219.length?'<button class="secondary" data-act="reset">Clear search and filters</button>':''}</div>`;
const btn=(n,label,caption)=>`<button data-pg="${n}" ${n===_0x235?'aria-current="page"':''} ${n<1||n>total?'disabled':''} aria-label="${caption||'Page '+n}">${label}</button>`;
let p='';
if(total>1){
p=btn(_0x235-1,_0x1a9('ChevronLeft'),'Previous page');
for(let n=1;n<=total;n++){
if(total<=6||n===1||n===total||Math.abs(_0x235-n)<=1)p+=btn(n,n);
else if(Math.abs(_0x235-n)===2)p+='<span>…</span>';
}
p+=btn(_0x235+1,_0x1a9('ChevronRight'),'Next page');
}
_0x19b('#pages').innerHTML=p;
_0x22e?.selection?.(found,visible,JSON.stringify([_0x243,_0x227,_0x24a]));
}
// Some projects use their download URL as their support or project page too.
function showRelatedLink(app,url){
  const link=_0x1fd(url);
  return !!link && !(app.buttonDisabled===true && link===_0x1fd(app.download));
}
function _0x2d6(a){
const ext=u=>`href="${_0x1a2(_0x1fd(u))}" target="_blank" rel="noopener noreferrer"`;
const actions=(buttons,content,kind='free-notice')=>`<div class="detail-cta-row">${buttons}</div><div class="notice-box ${kind}">${_0x1a9(kind==='paid-warning'?'CircleAlert':'Info',20)}<div>${content}</div></div>`;
if(a.status==='soon')return '<div class="notice-box free-notice">'+_0x1a9('Clock')+'<div>This app is coming soon. Check back for its release.</div></div>';
const paused=a.buttonDisabled===true;
const locked=label=>`<button class="primary detail-cta-btn" type="button" disabled>${_0x1a9('LockKeyhole',18)} ${label}</button>`;
if(paused && a.status==='paid')return actions(locked('Buy Now — '+_0x1e1(a)),
'Purchases are temporarily unavailable.','paid-warning');
if(a.status==='paid')return actions(`<a class="primary detail-cta-btn" ${_0x1ef('order',a)}>${_0x1a9('Mail')} Buy Now — ${_0x1e1(a)}</a><button class="secondary" data-act="copy">${_0x1a9('Copy',17)} Copy email</button>`,
'Since this website do not keep track of user data, please check your email for your download link if you have already paid for this software. If you are buying this for the first time, process the email by clicking the buy button and wait for our reply. This website DOES NOT collect payment information.','paid-warning');
const label=a.status==='foss'?'Official download':'Download';
const get=paused?locked(label):`<a class="primary detail-cta-btn getapp" ${ext(a.download)}>${_0x1a9('Download')} ${label}</a>`;
const pausedText='Downloads are temporarily unavailable.';
if(a.status==='foss'){
const support=showRelatedLink(a,a.support);
return actions(get+(support?`<a class="secondary" ${ext(a.support)}>${_0x1a9('LifeBuoy',18)} Developer support</a>`:''),
`${paused?'<strong>'+pausedText+'</strong><br>':''}<strong>Third-party software.</strong> ${_0x1a2(a.name)} is developed and maintained by ${_0x1a2(a.publisher)}. Media-Xource promotes this app only. We do not host its files or provide technical support.${support?` For download, installation or usage issues, <a ${ext(a.support)}>contact the developer or project support team</a>.`:''}`);
}
if(paused)return actions(get,pausedText);
return actions(get,`This website does not host files on its server. For issues regarding download links, please send us an email <a ${_0x1ef('download',a)}>here</a>.`);
}
const _0x2dd = () => _0x219.find(a=>'#app/'+a.id===location.hash);
const _0x2e4 = a => [...(_0x20b(a.video)?[{video:a.video}]:[]),...a.screenshots.slice(0,12).map((image,i)=>({image,num:i+1}))];
function _0x2eb(video,title){
const info=_0x1cc.video(video);
if(!info)return '';
if(info.kind==='direct'){
const src=video===_0x204?_0x26d(_0x204):info.src;
return `<video controls playsinline autoplay preload="metadata" aria-label="${_0x1a2(title)} video" src="${_0x1a2(src)}"></video>`;
}
return `<iframe title="${_0x1a2(title)} · ${info.kind}" src="${_0x1a2(info.src)}" sandbox="allow-scripts allow-same-origin allow-presentation" referrerpolicy="strict-origin-when-cross-origin" allow="autoplay; encrypted-media; fullscreen; picture-in-picture" allowfullscreen></iframe>`;
}
function _0x2f2(stage,retry){
const player=_0x19b('video,iframe',stage);
if(!player)return;
player.onerror=()=>{
if(!stage.contains(player))return;
stage.innerHTML=`<div class="player-error">${_0x1a9('Film',25)}<span>This video is unavailable.</span><button type="button">Try again</button></div>`;
_0x19b('button',stage).onclick=retry;
};
}
function _0x2f9(a){
const shot=a.screenshots[0],label=_0x20b(a.video);
return `<button class="watch-here" type="button" data-act="play" aria-label="Play video">
<img alt="" class="${shot?'':'no-cover'}" src="${_0x1a2(_0x26d(shot||a.icon))}">
<span class="play">${_0x1a9('Play',24)}</span>
<span class="video-tag-badge">${label==='direct'?'Video':label}</span></button>
<button class="media-zoom-badge" data-act="expand" data-index="0" aria-label="Enlarge video">${_0x1a9('Expand',15)} Enlarge</button>`;
}
function _0x300(){
const a=_0x2dd(),box=_0x19b('.clip.is-playing');
if(!box||!a)return;
box.classList.remove('is-playing');box.innerHTML=_0x2f9(a);
}
function _0x307(){
const a=_0x2dd(),box=_0x19b('.media-slide.clip');
if(!box||!a)return;
_0x258=0;box.classList.add('is-playing');
box.innerHTML=_0x2eb(a.video,a.name);_0x2f2(box,_0x307);
_0x19b('video,iframe',box)?.focus({preventScroll:true});
}
function _0x30e(a){
const el=_0x19b('#largeGallery');
if(!el)return;
const items=_0x2e4(a),current=items[_0x258]||items[0];if(!current)return;
const name=_0x1a2(a.name), kind=_0x20b(current.video);
const renderItem = item => item.video ? _0x1a9('CirclePlay',28) : `<img src="${_0x1a2(_0x26d(item.image))}" alt="${name} screenshot ${item.num}">`;
const prevNext = dir => `<button class="square" data-slide="${dir}" aria-label="${dir<0?'Previous':'Next'} slide">${_0x1a9(dir<0?'ChevronLeft':'ChevronRight',22)}</button>`;
el.innerHTML=`<div class="stage">
${kind?_0x2eb(current.video,a.name):`<button class="picture" data-act="expand" aria-label="Close preview">${renderItem(current)}</button>`}
</div><div class="slidebar">${items.length>1?prevNext(-1):''}
<div class="thumbs">${items.map((item,i)=>`<button data-thumb="${i}" aria-label="Show slide ${i+1}" aria-pressed="${i===_0x258}">${renderItem(item)}</button>`).join('')}</div>
<span aria-live="polite">${_0x258+1} / ${items.length}</span>${items.length>1?prevNext(1):''}</div>`;
const strip=_0x19b('.thumbs',el),thumb=_0x19b('[aria-pressed=true]',strip);
strip.scrollLeft=thumb.offsetLeft-strip.clientWidth/2+thumb.clientWidth/2;
let start;
const stage=_0x19b('.stage',el);_0x2f2(stage,()=>_0x30e(a));
stage.ontouchstart=e=>{start=e.touches.length===1?e.touches[0]:null};
stage.ontouchend=e=>{
if(!start||items.length<2)return;
const dx=e.changedTouches[0].clientX-start.clientX,dy=e.changedTouches[0].clientY-start.clientY;
if(Math.abs(dx)>42 && Math.abs(dx)>Math.abs(dy)*1.25){if(e.cancelable)e.preventDefault();_0x315(dx<0?1:-1)}
};
}
function _0x315(step,index) {
const a=_0x2dd(),len=a?_0x2e4(a).length:0;
if(!len)return;
_0x300();
_0x258=index??(_0x258+step+len)%len;
const strip=_0x19b('.media-strip');
if(strip){const t=strip.children[_0x258];strip.scrollLeft=t.offsetLeft-strip.firstElementChild.offsetLeft}
if(_0x19b('#largeGallery'))_0x30e(a);
}
function _0x31c(a){
const items=_0x2e4(a);
const arrow=dir=>`<button class="carousel-arrow" data-strip="${dir}" aria-label="Scroll ${dir<0?'left':'right'}">${_0x1a9(dir<0?'ChevronLeft':'ChevronRight',19)}</button>`;
const el=_0x19b('#gallery');
el.innerHTML=`<div class="detail-section-header"><h2 class="detail-section-title">${items.length===1 && items[0].video?'Video preview':a.video?'Video &amp; screenshots':'Screenshots'}</h2>
<div class="carousel-nav-group">${arrow(-1)}${arrow(1)}</div></div>
<div class="media-strip">${items.map((item,i)=>{
if(item.video)return `<div class="media-slide clip">${_0x2f9(a)}</div>`;
return `<button class="media-slide" data-act="expand" data-index="${i}" aria-label="Enlarge screenshot ${item.num}">
<img alt="" src="${_0x1a2(_0x26d(item.image))}">
<span class="media-zoom-badge">${_0x1a9('Expand',15)} Enlarge</span></button>`;
}).join('')}</div>`;
const strip=_0x19b('.media-strip',el),buttons=_0x19b('.carousel-nav-group',el);
const sync=()=>{
buttons.hidden=strip.scrollWidth<=strip.clientWidth+1;
buttons.firstElementChild.disabled=strip.scrollLeft<2;
buttons.lastElementChild.disabled=strip.scrollLeft+strip.clientWidth>=strip.scrollWidth-2;
};
strip.onscroll=()=>{
sync();
if(strip.scrollLeft>=strip.firstElementChild.offsetWidth-1)_0x300();
};
if(window.ResizeObserver)new ResizeObserver(sync).observe(strip);
sync();
}
function _0x323(a) {
if(!a){_0x1be.innerHTML='<div class="empty"><h2>App unavailable</h2><a class="link" href="#apps">Browse all apps</a></div>';return}
document.title=a.name+' · Media-Xource';
const media=_0x2e4(a);
const disclaimer=typeof a.disclaimer==='string'?a.disclaimer.trim():'';
_0x1be.innerHTML=`<div class="wrap detail-view">
<div class="topline"><a class="back-btn" href="${_0x25f}">${_0x1a9('ChevronLeft',17)}Back to Store</a>${_0x22e?_0x22e.editButton(a):''}</div>
<section class="detail-hero-card">
<div class="detail-top-grid">
<div class="detail-app-icon"><img src="${_0x1a2(_0x26d(a.icon))}" alt=""></div>
<div class="detail-content"><div class="detail-name">
<h1 class="detail-title">${_0x1a2(a.name)}</h1>
<div class="detail-price-row">${a.status==='paid'?`<span class="detail-price-value">${_0x1e1(a)}</span><span class="price paid">${_0x1e8}</span>`:_0x274(a)}</div>
</div>${_0x2d6(a)}
${disclaimer?`<aside class="notice-box app-disclaimer" aria-labelledby="disclaimerTitle">${_0x1a9('FileText',20)}<div><strong id="disclaimerTitle">Disclaimer</strong><p>${_0x1a2(disclaimer)}</p></div></aside>`:''}
${a.sample?'<p class="sample">Preview listing · Sample product details and availability.</p>':''}
</div>
</div>
</section>
${media.length?'<section class="detail-section-card" id="gallery"></section>':''}
<div class="detail-info-grid">
<section class="detail-section-card"><h2 class="detail-section-title">Description</h2>
<p class="detail-description-text">${_0x1a2(a.description)}</p>
<div class="project-meta">${a.publisher?`<strong>${_0x1a2(a.publisher)}</strong> · `:''}${_0x1a2(a.category)}</div>
${showRelatedLink(a,a.project)?`<a class="link project" href="${_0x1a2(a.project)}" target="_blank" rel="noopener noreferrer">Project details ${_0x1a9('ExternalLink',16)}</a>`:''}
</section>
<section class="detail-section-card"><h2 class="detail-section-title">Key Features</h2>
<ul class="features-list">${a.features.map(f=>`<li><span class="feature-check">${_0x1a9('Check',15)}</span>${_0x1a2(f)}</li>`).join('')}</ul>
</section>
</div>
</div>`;
if(media.length)_0x31c(a);
}
const emailText=({to,subject,body})=>'To: '+to+'\nSubject: '+subject+'\n\n'+body;
let mailTimer,mailHelp;
function removeMailHelp(){
  clearTimeout(mailTimer);
  mailHelp?.remove();
  mailHelp=null;
}
function viewMobileDraft(link){
  removeMailHelp();
  const url=new URL(link.href);
  const draft={to:decodeURIComponent(url.pathname),subject:url.searchParams.get('subject')||'',body:url.searchParams.get('body')||''};
  const web=link.dataset.mobileMail==='gmail'?`<a class="secondary" href="${_0x1a2(_0x1cc.draftURL(draft,'gmail'))}" target="_blank" rel="noopener noreferrer">Gmail on web</a>`:'';
  _0x289('Email draft',`<div class="draft-body">
    <textarea readonly class="copytext" rows="8" aria-label="Email details">${_0x1a2(emailText(draft))}</textarea>
    <div class="draft-actions"><a class="primary" href="${_0x1a2(link.href)}">Open email app</a><button class="secondary" type="button" id="copyDraft">Copy email</button>${web}</div>
    <p role="status"></p></div>`,'mobile-draft');
  const input=_0x19b('.draft-body textarea'),status=_0x19b('.draft-body [role=status]');
  _0x19b('#copyDraft').onclick=async()=>{
    try{
      await navigator.clipboard.writeText(input.value);
      status.textContent='Email details copied.';
    }catch{
      input.focus();input.select();input.setSelectionRange(0,input.value.length);
      status.textContent='Use Copy on the selected text.';
    }
  };
}
// Leave the original tap on the mailto link intact. Browsers do not report
// whether a mail handler is installed. Offer help only while still on this page.
function offerMailHelp(link){
  removeMailHelp();
  mailTimer=setTimeout(()=>{
    if(document.hidden||!link.isConnected||_0x1c5.open)return;
    const help=document.createElement('div');
    help.className='mail-help';
    help.innerHTML=`<span role="status">Email didn’t open?</span><button type="button" class="show-draft">View draft</button><button type="button" class="square" aria-label="Dismiss email help">${_0x1a9('X',18)}</button>`;
    _0x19b('.show-draft',help).onclick=()=>viewMobileDraft(link);
    _0x19b('.square',help).onclick=removeMailHelp;
    mailHelp=help;
    document.body.append(help);
  },1500);
}
window.addEventListener('pagehide',removeMailHelp);
document.addEventListener('visibilitychange',()=>{if(document.hidden)removeMailHelp()});
function _0x2b3(scroll=true) {
removeMailHelp();
if(_0x1b0&&!_0x22e)return;
if(_0x1c5.open)_0x282();
document.title='Media-Xource Computer Software Store';
_0x2ac();
if(_0x290.includes(_0x297()))_0x2a5(_0x297());
else if(location.hash.startsWith('#app/'))_0x323(_0x2dd());
else _0x2c1(location.hash==='#apps');
if(scroll){window.scrollTo(0,0);_0x1be.focus({preventScroll:true})}
}
function _0x32a() {
_0x19b('#nav')?.classList.remove('open');
_0x19b('[data-act=menu]')?.setAttribute('aria-expanded','false');
}
document.addEventListener('click',async ev=>{
const b=ev.target.closest('button,a');
if(!b?.matches('[data-act=menu]'))_0x32a();
if(!b || (_0x1b0&&!_0x22e))return;
const d=b.dataset;
if(d.mobileMail){offerMailHelp(b);return}
if(!b.closest('.mail-help'))removeMailHelp();
if(d.policy){
if(!_0x290.includes(_0x297()))_0x220=location.hash==='#apps'?'#apps':'#home';
if(_0x297()===d.policy)window.scrollTo(0,0);else location.hash=d.policy;
return;
}
if(d.type!==undefined){_0x227=d.type;_0x235=1;_0x2c8();return}
if(d.strip){
const strip=_0x19b('.media-strip');
strip.scrollBy({left:Number(d.strip)*(strip.firstElementChild.offsetWidth+14),behavior:'smooth'});return;
}
if(d.view){_0x23c=d.view;_0x235=1;_0x2c8();return}
if(d.pg){_0x235=+d.pg;_0x2c8();_0x19b('.toolbar').scrollIntoView({block:'start'});return}
if(d.slide || d.thumb!==undefined){_0x315(+d.slide,d.thumb===undefined?null:+d.thumb);return}
if(b.matches('.brand,#nav a')) {
_0x243=_0x24a=_0x227='';_0x235=1;
if(b.hash===location.hash)_0x2b3();
}
if(b.matches('.cardlink')){_0x266=window.scrollY;_0x25f=location.hash==='#apps'?'#apps':'#home'}
switch(d.act) {
case 'editor':
if(_0x1b0)location.reload();
else location.assign(location.protocol==='file:'?'admin/index.html':'admin/');
break;
case 'close': _0x282();break;
case 'menu': b.setAttribute('aria-expanded',_0x19b('#nav').classList.toggle('open'));break;
case 'clear': _0x19b('#query').value='';_0x243='';_0x235=1;_0x2c8();_0x19b('#query').focus();break;
case 'reset':_0x243=_0x24a=_0x227='';_0x235=1;_0x2c1(location.hash==='#apps');break;
case 'play':_0x307();break;
case 'expand':if(_0x1c5.open)_0x282();else {_0x300();_0x258=Number(d.index||0);_0x289(_0x2dd().name,'<div id="largeGallery"></div>','lightbox');_0x30e(_0x2dd())}break;
case 'copy':{
const app=_0x2dd();
if(app?.status!=='paid'||app.buttonDisabled===true)break;
const txt=emailText(_0x1d3('order',app));
try{await navigator.clipboard.writeText(txt);_0x27b('Email details copied')}catch{_0x289('Copy email','<textarea class="copytext" rows="12" readonly>'+_0x1a2(txt)+'</textarea>');_0x19b('textarea',_0x1c5).select()}
break;
}
}
});
document.addEventListener('keydown',ev=>{
if(ev.key==='Escape')_0x32a();
if(ev.target.matches('input,select,textarea')||ev.altKey||ev.ctrlKey||ev.metaKey)return;
if(ev.key==='/' && !_0x1c5.open && !_0x19b('#settingsButton[aria-expanded=true]') && _0x19b('#query')){ev.preventDefault();_0x19b('#query').focus()}
if((!_0x1c5.open || _0x19b('#largeGallery')) && ['ArrowLeft','ArrowRight'].includes(ev.key) && ev.target.tagName!=='VIDEO' && _0x19b('#gallery')){ev.preventDefault();_0x315(ev.key==='ArrowLeft'?-1:1)}
});
window.addEventListener('hashchange',e=>{
const from=new URL(e.oldURL).hash;
if(!from.startsWith('#app/')){_0x25f=from==='#apps'?'#apps':'#home';if(location.hash.startsWith('#app/'))_0x266=window.scrollY}
_0x258=0;_0x2b3();
if(from.startsWith('#app/') && location.hash===_0x25f)window.scrollTo(0,_0x266);
});
if(_0x1b0){
window.MX={q:_0x19b,esc:_0x1a2,g:_0x1a9,toast:_0x27b,pop:_0x289,close:_0x282,dialog:_0x1c5,asset:_0x26d,clean:_0x1fd,video:_0x20b,message:_0x1d3,
previewVideo(el,src,title){
_0x300();
const mount=()=>{el.innerHTML=_0x2eb(src,title);_0x2f2(el,mount)};
mount();
},
start(session,apps,pages){_0x1da=pages;_0x22e=session;_0x219=apps;_0x2b3()},
refresh(apps,reset=false,pages){_0x1da=pages;_0x219=apps;_0x258=0;if(reset){_0x243=_0x24a=_0x227='';_0x235=1;location.hash='#home'}_0x2b3(reset)}
};
} else _0x2b3();
})();
