(() => {
'use strict';
const _0x19b = window.MX_COMMUNITY;
const _0x1a2 = {
"7-zip": {
"download": "https://www.7-zip.org/download.html",
"description": "Compress a folder, open an archive or split a large collection into smaller files. Choose the installer for your computer on the 7-Zip download page.",
"features": [
"Create ZIP and 7z archives",
"Extract many popular archive formats",
"Browse files before extracting them"
],
"icon": "assets/icons/7-zip.svg",
"category": "Utilities"
},
"flow": {
"download": "https://www.flowlauncher.com/",
"description": "Find files and open apps with a keyboard shortcut. Flow Launcher brings Windows search, quick calculations and web searches into one small window.",
"features": [
"Launch apps by name",
"Search local files",
"Extend search with plugins"
],
"icon": "assets/icons/flow.svg",
"category": "Productivity"
},
"obs": {
"download": "https://obsproject.com/download",
"description": "Record your desktop or stream a live production. Combine your display, camera and audio sources into scenes for different moments in your session.",
"features": [
"Switch between saved scenes",
"Mix audio from multiple inputs",
"Record video or stream live"
],
"icon": "assets/icons/obs.svg",
"category": "Photo & video"
},
"sharex": {
"download": "https://getsharex.com/downloads",
"description": "Capture a region of the screen, a window or an entire display. Mark up the result with text and shapes before saving your screenshot.",
"features": [
"Choose a screen region",
"Annotate screenshots",
"Customize capture shortcuts"
],
"icon": "assets/icons/sharex.svg",
"category": "Photo & video"
},
"office": {
"download": "https://www.libreoffice.org/download/",
"description": "Create documents, spreadsheets and presentations on your desktop with this open-source office suite.",
"features": [
"Write and format documents",
"Work with spreadsheet formulas",
"Build slide presentations"
],
"icon": "assets/icons/office.svg",
"category": "Productivity"
},
"audacity": {
"download": "https://www.audacityteam.org/download/",
"description": "Record and edit audio across multiple tracks. Cut out a mistake, change a level or export a finished mix.",
"features": [
"Record from a microphone",
"Trim and arrange audio tracks",
"Apply effects to selected audio"
],
"icon": "assets/icons/audacity.svg",
"category": "Music & audio"
}
};
function _0x1a9(value){
if(!Array.isArray(value)){
if(value?.schema===2 && Array.isArray(value.apps) && value.pages)return value;
throw Error('Unexpected store data format.');
}
const merged=[],ids=new Set(),names=new Set();
const add=app=>{merged.push(app);ids.add(app.id);names.add(app.name.trim().toLowerCase())};
for(const app of value){
const replacement=_0x19b.find(a=>a.id===app.id);
if(replacement && app.sample && app.status==='free' && replacement.name===app.name){
const updated={...replacement,screenshots:app.screenshots||[],video:app.video||''};
for(const [key,original] of Object.entries(_0x1a2[app.id]||{})){
if(app[key]!==undefined && JSON.stringify(app[key])!==JSON.stringify(original))updated[key]=app[key];
}
add(updated);
}else add(app);
}
for(const app of _0x19b)if(!ids.has(app.id)&&!names.has(app.name.toLowerCase()))add(app);
return {schema:2,apps:merged,pages:window.MX_GUIDES};
}
window.MX_NORMALIZE=_0x1a9;
window.MX_SITE=_0x1a9(window.MX_CATALOG);
})();
