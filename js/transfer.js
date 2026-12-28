(() => {
'use strict';
const _0x19b=str=>new TextEncoder().encode(str);
const _0x1a2=Array.from({length:256},(_,n)=>{
for(let i=0;i<8;i++)n=(n&1)?(0xedb88320^(n>>>1)):(n>>>1);
return n>>>0;
});
function _0x1a9(bytes){
let crc=0xffffffff;
for(const byte of bytes)crc=(crc>>>8)^_0x1a2[(crc^byte)&255];
return (crc^0xffffffff)>>>0;
}
async function _0x1b0(files){
const local=[],central=[];
let position=0,length=0;
const now=new Date(), day=((now.getFullYear()-1980)<<9)|((now.getMonth()+1)<<5)|now.getDate(),time=(now.getHours()<<11)|(now.getMinutes()<<5)|(now.getSeconds()>>1);
if(files.size>=65535)throw Error('Too many files for one ZIP.');
for(const [path,blob] of files){
const name=_0x19b(path),bytes=new Uint8Array(await blob.arrayBuffer());
const header=new DataView(new ArrayBuffer(30)),dir=new DataView(new ArrayBuffer(46));
header.setUint32(0,0x04034b50,true);header.setUint16(4,20,true);header.setUint16(6,2048,true);
header.setUint16(10,time,true);header.setUint16(12,day,true);header.setUint32(14,_0x1a9(bytes),true);
header.setUint32(18,bytes.length,true);header.setUint32(22,bytes.length,true);header.setUint16(26,name.length,true);
dir.setUint32(0,0x02014b50,true);dir.setUint16(4,20,true);
new Uint8Array(dir.buffer,6,26).set(new Uint8Array(header.buffer,4,26));dir.setUint32(42,position,true);
local.push(header.buffer,name,blob);central.push(dir.buffer,name);
position+=30+name.length+bytes.length;length+=46+name.length;
if(position+length>=0xffffffff)throw Error('The ZIP is too large. Save to a folder instead.');
}
const end=new DataView(new ArrayBuffer(22));end.setUint32(0,0x06054b50,true);
end.setUint16(8,files.size,true);end.setUint16(10,files.size,true);
end.setUint32(12,length,true);end.setUint32(16,position,true);
return new Blob([...local,...central,end.buffer],{type:'application/zip'});
}
function _0x1b7(file,name) {
const a=document.createElement('a');a.href=URL.createObjectURL(file);a.download=name;
document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),60000);
}
const _0x1be=apps=>'window.MX_CATALOG = '+JSON.stringify(apps,null,2)+';\n';
const _0x1c5='data/catalog.js';
function _0x1cc(existing,versions){
const text=existing.trim().replace(/^window\.MX_CATALOG\s*=\s*/,'').replace(/;$/,'');
let json;
try {json=JSON.stringify(window.MX_NORMALIZE(JSON.parse(text)))}catch{}
if(!versions.some(v=>json===JSON.stringify(v)))throw Object.assign(Error('The destination has a different catalog. No files were replaced. Check the destination or reload the latest copy before editing.'),{code:'DIFFERENT_CATALOG'});
}
async function _0x1d3(root,files,versions) {
const folder=await root.getDirectoryHandle('data');
const file=await folder.getFileHandle('catalog.js');
_0x1cc(await (await file.getFile()).text(),versions);
for(const [path,blob] of files){
let dir=root;
const parts=path.split('/'),name=parts.pop();
for(const part of parts)dir=await dir.getDirectoryHandle(part,{create:true});
const out=await (await dir.getFileHandle(name,{create:true})).createWritable();
try{await out.write(blob);await out.close()}catch(err){try{await out.abort()}catch{}throw err}
}
}
function _0x1da(bytes){
let raw='';
for(let i=0;i<bytes.length;i+=24576)raw+=String.fromCharCode(...bytes.subarray(i,i+24576));
return btoa(raw);
}
function _0x1e1({repo,branch,folder='',token}){
if(!/^[a-z0-9-]+\/[a-z0-9_.-]+$/i.test(repo)||repo.includes('..')||!/^[a-z0-9_-][a-z0-9._/-]*$/i.test(branch)||branch.includes('..')||branch.includes('//')||branch.endsWith('/'))throw Error('Check the repository and branch names.');
const parts=folder?folder.split('/'):[];
if(parts.some(part=>!part.trim()||part.startsWith('.')||/[. ]$/.test(part)||/[\\?#\x00-\x1f]/.test(part)))throw Error('Enter a relative store folder such as Store or leave it blank for the root.');
const prefix=folder?folder+'/':'',encoded=parts.map(p=>encodeURIComponent(p)+'/').join('');
const base='https://api.github.com/repos/'+repo+'/',ref=branch.split('/').map(encodeURIComponent).join('/');
const request=async(path,body,method=body?'POST':'GET')=>{
const response=await fetch(base+path,{method,cache:'no-store',credentials:'omit',redirect:'error',referrerPolicy:'no-referrer',
headers:{Accept:'application/vnd.github+json',Authorization:'Bearer '+token,'Content-Type':'application/json'},body:body?JSON.stringify(body):undefined});
if(!response.ok){
const msg={401:'Check whether the token has expired.',403:'Check repository access, Contents permissions and GitHub limits.',404:'Check the repository, branch, folder and token access.',409:'The branch may have changed. Review the latest copy.',422:'Check branch rules and the latest commit before trying again.'};
throw Error('GitHub returned '+response.status+'. '+(msg[response.status]||'Verify the latest commit before retrying.'));
}
return response.json();
};
const latest=async()=>(await request('git/ref/heads/'+ref)).object.sha;
return {prefix,encoded,ref,request,latest};
}
async function _0x1e8(connection,files,head,baseTree,progress,code){
const {prefix,request,ref}=connection,tree=[];
for(const [path,blob] of files){
progress('Preparing file '+(tree.length+1)+' of '+files.size+'…');
const content=_0x1da(new Uint8Array(await blob.arrayBuffer()));
const {sha}=await request('git/blobs',{content,encoding:'base64'});
tree.push({path:prefix+path,mode:'100644',type:'blob',sha});
}
progress(code?'Publishing site code…':'Saving catalog changes…');
const next=await request('git/trees',{base_tree:baseTree,tree});
const message=code?'Update Media-Xource site code from ZIP':'Update Media-Xource catalog, store pages and images';
const result=await request('git/commits',{message,tree:next.sha,parents:[head]});
await request('git/refs/heads/'+ref,{sha:result.sha,force:false},'PATCH');
return result.sha.slice(0,8);
}
async function _0x1ef(auth,files,versions,progress){
const connection=_0x1e1(auth),{latest,request,encoded}=connection;
const head=await latest();
const current=await request('contents/'+encoded+_0x1c5+'?ref='+head);
if(current.encoding!=='base64')throw Error('Could not check the current catalog. Use ZIP export.');
_0x1cc(new TextDecoder().decode(Uint8Array.from(atob(current.content),c=>c.charCodeAt(0))),versions);
const original=await request('git/commits/'+head);
return _0x1e8(connection,files,head,original.tree.sha,progress,false);
}
async function _0x1f6(auth,files,progress){
if(!files.size || [...files.keys()].some(key=>!window.MX_PATCH.allowed(key)))throw Error('The update includes an unsupported code path.');
const connection=_0x1e1(auth),{request,prefix,latest}=connection;
progress('Checking the existing store on GitHub…');
const head=await latest();
const original=await request('git/commits/'+head),baseTree=original.tree.sha;
const remote=await request('git/trees/'+baseTree+'?recursive=1');
if(remote.truncated)throw Error('GitHub returned an incomplete file list. No update was made.');
const index=new Map(remote.tree.map(e=>[e.path,e]));
const regular=e=>e?.type==='blob'&&['100644','100755'].includes(e.mode);
if(['index.html','admin/index.html','data/catalog.js','js/store.js','js/editor.js'].some(p=>!regular(index.get(prefix+p))))throw Error('Could not find the existing Media-Xource store here. Verify the repository and store folder. Leave the folder blank for the root.');
const changed=new Map(),added=[],replaced=[],same=[];
for(const [key,blob] of files){
const target=prefix+key,old=index.get(target);
const segments=target.split('/');
for(let i=1;i<segments.length;i++){
const ancestor=index.get(segments.slice(0,i).join('/'));
if(ancestor && ancestor.type!=='tree')throw Error('Unexpected folder type for '+key+'.');
}
if(old){
if(!regular(old))throw Error('Unexpected file type for '+key+'.');
const content=await new Blob(['blob '+blob.size+'\0',blob]).arrayBuffer();
const id=Array.from(new Uint8Array(await crypto.subtle.digest('SHA-1',content)),b=>b.toString(16).padStart(2,'0')).join('');
if(id===old.sha){same.push(key);continue}
replaced.push(key);
}else added.push(key);
changed.set(key,blob);
}
return {head,added,replaced,same,async publish(onProgress){
if(!changed.size)throw Error('These files are already up to date.');
onProgress('Checking the branch again…');
if(await latest()!==head)throw Error('The branch changed since review. Close this window and review the ZIP again.');
return _0x1e8(connection,changed,head,baseTree,onProgress,true);
}};
}
window.MX_IO={archive:_0x1b0,saveTo:_0x1d3,download:_0x1b7,commit:_0x1ef,catalog:_0x1be,crc:_0x1a9,reviewCode:_0x1f6};
})();
