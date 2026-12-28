(() => {
  'use strict';

  // All operations use the complete catalog, including apps on other pages.
  // Only Save order hands a new, ordered array back to the draft editor.
  function open(apps, saveDraft) {
    const {pop,dialog,q,esc,g,asset,toast}=window.MX;
    const count=apps.length;
    const undo=[];
    let active=null, editing=null, drag=null, saving=false;
    pop('Rearrange apps',`
      <div class="order-top">
        <div class="order-find">
          ${g('Search',18)}
          <input type="search" placeholder="Find an app" aria-label="Find an app in the catalog" autocomplete="off">
          <span class="order-count" role="status"></span>
          <button type="button" data-find="-1" aria-label="Previous match" hidden>${g('ChevronUp',18)}</button>
          <button type="button" data-find="1" aria-label="Next match" hidden>${g('ChevronDown',18)}</button>
        </div>
        <p>Drag the handles, use the arrows or click a number to move an app to any position.</p>
      </div>
      <ol class="order-list" aria-label="Store display order"></ol>
      <div class="order-footer">
        <button type="button" class="order-undo" disabled>${g('RotateCcw',16)} Undo</button>
        <button type="button" class="secondary" data-act="close">Cancel</button>
        <button type="button" class="primary order-save" disabled>Save order</button>
      </div>
      <div class="order-live" aria-live="polite" aria-atomic="true"></div>`,'editing order-window');

    const list=q('.order-list',dialog), search=q('.order-find input',dialog);
    const counter=q('.order-count',dialog), live=q('.order-live',dialog);
    const back=q('.order-undo',dialog), apply=q('.order-save',dialog);
    const findButtons=[...dialog.querySelectorAll('[data-find]')];
    const rows=apps.map((app,index)=>{
      const li=document.createElement('li');
      li.className='order-item';
      const name=esc(app.name);
      li.innerHTML=`
        <button type="button" class="order-grip" aria-label="Reorder ${name} with arrow keys" title="Drag or use arrow keys" aria-keyshortcuts="ArrowUp ArrowDown Home End">${g('GripVertical',20)}</button>
        <button type="button" class="order-rank" title="Change position"></button>
        <img src="${esc(asset(app.icon))}" alt="" draggable="false" width="36" height="36" loading="lazy">
        <div class="order-name"><strong>${name}</strong><span>${esc(app.category)}</span></div>
        <button type="button" data-step="-1" title="Move up" aria-label="Move ${name} up">${g('ChevronUp',19)}</button>
        <button type="button" data-step="1" title="Move down" aria-label="Move ${name} down">${g('ChevronDown',19)}</button>`;
      list.appendChild(li);
      return {app,index,li,rank:q('.order-rank',li),grip:q('.order-grip',li),
        up:q('[data-step="-1"]',li),down:q('[data-step="1"]',li)};
    });

    function mark(row,center=false) {
      active?.li.classList.remove('current');
      active=row;
      if(!row)return;
      row.li.classList.add('current');
      row.li.scrollIntoView({block:center?'center':'nearest',behavior:'instant'});
    }

    function find(step=0,reveal=true) {
      const term=search.value.trim().toLowerCase();
      const hits=term?rows.filter(r=>r.app.name.toLowerCase().includes(term)):[];
      const current=hits.indexOf(active);
      let i=current<0?0:current;
      if(step&&hits.length)i=(i+step+hits.length)%hits.length;
      counter.textContent=!term?count+' apps':hits.length?(i+1)+' of '+hits.length:'No match';
      findButtons.forEach(b=>b.hidden=hits.length<2);
      if(reveal)mark(hits[i]||null,true);
    }

    function sync() {
      rows.forEach((row,i)=>{
        if(row.position!==i || row.rank.textContent!==String(i+1)){
          row.position=i;
          row.rank.textContent=i+1;
          row.rank.setAttribute('aria-label',`Change position of ${row.app.name}, currently ${i+1} of ${count}`);
        }
        row.up.disabled=i===0;
        row.down.disabled=i===count-1;
      });
      back.disabled=!undo.length||!!editing;
      apply.disabled=!!editing||rows.every((r,i)=>r.index===i);
      find(0,false);
    }

    function move(row,target,source=row.grip,remember=true) {
      const from=rows.indexOf(row);
      if(saving||from===target||target<0||target>=count||!Number.isInteger(target))return;
      if(remember)undo.push({row,from});
      rows.splice(from,1);
      rows.splice(target,0,row);
      list.insertBefore(row.li,rows[target+1]?.li||null);
      mark(row);
      sync();
      (source.disabled?row.grip:source).focus({preventScroll:true});
      live.textContent=`${row.app.name} moved to position ${target+1} of ${count}.`;
    }

    function endPosition(focus=true) {
      if(!editing)return;
      const {row,form}=editing;
      editing=null;
      form.remove();
      row.li.classList.remove('positioning');
      if(focus)row.rank.focus({preventScroll:true});
      sync();
    }

    function position(row) {
      endPosition(false);
      mark(row);
      const form=document.createElement('form');
      form.className='order-position';
      form.innerHTML=`<label><span>${esc(row.app.name)}</span>
        <input type="number" inputmode="numeric" min="1" max="${count}" step="1" required
          aria-label="New position for ${esc(row.app.name)}" value="${rows.indexOf(row)+1}"> / ${count}</label>
        <button type="submit" class="primary">Move</button>
        <button type="button" aria-label="Cancel move">${g('X',17)}</button>`;
      row.li.classList.add('positioning');
      row.li.append(form);
      editing={row,form};
      sync();
      const input=q('input',form);
      q('button[type=button]',form).onclick=()=>endPosition();
      form.onsubmit=e=>{
        e.preventDefault();
        const next=input.valueAsNumber-1;
        endPosition();
        move(row,next,row.rank);
      };
      input.focus({preventScroll:true});input.select();
    }

    // Preview the position of the row using CSS transforms. The real DOM order
    // changes once on release, so pointer capture also works for touch and pen.
    function drawDrag() {
      if(!drag)return;
      if(!dialog.open || !list.isConnected){endDrag(false);return}
      const d=drag, rect=list.getBoundingClientRect();
      const edge=Math.min(50,rect.height/4);
      const distance=d.y<rect.top+edge?d.y-rect.top-edge:d.y>rect.bottom-edge?d.y-rect.bottom+edge:0;
      if(distance)list.scrollTop+=Math.sign(distance)*Math.min(15,Math.ceil(Math.abs(distance)*.33));
      const delta=Math.max(-d.from*d.size,Math.min((count-1-d.from)*d.size,d.y-d.start+list.scrollTop-d.scroll));
      d.row.li.style.transform='translateY('+delta+'px)';
      const to=d.from+Math.round(delta/d.size);
      if(to!==d.to) {
        d.to=to;
        rows.forEach(({li},i)=>{
          if(i===d.from)return;
          const shift=i>d.from&&i<=to?-1:i<d.from&&i>=to?1:0;
          li.style.transform=shift?'translateY('+(shift*d.size)+'px)':'';
        });
        d.row.rank.textContent=to+1;
      }
      d.frame=requestAnimationFrame(drawDrag);
    }
    function endDrag(commit) {
      if(!drag)return;
      const d=drag;drag=null;
      cancelAnimationFrame(d.frame);
      if(d.row.grip.hasPointerCapture(d.id))d.row.grip.releasePointerCapture(d.id);
      list.classList.remove('moving');
      d.row.li.classList.remove('dragging');
      rows.forEach(r=>r.li.style.transform='');
      if(commit&&d.from!==d.to)move(d.row,d.to);
      else sync();
    }

    for(const row of rows) {
      row.rank.onclick=()=>position(row);
      for(const b of [row.up,row.down])b.onclick=()=>{
        endPosition(false);move(row,rows.indexOf(row)+Number(b.dataset.step),b);
      };
      row.grip.onclick=e=>{
        if(e.detail===0)position(row);
      };
      row.grip.onkeydown=e=>{
        const i=rows.indexOf(row);
        const targets={ArrowUp:i-1,ArrowDown:i+1,Home:0,End:count-1};
        if(!Object.hasOwn(targets,e.key)||drag)return;
        e.preventDefault();endPosition(false);move(row,targets[e.key]);
      };
      row.grip.onpointerdown=e=>{
        if(!e.isPrimary||e.button!==0||drag||saving)return;
        endPosition(false);
        const from=rows.indexOf(row);
        drag={id:e.pointerId,row,from,to:from,start:e.clientY,y:e.clientY,scroll:list.scrollTop,
          size:row.li.getBoundingClientRect().height,frame:0};
        row.grip.setPointerCapture(e.pointerId);
        row.grip.focus({preventScroll:true});
      };
      row.grip.onpointermove=e=>{
        if(!drag||drag.id!==e.pointerId)return;
        drag.y=e.clientY;
        if(!drag.frame&&Math.abs(drag.y-drag.start)>3){
          list.classList.add('moving');
          row.li.classList.add('dragging');
          drawDrag();
        }
      };
      row.grip.onpointerup=e=>{
        if(!drag||drag.id!==e.pointerId)return;
        if(drag.frame){
          cancelAnimationFrame(drag.frame);
          drag.y=e.clientY;drawDrag();
        }
        endDrag(true);
      };
      row.grip.onlostpointercapture=row.grip.onpointercancel=e=>{
        if(drag?.id===e.pointerId)endDrag(false);
      };
    }
    dialog.addEventListener('close',()=>endDrag(false),{once:true});
    list.onkeydown=e=>{
      if(e.key!=='Escape'||(!drag&&!editing))return;
      e.preventDefault();endDrag(false);endPosition();
    };
    search.oninput=()=>{endPosition(false);find()};
    search.onkeydown=e=>{
      if(e.key==='Enter'){e.preventDefault();find(e.shiftKey?-1:1)}
    };
    findButtons.forEach(b=>b.onclick=()=>{endPosition(false);find(Number(b.dataset.find))});
    back.onclick=()=>{
      const last=undo.pop();
      if(last)move(last.row,last.from,last.row.grip,false);
    };
    apply.onclick=async()=>{
      if(editing||drag||saving||apply.disabled)return;
      saving=true;apply.disabled=true;
      try{await saveDraft(rows.map(row=>row.app))}
      catch(error){saving=false;sync();toast(error.message)}
    };
    sync();
    if(!matchMedia('(pointer: coarse)').matches)search.focus({preventScroll:true});
  }

  window.MX_ORDER={open};
})();
