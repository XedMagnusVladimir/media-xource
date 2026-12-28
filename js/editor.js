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
tx.objectStore('drafts').put({base:window.MX_SITE,baseline:_0x1e1,..._0x1a9(),files:_0x1e8,last:_0x204},_0x1be);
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
const _0x24a={
url(path){
if(!_0x1e8.has(path))return '';
if(!_0x1ef.has(path))_0x1ef.set(path,URL.createObjectURL(_0x1e8.get(path)));
return _0x1ef.get(path);
},
bar(){return `<div class="adminbar"><div class="wrap"><strong>${g('Settings',18)} Store editor</strong>
<span>${_0x1b0.length} apps · ${_0x1da(_0x1a9(),window.MX_SITE)?'Catalog':'Draft'}</span>
<div class="adminbuttons"><button data-admincmd="add">${g('Plus',17)} Add app</button><button data-admincmd="pages">${g('BookOpen',17)} Edit pages</button>
<button data-admincmd="export">${g('Save',17)} Save changes</button><button data-admincmd="push">${g('CloudUpload',18)} Push to GitHub</button>
<button data-admincmd="history" aria-label="Editor activity" title="Editor activity">${g('History',19)}</button>
<button data-admincmd="logout" aria-label="Sign out" title="Sign out">${g('LogOut',18)}</button></div></div></div>`},
editButton(a){return `<button class="editbutton" data-edit="${esc(a.id)}" aria-label="Edit ${esc(a.name)}" title="Edit ${esc(a.name)}">${g('Pencil',16)}</button>`}
};
function _0x251(){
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
let saved;
try{saved=await _0x22e()}catch{toast('Local storage unavailable. Export your work before closing.')}
if(saved && saved.schema!==2){
const normalize=window.MX_NORMALIZE;
saved={...saved,...normalize(saved.apps),base:normalize(saved.base),baseline:normalize(saved.baseline||saved.base),
last:Object.fromEntries(Object.entries(saved.last||{}).map(([key,s])=>[key,normalize(s)]))};
}
if(saved && _0x1da(saved.apps,_0x19b) && _0x1da(saved.pages,window.MX_SITE.pages)){
_0x1e8=saved.files;_0x204=saved.last||{};_0x1e1=saved.baseline||saved.base;_0x243();
}else if(saved){
const same=_0x1da(saved.base,window.MX_SITE)||Object.values(saved.last||{}).some(a=>_0x1da(a,window.MX_SITE));
if(!same)_0x219('Loaded catalog differs from last known copy. Draft review requested.');
if(same||confirm('The store catalog has changed. Restore your earlier browser draft? Cancel opens the current store catalog.')){
_0x1b0=saved.apps;_0x1a2=saved.pages;_0x1e8=saved.files;_0x204=saved.last||{};_0x1e1=saved.baseline||saved.base;_0x243();toast('Restored your local draft');
}else{await _0x235()}
}
document.body.classList.remove('locked');_0x20b=true;window.MX.start(_0x24a,_0x1b0,_0x1a2);
}catch(error){err.textContent=error.message}finally{submit.disabled=false}
};
}
async function _0x258(file,icon){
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
async function _0x25f(event,reset=false){
_0x243();_0x219(event);
const stored=await _0x235();window.MX.refresh(_0x1b0,reset,_0x1a2);
toast(stored?'Draft updated. Use Save changes to apply changes.':'Draft is in memory only. Use Save changes before closing.');
}
function _0x266(id){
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
<div class="columns" id="paid">
<label>Price in PHP (₱)<input name="php" inputmode="decimal" type="number" min="0.01" step="0.01" max="999999999" placeholder="499.00" value="${esc(php)}" required></label>
<label>Price in USD ($)<input name="usd" inputmode="decimal" type="number" min="0.01" step="0.01" max="999999999" placeholder="9.99" value="${esc(usd)}" required></label>
</div>
<label id="free">Download link<input name="download" type="url" placeholder="https://" value="${esc(download)}" required></label>
<div id="foss">
<label>Developer or project<input name="publisher" required value="${esc(orig?.publisher)}"></label>
<label>Developer support URL<input name="support" required type="url" placeholder="https://" value="${esc(orig?.support)}"></label>
<label>Project details URL <small>Optional</small><input name="project" type="url" placeholder="https://" value="${esc(orig?.project)}"></label>
<small>Includes a third-party notice. The media section stays hidden until you add a video or screenshot.</small>
</div>
<label>Description<textarea name="description" rows="4" required>${esc(description)}</textarea></label>
<label>Features <small>One feature per line</small><textarea name="features" rows="4" required>${esc(features.join('\n'))}</textarea></label>
<label>Video URL <small>Optional · The video comes first</small><input name="movie" type="url" placeholder="https://" value="${esc(movie)}"></label>
${localClip?'<label class="samplecheck"><input type="checkbox" name="keepClip" checked> Keep the sample clip if the video URL is blank</label>':''}
<p class="hint">YouTube, Google Drive and Streamtape open in a new tab. Direct MP4 and WebM links play inside the gallery.</p>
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
const sync=()=>{
for(const mode of ['paid','free','foss']){
const area=q('#'+mode,form);area.hidden=f.offer.value!==mode && !(mode==='free' && f.offer.value==='foss');
area.querySelectorAll('input').forEach(input=>input.disabled=area.hidden);
}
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
const [path,blob]=await _0x258(file,logo);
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
_0x1b0=_0x1b0.filter(a=>a.id!==id);await _0x25f('Removed '+orig.name,true);
};
form.onsubmit=async ev=>{
ev.preventDefault();if(submit.disabled)return;
const val=k=>f[k].value.trim();
const entry={id:orig?.id||'app-'+_0x1cc(),name:val('appName'),category:val('category'),status:val('offer'),description:val('description'),features:val('features').split(/\r?\n/).map(s=>s.trim()).filter(Boolean),icon,screenshots,video:val('movie')||(f.keepClip?.checked?localClip:'')};
if(!entry.name||!entry.category||!entry.description||!entry.features.length){err.textContent='Enter the app name, category, description and features.';return}
if(entry.status==='foss'){
entry.publisher=val('publisher');entry.support=clean(val('support'));entry.project=clean(val('project'));
if(!entry.publisher||!entry.support||(val('project')&&!entry.project)){err.textContent='Enter a developer name and valid HTTPS links.';return}
}
if(entry.status==='free'||entry.status==='foss'){
entry.download=clean(val('download'));if(!entry.download){err.textContent='Enter an HTTPS download URL.';return}
}
if(entry.status==='paid'){entry.php=Number(val('php'));entry.usd=Number(val('usd'))}
if(entry.video&&!video(entry.video)){err.textContent='Use a YouTube, Google Drive, Streamtape, MP4 or WebM HTTPS URL.';return}
if(f.sample?.checked)entry.sample=true;
submit.disabled=true;
for(const [k,v] of pending)_0x1e8.set(k,v);
_0x1b0=orig?_0x1b0.map(a=>a.id===id?entry:a):[entry,..._0x1b0];
await _0x25f((orig?'Edited ':'Added ')+entry.name+' ('+entry.status+')',!orig);
};
}
const _0x26d={howto:'How to buy?',privacy:'Privacy Policy',refund:'Return / Refund Policy'};
function _0x274(){
pop('Edit pages',`<div class="adminform editmain">${Object.entries(_0x26d).map(([id,label])=>
`<button class="saveoption" data-guide="${id}">${g('Pencil',19)}<span><b>${label}</b><small>${esc(_0x1a2[id].title)}</small></span></button>`).join('')}</div>`);
}
function _0x27b(id){
const data=_0x1a2[id];
const row=([h='',p=''])=>`<div class="guide-row">
<button type="button" class="square danger" data-drop aria-label="Remove block" title="Remove block">${g('Trash2',18)}</button>
<label>Heading<input required name="heading" value="${esc(h)}"></label>
<label>Text<textarea required rows="3" name="body">${esc(p)}</textarea></label>
</div>`;
const group=(key,label)=>`<section><div class="shotline"><strong>${label}</strong><button type="button" class="secondary" data-append="${key}">${g('Plus',16)} Add</button></div>
<div id="${key}">${data[key].map(row).join('')}</div></section>`;
pop('Edit '+_0x26d[id],`<form id="guideForm" class="adminform">
<div class="editmain">
<small>Use {email} for a contact link or {refund} for a refund request. Each line of a multi-line section becomes a bullet.</small>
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
await _0x25f('Edited '+_0x26d[id]);location.hash=id;window.scrollTo(0,0);
};
}
function _0x282(){
_0x243();
const files=new Map(_0x1e8);
files.set('logs/editor-'+new Date().toISOString().replace(/[^0-9]/g,'')+'.txt',new Blob([_0x220()],{type:'text/plain'}));
files.set('data/catalog.js',new Blob([io.catalog(_0x1a9())],{type:'text/javascript'}));
return files;
}
function _0x289(){
pop('Editor activity',`<div class="adminform editmain">
<p>This browser’s last 250 editor events. No passwords, email addresses or customer activity are logged. Each catalog export includes a copy in the logs folder.</p>
<pre>${esc([..._0x1fd].reverse().join('\n'))}</pre>
<button class="secondary" data-admincmd="log">${g('Download',17)} Download log</button>
<hr>
<button class="secondary" data-admincmd="reset">${g('RotateCcw',17)} Reset draft to current catalog</button>
${_0x1b0.some(a=>a.sample)?'<button class="secondary danger" data-admincmd="examples">Remove all sample listings from draft</button>':''}
</div>`);
}
function _0x290(push=false){
let dest={};
try{dest=JSON.parse(localStorage.getItem(_0x1b7))||{}}catch{}
pop(push?'Push to GitHub':'Save changes',`<div class="adminform editmain">
<div class="saveinfo">${_0x1b0.length} apps · 3 store pages · ${_0x1e8.size} uploaded images · Editor log</div>
<div class="save-local" ${push?'hidden':''}><p>Drafts appear in this editor only. Apply your changes to the store with one of these options.</p>
${window.showDirectoryPicker?'<button class="saveoption" data-admincmd="folder">'+g('FolderOpen',24)+'<span><b>Save to store folder</b><small>Choose your Store folder to update its catalog, store pages and images.</small></span></button>':''}
<button class="saveoption" data-admincmd="zip">${g('FileArchive',24)}<span><b>Download update ZIP</b><small>Includes the catalog, store pages, uploaded images and log. Extract inside Store and replace matching files.</small></span></button>
</div><details ${push?'open':''}><summary>${g('CloudUpload',23)} Save to a GitHub repository</summary>
<form id="repository" autocomplete="off">
<label>Repository<input name="repo" placeholder="owner/repository" value="${esc(dest.repo)}" required spellcheck="false"></label>
<div class="columns"><label>Branch<input name="branch" value="${esc(dest.branch||'main')}" required spellcheck="false"></label>
<label>Store folder<input name="folder" placeholder="Blank for root" value="${esc(dest.folder)}" spellcheck="false"></label></div>
<label>Repository access token<input name="token" type="password" autocomplete="off" spellcheck="false" required></label>
<small>Your token is used only for this push. The catalog, guides, images and log go to your existing store in one commit. Only the repository, branch and folder are remembered.</small>
<button class="primary" type="submit">${g('CloudUpload',18)} Push to GitHub</button>
</form>
</details>
<p class="err" role="alert"></p><p role="status" class="progress"></p>
</div>`,'exporting');
q('#repository').onsubmit=ev=>{
ev.preventDefault();const f=ev.target.elements;
const auth={repo:f.repo.value.trim(),branch:f.branch.value.trim(),folder:f.folder.value.trim().replace(/^\/+|\/+$/g,''),token:f.token.value.trim()};f.token.value='';
if(confirm('Push apps, guides, images and the editor log to '+auth.repo+'/'+auth.folder+' on branch '+auth.branch+'?'))_0x297('repo',auth);
};
}
async function _0x297(mode,auth){
if(_0x212)return;
const err=q('.err',dialog),line=q('.progress',dialog),progress=msg=>line.textContent=msg;
const key=mode==='repo'?auth.repo+'@'+auth.branch+(auth.folder?'#'+auth.folder:''):'folder',versions=[window.MX_SITE,_0x1a9(),_0x1e1];
if(_0x204[key])versions.push(_0x204[key]);
err.textContent='';progress('Preparing update…');_0x212=true;
const buttons=dialog.querySelectorAll('button');buttons.forEach(b=>b.disabled=true);
try{
const root=mode==='folder'?await window.showDirectoryPicker({mode:'readwrite'}):null;
_0x219(mode==='repo'?'Repository update requested':mode==='folder'?'Folder update requested':'ZIP export requested');
const files=_0x282();let message;
if(mode==='zip'){
io.download(await io.archive(files),'Media-Xource-Update.zip');
message='Your update ZIP is ready.';
}else{
if(mode==='repo'){
const sha=await io.commit(auth,files,versions,progress);
const {repo,branch,folder}=auth;
try{localStorage.setItem(_0x1b7,JSON.stringify({repo,branch,folder}))}catch{}
message='Changes saved in commit '+sha+'.';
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
}
}finally{_0x212=false;buttons.forEach(b=>b.disabled=false)}
}
dialog.addEventListener('cancel',ev=>{if(_0x212){ev.preventDefault();ev.stopImmediatePropagation()}},true);
dialog.addEventListener('click',ev=>{if(_0x212&&ev.target===dialog)ev.stopImmediatePropagation()},true);
document.addEventListener('click',async ev=>{
const b=ev.target.closest('button');
if(!b||!_0x20b||_0x212)return;
if(b.dataset.edit){_0x266(b.dataset.edit);return}
if(b.dataset.guide){_0x27b(b.dataset.guide);return}
switch(b.dataset.admincmd){
case 'pages':_0x274();break;
case 'push':_0x290(true);break;
case 'add':_0x266();break;
case 'export':_0x290();break;
case 'zip':case 'folder':await _0x297(b.dataset.admincmd);break;
case 'history':_0x289();break;
case 'log':io.download(new Blob([_0x220()],{type:'text/plain'}),'Media-Xource-Editor-Log.txt');break;
case 'logout':_0x219('Signed out');location.reload();break;
case 'reset':
if(confirm('Discard local edits and return to the catalog loaded when this page opened?')){
_0x1b0=_0x19b;_0x1a2=window.MX_SITE.pages;_0x1e1=window.MX_SITE;_0x204={};await _0x25f('Restored initial catalog',true);
}break;
case 'examples':
if(confirm('Remove all listings still marked as samples from your draft?')){
_0x1b0=_0x1b0.filter(a=>!a.sample);await _0x25f('Removed sample listings',true);
}break;
}
});
_0x251();
})();
