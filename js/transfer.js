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
async function _0x1b0(files,signal){
const local=[],central=[];
let position=0,length=0;
const now=new Date(), day=((now.getFullYear()-1980)<<9)|((now.getMonth()+1)<<5)|now.getDate(),time=(now.getHours()<<11)|(now.getMinutes()<<5)|(now.getSeconds()>>1);
if(files.size>=65535)throw Error('Too many files for one ZIP.');
for(const [path,blob] of files){
signal?.throwIfAborted();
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
function normalizedCatalog(existing){
const text=existing.trim().replace(/^window\.MX_CATALOG\s*=\s*/,'').replace(/;$/,'');
let json;
try {json=JSON.stringify(window.MX_NORMALIZE(JSON.parse(text)))}catch{}
return json;
}
function _0x1cc(existing,versions){
const json=normalizedCatalog(existing);
if(!json||!versions.some(v=>json===JSON.stringify(v)))throw Object.assign(Error('The destination has a different catalog. No files were replaced. Check the destination or reload the latest copy before editing.'),{code:'DIFFERENT_CATALOG'});
return json;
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
function _0x1e1({repo,branch,folder='',token},signal){
if(!/^[a-z0-9-]+\/[a-z0-9_.-]+$/i.test(repo)||repo.includes('..')||!/^[a-z0-9_-][a-z0-9._/-]*$/i.test(branch)||branch.includes('..')||branch.includes('//')||branch.endsWith('/'))throw Error('Check the repository and branch names.');
const parts=folder?folder.split('/'):[];
if(parts.some(part=>!part.trim()||part.startsWith('.')||/[. ]$/.test(part)||/[\\?#\x00-\x1f]/.test(part)))throw Error('Enter a relative store folder such as Store or leave it blank for the root.');
const prefix=folder?folder+'/':'';
const base='https://api.github.com/repos/'+repo+'/',ref=branch.split('/').map(encodeURIComponent).join('/');
const request=async(path,body,method=body?'POST':'GET',raw=false)=>{
signal?.throwIfAborted();
const active=new AbortController();
const cancel=()=>active.abort();
const timer=setTimeout(cancel,120000);
signal?.addEventListener('abort',cancel,{once:true});
try{
const response=await fetch(base+path,{method,signal:active.signal,cache:'no-store',credentials:'omit',redirect:'error',referrerPolicy:'no-referrer',
headers:{Accept:raw?'application/vnd.github.raw+json':'application/vnd.github+json',Authorization:'Bearer '+token,'Content-Type':'application/json'},body:body?JSON.stringify(body):undefined});
if(!response.ok){
const msg={401:'Check whether the token has expired.',403:'Check repository access, Contents permissions and GitHub limits.',404:'Check the repository, branch, folder and token access.',409:'The branch may have changed. Review the latest copy.',422:'Check branch rules and the latest commit before trying again.'};
throw Error('GitHub returned '+response.status+'. '+(msg[response.status]||'Verify the latest commit before retrying.'));
}
return await (raw?response.blob():response.json());
}catch(error){
  if(active.signal.aborted&&!signal?.aborted)
    throw Error(method==='GET'?'GitHub took too long to respond. Try again.':'GitHub took too long to respond. Check the latest commit before retrying.');
  throw error;
}finally{
  clearTimeout(timer);
  signal?.removeEventListener('abort',cancel);
}
};
const latest=async()=>(await request('git/ref/heads/'+ref)).object.sha;
return {prefix,ref,request,latest};
}
const objectIds=new WeakMap();
const hexId=id=>typeof id==='string' && /^[a-f0-9]{40}$/.test(id);
async function gitId(blob){
  const known=objectIds.get(blob);
  if(known)return known;
  if(!crypto.subtle)throw Error('Use HTTPS or open the local editor to compare files.');
  const bytes=await new Blob(['blob '+blob.size+'\0',blob]).arrayBuffer();
  const hash=await crypto.subtle.digest('SHA-1',bytes);
  const id=Array.from(new Uint8Array(hash),b=>b.toString(16).padStart(2,'0')).join('');
  objectIds.set(blob,id);
  return id;
}
// Draft images are immutable Blobs. Keep their Git IDs with the same IndexedDB
// snapshot so a later push never needs to read all the old image bytes again.
function imageIds(files){
  const ids=new Map();
  for(const [path,file] of files){
    const id=objectIds.get(file);
    if(id)ids.set(path,{id,size:file.size});
  }
  return ids;
}
function restoreIds(files,ids){
  if(!(ids instanceof Map))return;
  for(const [path,file] of files){
    const known=ids.get(path);
    if(known && known.size===file.size && hexId(known.id))objectIds.set(file,known.id);
  }
}
const regular=e=>e?.type==='blob' && ['100644','100755'].includes(e.mode);
const required=['index.html','admin/index.html','data/catalog.js','js/store.js','js/editor.js'];
function verifyStore(index){
  if(required.some(p=>!regular(index.get(p))))throw Error('Could not find the Media-Xource store. Check the repository and store folder. Leave the folder blank for the root.');
}
async function snapshot(connection,progress){
  const {latest,request,prefix}=connection;
  progress('Checking the store on GitHub…');
  const head=await latest();
  const baseTree=(await request('git/commits/'+head)).tree.sha;
  if(!hexId(head)||!hexId(baseTree))throw Error('GitHub returned an invalid revision.');
  async function readTree(sha,recursive){
    const result=await request('git/trees/'+sha+(recursive?'?recursive=1':''));
    if(result.truncated||!Array.isArray(result.tree))throw Error('GitHub returned an incomplete file list. No changes were made.');
    return result.tree;
  }
  // Traverse only the configured folder, even in a much larger repository.
  let root=baseTree;
  for(const part of prefix.split('/').filter(Boolean)){
    const dir=(await readTree(root,false)).find(e=>e.path===part);
    if(dir?.type!=='tree'||!hexId(dir.sha))throw Error('Store folder not found. Check the repository, branch and folder.');
    root=dir.sha;
  }
  const index=new Map((await readTree(root,true)).map(e=>[e.path,e]));
  verifyStore(index);
  return {head,baseTree,index};
}
async function readBlob(connection,entry){
  if(!regular(entry)||!hexId(entry.sha))throw Error('Invalid file in the selected store.');
  const file=await connection.request('git/blobs/'+entry.sha,null,'GET',true);
  if((entry.size!=null && file.size!==entry.size)||await gitId(file)!==entry.sha)
    throw Error('The GitHub copy of '+entry.path+' was incomplete. Retry the download.');
  return file;
}
function checkTarget(path,index){
  const old=index.get(path);
  if(old&&!regular(old))throw Error('Unexpected file type for '+path+'.');
  const parts=path.split('/');
  for(let i=1;i<parts.length;i++){
    const parent=index.get(parts.slice(0,i).join('/'));
    if(parent && parent.type!=='tree')throw Error('Unexpected folder type for '+path+'.');
  }
  return old;
}
async function publishGit(connection,snap,changed,progress,code){
  const {request,latest,ref,prefix}=connection,{index,head,baseTree}=snap;
  if(await latest()!==head)throw Error('The branch changed. Review the latest store and try again.');
  // Reuse objects in this tree, including the same upload under a new path.
  const available=new Set();
  for(const entry of index.values())if(regular(entry))available.add(entry.sha);
  const uploads=new Map(),tree=[];
  for(const [path,blob] of changed){
    const sha=await gitId(blob);
    if(!available.has(sha))uploads.set(sha,blob);
    tree.push({path:prefix+path,mode:index.get(path)?.mode||'100644',type:'blob',sha});
  }
  let sent=0;
  for(const [expected,blob] of uploads){
    progress('Uploading '+(sent+1)+' of '+uploads.size+' new or changed files…');
    const content=_0x1da(new Uint8Array(await blob.arrayBuffer()));
    const result=await request('git/blobs',{content,encoding:'base64'});
    if(result.sha!==expected)throw Error('Could not verify the uploaded file. The store was not updated.');
    sent++;
  }
  progress(code?'Publishing site code…':'Saving catalog changes…');
  const next=await request('git/trees',{base_tree:baseTree,tree});
  const message=code?'Update Media-Xource site code from ZIP':'Update Media-Xource catalog and store assets';
  const commit=await request('git/commits',{message,tree:next.sha,parents:[head]});
  if(await latest()!==head)throw Error('The branch changed during upload. Nothing was published. Reload the latest store before retrying.');
  await request('git/refs/heads/'+ref,{sha:commit.sha,force:false},'PATCH');
  return {sha:commit.sha.slice(0,8),uploaded:sent,reused:tree.length-sent};
}
async function commitDraft(auth,files,versions,progress){
  if(!files.has(_0x1c5)||[...files.keys()].some(p=>p!==_0x1c5&&!/^assets\/(icons|screenshots)\/[a-f0-9]{18}\.(png|jpeg|webp)$/.test(p)))
    throw Error('Unexpected draft file. Check the catalog and images.');
  const connection=_0x1e1(auth),snap=await snapshot(connection,progress);
  const {index,head}=snap,changed=new Map();
  progress('Checking the catalog and image changes…');
  const catalog=files.get(_0x1c5),current=index.get(_0x1c5);
  if(current.sha!==await gitId(catalog)){
    // Match locally known versions first, avoiding a catalog download on normal pushes.
    let known=false;
    for(const version of [...new Set(versions)].reverse()){
      if(current.sha===await gitId(new Blob([_0x1be(version)]))){known=true;break}
    }
    let different=true;
    if(!known){
      const remote=await readBlob(connection,current);
      const normalized=_0x1cc(await remote.text(),versions);
      different=normalized!==normalizedCatalog(await catalog.text());
    }
    if(different)changed.set(_0x1c5,catalog);
  }
  for(const [path,file] of files){
    if(path===_0x1c5)continue;
    if(checkTarget(path,index)?.sha!==await gitId(file))changed.set(path,file);
  }
  const skipped=files.size-changed.size;
  if(!changed.size){
    if(await connection.latest()!==head)throw Error('The branch changed during the comparison. Try again.');
    return {sha:null,uploaded:0,reused:0,skipped};
  }
  return {...await publishGit(connection,snap,changed,progress,false),skipped};
}
async function reviewCode(auth,files,progress){
  if(!files.size || [...files.keys()].some(key=>!window.MX_PATCH.allowed(key)))throw Error('The update includes an unsupported code path.');
  const connection=_0x1e1(auth),snap=await snapshot(connection,progress);
  const changed=new Map(),added=[],replaced=[],same=[];
  for(const [key,blob] of files){
    const old=checkTarget(key,snap.index);
    if(old?.sha===await gitId(blob)){same.push(key);continue}
    (old?replaced:added).push(key);
    changed.set(key,blob);
  }
  return {head:snap.head,added,replaced,same,async publish(onProgress){
    if(!changed.size)throw Error('These files are already up to date.');
    return (await publishGit(connection,snap,changed,onProgress,true)).sha;
  }};
}
// A backup contains the selected store tree at one immutable commit, or
// the selected local directory. The draft overlay only changes the ZIP.
function validateBackup(files){
  for(const path of required)if(!files.has(path))throw Error('Select the store folder containing the storefront, admin, data and js folders.');
  let bytes=22;
  const names=new Set();
  for(const [name,file] of files){
    const parts=name.split('/'),key=name.toLowerCase();
    if(parts.some(p=>!p||p==='.'||p==='..'||p.toLowerCase()==='.git'||/[\\:\x00-\x1f]/.test(p))||names.has(key)||_0x19b(name).length>65535)
      throw Error('Cannot safely package the path '+name+'. Check for duplicate or unsupported filenames.');
    names.add(key);
    bytes+=file.size+76+2*_0x19b(name).length;
  }
  if(!Number.isSafeInteger(bytes)||bytes>=0xffffffff||files.size>=65535)throw Error('This store is too large for a standard ZIP. Download the repository directly instead.');
}
async function wholeSite({auth,folderFiles,draft,signal},progress){
  const files=new Map(),pending=new Map();
  let revision='';
  if(auth){
    const connection=_0x1e1(auth,signal);
    const {head,index}=await snapshot(connection,progress);
    revision=head.slice(0,8);
    for(const [path,entry] of index){
      if(entry.type==='tree')continue;
      if(!regular(entry))throw Error('Cannot back up a symbolic link or submodule at '+path+'. No ZIP was created.');
      if(draft?.has(path))continue;
      files.set(path,entry);
      if(!pending.has(entry.sha))pending.set(entry.sha,[]);
      pending.get(entry.sha).push(entry);
    }
    for(const [path,blob] of draft||[])files.set(path,blob);
    validateBackup(files);
    const total=files.size;
    let done=draft?.size||0;
    for(const entries of pending.values()){
      signal.throwIfAborted();
      progress('Downloading file '+(done+1)+' of '+total+' · '+entries[0].path);
      const blob=await readBlob(connection,entries[0]);
      for(const entry of entries){files.set(entry.path,blob);done++}
    }
  }else{
    for(const file of folderFiles){
      const parts=file.webkitRelativePath.split('/').slice(1);
      if(parts.some(p=>p.toLowerCase()==='.git'))continue;
      const path=parts.join('/');
      if(files.has(path))throw Error('Duplicate file in selected folder.');
      files.set(path,file);
    }
    validateBackup(files);
    for(const [path,blob] of draft||[])files.set(path,blob);
  }
  validateBackup(files);
  signal.throwIfAborted();
  progress('Building a ZIP with '+files.size+' files…');
  const blob=await _0x1b0(files,signal);
  signal.throwIfAborted();
  return {blob,count:files.size,revision};
}
window.MX_IO={archive:_0x1b0,saveTo:_0x1d3,download:_0x1b7,commit:commitDraft,catalog:_0x1be,crc:_0x1a9,reviewCode,wholeSite,imageIds,restoreIds};
})();
