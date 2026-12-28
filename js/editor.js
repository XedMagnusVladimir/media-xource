(() => {
'use strict';
const {q,esc,g,asset,pop,dialog,close,toast,video,clean}=window.MX, io=window.MX_IO;
const _0x19b=window.MX_SITE.apps;
let _0x1a2=window.MX_SITE.pages;
const _0x1a9=()=>({schema:2,apps:_0x1b0,pages:_0x1a2});
const _0x1b7='mx-repository:'+location.pathname;
const _0x1be=location.pathname.replace(/index\.html$/,'');
const _0x1c5='mx-editor-log:'+_0x1be;
const _0x1cc=()=>Array.from(crypto.getRandomValues(new Uint8Array(9)),b=>b.toString(16).padStart(2,'0')).join('');
const _0x1d3=hex=>new Uint8Array(hex.match(/../g).map(v=>parseInt(v,16)));
const _0x1da=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
let _0x1b0=_0x19b,_0x1e1=window.MX_SITE,_0x1e8=new Map(),_0x1ef=new Map(),_0x1f6,_0x1fd=[],_0x204={},_0x20b=false,_0x212=false;
try{_0x1fd=JSON.parse(localStorage.getItem(_0x1c5)||'[]');if(!Array.isArray(_0x1fd))_0x1fd=[]}catch{}
function _0x219(event){
_0x1fd.push(new Date().toISOString()+'  '+event.replace(/[\r\n]+/g,' '));_0x1fd=_0x1fd.slice(-250);
try{localStorage.setItem(_0x1c5,JSON.stringify(_0x1fd))}catch{}
}
const _0x220=()=>_0x1fd.join('\r\n')+'\r\n';
async function _0x227(user,password) {
if(!crypto.subtle)throw Error('Open the local admin file in a recent browser or use HTTPS.');
const raw=new TextEncoder().encode(user+'\x00'+password);
const key=await crypto.subtle.importKey('raw',raw,{name:'PBKDF2'},false,['deriveBits']);
const derived=new Uint8Array(await crypto.subtle.deriveBits({name:'PBKDF2',hash:'SHA-256',iterations:310000,salt:_0x1d3('fc3d5c8d8d650e4822add459709d2b7d')},key,256));
const expected=_0x1d3('c4f5636c3d608c9a11e085d4cf670b1796fb0a861d4b84e7d9b98d9dee1d4e33');
return derived.reduce((diff,byte,i)=>diff|(byte^expected[i]),0)===0;
}
function _0x22e(){
return new Promise((ok,fail)=>{
const req=indexedDB.open('Media-Xource Editor',1);
req.onupgradeneeded=()=>req.result.createObjectStore('drafts');
req.onerror=req.onblocked=()=>fail(Error('Storage unavailable'));
req.onsuccess=()=>{
_0x1f6=req.result;
const get=_0x1f6.transaction('drafts').objectStore('drafts').get(_0x1be);
get.onsuccess=()=>ok(get.result);get.onerror=()=>fail(get.error);
};
});
}
async function _0x235(){
if(!_0x1f6)return false;
try{
await new Promise((ok,fail)=>{
const tx=_0x1f6.transaction('drafts','readwrite');
tx.oncomplete=ok;tx.onerror=tx.onabort=()=>fail(tx.error);
tx.objectStore('drafts').put({base:window.MX_SITE,baseline:_0x1e1,..._0x1a9(),files:_0x1e8,imageIds:io.imageIds(_0x1e8),last:_0x204},_0x1be);
});
return true;
} catch{return false}
}
const _0x23c=p=>/^assets\/(screenshots|icons)\/[a-f0-9]{18}\.(png|jpeg|webp)$/.test(p);
function _0x243(){
const used=new Set(_0x1b0.flatMap(a=>[a.icon,...a.screenshots]));
for(const k of _0x1e8.keys())if(!used.has(k)||!_0x23c(k))_0x1e8.delete(k);
for(const [k,url] of _0x1ef)if(!used.has(k)){URL.revokeObjectURL(url);_0x1ef.delete(k)}
}
const _0x24a=new Set();
let _0x251='',_0x258=null,_0x25f=false;
const _0x266=n=>n+' app'+(n===1?'':'s');
function _0x26d(found,visible,scope){
if(scope!==_0x251){_0x24a.clear();_0x251=scope}
if(!found.length)_0x25f=false;
const out=q('#results');
let bar=q('#selection');
if(!bar){
bar=document.createElement('div');bar.id='selection';out.before(bar);
}
let toggle=q('#selectMode');
if(!toggle){
toggle=document.createElement('button');toggle.id='selectMode';toggle.type='button';
const actions=document.createElement('div');
actions.className='catalog-actions';
actions.append(toggle);
q('.title').append(actions);
}
let reorder=q('#orderMode');
if(!reorder){
reorder=document.createElement('button');
reorder.id='orderMode';reorder.type='button';reorder.dataset.admincmd='order';
reorder.title='Rearrange all apps';reorder.setAttribute('aria-label','Rearrange apps');
reorder.innerHTML=g('GripVertical',16)+'<span>Reorder</span>';
toggle.after(reorder);
}
const showMode=()=>{
reorder.hidden=_0x25f||_0x1b0.length<2;
bar.hidden=!_0x25f&&!_0x258;
toggle.hidden=!found.length;
toggle.innerHTML=_0x25f?g('X',16)+'<span>Done</span>':g('ListChecks',17)+'<span>Select</span>';
toggle.title=_0x25f?'Finish selection':'Select apps';
toggle.setAttribute('aria-label',toggle.title);
toggle.setAttribute('aria-pressed',String(_0x25f));
q('.bulktools',bar).hidden=!_0x25f||!found.length;
out.classList.toggle('selecting',_0x25f);
};
bar.innerHTML=`${_0x258?`<div class="undoline"><span>${_0x266(_0x258.count)} removed from draft</span>
<button type="button" data-admincmd="undo">${g('RotateCcw',16)} Undo</button></div>`:''}
<div class="bulktools" ${found.length?'':'hidden'}>
<label><input id="pickPage" type="checkbox">This page</label>
<button type="button" class="all-matches">Select all ${found.length}${found.length===_0x1b0.length?'':found.length===1?' match':' matches'}</button>
<span class="pickcount" role="status"></span>
<button type="button" class="clear-picks">Clear</button>
<button type="button" class="delete-picks">${g('Trash2',16)} Delete selected</button>
</div>`;
const page=q('#pickPage',bar),selectAll=q('.all-matches',bar),clear=q('.clear-picks',bar),remove=q('.delete-picks',bar);
const checks=[...out.querySelectorAll('.card')].map((card,i)=>{
const a=visible[i],label=document.createElement('label');
label.className='pick-app';
label.innerHTML=`<input type="checkbox" aria-label="Select ${esc(a.name)}">`;
card.append(label);
const input=q('input',label);
input.onchange=()=>{if(input.checked)_0x24a.add(a.id);else _0x24a.delete(a.id);sync()};
return {input,card,id:a.id};
});
function sync(){
let shown=0;
for(const {input,card,id} of checks){
input.checked=_0x24a.has(id);
card.classList.toggle('picked',input.checked);if(input.checked)shown++;
}
page.indeterminate=shown>0&&shown<checks.length;
page.checked=shown>0&&shown===checks.length;
selectAll.disabled=_0x24a.size===found.length;
clear.disabled=remove.disabled=!_0x24a.size;
q('.pickcount',bar).textContent=_0x24a.size+' selected';
}
page.onchange=()=>{for(const a of visible)if(page.checked)_0x24a.add(a.id);else _0x24a.delete(a.id);sync()};
selectAll.onclick=()=>{for(const a of found)_0x24a.add(a.id);sync()};
clear.onclick=()=>{_0x24a.clear();sync()};
remove.onclick=_0x274;
toggle.onclick=()=>{_0x25f=!_0x25f;_0x24a.clear();showMode();sync()};
showMode();sync();
}
function _0x274(){
const apps=_0x1b0.filter(a=>_0x24a.has(a.id));
if(!apps.length)return;
const all=apps.length===_0x1b0.length;
pop('Delete '+(all?'all ':'')+_0x266(apps.length)+'?',`<div class="editmain bulk-confirm">
<p>${all?'This will leave the draft catalog empty. ':''}The public catalog stays unchanged until you save or push the draft.</p>
<ul class="remove-list">${apps.map(a=>`<li><img alt="" src="${esc(asset(a.icon))}"><span>${esc(a.name)}</span></li>`).join('')}</ul>
<small>You can undo this deletion before your next edit or reload.</small>
<div class="bottomrow"><button type="button" class="secondary cancel" data-act="close">Cancel</button>
<button type="button" class="primary delete-picks" id="reallyDelete">${g('Trash2',18)} Delete ${apps.length}</button></div>
</div>`);
q('.cancel',dialog).focus();
q('#reallyDelete',dialog).onclick=async e=>{
e.currentTarget.disabled=true;
_0x258={apps:_0x1b0,files:new Map(_0x1e8),count:apps.length};
_0x1b0=_0x1b0.filter(a=>!_0x24a.has(a.id));
await _0x27b('Removed '+_0x266(apps.length)+' from draft',false,true);
q('#selection')?.scrollIntoView({block:'nearest'});
};
}
function _0x282(){
const item=(cmd,icon,label)=>`<button type="button" data-admincmd="${cmd}">${g(icon,18)}<span>${label}</span></button>`;
return `<button type="button" id="settingsButton" title="Store settings" aria-label="Store settings" aria-expanded="false" aria-controls="settingsMenu">${g('Settings',19)}</button>
<div id="settingsMenu" role="group" aria-label="Store settings" hidden>
<strong>Store settings</strong>
${item('add','Plus','Add app')}${item('order','GripVertical','Rearrange apps')}${item('pages','BookOpen','Edit pages')}${item('email','Mail','Email settings')}
<hr>${item('export','Save','Save changes')}${item('push','CloudUpload','Push to GitHub')}${item('backup','Download','Download whole site as ZIP')}${item('code','FileArchive','Update site from ZIP')}
<hr>${item('history','History','Editor activity')}${item('logout','LogOut','Sign out')}
</div>`;
}
function _0x289(open,returnFocus=false){
const trigger=q('#settingsButton'),menu=q('#settingsMenu');
if(!trigger||!menu)return;
menu.hidden=!open;trigger.setAttribute('aria-expanded',String(open));
if(returnFocus)trigger.focus({preventScroll:true});
}
document.addEventListener('click',ev=>{
if(!_0x20b)return;
if(ev.target.closest('#settingsButton')){_0x289(q('#settingsMenu').hidden);return}
if(!ev.target.closest('#settingsMenu')||ev.target.closest('[data-admincmd]'))_0x289(false,!!ev.target.closest('#settingsMenu'));
});
document.addEventListener('focusin',ev=>{
if(_0x20b&&!ev.target.closest('#settingsMenu,#settingsButton'))_0x289(false);
});
document.addEventListener('keydown',ev=>{
const menu=q('#settingsMenu');
if(!menu)return;
if(ev.key==='Escape'&&!menu.hidden){ev.preventDefault();_0x289(false,true);return}
if(!ev.target.closest('#settingsButton,#settingsMenu')||!['Home','End','ArrowUp','ArrowDown'].includes(ev.key))return;
ev.preventDefault();_0x289(true);
const nodes=[...menu.querySelectorAll('button')],i=nodes.indexOf(document.activeElement);
const pos=ev.key==='Home'?0:ev.key==='End'?nodes.length-1:ev.key==='ArrowUp'?(i<=0?nodes.length-1:i-1):(i+1)%nodes.length;
nodes[pos].focus();
});
function _0x290(){
const draft=!_0x1da(_0x1a9(),window.MX_SITE);
return `<span class="editor-status ${draft?'has-draft':''}">${g('Pencil',15)}<b>Store editor</b><span>${_0x266(_0x1b0.length)}</span><span>${draft?'Draft':'Catalog'}</span></span>`;
}
function _0x297(){
const links=window.MX_LINKS,defaults=links.settings(),draft=links.settings(_0x1a2.email);
const types={order:['ShoppingBag','Buy now'],contact:['Mail','Contact us'],download:['Download','Download issues'],refund:['ReceiptText','Refund requests']};
let active='order',field='body',caret=null;
const address=()=>active==='order'?'sales':'support';
const item=id=>`<button type="button" data-mailtab="${id}">${g(types[id][0],18)}${types[id][1]}</button>`;
pop('Email settings',`<form class="adminform" id="mailForm" novalidate>
<div class="mail-layout">
<div class="mail-tabs" role="group" aria-label="Email templates">
<strong>Sales</strong>${item('order')}
<strong>Support</strong>${item('contact')}${item('download')}${item('refund')}
</div>
<section id="mailPanel"></section>
</div>
<div class="formtail"><p class="err" role="alert"></p><div class="bottomrow">
<small>Use Push to GitHub to publish your draft.</small>
<button type="button" class="secondary cancel" data-act="close">Cancel</button>
<button type="submit" class="primary">Save draft</button>
</div></div></form>`,'editing mail-window');
const form=q('#mailForm'),panel=q('#mailPanel'),err=q('.err',form);
const read=()=>{
const f=form.elements;
draft[address()]=f.inbox.value.trim();
draft[active]={method:f.delivery.value,subject:f.subject.value,body:f.body.value};
};
function preview(){
read();
let app;
if(['order','download'].includes(active)){
const paid=active==='order';
app=_0x1b0.find(a=>a.status===(paid?'paid':'free'))||{name:'Example app',description:'Example product description',status:paid?'paid':'free',php:500,usd:9.99,id:'example'};
}
const msg=window.MX.message(active,app,draft);
q('.mail-sample',panel).innerHTML=`<small>${app?'Example using '+esc(app.name):'Message preview'}</small>
<div>To <b>${esc(draft[address()])}</b></div><strong>${esc(draft[active].subject.trim()?msg.subject:'(empty subject)')}</strong>
<p>${esc(msg.body||'No preset message')}</p>`;
}
function draw(){
err.textContent='';field='body';caret=null;
const sales=active==='order',type=address(),data=draft[active];
form.querySelectorAll('[data-mailtab]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.mailtab===active)));
const tags=sales?['name','price','currency','description','image','link']:active==='download'?['name','link']:[];
panel.innerHTML=`<div class="inbox-box">
<div class="mail-line"><label for="inbox">${sales?'Sales':'Support'} email</label>
<button type="button" class="mail-reset" data-restore="email">${g('RotateCcw',14)} Restore default</button>
</div>
<input id="inbox" name="inbox" aria-label="${sales?'Sales':'Support'} email" type="email" required maxlength="254" spellcheck="false" autocomplete="off" value="${esc(draft[type])}">
<small>${sales?'Receives purchase requests and sales inquiries.':'Shared by Contact us, download issues and refund requests.'}</small>
</div>
<div class="mail-line"><h3>${types[active][1]}</h3>
<button type="button" class="mail-reset" data-restore="template">${g('RotateCcw',14)} Restore template</button></div>
<label class="mail-method">Desktop email<select name="delivery"><option value="gmail" ${data.method==='gmail'?'selected':''}>Gmail in a new tab</option><option value="mailto" ${data.method==='mailto'?'selected':''}>Default email app (mailto)</option></select></label>
<small>On iOS and Android, email links try the default email app first. Customers can also copy the draft.</small>
<label>Subject<input name="subject" required maxlength="200" value="${esc(data.subject)}"></label>
<label>Message<textarea rows="5" name="body" maxlength="4000" placeholder="Leave blank for an empty message">${esc(data.body)}</textarea></label>
${tags.length?`<div class="mail-tags"><small>Insert</small>${tags.map(k=>`<button type="button" data-token="${k}">{${k}}</button>`).join('')}</div>`:''}
<details class="mail-preview"><summary>${g('Eye',16)} Preview email ${g('ChevronDown',15)}</summary><div class="mail-sample"></div></details>`;
for(const n of ['subject','body']){
const el=form.elements[n];
el.onblur=()=>{field=n;caret=[el.selectionStart,el.selectionEnd]};
}
q('details',panel).ontoggle=ev=>{if(ev.target.open)preview()};
}
form.oninput=()=>{err.textContent='';if(q('details',panel).open)preview()};
form.onclick=ev=>{
const b=ev.target.closest('button');if(!b)return;
const {mailtab,restore,token}=b.dataset;
if(mailtab){read();active=mailtab;draw();return}
if(restore==='email'){form.elements.inbox.value=defaults[address()];form.oninput();return}
if(restore==='template'){
const d=defaults[active];
form.elements.subject.value=d.subject;form.elements.body.value=d.body;form.elements.delivery.value=d.method;
field='body';caret=null;form.oninput();return;
}
if(token){
const input=form.elements[field],text='{'+token+'}',end=input.value.length;
const [a,z]=caret||[end,end];
if(end+text.length-(z-a)>input.maxLength)return;
input.focus();input.setRangeText(text,a,z,'end');caret=null;form.oninput();
}
};
form.onsubmit=async ev=>{
ev.preventDefault();read();
for(const key of Object.keys(types)){
const box=key==='order'?'sales':'support';
if(!links.valid(draft[box])||!draft[key].subject.trim()){
active=key;draw();
const bad=!links.valid(draft[box]);err.textContent=bad?'Enter one valid '+box+' email address.':'Enter an email subject.';
form.elements[bad?'inbox':'subject'].focus();return;
}
}
q('[type=submit]',form).disabled=true;
_0x1a2={..._0x1a2,email:draft};
if(_0x1da(draft,defaults))delete _0x1a2.email;
await _0x27b('Updated store email settings',false,false,'Email draft saved. Choose Store settings → Push to GitHub to publish.');
};
draw();
}
const _0x29e={
selection:_0x26d,
url(path){
if(!_0x1e8.has(path))return '';
if(!_0x1ef.has(path))_0x1ef.set(path,URL.createObjectURL(_0x1e8.get(path)));
return _0x1ef.get(path);
},
menu:_0x282,status:_0x290,
editButton(a){return `<button class="editbutton" data-edit="${esc(a.id)}" aria-label="Edit ${esc(a.name)}" title="Edit ${esc(a.name)}">${g('Pencil',16)}</button>`}
};
// Resume only this editor in the tab that completed the sign-in form.
// The marker contains no login information or GitHub authorization.
const sessionKey='mx-editor-session:'+_0x1be;
let editorMarker='';
function clearEditorSession(){
  editorMarker='';
  try{sessionStorage.removeItem(sessionKey)}catch{}
  try{
    if(history.state?.mxEditor){
      const state={...history.state};
      delete state.mxEditor;
      history.replaceState(state,'');
    }
  }catch{}
}
function rememberEditor(){
  try{
    const marker=_0x1cc()+_0x1cc();
    sessionStorage.setItem(sessionKey,marker);
    history.replaceState({...history.state,mxEditor:marker},'');
    editorMarker=marker;
  }catch{
    clearEditorSession();
    toast('Tab storage is unavailable. Refreshing will require signing in again.');
  }
}
function readEditorSession(){
  try{
    const value=sessionStorage.getItem(sessionKey);
    return value && value===history.state?.mxEditor ? value : '';
  }catch{return ''}
}
// In-page links create new history entries. Preserve the tab association
// there as well, including app details and store policy pages.
window.addEventListener('hashchange',()=>{
  if(!_0x20b||!editorMarker)return;
  try{
    if(sessionStorage.getItem(sessionKey)===editorMarker && history.state?.mxEditor!==editorMarker)
      history.replaceState({...history.state,mxEditor:editorMarker},'');
  }catch{}
});
window.addEventListener('pageshow',event=>{
  if(!event.persisted||!_0x20b||!editorMarker)return;
  if(readEditorSession()!==editorMarker)location.reload();
});
async function openEditor(){
let saved;
try{saved=await _0x22e()}catch{toast('Local storage unavailable. Export your work before closing.')}
if(saved && saved.schema!==2){
const normalize=window.MX_NORMALIZE;
saved={...saved,...normalize(saved.apps),base:normalize(saved.base),baseline:normalize(saved.baseline||saved.base),
last:Object.fromEntries(Object.entries(saved.last||{}).map(([key,s])=>[key,normalize(s)]))};
}
if(saved && _0x1da(saved.apps,_0x19b) && _0x1da(saved.pages,window.MX_SITE.pages)){
_0x1e8=saved.files;io.restoreIds(_0x1e8,saved.imageIds);_0x204=saved.last||{};_0x1e1=saved.baseline||saved.base;_0x243();
}else if(saved){
const same=_0x1da(saved.base,window.MX_SITE)||Object.values(saved.last||{}).some(a=>_0x1da(a,window.MX_SITE));
if(!same)_0x219('Loaded catalog differs from last known copy. Draft review requested.');
if(same||confirm('The store catalog has changed. Restore your earlier browser draft? Cancel opens the current store catalog.')){
_0x1b0=saved.apps;_0x1a2=saved.pages;_0x1e8=saved.files;io.restoreIds(_0x1e8,saved.imageIds);_0x204=saved.last||{};_0x1e1=saved.baseline||saved.base;_0x243();toast('Restored your local draft');
}else{await _0x235()}
}
document.body.classList.remove('locked');_0x20b=true;window.MX.start(_0x29e,_0x1b0,_0x1a2);
}
async function startEditor(){
  editorMarker=readEditorSession();
  if(!editorMarker){
    clearEditorSession();
    _0x2a5();
    return;
  }
  try{
    await openEditor();
  }catch{
    clearEditorSession();
    _0x20b=false;
    _0x2a5();
    q('#login .err').textContent='Could not restore your editor session. Please sign in again.';
  }
}
function _0x2a5(){
document.body.classList.add('locked');
q('#content').innerHTML=`<section class="login panel">
<a class="brand" href="../index.html"><img src="../assets/logo.webp" alt="">Media-Xource</a>
<h1>Store editor</h1><p>Sign in to manage apps and store pages.</p>
<form id="login"><label>Username<input required name="username" autocomplete="username" maxlength="80" autocapitalize="none" spellcheck="false"></label>
<label>Password<span class="pass"><input required name="password" type="password" autocomplete="current-password" maxlength="256"><button type="button" class="square" aria-label="Show password">${g('Eye')}</button></span></label>
<p role="alert" class="err"></p><button type="submit" class="primary">Sign in</button></form>
<a class="link" href="../index.html">Back to the store</a></section>`;
const form=q('#login'),pass=form.elements.password;
q('.pass button').onclick=e=>{
const visible=pass.type==='text';
pass.type=visible?'password':'text';e.currentTarget.innerHTML=g(visible?'Eye':'EyeOff');e.currentTarget.setAttribute('aria-label',visible?'Show password':'Hide password');
};
form.onsubmit=async ev=>{
ev.preventDefault();
const submit=q('[type=submit]',form),err=q('.err',form);submit.disabled=true;err.textContent='';
try{
if(!await _0x227(form.elements.username.value,pass.value)){
_0x219('Sign-in declined');pass.value='';pass.focus();err.textContent='Incorrect username or password.';return;
}
pass.value='';_0x219('Signed in');
await openEditor();
rememberEditor();
}catch(error){err.textContent=error.message}finally{submit.disabled=false}
};
}
async function _0x2ac(file,icon){
if(!/^image\/(png|jpe?g|webp|gif|avif|bmp|x-icon|vnd.microsoft.icon)$/.test(file.type))throw Error('Use a PNG, JPEG, WebP, GIF, AVIF, BMP or ICO image.');
const img=new Image(),url=URL.createObjectURL(file);
try{
img.src=url;
try{await img.decode()}catch{throw Error('One of the images could not be read.')}
const limit=icon?512:2400,ratio=Math.min(1,limit/Math.max(img.naturalWidth,img.naturalHeight));
const canvas=document.createElement('canvas');
canvas.width=Math.max(1,Math.round(img.naturalWidth*ratio));canvas.height=Math.max(1,Math.round(img.naturalHeight*ratio));
const ctx=canvas.getContext('2d');ctx.imageSmoothingQuality='high';ctx.drawImage(img,0,0,canvas.width,canvas.height);
const blob=await new Promise(ok=>canvas.toBlob(ok,icon?'image/png':'image/webp',.94));
if(!blob)throw Error('Could not resize this image.');
return ['assets/'+(icon?'icons':'screenshots')+'/'+_0x1cc()+'.'+blob.type.split('/')[1],blob];
}finally{URL.revokeObjectURL(url)}
}
async function _0x27b(event,reset=false,preserve=false,notice='Draft updated. Choose Store settings → Save changes or Push to GitHub.'){
_0x24a.clear();
_0x25f=false;
if(!preserve)_0x258=null;
_0x243();_0x219(event);
const stored=await _0x235();window.MX.refresh(_0x1b0,reset,_0x1a2);
toast(stored?notice:'Draft is in memory only. Use Save changes before closing.');
}
// Prices are snapshots. No exchange-rate call runs on the public storefront.
function priceEditor(form){
  const fields=form.elements,box=q('#paid',form),status=q('.rate-status',box),refresh=q('.rate-refresh',box);
  const hint=q('.price-hint',box);
  let quote=null,request=null;
  const mode=()=>fields.offer.value==='paid'?fields.priceMode.value:'manual';
  function stop(){
    request?.abort();
    request=null;
    refresh.disabled=false;
  }
  function calculate(){
    const direction=mode();
    if(direction==='manual')return true;
    if(!quote)return false;
    const base=fields[direction],target=direction==='usd'?fields.php:fields.usd;
    const value=base.valueAsNumber;
    base.setCustomValidity('');
    if(!base.validity.valid||!(value>0)){
      target.value='';
      return false;
    }
    // Work in integer cents and round once, including exact half-cent prices.
    const source=BigInt(Math.round(value*100));
    const factor=direction==='usd'?quote.units:quote.scale;
    const divisor=direction==='usd'?quote.scale:quote.units;
    const cents=(source*factor+divisor/2n)/divisor;
    if(cents<1n||cents>99999999900n){
      target.value='';
      base.setCustomValidity('The converted price must be between 0.01 and 999,999,999. Change the amount or select Manual.');
      return false;
    }
    target.value=(Number(cents)/100).toFixed(2);
    return true;
  }
  async function loadRate(){
    stop();
    const active=new AbortController();
    request=active;
    const timer=setTimeout(()=>active.abort(),10000);
    quote=null;
    refresh.disabled=true;
    status.textContent='Getting the latest USD/PHP rate…';
    status.classList.remove('failed');
    try{
      const response=await fetch('https://api.frankfurter.dev/v2/rate/USD/PHP',{
        signal:active.signal,credentials:'omit',referrerPolicy:'no-referrer',cache:'no-store'
      });
      if(!response.ok)throw Error();
      const {date,base,quote:currency,rate}=await response.json();
      if(request!==active||!form.isConnected)return;
      const day=Date.parse(date+'T00:00:00Z'),age=Date.now()-day;
      if(base!=='USD'||currency!=='PHP'||!Number.isFinite(rate)||rate<=0||
        !/^\d+(\.\d{1,12})?$/.test(String(rate))||!Number.isFinite(day)||
        new Date(day).toISOString().slice(0,10)!==date||age< -86400000||age>7*86400000)throw Error();
      const [whole,decimal='']=String(rate).split('.');
      quote={units:BigInt(whole+decimal),scale:10n**BigInt(decimal.length)};
      status.textContent='US$1 = ₱'+rate+' · '+date+' · Frankfurter';
      calculate();
    }catch{
      if(request!==active||!form.isConnected)return;
      status.classList.add('failed');
      status.textContent='No recent rate available. Retry or choose Manual to enter both prices.';
    }finally{
      clearTimeout(timer);
      if(request===active){request=null;refresh.disabled=false}
    }
  }
  function syncMode(){
    const direction=mode(),manual=direction==='manual';
    for(const key of ['php','usd']){
      fields[key].readOnly=!manual&&key!==direction;
      fields[key].setCustomValidity('');
    }
    refresh.hidden=status.hidden=manual;
    hint.textContent=manual?'Enter both prices independently or choose a conversion above.':
      'Enter the '+direction.toUpperCase()+' price. Both prices stay fixed after saving.';
    if(manual){stop();quote=null}
    else if(quote)calculate();
    else if(!request)loadRate();
  }
  fields.priceMode.forEach(input=>input.onchange=syncMode);
  for(const key of ['php','usd'])fields[key].addEventListener('input',calculate);
  refresh.onclick=loadRate;
  dialog.addEventListener('close',stop,{once:true});
  return {syncMode,calculate};
}
function _0x2b3(id){
const orig=_0x1b0.find(a=>a.id===id);
let {name='',category='',status='paid',php,usd,download='',description='',features=[],video:movie='',icon='assets/logo.webp',screenshots=[]}=orig||{};
const localClip=movie==='assets/previews/recordvector.mp4'?movie:'';
if(localClip)movie='';
screenshots=[...screenshots];
const pending=new Map(),urls=new Map();
const preview=path=>esc(urls.get(path)||asset(path));
const choices=[...new Set([..._0x1b0.map(a=>a.category),'Business','Education','Developer tools','Lifestyle','Entertainment','Utilities'])].sort();
pop(orig?'Edit app':'Add app',`<form id="editor" class="adminform">
<div class="editmain">
<div class="namefields"><label class="imagepick" title="Upload app icon"><img id="iconPreview" alt="App icon" src="${preview(icon)}"><span>${g('Upload',15)} Icon</span><input type="file" name="iconFile" aria-label="Upload app icon" accept="image/*"></label>
<div><label>App name<input name="appName" value="${esc(name)}" maxlength="90" required></label>
<label>Category<input name="category" value="${esc(category)}" placeholder="Choose or type a category" maxlength="45" list="categories" required></label>
<datalist id="categories">${choices.map(c=>`<option value="${esc(c)}">`).join('')}</datalist></div>
</div>
<fieldset><legend>Availability</legend><div class="radio">${[['paid','Paid'],['free','Free'],['foss','Free Open Source'],['soon','Coming soon']].map(([k,text])=>`<label><input type="radio" name="offer" value="${k}" ${status===k?'checked':''}><span>${text}</span></label>`).join('')}</div></fieldset>
<label class="action-toggle">
  <span><span id="actionLabel"></span><small id="actionHint"></small></span>
  <input type="checkbox" role="switch" name="buttonDisabled" aria-labelledby="actionLabel" aria-describedby="actionHint" ${orig?.buttonDisabled===true?'checked':''}>
</label>
<div id="paid">
<fieldset><legend>Pricing</legend><div class="radio price-modes">
<label><input type="radio" name="priceMode" value="manual" checked><span>Manual</span></label>
<label><input type="radio" name="priceMode" value="php" aria-label="Convert PHP to USD"><span>PHP → USD</span></label>
<label><input type="radio" name="priceMode" value="usd" aria-label="Convert USD to PHP"><span>USD → PHP</span></label>
</div></fieldset>
<div class="columns">
<label>Price in PHP (₱)<input name="php" inputmode="decimal" type="number" min="0.01" step="0.01" max="999999999" placeholder="499.00" value="${esc(php)}" required></label>
<label>Price in USD ($)<input name="usd" inputmode="decimal" type="number" min="0.01" step="0.01" max="999999999" placeholder="9.99" value="${esc(usd)}" required></label>
</div>
<div class="rate-info"><small class="rate-status" role="status" hidden></small><button type="button" class="rate-refresh" hidden>Refresh rate</button></div>
<small class="price-hint"></small>
</div>
<label id="free">Download link <small id="linkOptional" hidden>Optional while disabled</small><input name="download" type="url" placeholder="https://" value="${esc(download)}" required></label>
<div id="foss">
<label>Developer or project<input name="publisher" required value="${esc(orig?.publisher)}"></label>
<label>Developer support URL<input name="support" required type="url" placeholder="https://" value="${esc(orig?.support)}"></label>
<label>Project details URL <small>Optional</small><input name="project" type="url" placeholder="https://" value="${esc(orig?.project)}"></label>
<small>Includes a third-party notice. The media section stays hidden until you add a video or screenshot.</small>
</div>
<label>Description<textarea name="description" rows="4" required>${esc(description)}</textarea></label>
<label>Disclaimer <small>Optional</small><textarea name="disclaimer" rows="3" aria-describedby="disclaimerHint" placeholder="This app hasn’t been tested on all devices. Compatibility is not guaranteed.">${esc(orig?.disclaimer)}</textarea></label>
<small class="hint" id="disclaimerHint">Appears below the standard notice on this app’s page. Leave blank to hide it.</small>
<label>Features <small>One feature per line</small><textarea name="features" rows="4" required>${esc(features.join('\n'))}</textarea></label>
<label>Video URL <small>Optional · The video comes first</small><input name="movie" type="url" placeholder="https://" value="${esc(movie)}"></label>
${localClip?'<label class="samplecheck"><input type="checkbox" name="keepClip" checked> Keep the sample clip if the video URL is blank</label>':''}
<div class="test-clip">
<div><small>Use a public Streamtape, YouTube, Google Drive, MP4 or WebM link that allows playback here.</small>
<button class="secondary" type="button" id="testVideo" aria-controls="videoTest" aria-expanded="false">${g('CirclePlay',18)} Test video</button></div>
<div id="videoTest" hidden class="stage"></div><small role="status" id="playHint"></small>
</div>
<div><div class="shotline"><b>Screenshots <span id="nshots"></span></b>
<label class="upload secondary">${g('ImagePlus',17)} Add images<input name="shots" aria-label="Add screenshots" type="file" accept="image/*" multiple></label></div>
<div id="shotlist"></div><small>Optional · Up to 12 images. Use the controls to reorder or remove them.</small>
</div>
${orig?.sample?'<label class="samplecheck"><input type="checkbox" name="sample" checked> Label this as a sample listing</label>':''}
</div>
<div class="formtail"><p class="err" role="alert"></p><div class="bottomrow">
${orig?'<button class="square danger" type="button" data-remove aria-label="Remove app" title="Remove app">'+g('Trash2')+'</button>':''}
<button type="button" class="secondary cancel" data-act="close">Cancel</button><button type="submit" class="primary">Save draft</button></div></div>
</form>`,'editing');
const form=q('#editor'),f=form.elements,err=q('.err',form),submit=q('[type=submit]',form);
dialog.addEventListener('close',()=>{for(const url of urls.values())URL.revokeObjectURL(url)},{once:true});
const test=q('#testVideo',form),movieBox=q('#videoTest',form),note=q('#playHint',form);
const urlForMovie=()=>f.movie.value.trim()||(f.keepClip?.checked?localClip:'');
const clearPlayer=()=>{
movieBox.replaceChildren();movieBox.hidden=true;note.textContent='';
test.disabled=!urlForMovie();
test.setAttribute('aria-expanded','false');
test.innerHTML=g('CirclePlay',18)+' Test video';
};
test.onclick=()=>{
if(!movieBox.hidden){clearPlayer();return}
const src=urlForMovie(),kind=video(src);
if(!kind){note.textContent='Enter a valid HTTPS video URL first.';f.movie.focus();return}
test.innerHTML=g('X',17)+' Close preview';
test.setAttribute('aria-expanded','true');
movieBox.hidden=false;
window.MX.previewVideo(movieBox,src,f.appName.value||'App preview');
if(kind!=='direct')note.textContent='If '+kind+' blocks playback, check the sharing and embedding options on the video.';
movieBox.scrollIntoView({block:'nearest'});
};
f.movie.oninput=clearPlayer;if(f.keepClip)f.keepClip.onchange=clearPlayer;
clearPlayer();
const pricing=priceEditor(form);
function syncButton(){
  const offer=f.offer.value,paid=offer==='paid',paused=f.buttonDisabled.checked;
  q('.action-toggle',form).hidden=offer==='soon';
  f.buttonDisabled.disabled=offer==='soon';
  q('#actionLabel',form).textContent=paid?'Disable Buy Now button':'Disable Download button';
  q('#actionHint',form).textContent=paid
    ?'Keep the app and price visible while pausing email orders.'
    :'Keep the app visible while pausing downloads. You can keep the link for later.';
  f.download.required=!paused;
  q('#linkOptional',form).hidden=!paused;
}
f.buttonDisabled.onchange=syncButton;
const sync=()=>{
for(const mode of ['paid','free','foss']){
const area=q('#'+mode,form);area.hidden=f.offer.value!==mode && !(mode==='free' && f.offer.value==='foss');
area.querySelectorAll('input').forEach(input=>input.disabled=area.hidden);
}
syncButton();
pricing.syncMode();
};
function renderShots(){
q('#nshots').textContent=screenshots.length+' / 12';
q('#shotlist').innerHTML=screenshots.map((s,i)=>`<div><img alt="Screenshot ${i+1}" src="${preview(s)}"><div>
<button type="button" aria-label="Move screenshot ${i+1} earlier" data-move="-1" data-i="${i}" ${i?'':'disabled'}>${g('ChevronLeft',17)}</button>
<button type="button" aria-label="Remove screenshot ${i+1}" data-move="0" data-i="${i}">${g('Trash2',15)}</button>
<button type="button" aria-label="Move screenshot ${i+1} later" data-move="1" data-i="${i}" ${i<screenshots.length-1?'':'disabled'}>${g('ChevronRight',17)}</button></div></div>`).join('');
}
sync();renderShots();
f.offer.forEach(input=>input.onchange=sync);
q('#shotlist').onclick=ev=>{
const b=ev.target.closest('[data-move]');if(!b||submit.disabled)return;
const i=+b.dataset.i,j=+b.dataset.move;
if(j)screenshots.splice(i+j,0,screenshots.splice(i,1)[0]);else screenshots.splice(i,1);
err.textContent='';renderShots();
};
async function upload(input,logo){
const files=Array.from(input.files);input.value='';err.textContent='';
if(!files.length)return;
if(!logo && files.length+screenshots.length>12){err.textContent='You can add up to 12 screenshots per app.';return}
f.iconFile.disabled=f.shots.disabled=submit.disabled=true;
try{
for(const file of files){
const [path,blob]=await _0x2ac(file,logo);
if(!form.isConnected)return;
pending.set(path,blob);urls.set(path,URL.createObjectURL(blob));
if(logo){icon=path;q('#iconPreview').src=preview(path)}else{screenshots.push(path);renderShots()}
}
}catch(error){err.textContent=error.message}
finally{f.iconFile.disabled=f.shots.disabled=submit.disabled=false}
}
f.iconFile.onchange=()=>upload(f.iconFile,true);f.shots.onchange=()=>upload(f.shots,false);
if(orig)q('[data-remove]').onclick=async()=>{
if(!confirm('Remove '+orig.name+' from your draft?'))return;
_0x1b0=_0x1b0.filter(a=>a.id!==id);await _0x27b('Removed '+orig.name,true);
};
form.onsubmit=async ev=>{
ev.preventDefault();if(submit.disabled)return;
const val=k=>f[k].value.trim();
const entry={id:orig?.id||'app-'+_0x1cc(),name:val('appName'),category:val('category'),status:val('offer'),description:val('description'),features:val('features').split(/\r?\n/).map(s=>s.trim()).filter(Boolean),icon,screenshots,video:urlForMovie()};
if(!entry.name||!entry.category||!entry.description||!entry.features.length){err.textContent='Enter the app name, category, description and features.';return}
const disclaimer=val('disclaimer');
if(disclaimer)entry.disclaimer=disclaimer;
if(entry.status!=='soon' && f.buttonDisabled.checked)entry.buttonDisabled=true;
if(entry.status==='foss'){
entry.publisher=val('publisher');entry.support=clean(val('support'));entry.project=clean(val('project'));
if(!entry.publisher||!entry.support||(val('project')&&!entry.project)){err.textContent='Enter a developer name and valid HTTPS links.';return}
}
if(entry.status==='free'||entry.status==='foss'){
const link=val('download');
if(link||!entry.buttonDisabled){
  entry.download=clean(link);
  if(!entry.download){err.textContent='Enter an HTTPS download URL.';return}
}
}
if(entry.status==='paid'){
  if(!pricing.calculate()){
    err.textContent='Check your price and exchange rate, or choose Manual to enter both prices.';
    q('#paid',form).scrollIntoView({block:'nearest'});
    return;
  }
  entry.php=Number(val('php'));entry.usd=Number(val('usd'));
}
if(entry.video&&!video(entry.video)){err.textContent='Use a YouTube, Google Drive, Streamtape, MP4 or WebM HTTPS URL.';return}
if(f.sample?.checked)entry.sample=true;
submit.disabled=true;
for(const [k,v] of pending)_0x1e8.set(k,v);
_0x1b0=orig?_0x1b0.map(a=>a.id===id?entry:a):[entry,..._0x1b0];
await _0x27b((orig?'Edited ':'Added ')+entry.name+' ('+entry.status+')',!orig);
};
}
const _0x2ba={howto:'How to buy?',privacy:'Privacy Policy',refund:'Return / Refund Policy'};
function _0x2c1(){
pop('Edit pages',`<div class="adminform editmain">${Object.entries(_0x2ba).map(([id,label])=>
`<button class="saveoption" data-guide="${id}">${g('Pencil',19)}<span><b>${label}</b><small>${esc(_0x1a2[id].title)}</small></span></button>`).join('')}</div>`);
}
function _0x2c8(id){
const data=_0x1a2[id];
const row=([h='',p=''])=>`<div class="guide-row">
<button type="button" class="square danger" data-drop aria-label="Remove block" title="Remove block">${g('Trash2',18)}</button>
<label>Heading<input required name="heading" value="${esc(h)}"></label>
<label>Text<textarea required rows="3" name="body">${esc(p)}</textarea></label>
</div>`;
const group=(key,label)=>`<section><div class="shotline"><strong>${label}</strong><button type="button" class="secondary" data-append="${key}">${g('Plus',16)} Add</button></div>
<div id="${key}">${data[key].map(row).join('')}</div></section>`;
pop('Edit '+_0x2ba[id],`<form id="guideForm" class="adminform">
<div class="editmain">
<small>Use {sales}, {support} or {refund} to insert an email link. {email} still works. Each line of a multi-line section becomes a bullet.</small>
<label>Badge<input name="badge" value="${esc(data.badge)}"></label>
<label>Page title<input name="titleText" required value="${esc(data.title)}"></label>
<label>Introduction<textarea name="lead" rows="3" required>${esc(data.lead)}</textarea></label>
${group('cards','Highlight cards')}${group('sections','Sections')}
<label>Notice heading<input name="noticeHead" value="${esc(data.notice[0])}"></label>
<label>Notice text<textarea name="noticeBody" rows="3">${esc(data.notice[1])}</textarea></label>
</div>
<div class="formtail"><div class="bottomrow"><button type="button" class="secondary cancel" data-act="close">Cancel</button>
<button type="submit" class="primary">Save draft</button></div></div>
</form>`,'editing');
const form=q('#guideForm');
form.onclick=e=>{
const button=e.target.closest('button');
if(button?.hasAttribute('data-drop'))button.closest('.guide-row').remove();
if(button?.dataset.append){
const list=q('#'+button.dataset.append,form);
list.insertAdjacentHTML('beforeend',row([]));q('input',list.lastElementChild).focus();
}
};
form.onsubmit=async ev=>{
ev.preventDefault();
const val=k=>form.elements[k].value.trim();
const read=key=>Array.from(form.querySelectorAll('#'+key+' .guide-row'),r=>[q('input',r).value.trim(),q('textarea',r).value.trim()]);
_0x1a2={..._0x1a2,[id]:{badge:val('badge'),title:val('titleText'),lead:val('lead'),cards:read('cards'),sections:read('sections'),notice:[val('noticeHead'),val('noticeBody')]}};
q('button[type=submit]',form).disabled=true;
await _0x27b('Edited '+_0x2ba[id]);location.hash=id;window.scrollTo(0,0);
};
}
function _0x2cf(withLog=true){
_0x243();
const files=new Map(_0x1e8);
if(withLog)files.set('logs/editor-'+new Date().toISOString().replace(/[^0-9]/g,'')+'.txt',new Blob([_0x220()],{type:'text/plain'}));
files.set('data/catalog.js',new Blob([io.catalog(_0x1a9())],{type:'text/javascript'}));
return files;
}
function _0x2d6(){
pop('Editor activity',`<div class="adminform editmain">
<p>This browser’s last 250 editor events. No passwords, email addresses or customer activity are logged. Local update ZIPs and folder saves include a copy in logs. GitHub pushes leave this activity on your device.</p>
<pre>${esc([..._0x1fd].reverse().join('\n'))}</pre>
<button class="secondary" data-admincmd="log">${g('Download',17)} Download log</button>
<hr>
<button class="secondary" data-admincmd="reset">${g('RotateCcw',17)} Reset draft to current catalog</button>
${_0x1b0.some(a=>a.sample)?'<button class="secondary danger" data-admincmd="examples">Remove all sample listings from draft</button>':''}
</div>`);
}
function _0x2dd(){
try{return JSON.parse(localStorage.getItem(_0x1b7))||{}}catch{return {}}
}
function _0x2e4(){
const dest=_0x2dd();
return `<label>Repository<input name="repo" placeholder="owner/repository" value="${esc(dest.repo)}" required spellcheck="false"></label>
<div class="columns"><label>Branch<input name="branch" value="${esc(dest.branch||'main')}" required spellcheck="false"></label>
<label>Store folder<input name="folder" placeholder="Blank for root" value="${esc(dest.folder)}" spellcheck="false"></label></div>
<label>Repository access token<input name="token" type="password" autocomplete="off" spellcheck="false" required></label>`;
}
function _0x2eb(form){
const f=form.elements;
const auth={repo:f.repo.value.trim(),branch:f.branch.value.trim(),folder:f.folder.value.trim().replace(/^\/+|\/+$/g,''),token:f.token.value.trim()};
f.token.value='';
return auth;
}
function _0x2f2({repo,branch,folder}){
try{localStorage.setItem(_0x1b7,JSON.stringify({repo,branch,folder}))}catch{}
}
const _0x2f9=(label,list,open=false)=>list.length?`<details class="pathlist" ${open?'open':''}><summary>${label} (${list.length})</summary>
<ul>${list.map(p=>`<li>${esc(p)}</li>`).join('')}</ul></details>`:'';
function _0x300(){
pop('Update site from ZIP',`<div class="adminform editmain zip-tool">
<p>Choose a trusted Media-Xource code patch. You’ll see the changes before anything is published.</p>
<label class="drop-code">${g('FileArchive',32)}<span>Choose a ZIP or drop it here</span>
<small>HTML, CSS and JavaScript · Up to 32 MB</small>
<input type="file" id="patchFile" aria-label="Choose site ZIP" accept=".zip,application/zip"></label>
<div class="zip-summary" hidden></div>
<div class="protected">${g('ShieldCheck',20)}<span>Catalog, guides, images, logs and domain settings stay in place. Missing files are never deleted.</span></div>
<form id="repository" autocomplete="off" hidden>
${_0x2e4()}
<small>Used for this update only. The code ZIP stays in this browser.</small>
<button class="primary" type="submit">${g('FileCode2',18)} Review GitHub changes</button>
</form>
<p class="progress" role="status"></p><p class="err" role="alert"></p>
</div>`,'exporting');
const panel=q('.zip-tool',dialog),field=q('#patchFile',panel),zone=q('.drop-code',panel),info=q('.zip-summary',panel),form=q('form',panel);
const error=q('.err',panel),progress=msg=>q('.progress',panel).textContent=msg;
let patch=null,fileName='';
const lock=busy=>{
_0x212=busy;
dialog.querySelectorAll('input,button').forEach(el=>el.disabled=busy);
};
async function load(file){
if(!file||_0x212)return;
patch=null;fileName=file.name;form.hidden=info.hidden=true;error.textContent='';
form.elements.token.value='';info.replaceChildren();field.value='';
lock(true);progress('Inspecting ZIP…');
try{
patch=await window.MX_PATCH.read(file);
info.innerHTML=`<strong>${esc(fileName)}</strong>${_0x2f9('Code files',[...patch.files.keys()])}${_0x2f9('Skipped',patch.skipped)}`;
info.hidden=form.hidden=false;
}catch(e){error.textContent=e.message}
finally{progress('');lock(false)}
}
field.onchange=()=>load(field.files[0]);
zone.ondragover=e=>{e.preventDefault();zone.classList.add('over')};
zone.ondragleave=()=>zone.classList.remove('over');
zone.ondrop=e=>{
e.preventDefault();zone.classList.remove('over');
if(_0x212)return;
if(e.dataTransfer.files.length!==1){error.textContent='Choose one ZIP at a time.';return}
load(e.dataTransfer.files[0]);
};
form.onsubmit=async ev=>{
ev.preventDefault();if(!patch||_0x212)return;
const auth=_0x2eb(form);
error.textContent='';lock(true);
try{
const review=await io.reviewCode(auth,patch.files,progress);
const count=review.added.length+review.replaced.length;
const destination=auth.repo+(auth.folder?'/'+auth.folder:'')+' · '+auth.branch;
const changes=_0x2f9('Replace',review.replaced,true)+_0x2f9('Add',review.added,true)+_0x2f9('Unchanged',review.same)+_0x2f9('Skipped',patch.skipped);
panel.innerHTML=`<div class="zip-heading"><strong>${count?'Review before publishing':'Already up to date'}</strong>
<small>${esc(destination)} · ${esc(review.head.slice(0,8))}</small></div>
<div class="zip-summary"><strong>${esc(fileName)}</strong>${changes}</div>
<div class="protected">${g('ShieldCheck',20)}<span>${count?'Only the listed additions and replacements will be committed. Your current catalog draft will stay separate.':'No code changes are needed. No commit was created.'}</span></div>
<p class="progress" role="status"></p><p class="err" role="alert"></p>
<div class="bottomrow"><button type="button" class="secondary cancel" data-act="close">${count?'Cancel':'Close'}</button>
${count?`<button type="button" id="publishPatch" class="primary">${g('CloudUpload',18)} Publish ${count} file${count===1?'':'s'}</button>`:''}</div>`;
dialog.scrollTop=0;
if(!count)return;
q('#publishPatch',panel).onclick=async ()=>{
if(_0x212)return;
lock(true);
try{
const sha=await review.publish(progress);
_0x2f2(auth);_0x219('Site code updated in commit '+sha+' ('+count+' files)');
panel.innerHTML=`<div class="zip-done">${g('CircleCheck',42)}<h3>Site code pushed to GitHub</h3>
<a class="link" href="https://github.com/${esc(auth.repo)}/commit/${esc(sha)}" target="_blank" rel="noopener noreferrer">View commit ${esc(sha)}</a>
<p>Wait for GitHub Pages to finish deploying, then refresh the site and the editor. Save any pending catalog draft before reloading.</p></div>
<button type="button" class="primary" data-act="close">Done</button>`;
dialog.scrollTop=0;
}catch(e){
progress('');_0x219('Site code update did not complete');
q('.err',panel).textContent=e.message;
q('#publishPatch',panel).hidden=true;
q('.cancel',panel).textContent='Close';
}finally{lock(false)}
};
}catch(e){progress('');error.textContent=e.message}
finally{lock(false)}
};
}
function backupWindow(){
  pop('Download whole site as ZIP',`<form id="backupForm" autocomplete="off" class="adminform editmain">
  <fieldset><legend>Source</legend>
    <div class="radio backup-source">
      <label><input type="radio" name="source" value="github" checked><span>GitHub</span></label>
      <label><input type="radio" name="source" value="local"><span>Local folder</span></label>
    </div>
  </fieldset>
  <fieldset class="backup-git">
    <small>Back up every file in the selected store folder at the latest commit. A blank folder includes the entire repository. A read-only Contents token is enough.</small>
    ${_0x2e4()}
  </fieldset>
  <div class="backup-local" hidden>
    <label class="drop-code">${g('FolderOpen',32)}<span>Choose your store folder</span>
    <small id="backupName">Include the site files, admin and assets.</small>
    <input type="file" name="directory" webkitdirectory multiple required disabled></label>
    <small>The folder stays on this device. All files except Git history are included.</small>
  </div>
  <div class="draft-option"><label class="samplecheck"><input name="includeDraft" type="checkbox">Include my current draft</label>
  <small>Replace the catalog in the ZIP with your draft and include its images. The source stays unchanged.</small></div>
  <p class="progress" role="status"></p><p class="err" role="alert"></p>
  <div class="bottomrow"><button class="secondary" type="button" id="cancelBackup" hidden>Cancel</button>
  <button class="primary" type="submit">${g('Download',18)} Download site ZIP</button></div>
  </form>`,'exporting');
  const form=q('#backupForm'),fields=form.elements,git=q('.backup-git',form),local=q('.backup-local',form);
  const error=q('.err',form),line=q('.progress',form),cancel=q('#cancelBackup',form);
  const progress=msg=>{
    const first=!line.textContent;
    line.textContent=msg;
    if(msg&&first)cancel.scrollIntoView({block:'nearest'});
  };
  const changeSource=()=>{
    const remote=fields.source.value==='github';
    git.disabled=git.hidden=!remote;
    local.hidden=fields.directory.disabled=remote;
    if(!remote)fields.token.value='';
    progress('');error.textContent='';
  };
  fields.source.forEach(input=>input.onchange=changeSource);
  fields.directory.onchange=()=>{
    const files=fields.directory.files;
    q('#backupName',form).textContent=files.length?files[0].webkitRelativePath.split('/')[0]+' · '+files.length+' files':'Choose your store folder';
  };
  form.onsubmit=async ev=>{
    ev.preventDefault();
    if(_0x212)return;
    const auth=fields.source.value==='github'?_0x2eb(form):null;
    const controller=new AbortController(),signal=controller.signal;
    const includeDraft=fields.includeDraft.checked,folderFiles=fields.directory.files;
    const controls=[...dialog.querySelectorAll('input,button')].filter(e=>!e.disabled&&e!==cancel);
    _0x212=true;
    controls.forEach(el=>el.disabled=true);
    cancel.hidden=false;cancel.onclick=()=>controller.abort();
    error.textContent='';
    try{
      const draft=includeDraft?_0x2cf(false):null;
      const {blob,count,revision}=await io.wholeSite({auth,folderFiles,draft,signal},progress);
      io.download(blob,'Media-Xource-Site-'+(revision||'local')+(includeDraft?'-draft':'')+'.zip');
      _0x219('Downloaded store backup ('+count+' files)');
      close();toast('Site ZIP ready · '+count+' files');
    }catch(errorInfo){
      progress('');
      if(signal.aborted)progress('Backup cancelled.');
      else error.textContent=errorInfo.message;
    }finally{
      controls.forEach(el=>el.disabled=false);
      cancel.hidden=true;_0x212=false;
    }
  };
}
function _0x307(push=false){
pop(push?'Push to GitHub':'Save changes',`<div class="adminform editmain">
<div class="saveinfo">${_0x1b0.length} apps · 3 store pages · Email settings · ${_0x1e8.size} draft images</div>
<div class="save-local" ${push?'hidden':''}><p>Drafts appear in this editor only. Apply your changes to the store with one of these options.</p>
${window.showDirectoryPicker?'<button class="saveoption" data-admincmd="folder">'+g('FolderOpen',24)+'<span><b>Save to store folder</b><small>Choose your Store folder to update its catalog, store pages and images.</small></span></button>':''}
<button class="saveoption" data-admincmd="zip">${g('FileArchive',24)}<span><b>Download update ZIP</b><small>Includes the catalog, email settings, store pages, uploaded images and log. Extract inside Store and replace matching files.</small></span></button>
<button class="saveoption" data-admincmd="backup">${g('Download',24)}<span><b>Download whole site as ZIP</b><small>Back up the storefront, admin, catalog and assets from GitHub or a local folder.</small></span></button>
</div><details ${push?'open':''}><summary>${g('CloudUpload',23)} Save to a GitHub repository</summary>
<form id="repository" autocomplete="off">
${_0x2e4()}
<small>Only new or changed files are sent. App details, prices, pages and email settings share one catalog file. The editor log stays local. Only the repository, branch and folder are remembered.</small>
<button class="primary" type="submit">${g('CloudUpload',18)} Push to GitHub</button>
</form>
</details>
<p class="err" role="alert"></p><p role="status" class="progress"></p>
</div>`,'exporting');
q('#repository').onsubmit=ev=>{
ev.preventDefault();const auth=_0x2eb(ev.target);
if(confirm('Publish only the changed catalog and new or updated images to '+auth.repo+'/'+auth.folder+' on branch '+auth.branch+'?'))_0x30e('repo',auth);
};
}
async function _0x30e(mode,auth){
if(_0x212)return;
const err=q('.err',dialog),line=q('.progress',dialog),progress=msg=>{
  const first=!line.textContent;
  line.textContent=msg;
  if(msg&&first)line.scrollIntoView({block:'nearest'});
};
const key=mode==='repo'?auth.repo+'@'+auth.branch+(auth.folder?'#'+auth.folder:''):'folder',versions=[window.MX_SITE,_0x1a9(),_0x1e1];
if(_0x204[key])versions.push(_0x204[key]);
err.textContent='';progress('Preparing update…');_0x212=true;
const buttons=dialog.querySelectorAll('button');buttons.forEach(b=>b.disabled=true);
try{
const root=mode==='folder'?await window.showDirectoryPicker({mode:'readwrite'}):null;
_0x219(mode==='repo'?'Repository update requested':mode==='folder'?'Folder update requested':'ZIP export requested');
const files=_0x2cf(mode!=='repo');let message;
if(mode==='zip'){
io.download(await io.archive(files),'Media-Xource-Update.zip');
message='Your update ZIP is ready.';
}else{
if(mode==='repo'){
const {sha,uploaded,reused,skipped}=await io.commit(auth,files,versions,progress);
_0x2f2(auth);
message=sha?'Uploaded '+uploaded+(reused?' · Reused '+reused:'')+' · Skipped '+skipped+' · Commit '+sha:
'Already up to date. No files uploaded and no commit created.';
}else{
await io.saveTo(root,files,versions);
message='Store folder updated. Refresh the storefront to see the changes.';
}
_0x204[key]=_0x1a9();await _0x235();
}
_0x219(message);close();toast(message);
}catch(error){
progress('');
if(error.name!=='AbortError'){
_0x219(error.code==='DIFFERENT_CATALOG'?'Different catalog detected. Update stopped before writing ('+mode+').':'Update did not complete ('+mode+')');
err.textContent=error.name==='NotFoundError'?'Select the Store folder that contains data/catalog.js.':error.message;
err.scrollIntoView({block:'nearest'});
}
}finally{_0x212=false;buttons.forEach(b=>b.disabled=false)}
}
dialog.addEventListener('cancel',ev=>{if(_0x212){ev.preventDefault();ev.stopImmediatePropagation()}},true);
dialog.addEventListener('click',ev=>{if(_0x212&&ev.target===dialog)ev.stopImmediatePropagation()},true);
document.addEventListener('click',async ev=>{
const b=ev.target.closest('button');
if(!b||!_0x20b||_0x212)return;
if(b.dataset.edit){_0x2b3(b.dataset.edit);return}
if(b.dataset.guide){_0x2c8(b.dataset.guide);return}
switch(b.dataset.admincmd){
case 'order':
if(_0x1b0.length<2){toast('Add at least two apps to rearrange them.');break}
window.MX_ORDER.open(_0x1b0,async ordered=>{
_0x1b0=ordered;
await _0x27b('Rearranged the app catalog',false,false,'App order saved to draft. Use Save changes or Push to GitHub to publish.');
});
break;
case 'email':_0x297();break;
case 'code':_0x300();break;
case 'backup':backupWindow();break;
case 'undo':
if(_0x258){
_0x1b0=_0x258.apps;_0x1e8=_0x258.files;
await _0x27b('Restored '+_0x266(_0x258.count)+' to the draft');
}
break;
case 'pages':_0x2c1();break;
case 'push':_0x307(true);break;
case 'add':_0x2b3();break;
case 'export':_0x307();break;
case 'zip':case 'folder':await _0x30e(b.dataset.admincmd);break;
case 'history':_0x2d6();break;
case 'log':io.download(new Blob([_0x220()],{type:'text/plain'}),'Media-Xource-Editor-Log.txt');break;
case 'logout':
_0x20b=false;
clearEditorSession();
_0x219('Signed out');
location.reload();break;
case 'reset':
if(confirm('Discard local edits and return to the catalog loaded when this page opened?')){
_0x1b0=_0x19b;_0x1a2=window.MX_SITE.pages;_0x1e1=window.MX_SITE;_0x204={};await _0x27b('Restored initial catalog',true);
}break;
case 'examples':
if(confirm('Remove all listings still marked as samples from your draft?')){
_0x1b0=_0x1b0.filter(a=>!a.sample);await _0x27b('Removed sample listings',true);
}break;
}
});
startEditor();
})();
