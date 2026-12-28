(() => {
'use strict';
const _0x19b = (s,el = document) => el.querySelector(s);
const _0x1a2 = v => String(v ?? '').replace(/[&<>"']/g,c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const _0x1a9 = (name,size = 20) => '<svg width="'+size+'" height="'+size+'" viewBox="0 0 24 24" fill="none" aria-hidden="true" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round">'+window.MX_GLYPHS[name]+'</svg>';
const _0x1b0 = document.body.hasAttribute('data-admin');
const _0x1b7 = _0x1b0 ? '../' : '';
const _0x1be = 'xedmagnusvladimir@gmail.com';
const _0x1c5 = _0x19b('#content'), _0x1cc = _0x19b('#pop');
const _0x1d3 = (sub,body='') => 'mailto:'+_0x1be+'?subject='+encodeURIComponent(sub.replace(/[\r\n]/g,' '))+'&body='+encodeURIComponent(body.replace(/\r?\n/g,'\r\n'));
function _0x1da(sub,body=''){
const draft = new URL('https://mail.google.com/mail/');
draft.search = new URLSearchParams({view:'cm',fs:'1',to:_0x1be,su:sub.replace(/[\r\n]/g,' '),body:body.replace(/\r?\n/g,'\r\n')});
return 'href="'+_0x1a2(draft.href)+'" target="_blank" rel="noopener noreferrer"';
}
const _0x1e1 = s => {
try {
const u = new URL(s);
return u.protocol==='https:' && !u.username && !u.password ? u.href : '';
} catch {return '';}
};
const _0x1e8='assets/previews/recordvector.mp4';
const _0x1ef = s => {
if(s===_0x1e8)return 'direct';
if(!_0x1e1(s))return '';
const {hostname:h,pathname:p,searchParams:q}=new URL(s);
if(/^(?:(?:www|m|music)\.)?youtube(?:-nocookie)?\.com$/.test(h) && ((p==='/watch' && q.get('v')) || /^\/(embed|shorts|live)\/[\w-]+/.test(p)) || h==='youtu.be' && p.length>1)return 'YouTube';
if(h==='drive.google.com' && (/^\/file\/d\/[\w-]+/.test(p)||q.get('id')))return 'Google Drive';
if(/^(?:www\.)?streamtape\.(com|to|net|co|cc|xyz|site)$/.test(h) && /^\/(v|e)\/[\w-]+/.test(p))return 'Streamtape';
if(/\.(mp4|webm)$/i.test(p))return 'direct';
return '';
};
const _0x1f6 = () => {
try {
const tz=Intl.DateTimeFormat().resolvedOptions().timeZone;
if(tz==='Asia/Manila' || (!tz || tz==='UTC') && /-PH\b/i.test(navigator.language))return 'PHP';
} catch {}
return 'USD';
};
let _0x1fd=_0x1f6(), _0x204=window.MX_SITE.apps, _0x20b=window.MX_SITE.pages,_0x212='#home',_0x219='', _0x220=null, _0x227=1, _0x22e='grid', _0x235='', _0x23c='', _0x243, _0x24a=0, _0x251='#home', _0x258=0;
const _0x25f = path => _0x220?.url(path) || _0x1b7+(path||'assets/logo.webp');
const _0x266 = a => a.status==='paid' ? (_0x1fd==='PHP'?'₱':'$')+Number(a[_0x1fd.toLowerCase()]).toLocaleString('en-US',{minimumFractionDigits:2,maximumFractionDigits:2}) : a.status==='free'?'Free':a.status==='foss'?'Free Open Source':'Coming soon';
const _0x26d = a => `<span class="price ${_0x1a2(a.status)}">${_0x266(a)}</span>`;
const _0x274 = msg => {
const box=_0x19b('#toast'); box.textContent=msg; box.classList.add('show');
clearTimeout(_0x243); _0x243=setTimeout(()=>box.classList.remove('show'),3800);
};
const _0x27b = () => {_0x1cc.close();_0x1cc.innerHTML='';};
const _0x282 = (title,html,cls='') => {
_0x1cc.className=cls;
_0x1cc.innerHTML=`<div class="pophead"><h2 id="popTitle">${_0x1a2(title)}</h2><button type="button" data-act="close" aria-label="Close" class="square">${_0x1a9('X',22)}</button></div>${html}`;
if(!_0x1cc.open)_0x1cc.showModal();
_0x1cc.scrollTop=0;
};
_0x1cc.addEventListener('cancel',ev=>{ev.preventDefault();_0x27b()});
_0x1cc.addEventListener('click',ev=>{
if(ev.target!==_0x1cc || _0x1cc.classList.contains('editing'))return;
const r=_0x1cc.getBoundingClientRect();
if(ev.clientX<r.left||ev.clientX>r.right||ev.clientY<r.top||ev.clientY>r.bottom)_0x27b();
});
const _0x289=['howto','privacy','refund'];
const _0x290=()=>location.hash.slice(1);
const _0x297=()=>{
const label=document.documentElement.dataset.theme==='dark'?'Switch to light mode':'Switch to dark mode';
return `<button type="button" class="theme-toggle-btn" data-act="theme" title="${label}" aria-label="${label}">${_0x1a9('Moon',18)}${_0x1a9('Sun',18)}</button>`;
};
function _0x29e(id) {
const data=_0x20b[id];
const fmt=str=>_0x1a2(str).replaceAll('{email}',()=>`<a class="link" ${_0x1da('Media-Xource store inquiry')}>${_0x1be}</a>`).replaceAll('{refund}',()=>`<a class="link" ${_0x1da('Refund request','Software name: \nPurchase date: \nIssue: \n\nPlease attach a screenshot of the issue and payment confirmation.')}>${_0x1be}</a>`).replaceAll('\n','<br>');
document.title=data.title+' · Media-Xource';
const notice=data.notice.some(Boolean)?`<div class="notice-box ${id==='refund'?'paid-warning':'free-notice'}">${_0x1a9('Info',19)}<div><strong>${fmt(data.notice[0])}</strong> ${fmt(data.notice[1])}</div></div>`:'';
_0x1c5.innerHTML=`<div class="wrap"><article class="policy-card">
<div class="topline"><a class="back-btn" href="${_0x212}">${_0x1a9('ChevronLeft',17)}Back to Store</a>${_0x220?`<button class="secondary" data-guide="${id}">${_0x1a9('Pencil',17)} Edit page</button>`:''}</div>
<div><span class="policy-badge">${fmt(data.badge)}</span></div>
<h1 class="policy-title">${fmt(data.title)}</h1><p class="policy-lead">${fmt(data.lead)}</p>
${id==='refund'?notice:''}
${data.cards.length?`<div class="policy-grid">${data.cards.map(([h,p])=>`<section class="policy-highlight"><h4>${fmt(h)}</h4><p>${fmt(p)}</p></section>`).join('')}</div>`:''}
${data.sections.map(([h,p])=>`<section class="policy-section"><h2>${fmt(h)}</h2>${p.includes('\n')?`<ul class="policy-list">${p.split('\n').filter(Boolean).map(t=>`<li>${fmt(t)}</li>`).join('')}</ul>`:`<p>${fmt(p)}</p>`}</section>`).join('')}
${id==='refund'?'':notice}</article></div>`;
}
function _0x2a5() {
const active=location.hash==='#apps'||location.hash.startsWith('#app/');
_0x19b('#header').innerHTML=`<div class="wrap navbar">
<a href="#home" class="brand" aria-label="Media-Xource home"><img src="${_0x1b7}assets/logo.webp" alt="">Media-Xource</a>
<nav aria-label="Main" id="nav">
<div class="navleft"><a href="#home" ${active||_0x289.includes(_0x290())?'':'aria-current="page"'}>${_0x1a9('House',19)}Home</a>
<a href="#apps" ${active?'aria-current="page"':''}>${_0x1a9('LayoutGrid',18)}Apps</a></div>
<div class="navright"><button data-policy="howto">${_0x1a9('CircleHelp',18)}How to buy?</button>
<button data-policy="privacy">Privacy Policy</button>
<button data-policy="refund">Return / Refund Policy</button></div>
</nav>
<label class="currency">${_0x1a9('Globe',18)} <span>${_0x1fd}</span> ${_0x1a9('ChevronDown',15)}
<select id="currency" aria-label="Currency"><option value="PHP" ${_0x1fd==='PHP'?'selected':''}>PHP · Philippine peso</option><option value="USD" ${_0x1fd==='USD'?'selected':''}>USD · US dollar</option></select></label>
${_0x297()}<button class="square menu" aria-label="Menu" aria-expanded="false" aria-controls="nav" data-act="menu">${_0x1a9('Menu',23)}</button>
</div>${_0x220?_0x220.bar():''}`;
_0x19b('#footer').innerHTML=`<div class="wrap footerbar"><span><button type="button" class="copyright" data-act="editor" aria-label="Store editor">©</button> ${new Date().getFullYear()} Media-Xource</span><div><a ${_0x1da('Media-Xource store inquiry')}>${_0x1a9('Mail',17)}Contact us</a><button data-policy="privacy">Privacy Policy</button><button data-policy="refund">Return / Refund Policy</button></div></div>`;
if(_0x289.includes(_0x290()))_0x19b('#nav [data-policy="'+_0x290()+'"]').setAttribute('aria-current','page');
_0x19b('#currency').onchange=ev=>{_0x1fd=ev.target.value;_0x2ac(false)};
}
const _0x2b3=()=>`<div class="search" role="search">${_0x1a9('Search',23)}
<input id="query" type="search" placeholder="Search for apps" aria-label="Search for apps" autocomplete="off" maxlength="120" value="${_0x1a2(_0x235)}">
<button data-act="clear" aria-label="Clear search" class="square" ${_0x235?'':'hidden'}>${_0x1a9('X')}</button><kbd ${_0x235?'hidden':''}>/</kbd></div>`;
function _0x2ba(compact) {
const cats=[...new Set(_0x204.map(a=>a.category))].sort();
if(!cats.includes(_0x23c))_0x23c='';
_0x1c5.innerHTML=`<div class="wrap browse">
${compact?`<div class="compact">${_0x2b3()}</div>`:`<div class="hero"><h1>Media-Xource<span>Computer Software Store</span></h1>${_0x2b3()}</div>`}
<section aria-labelledby="resultsTitle"><div class="toolbar">
<div class="title"><h2 id="resultsTitle">All apps</h2><span id="count" aria-live="polite"></span></div>
<div class="tools"><div class="types" role="group" aria-label="Availability">
<button data-type="">All</button><button data-type="free">Free</button><button data-type="foss">Free Open Source</button>
</div><label class="filter">${_0x1a9('SlidersHorizontal',17)}<span>${_0x1a2(_0x23c||'All categories')}</span>${_0x1a9('ChevronDown',16)}
<select id="category" aria-label="Filter by category"><option value="">All categories</option>${cats.map(c=>`<option value="${_0x1a2(c)}" ${c===_0x23c?'selected':''}>${_0x1a2(c)}</option>`).join('')}</select></label>
<div class="switch" role="group" aria-label="App view"><button title="Grid view" aria-label="Grid view" data-view="grid">${_0x1a9('Grid2X2',19)}</button><button title="List view" aria-label="List view" data-view="list">${_0x1a9('List',21)}</button></div></div>
</div><div id="results"></div><nav id="pages" aria-label="Pagination"></nav></section></div>`;
_0x19b('#query').oninput=ev=>{_0x235=ev.target.value;_0x227=1;_0x2c1()};
_0x19b('#category').onchange=ev=>{_0x23c=ev.target.value;_0x19b('.filter span').textContent=_0x23c||'All categories';_0x227=1;_0x2c1()};
_0x2c1();
}
const _0x2c8=new Map(window.MX_COMMUNITY.map((a,i)=>[a.id,i]));
function _0x2c1() {
const words=_0x235.trim().toLowerCase().split(/\s+/);
document.querySelectorAll('[data-type]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.type===_0x219));
const found=_0x204.filter(a=>(!_0x219||_0x219===a.status||_0x219==='free'&&a.status==='foss') && (!_0x23c||a.category===_0x23c) && words.every(w=>[a.name,a.publisher,a.category,a.description,...a.features].join(' ').toLowerCase().includes(w)));
if(_0x219==='foss')found.sort((a,b)=>(_0x2c8.get(a.id)??-1)-(_0x2c8.get(b.id)??-1));
const size=_0x22e==='grid'?15:10;
const total=Math.ceil(found.length/size);
_0x227=Math.max(1,Math.min(_0x227,total));
_0x19b('#resultsTitle').textContent=_0x235.trim()?'Search results':_0x23c||(_0x219==='free'?'Free apps':_0x219==='foss'?'Free Open Source':'All apps');
_0x19b('#count').textContent=found.length;
_0x19b('[data-act=clear]').hidden=!_0x235;
_0x19b('kbd').hidden=!!_0x235;
document.querySelectorAll('[data-view]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.view===_0x22e));
const out=_0x19b('#results');out.className=_0x22e;
const visible=found.slice((_0x227-1)*size,_0x227*size);
out.innerHTML=visible.map(a=>`
<article class="card">
<a href="#app/${_0x1a2(a.id)}" class="cardlink">
<img class="appicon" src="${_0x1a2(_0x25f(a.icon))}" alt="">
<div class="meta"><h3>${_0x1a2(a.name)}</h3>${_0x22e==='grid'?`<p>${_0x1a2(a.category)}</p>${_0x26d(a)}`:`${_0x26d(a)}<p>${_0x1a2(a.description)}</p>`}</div>
${_0x22e==='list'?'<span class="viewbtn">View app</span>':''}
</a>${_0x220?_0x220.editButton(a):''}
</article>`).join('')||`<div class="empty">${_0x1a9('PackageOpen',42)}<h3>${_0x204.length?'No matching apps':'No apps yet'}</h3>${_0x204.length?'<button class="secondary" data-act="reset">Clear search and filters</button>':''}</div>`;
const btn=(n,label,caption)=>`<button data-pg="${n}" ${n===_0x227?'aria-current="page"':''} ${n<1||n>total?'disabled':''} aria-label="${caption||'Page '+n}">${label}</button>`;
let p='';
if(total>1){
p=btn(_0x227-1,_0x1a9('ChevronLeft'),'Previous page');
for(let n=1;n<=total;n++){
if(total<=6||n===1||n===total||Math.abs(_0x227-n)<=1)p+=btn(n,n);
else if(Math.abs(_0x227-n)===2)p+='<span>…</span>';
}
p+=btn(_0x227+1,_0x1a9('ChevronRight'),'Next page');
}
_0x19b('#pages').innerHTML=p;
_0x220?.selection?.(found,visible,JSON.stringify([_0x235,_0x219,_0x23c]));
}
function _0x2cf(a) {
const origin=location.protocol==='file:' || ['localhost','127.0.0.1','[::1]'].includes(location.hostname)?'https://media-xource.tech/':new URL(_0x1b7||'./',location.href).href;
const image=new URL(a.icon||'assets/logo.webp',origin).href;
return `Hi, I am interested to buy ${a.name} for the stated price of ${_0x266(a)} ${_0x1fd}. You can contact me via FILL THIS WITH YOUR EMAIL.\n\nProduct: ${a.name}\nPrice: ${_0x266(a)} ${_0x1fd}\nDescription: ${a.description}\nImage: ${image}`;
}
function _0x2d6(a){
const ext=u=>`href="${_0x1a2(_0x1e1(u))}" target="_blank" rel="noopener noreferrer"`;
const actions=(buttons,content,kind='free-notice')=>`<div class="detail-cta-row">${buttons}</div><div class="notice-box ${kind}">${_0x1a9(kind==='paid-warning'?'CircleAlert':'Info',20)}<div>${content}</div></div>`;
if(a.status==='soon')return '<div class="notice-box free-notice">'+_0x1a9('Clock')+'<div>This app is coming soon. Check back for its release.</div></div>';
if(a.status==='paid')return actions(`<a class="primary detail-cta-btn" ${_0x1da(a.name,_0x2cf(a))}>${_0x1a9('Mail')} Buy Now — ${_0x266(a)}</a><button class="secondary" data-act="copy">${_0x1a9('Copy',17)} Copy email</button>`,
'Since this website do not keep track of user data, please check your email for your download link if you have already paid for this software. If you are buying this for the first time, process the email by clicking the buy button and wait for our reply. This website DOES NOT collect payment information.','paid-warning');
const get=`<a class="primary detail-cta-btn getapp" ${ext(a.download)}>${_0x1a9('Download')} ${a.status==='foss'?'Official download':'Download'}</a>`;
if(a.status==='foss'){
return actions(get+`<a class="secondary" ${ext(a.support)}>${_0x1a9('LifeBuoy',18)} Developer support</a>`,
`<strong>Third-party software.</strong> ${_0x1a2(a.name)} is developed and maintained by ${_0x1a2(a.publisher)}. Media-Xource promotes this app only. We do not host its files or provide technical support. For download, installation or usage issues, <a ${ext(a.support)}>contact the developer or project support team</a>.`);
}
return actions(get,`This website does not host files on its server. For issues regarding download links, please send us an email <a href="${_0x1a2(_0x1d3('Issue with download link - '+a.name,'Hi, I have an issue with the download link for '+a.name+'.\n\nDetails: '))}">here</a>.`);
}
const _0x2dd = () => _0x204.find(a=>'#app/'+a.id===location.hash);
const _0x2e4 = a => [...(_0x1ef(a.video)?[{video:a.video}]:[]),...a.screenshots.slice(0,12).map((image,i)=>({image,num:i+1}))];
function _0x2eb(a){
const el=_0x19b('#largeGallery');
if(!el)return;
const items=_0x2e4(a),current=items[_0x24a]||items[0];if(!current)return;
const name=_0x1a2(a.name), kind=_0x1ef(current.video);
const renderItem = item => item.video ? _0x1a9('CirclePlay',28) : `<img src="${_0x1a2(_0x25f(item.image))}" alt="${name} screenshot ${item.num}">`;
const prevNext = dir => `<button class="square" data-slide="${dir}" aria-label="${dir<0?'Previous':'Next'} slide">${_0x1a9(dir<0?'ChevronLeft':'ChevronRight',22)}</button>`;
const poster=kind && a.screenshots.length ? `<img alt="" class="videocover" src="${_0x1a2(_0x25f(a.screenshots[0]))}">`:'';
const clip=current.video===_0x1e8?_0x25f(_0x1e8):_0x1e1(current.video);
const caption=kind?(kind==='direct'?'Play video':'Watch on '+kind):'';
el.innerHTML=`<div class="stage">
${kind==='direct'?`<video controls playsinline autoplay preload="metadata" src="${_0x1a2(clip)}"></video>`:kind?`<a class="poster" href="${_0x1a2(_0x1e1(current.video))}" target="_blank" rel="noopener noreferrer">${poster}${_0x1a9('CirclePlay',62)}<strong>${caption}</strong><small>Opens in a new tab</small></a>`:`<button class="picture" data-act="expand" aria-label="Close preview">${renderItem(current)}</button>`}
</div><div class="slidebar">${items.length>1?prevNext(-1):''}
<div class="thumbs">${items.map((item,i)=>`<button data-thumb="${i}" aria-label="Show slide ${i+1}" aria-pressed="${i===_0x24a}">${renderItem(item)}</button>`).join('')}</div>
<span aria-live="polite">${_0x24a+1} / ${items.length}</span>${items.length>1?prevNext(1):''}</div>`;
const strip=_0x19b('.thumbs',el),thumb=_0x19b('[aria-pressed=true]',strip);
strip.scrollLeft=thumb.offsetLeft-strip.clientWidth/2+thumb.clientWidth/2;
let start;
const stage=_0x19b('.stage',el),player=_0x19b('video',stage);
if(player)player.onerror=()=>{
stage.innerHTML='<a class="poster" href="'+_0x1a2(clip)+'" target="_blank" rel="noopener noreferrer"><strong>Open video in a new tab</strong><small>Video playback is unavailable here.</small></a>';
};
stage.ontouchstart=e=>{start=e.touches.length===1?e.touches[0]:null};
stage.ontouchend=e=>{
if(!start||items.length<2)return;
const dx=e.changedTouches[0].clientX-start.clientX,dy=e.changedTouches[0].clientY-start.clientY;
if(Math.abs(dx)>42 && Math.abs(dx)>Math.abs(dy)*1.25){if(e.cancelable)e.preventDefault();_0x2f2(dx<0?1:-1)}
};
}
function _0x2f2(step,index) {
const a=_0x2dd(),len=a?_0x2e4(a).length:0;
if(!len)return;
_0x24a=index??(_0x24a+step+len)%len;
const strip=_0x19b('.media-strip');
if(strip){const t=strip.children[_0x24a];strip.scrollLeft=t.offsetLeft-strip.firstElementChild.offsetLeft}
if(_0x19b('#largeGallery'))_0x2eb(a);
}
function _0x2f9(a){
const items=_0x2e4(a);
const arrow=dir=>`<button class="carousel-arrow" data-strip="${dir}" aria-label="Scroll ${dir<0?'left':'right'}">${_0x1a9(dir<0?'ChevronLeft':'ChevronRight',19)}</button>`;
const el=_0x19b('#gallery');
el.innerHTML=`<div class="detail-section-header"><h2 class="detail-section-title">Media Preview &amp; Screenshots</h2>
<div class="carousel-nav-group">${arrow(-1)}${arrow(1)}</div></div>
<div class="media-strip">${items.map((item,i)=>{
const preview=item.image||a.screenshots[0]||a.icon;
return `<button class="media-slide ${item.video?'clip':''}" data-act="expand" data-index="${i}" aria-label="${item.video?'View video':'Enlarge screenshot '+item.num}">
<img alt="" src="${_0x1a2(_0x25f(preview))}">${item.video?`<span class="video-tag-badge">Video</span><span class="play">${_0x1a9('CirclePlay',55)}</span>`:''}
<span class="media-zoom-badge">${_0x1a9('Expand',15)} Enlarge</span></button>`;
}).join('')}</div>`;
const strip=_0x19b('.media-strip',el),buttons=_0x19b('.carousel-nav-group',el);
const sync=()=>{
buttons.hidden=strip.scrollWidth<=strip.clientWidth+1;
buttons.firstElementChild.disabled=strip.scrollLeft<2;
buttons.lastElementChild.disabled=strip.scrollLeft+strip.clientWidth>=strip.scrollWidth-2;
};
strip.onscroll=sync;
if(window.ResizeObserver)new ResizeObserver(sync).observe(strip);
sync();
}
function _0x300(a) {
if(!a){_0x1c5.innerHTML='<div class="empty"><h2>App unavailable</h2><a class="link" href="#apps">Browse all apps</a></div>';return}
document.title=a.name+' · Media-Xource';
const media=_0x2e4(a);
_0x1c5.innerHTML=`<div class="wrap detail-view">
<div class="topline"><a class="back-btn" href="${_0x251}">${_0x1a9('ChevronLeft',17)}Back to Store</a>${_0x220?_0x220.editButton(a):''}</div>
<section class="detail-hero-card">
<div class="detail-top-grid">
<div class="detail-app-icon"><img src="${_0x1a2(_0x25f(a.icon))}" alt=""></div>
<div class="detail-content"><div class="detail-name">
<h1 class="detail-title">${_0x1a2(a.name)}</h1>
<div class="detail-price-row">${a.status==='paid'?`<span class="detail-price-value">${_0x266(a)}</span><span class="price paid">${_0x1fd}</span>`:_0x26d(a)}</div>
</div>${_0x2d6(a)}
${a.sample?'<p class="sample">Preview listing · Sample product details and availability.</p>':''}
</div>
</div>
</section>
${media.length?'<section class="detail-section-card" id="gallery"></section>':''}
<div class="detail-info-grid">
<section class="detail-section-card"><h2 class="detail-section-title">Description</h2>
<p class="detail-description-text">${_0x1a2(a.description)}</p>
<div class="project-meta">${a.publisher?`<strong>${_0x1a2(a.publisher)}</strong> · `:''}${_0x1a2(a.category)}</div>
${_0x1e1(a.project)?`<a class="link project" href="${_0x1a2(a.project)}" target="_blank" rel="noopener noreferrer">Project details ${_0x1a9('ExternalLink',16)}</a>`:''}
</section>
<section class="detail-section-card"><h2 class="detail-section-title">Key Features</h2>
<ul class="features-list">${a.features.map(f=>`<li><span class="feature-check">${_0x1a9('Check',15)}</span>${_0x1a2(f)}</li>`).join('')}</ul>
</section>
</div>
</div>`;
if(media.length)_0x2f9(a);
}
function _0x2ac(scroll=true) {
if(_0x1b0&&!_0x220)return;
if(_0x1cc.open)_0x27b();
document.title='Media-Xource Computer Software Store';
_0x2a5();
if(_0x289.includes(_0x290()))_0x29e(_0x290());
else if(location.hash.startsWith('#app/'))_0x300(_0x2dd());
else _0x2ba(location.hash==='#apps');
if(scroll){window.scrollTo(0,0);_0x1c5.focus({preventScroll:true})}
}
function _0x307() {
_0x19b('#nav')?.classList.remove('open');
_0x19b('[data-act=menu]')?.setAttribute('aria-expanded','false');
}
document.addEventListener('click',async ev=>{
const b=ev.target.closest('button,a');
if(!b?.matches('[data-act=menu]'))_0x307();
if(!b || (_0x1b0&&!_0x220))return;
const d=b.dataset;
if(d.policy){
if(!_0x289.includes(_0x290()))_0x212=location.hash==='#apps'?'#apps':'#home';
if(_0x290()===d.policy)window.scrollTo(0,0);else location.hash=d.policy;
return;
}
if(d.type!==undefined){_0x219=d.type;_0x227=1;_0x2c1();return}
if(d.strip){
const strip=_0x19b('.media-strip');
strip.scrollBy({left:Number(d.strip)*(strip.firstElementChild.offsetWidth+14),behavior:'smooth'});return;
}
if(d.view){_0x22e=d.view;_0x227=1;_0x2c1();return}
if(d.pg){_0x227=+d.pg;_0x2c1();_0x19b('.toolbar').scrollIntoView({block:'start'});return}
if(d.slide || d.thumb!==undefined){_0x2f2(+d.slide,d.thumb===undefined?null:+d.thumb);return}
if(b.matches('.brand,#nav a')) {
_0x235=_0x23c=_0x219='';_0x227=1;
if(b.hash===location.hash)_0x2ac();
}
if(b.matches('.cardlink')){_0x258=window.scrollY;_0x251=location.hash==='#apps'?'#apps':'#home'}
switch(d.act) {
case 'editor':
if(_0x1b0)location.reload();
else location.assign(location.protocol==='file:'?'admin/index.html':'admin/');
break;
case 'close': _0x27b();break;
case 'menu': b.setAttribute('aria-expanded',_0x19b('#nav').classList.toggle('open'));break;
case 'clear': _0x19b('#query').value='';_0x235='';_0x227=1;_0x2c1();_0x19b('#query').focus();break;
case 'reset':_0x235=_0x23c=_0x219='';_0x227=1;_0x2ba(location.hash==='#apps');break;
case 'expand':if(_0x1cc.open)_0x27b();else {_0x24a=Number(d.index||0);_0x282(_0x2dd().name,'<div id="largeGallery"></div>','lightbox');_0x2eb(_0x2dd())}break;
case 'copy':{
const a=_0x2dd(),txt='To: '+_0x1be+'\nSubject: '+a.name+'\n\n'+_0x2cf(a);
try{await navigator.clipboard.writeText(txt);_0x274('Email details copied')}catch{_0x282('Copy email','<textarea class="copytext" rows="12" readonly>'+_0x1a2(txt)+'</textarea>');_0x19b('textarea',_0x1cc).select()}
break;
}
}
});
document.addEventListener('keydown',ev=>{
if(ev.key==='Escape')_0x307();
if(ev.target.matches('input,select,textarea')||ev.altKey||ev.ctrlKey||ev.metaKey)return;
if(ev.key==='/' && !_0x1cc.open && _0x19b('#query')){ev.preventDefault();_0x19b('#query').focus()}
if((!_0x1cc.open || _0x19b('#largeGallery')) && ['ArrowLeft','ArrowRight'].includes(ev.key) && ev.target.tagName!=='VIDEO' && _0x19b('#gallery')){ev.preventDefault();_0x2f2(ev.key==='ArrowLeft'?-1:1)}
});
window.addEventListener('hashchange',e=>{
const from=new URL(e.oldURL).hash;
if(!from.startsWith('#app/')){_0x251=from==='#apps'?'#apps':'#home';if(location.hash.startsWith('#app/'))_0x258=window.scrollY}
_0x24a=0;_0x2ac();
if(from.startsWith('#app/') && location.hash===_0x251)window.scrollTo(0,_0x258);
});
if(_0x1b0){
window.MX={q:_0x19b,esc:_0x1a2,g:_0x1a9,toast:_0x274,pop:_0x282,close:_0x27b,dialog:_0x1cc,asset:_0x25f,clean:_0x1e1,video:_0x1ef,
start(session,apps,pages){_0x20b=pages;_0x220=session;_0x204=apps;_0x2ac()},
refresh(apps,reset=false,pages){_0x20b=pages;_0x204=apps;_0x24a=0;if(reset){_0x235=_0x23c=_0x219='';_0x227=1;location.hash='#home'}_0x2ac(reset)}
};
} else _0x2ac();
})();
