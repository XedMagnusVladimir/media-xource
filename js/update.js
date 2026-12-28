(() => {
'use strict';
const _0x19b=path=>
/^(?:[A-Za-z0-9_-][A-Za-z0-9_.-]*\.(?:html|css|m?js)|(?:admin|js|css|assets)\/(?:[A-Za-z0-9_-][A-Za-z0-9_.-]*\/)*[A-Za-z0-9_-][A-Za-z0-9_.-]*\.(?:html|css|m?js))$/.test(path) &&
!/^assets\/(?:icons|screenshots|previews|uploads)\//i.test(path) &&
!/^(?:catalog|guides|community)\.js$/i.test(path) &&
!path.includes('..') && !/[\r\n]/.test(path);
const _0x1a2=32*1024*1024;
function _0x1a9(condition,detail='The ZIP is damaged or incomplete. Choose a fresh copy.'){
if(!condition)throw Error(detail);
}
function _0x1b0(bytes){
const view=new DataView(bytes.buffer,bytes.byteOffset,bytes.length);
const u16=p=>view.getUint16(p,true),u32=p=>view.getUint32(p,true);
const decode=(start,n)=>new TextDecoder('utf-8',{fatal:true}).decode(bytes.subarray(start,start+n));
let end=bytes.length-22;
while(end>=Math.max(0,bytes.length-65557) && (u32(end)!==0x06054b50 || end+22+u16(end+20)!==bytes.length))end--;
_0x1a9(end>=Math.max(0,bytes.length-65557),'Choose a regular ZIP file. RAR, 7z and split archives are not supported.');
const count=u16(end+10);
_0x1a9(!u16(end+4)&&!u16(end+6)&&u16(end+8)===count&&count<=1500,'Use a single ZIP with up to 1,500 entries.');
let p=u32(end+16);
_0x1a9(p+u32(end+12)===end);
const entries=[],paths=new Set();
for(let i=0;i<count;i++){
_0x1a9(p+46<=end&&u32(p)===0x02014b50);
const flags=u16(p+8),method=u16(p+10),crc=u32(p+16),packed=u32(p+20),size=u32(p+24);
const len=u16(p+28),extra=u16(p+30),comment=u16(p+32),offset=u32(p+42);
_0x1a9(p+46+len+extra+comment<=end && !u16(p+34));
_0x1a9(!(flags&0x41),'Remove password protection from the ZIP first.');
_0x1a9((u32(p+38)>>>28)!==10,'ZIP files containing symbolic links cannot be used.');
const path=decode(p+46,len).replaceAll('\\','/');
_0x1a9(path.length>0 && path.length<=350 && !/[:\x00-\x1f\x7f]/.test(path) &&
path.replace(/\/$/,'').split('/').every(part=>part && !/^\.{1,2}$/.test(part) && !/[ .]$/.test(part)),
'Unsafe or invalid path in ZIP. No files were uploaded.');
_0x1a9(!paths.has(path.toLowerCase()),'Duplicate ZIP path. Include each file once.');
paths.add(path.toLowerCase());
_0x1a9(offset+30<=u32(end+16)&&u32(offset)===0x04034b50 && u16(offset+8)===method&&u16(offset+6)===flags);
const start=offset+30+u16(offset+26)+u16(offset+28);
_0x1a9(start+packed<=u32(end+16)&&decode(offset+30,u16(offset+26)).replaceAll('\\','/')===path);
if(!path.endsWith('/')&&!path.startsWith('__MACOSX/')&&!path.split('/').some(s=>s.startsWith('.'))){
entries.push({path,size,method,crc,body:bytes.subarray(start,start+packed)});
}
p+=46+len+extra+comment;
}
_0x1a9(p===end);
return entries;
}
async function _0x1b7(item){
const {size,method,body,crc}=item;
_0x1a9(method===0||method===8,'Use a ZIP with standard Deflate or Store compression.');
let data=body;
if(method===8){
let decoder;
try{decoder=new DecompressionStream('deflate-raw')}catch{throw Error('Open this page in an up-to-date version of Chrome or Edge to read compressed ZIPs.')}
data=new Uint8Array(size);
const reader=new Blob([body]).stream().pipeThrough(decoder).getReader();
let used=0;
try{
while(true){
const {done,value}=await reader.read();if(done)break;
_0x1a9(used+value.length<=size);data.set(value,used);used+=value.length;
}
_0x1a9(used===size);
}catch{await reader.cancel().catch(()=>{});throw Error('Cannot unpack '+item.path+'. Check the ZIP and try again.')}
}
_0x1a9(data.length===size&&window.MX_IO.crc(data)===crc,'ZIP integrity check failed for '+item.path+'.');
_0x1a9(data.length>0 && !data.includes(0),'Empty or binary code file in ZIP: '+item.path);
try{new TextDecoder('utf-8',{fatal:true}).decode(data)}catch{throw Error('Code files must use UTF-8. Check '+item.path+'.')}
return new Blob([data]);
}
async function _0x1be(file){
_0x1a9(file?.size>0&&file.size<=_0x1a2,'Choose a ZIP of up to 32 MB.');
const entries=_0x1b0(new Uint8Array(await file.arrayBuffer()));
const paths=entries.map(e=>e.path);
let prefix='';
const wrapper=paths[0]?.split('/')[0]+'/';
if(!paths.some(_0x19b)&&paths.every(n=>n.startsWith(wrapper))&&!/^(data|admin|js|assets|css|logs|Readable-JS)\/$/i.test(wrapper))prefix=wrapper;
if(paths.some(n=>n.startsWith(prefix+'Store/')&&_0x19b(n.slice(prefix.length+6))))prefix+='Store/';
const files=new Map(),skipped=[];
let expanded=0;
for(const item of entries){
const name=item.path.slice(prefix.length);
if(!item.path.startsWith(prefix)||!_0x19b(name)){skipped.push(item.path);continue}
_0x1a9(name.length<=250 && files.size<150,'Use an update with up to 150 short code paths.');
expanded+=item.size;
_0x1a9(expanded<=_0x1a2 && item.size<=8*1024*1024,'Use up to 8 MB per code file and 32 MB of uncompressed code.');
files.set(name,await _0x1b7(item));
}
_0x1a9(files.size,'No website code found. Select a site patch with HTML, CSS or JavaScript. A catalog export cannot update site code.');
return {files,skipped};
}
window.MX_PATCH={read:_0x1be,allowed:_0x19b};
})();
