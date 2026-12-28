(() => {
'use strict';
const _0x19b='xedmagnusvladimir@gmail.com';
const _0x1a2={
sales:_0x19b,support:_0x19b,
order:{method:'gmail',subject:'{name}',body:'Hi, I am interested to buy {name} for the stated price of {price} {currency}. You can contact me via FILL THIS WITH YOUR EMAIL.\n\nProduct: {name}\nPrice: {price} {currency}\nDescription: {description}\nImage: {image}'},
contact:{method:'gmail',subject:'Media-Xource store inquiry',body:''},
download:{method:'mailto',subject:'Issue with download link - {name}',body:'Hi, I have an issue with the download link for {name}.\n\nDetails: '},
refund:{method:'gmail',subject:'Refund request',body:'Software name: \nPurchase date: \nIssue: \n\nPlease attach a screenshot of the issue and payment confirmation.'}
};
const _0x1a9=['order','contact','download','refund'];
const _0x1b0=s=>typeof s==='string' && s.length<=254 && /^[^\s@,;<>:"\\]+@[a-z0-9-]+(?:\.[a-z0-9-]+)+$/i.test(s);
function _0x1b7(raw){
const initial={};
for(const key of ['sales','support'])initial[key]=_0x1b0(raw?.[key])?raw[key]:_0x19b;
for(const key of _0x1a9){
const item=raw?.[key],base=_0x1a2[key];
initial[key]={
method:['gmail','mailto'].includes(item?.method)?item.method:base.method,
subject:typeof item?.subject==='string' && item.subject.trim()?item.subject:base.subject,
body:typeof item?.body==='string'?item.body:base.body
};
}
return initial;
}
function _0x1be(raw,key,vars={}){
const settings=_0x1b7(raw),item=settings[key];
const to=key==='order'?settings.sales:settings.support;
const replace=text=>text.replace(/\{(name|price|currency|description|image|link)\}/g,(m,k)=>vars[k]??m);
const subject=replace(item.subject).replace(/[\r\n]+/g,' '),body=replace(item.body).replace(/\r\n?|\n/g,'\r\n');
const draft={to,subject,body,method:item.method};
return {...draft,href:draftURL(draft,item.method)};
}
function draftURL({to,subject,body},method){
return method==='mailto'?
'mailto:'+encodeURIComponent(to).replace('%40','@').replaceAll('%2B','+')+'?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(body):
'https://mail.google.com/mail/?'+new URLSearchParams({view:'cm',fs:'1',to,su:subject,body});
}
function _0x1c5(value){
if(value==='assets/previews/recordvector.mp4')return {kind:'direct',src:value};
if(!value)return null;
let url;
try{url=new URL(value)}catch{return null}
if(url.protocol!=='https:'||url.username||url.password)return null;
const {hostname:h,pathname:p,searchParams:q}=url;
const good=id=>id&&/^[\w-]{1,250}$/.test(id);
if(/^(?:(?:www|m|music)\.)?youtube(?:-nocookie)?\.com$/.test(h)||/^(?:www\.)?youtu\.be$/.test(h)){
const id=h.endsWith('youtu.be')?p.split('/')[1]:p==='/watch'?q.get('v'):p.match(/^\/(?:embed|shorts|live|v)\/([\w-]+)(?:\/|$)/)?.[1];
if(!good(id))return null;
const time=q.get('start')||q.get('t')||'',parts=time.match(/^(?:(\d+)h)?(?:(\d+)m)?(?:(\d+)s?)?$/);
const start=parts?Number(parts[1]||0)*3600+Number(parts[2]||0)*60+Number(parts[3]||0):0;
return {kind:'YouTube',src:'https://www.youtube-nocookie.com/embed/'+id+'?playsinline=1&autoplay=1&rel=0'+(start>0&&start<86400?'&start='+start:'')};
}
if(h==='drive.google.com'){
const id=p.match(/^\/file\/(?:u\/\d+\/)?d\/([\w-]+)(?:\/|$)/)?.[1]||q.get('id');
if(!good(id))return null;
const key=q.get('resourcekey');
return {kind:'Google Drive',src:'https://drive.google.com/file/d/'+id+'/preview'+(good(key)?'?resourcekey='+key:'')};
}
if(/^(?:www\.)?streamtape\.(com|to|net|co|cc|xyz|site)$/.test(h)){
const id=p.match(/^\/(?:v|e)\/([\w-]+)(?:\/|$)/i)?.[1];
if(!good(id))return null;
return {kind:'Streamtape',src:'https://streamtape.com/e/'+id+'/'};
}
return /\.(mp4|webm)$/i.test(p)?{kind:'direct',src:url.href}:null;
}
window.MX_LINKS={settings:_0x1b7,compose:_0x1be,draftURL,valid:_0x1b0,video:_0x1c5};
})();
