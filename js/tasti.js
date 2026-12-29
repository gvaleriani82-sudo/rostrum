/* ================================================================================================================
   PANEL-R6 #17 — KEYBOARD AND FOCUS, whole game (every layout; the styles are in css/r6-shell.css, block «#17»).
     1-9         choose the n-th option on screen: of the open pop-up; else of the area panel; else of the open decision
     Enter/Space activate the focused control; with nothing focused: advance (the bar's button, «Next» of the night, a pop-up's
                 single button), or put the focus on the first choice when a choice is due — never choose blind
     Esc         close the top-most thing that can be closed: menu, guide, a one-button pop-up, the area panel or a sheet on the
                 map, a reopened decision, a ministry or party page, the open tab/drawer; on a list screen, go back
     arrows/Tab  move the focus through the controls of the top-most layer only (left/right stay inside a tab row or a segment)
   THE TOP-MOST LAYER (tastiRadici): notice/credits > films > menu > guide > pop-up (#ov, the election night included) > game or
   screen. Every key looks for its target INSIDE that layer and Tab cannot leave it: nothing under a pop-up or under the night
   can be reached. A control that has the focus but lies under the layer is dropped before the key is read.
   FOCUS IS KEPT: render() rewrites whole sections, which threw the focus back to <body>. One observer notices it and puts the
   focus on the same control of the new markup (same handler, same position); if that control is gone, on the bar's button
   when it is enabled, else on the open decision's frame (not on an option). Clickable <div>s get tabindex and role=button.
   Nothing is stored and nothing in S is read except to close pages on Esc. `TASTI_ATTIVI=false` switches the whole file off.
   ================================================================================================================ */
const TASTI_ATTIVI=true;
const TASTI_SEL='button, a[href], input, select, textarea, summary, [tabindex]';
const TASTI_AVANTI=/^(avanzaNotte|chiudiTel|chiudiIntervista|chiudiContesto|hideMenu|hideHelp|chiudiAvviso|chiudiBilancio|chiudiLegislativa)\(/;
const TASTI_INDIETRO=/^(lampoIndietro|storiciIndietro|chiudiCreazione|chiudiStorici|tornaAiStorici)\(/;
let TASTI_MEM={};           // per layer kind: the last focused control {firma, i}
let TASTI_STRATO=null;      // the layer kind seen at the last check
let TASTI_PIANO=false;      // a check is scheduled for the next frame
let TASTI_CONTA={ ripresi:0, persi:0, sotto:0 };   // counters for the test probe
function tastiVis(e){ try{ return !!(e && e.isConnected && e.getClientRects().length) && !e.closest('[inert]'); }catch(_){ return false; } }
function tastiClic(e){ try{ if(typeof e.click==='function') e.click(); else e.dispatchEvent(new MouseEvent('click', { bubbles:true, cancelable:true, view:window })); }catch(_){} }   // an SVG shape has no click()
function tastiOc(e){ return (e && e.getAttribute && e.getAttribute('onclick')) || ''; }
function tastiRadici(){
  const $=function(id){ return document.getElementById(id); }, on=function(e){ return !!(e && e.classList.contains('on')); };
  const av=$('avviso'); if(av && tastiVis(av)) return { k:'avviso', r:[av] };
  const film=['intro','partenza','clip-porta'].map($).filter(tastiVis); if(film.length) return { k:'film', r:film };
  if(on($('menu'))) return { k:'menu', r:[$('menu-modal')] };
  if(on($('help'))) return { k:'help', r:[$('help-modal')] };
  if(on($('ov'))) return { k:'modal', r:[$('modal')] };
  const g=$('game'); if(g && g.style.display!=='none' && tastiVis(g)) return { k:'game', r:[g] };
  const w=document.querySelector('.wrap'), s=w ? Array.prototype.filter.call(w.children, function(e){ return e.id && e.id!=='game' && tastiVis(e); }) : [];
  return { k:'schermo', r:s.length ? s : (w ? [w] : [document.body]) };
}
function tastiDentro(C, e){ return !!e && C.r.some(function(r){ return r && r.contains(e); }); }
function tastiLista(C){
  const out=[];
  C.r.forEach(function(r){ if(!r) return; r.querySelectorAll(TASTI_SEL).forEach(function(e){
    if(e.disabled || e.getAttribute('tabindex')==='-1' || !tastiVis(e)) return;
    if(e.tagName==='INPUT' && e.type==='hidden') return;
    try{ const cs=getComputedStyle(e); if(cs.visibility==='hidden' || cs.pointerEvents==='none') return; }catch(_){}
    out.push(e); }); });
  return out;
}
function tastiFirma(e){
  if(!e || !e.getAttribute) return null;
  if(e.id) return '#'+e.id;
  const oc=tastiOc(e); if(oc) return 'c:'+oc;
  const sp=e.getAttribute('data-sp'); if(sp) return 'sp:'+sp;
  return e.tagName+'.'+(e.getAttribute('class')||'')+':'+(e.textContent||'').trim().slice(0,32);
}
function tastiDescr(C, e){ const f=tastiFirma(e); if(!f) return null; const tutti=tastiLista(C).filter(function(x){ return tastiFirma(x)===f; }); return { firma:f, i:Math.max(0, tutti.indexOf(e)) }; }
function tastiTrova(C, d){ if(!d) return null; const tutti=tastiLista(C).filter(function(x){ return tastiFirma(x)===d.firma; }); return tutti[d.i] || null; }
function tastiModo(su){ try{ document.documentElement.classList.toggle('tasti', !!su); }catch(_){} }
function tastiInModo(){ return document.documentElement.classList.contains('tasti'); }
function tastiFuoco(e, scorri){ if(!e) return false; try{ e.focus({ preventScroll:true }); if(scorri && e.scrollIntoView) e.scrollIntoView({ block:'nearest', inline:'nearest' }); return document.activeElement===e; }catch(_){ return false; } }
/* the options the digits choose, in the top layer */
function tastiOpzioni(C){
  const vive=function(list){ return Array.prototype.filter.call(list, function(b){ return !b.disabled && tastiVis(b); }); };
  if(C.k==='modal') return vive(C.r[0].querySelectorAll('.opt'));   // not in the menu or the guide: a digit must never hit «Abandon» or a save slot
  if(C.k!=='game') return [];
  const info=vive(document.querySelectorAll('#tavolo .tv-info .opt')); if(info.length) return info;
  const a=document.activeElement, mia=a && a.closest ? a.closest('.agbox > .ag') : null;
  if(mia){ const o=vive(mia.querySelectorAll('.opt')); if(o.length) return o; }
  const carte=document.querySelectorAll('#game .sec.on .agbox > .ag:not(.done):not(.sp-riga)');
  for(let i=0;i<carte.length;i++){ const o=vive(carte[i].querySelectorAll('.opt')); if(o.length) return o; }
  return [];
}
/* what Enter does with nothing focused: {fai:el} = click it, {fuoco:el} = only put the focus there */
function tastiPrimario(C){
  const bott=function(r){ return Array.prototype.filter.call(r.querySelectorAll('button'), function(b){ return !b.disabled && tastiVis(b); }); };
  if(C.k==='game'){
    const adv=document.getElementById('advbtn'); if(adv && !adv.disabled && tastiVis(adv)) return { fai:adv };
    const o=tastiOpzioni(C); return o.length ? { fuoco:o[0] } : {};
  }
  if(C.k==='modal' || C.k==='menu' || C.k==='help' || C.k==='avviso'){
    const B=bott(C.r[0]), av=B.filter(function(b){ return TASTI_AVANTI.test(tastiOc(b)) && !/^×$/.test((b.textContent||'').trim()); });
    if(av.length) return { fai:av[av.length-1] };
    if(B.length===1) return { fai:B[0] };
    const o=tastiOpzioni(C); return (o.length || B.length) ? { fuoco:o[0] || B[0] } : {};
  }
  if(C.k==='schermo'){ for(let i=0;i<C.r.length;i++){ const b=Array.prototype.filter.call(C.r[i].querySelectorAll('.btn'), function(x){ return !x.disabled && tastiVis(x); })[0]; if(b) return { fuoco:b }; } }
  return {};
}
function tastiEsc(C){
  if(C.k==='menu'){ if(typeof hideMenu==='function') hideMenu(); return true; }
  if(C.k==='help'){ if(typeof hideHelp==='function') hideHelp(); return true; }
  if(C.k==='modal'){ const B=Array.prototype.filter.call(C.r[0].querySelectorAll('button'), function(b){ return !b.disabled && tastiVis(b); }); if(B.length===1){ B[0].click(); return true; } return false; }
  if(C.k==='game'){
    const x=Array.prototype.filter.call(document.querySelectorAll('#tavolo .tv-chiudi'), tastiVis)[0]; if(x){ x.click(); return true; }
    if(typeof MAPSEL!=='undefined' && MAPSEL!=null && typeof selArea==='function'){ selArea(MAPSEL); return true; }
    if(typeof DESK_LETTA!=='undefined' && DESK_LETTA && typeof deskLeggiCarta==='function'){ deskLeggiCarta(DESK_LETTA); return true; }
    if(typeof S==='undefined' || !S) return false;
    if(S.ministeroAperto && typeof chiudiMinistero==='function'){ chiudiMinistero(); return true; }
    if(S.partitoAperto!=null && typeof chiudiPartito==='function'){ chiudiPartito(); return true; }
    if(S.mappaAperta && typeof chiudiMappa==='function'){ chiudiMappa(); return true; }
    const tv=(typeof tavoloAttivo==='function' && tavoloAttivo()), sp=(typeof deskSplus==='function' && deskSplus());
    if(tv && S.tab!=='tavolo' && !(sp && S.tab==='gov') && typeof setTab==='function'){
      delete TASTI_MEM.game; try{ if(document.activeElement && document.activeElement.blur) document.activeElement.blur(); }catch(_){}   // back to the board: Enter is «advance» again, not «reopen the tab»
      setTab('tavolo'); return true; }
    return false;
  }
  if(C.k==='schermo'){ for(let i=0;i<C.r.length;i++){ const b=Array.prototype.filter.call(C.r[i].querySelectorAll('button, [onclick]'), function(x){ return TASTI_INDIETRO.test(tastiOc(x)) && tastiVis(x); })[0]; if(b){ b.click(); return true; } } }
  return false;
}
function tastiGiu(e){
  if(!TASTI_ATTIVI || e.defaultPrevented || e.ctrlKey || e.metaKey || e.altKey || e.isComposing) return;
  const k=e.key; if(!k) return;
  const C=tastiRadici(); if(C.k==='film') return;
  let a=document.activeElement; if(a===document.body || a===document.documentElement) a=null;
  if(a && !tastiDentro(C, a)){ TASTI_CONTA.sotto++; try{ a.blur(); }catch(_){} a=null; }   // focus left under a pop-up: dropped before the key is read
  const tipo=a ? String(a.type||'').toLowerCase() : '';
  const campo=a && ((a.tagName==='INPUT' && !/^(button|checkbox|radio|range|file|submit|reset)$/.test(tipo)) || a.tagName==='TEXTAREA' || a.isContentEditable);
  if(campo && k!=='Escape' && k!=='Tab') return;
  if(a && a.tagName==='SELECT' && k!=='Escape' && k!=='Tab') return;
  if(a && a.tagName==='INPUT' && tipo==='range' && /^Arrow/.test(k)) return;
  if(k==='Tab' || k==='ArrowDown' || k==='ArrowUp' || k==='ArrowLeft' || k==='ArrowRight'){
    let L=tastiLista(C); if(!L.length){ if(k==='Tab') e.preventDefault(); return; }
    const indietro=(k==='Tab') ? e.shiftKey : (k==='ArrowUp' || k==='ArrowLeft');
    if((k==='ArrowLeft' || k==='ArrowRight') && a && a.parentNode && a.parentNode.matches && a.parentNode.matches('nav.tabs, .seg, .ag-voci')){ const G=L.filter(function(x){ return x.parentNode===a.parentNode; }); if(G.length>1) L=G; }
    let i=L.indexOf(a), n;
    if(i<0){ const p=(k==='Tab') ? null : tastiPrimario(C); n=indietro ? L[L.length-1] : ((p && (p.fuoco || p.fai)) || L[0]); if(L.indexOf(n)<0) n=L[0]; }
    else n=L[(i+(indietro ? L.length-1 : 1))%L.length];
    e.preventDefault(); tastiModo(true); tastiFuoco(n, true); return;
  }
  if(/^[1-9]$/.test(k) && !e.shiftKey){
    const O=tastiOpzioni(C), b=O[+k-1]; if(!O.length) return;
    e.preventDefault(); tastiModo(true); if(b){ tastiFuoco(b, true); b.click(); } return;
  }
  if(k==='Enter' || k===' ' || k==='Spacebar'){
    if(a){
      if(/^(BUTTON|SUMMARY|SELECT|TEXTAREA)$/.test(a.tagName) || (a.tagName==='A' && a.hasAttribute('href')) || a.tagName==='INPUT'){ tastiModo(true); return; }   // the browser activates it
      if(tastiOc(a) || a.getAttribute('data-sp') || a.getAttribute('role')==='button'){ e.preventDefault(); tastiModo(true); tastiClic(a); return; }
    }
    const p=tastiPrimario(C);
    if(p.fai){ e.preventDefault(); tastiModo(true); tastiFuoco(p.fai, true); p.fai.click(); return; }
    if(p.fuoco){ e.preventDefault(); tastiModo(true); tastiFuoco(p.fuoco, true); return; }
    if(k!=='Enter') e.preventDefault();   // Space with nothing to do must not scroll the page under a pop-up
    return;
  }
  if(k==='Escape'){ if(tastiEsc(C)){ e.preventDefault(); tastiModo(true); } return; }
}
/* clickable non-buttons become focusable buttons for the keyboard and for screen readers */
function tastiRendi(){
  try{ document.querySelectorAll('[onclick]:not([tabindex])').forEach(function(e){
    if(/^(BUTTON|A|INPUT|SELECT|TEXTAREA|SUMMARY|LABEL)$/i.test(e.tagName)) return;
    if(e.classList.contains('ov') || e.id==='voce-sott' || e.tagName==='svg' || e.tagName==='HTML' || e.tagName==='BODY') return;
    e.setAttribute('tabindex','0'); if(!e.hasAttribute('role')) e.setAttribute('role','button'); }); }catch(_){}
}
/* the small digit on each option the number keys choose (shown by the CSS only while the keyboard is in use) */
function tastiCifre(C){
  try{ const O=tastiOpzioni(C).slice(0,9);
    document.querySelectorAll('[data-tasto]').forEach(function(e){ if(O.indexOf(e)<0) e.removeAttribute('data-tasto'); });
    O.forEach(function(e, i){ const v=String(i+1); if(e.getAttribute('data-tasto')!==v) e.setAttribute('data-tasto', v); }); }catch(_){}
}
function tastiControlla(){
  TASTI_PIANO=false; if(!TASTI_ATTIVI) return;
  tastiRendi();
  const C=tastiRadici();
  if(C.k!==TASTI_STRATO){ if(C.k!=='game' && C.k!=='schermo') delete TASTI_MEM[C.k]; TASTI_STRATO=C.k; }   // a pop-up opens with no remembered control: Enter never lands on an old choice
  tastiCifre(C);
  if(C.k==='film') return;
  let a=document.activeElement; if(a===document.body || a===document.documentElement) a=null;
  if(a && tastiDentro(C, a) && tastiVis(a)) return;                       // the focus is where it should be
  if(a && !tastiDentro(C, a)){ TASTI_CONTA.sotto++; try{ a.blur(); }catch(_){} }
  const d=TASTI_MEM[C.k]; if(!d && !tastiInModo()) return;
  const stesso=tastiTrova(C, d);
  if(stesso){ if(tastiFuoco(stesso, tastiInModo())) TASTI_CONTA.ripresi++; return; }
  if(!d) return;
  /* the control is gone (a decision was taken, a pop-up changed): the bar's button if it is live, else the frame of what is open */
  delete TASTI_MEM[C.k]; TASTI_CONTA.persi++;
  let casa=null;
  if(C.k==='game'){ const adv=document.getElementById('advbtn'); if(adv && !adv.disabled && tastiVis(adv)) casa=adv; else casa=document.querySelector('#game .sec.on .agbox > .ag.sp-aperta') || document.querySelector('#game .sec.on .agbox > .ag:not(.done):not(.sp-riga)') || document.querySelector('#game > main'); }
  else if(C.k==='modal' || C.k==='menu' || C.k==='help'){ const p=tastiPrimario(C); casa=(p.fai && TASTI_AVANTI.test(tastiOc(p.fai))) ? p.fai : C.r[0]; }
  if(casa){ if(!casa.hasAttribute('tabindex') && !/^(BUTTON|A|INPUT)$/.test(casa.tagName)) casa.setAttribute('tabindex','-1'); tastiFuoco(casa, tastiInModo()); }
}
function tastiPianifica(){ if(TASTI_PIANO) return; TASTI_PIANO=true; (window.requestAnimationFrame || setTimeout)(tastiControlla, 16); }
try{
  if(TASTI_ATTIVI && typeof document!=='undefined' && document.addEventListener){
    document.addEventListener('keydown', tastiGiu, false);
    document.addEventListener('focusin', function(ev){ try{ const C=tastiRadici(), t=ev.target; if(!t || t===document.body) return;
      if(!tastiDentro(C, t)){ if(C.k!=='film'){ TASTI_CONTA.sotto++; t.blur(); } return; }
      if(t.getAttribute('tabindex')==='-1') return; const d=tastiDescr(C, t); if(d) TASTI_MEM[C.k]=d; }catch(_){} }, true);
    const viaModo=function(){ if(tastiInModo()) tastiModo(false); };
    document.addEventListener('pointerdown', viaModo, true);
    document.addEventListener('mousemove', function(ev){ if(Math.abs(ev.movementX)+Math.abs(ev.movementY)>2) viaModo(); }, true);
    if(typeof MutationObserver!=='undefined'){ new MutationObserver(tastiPianifica).observe(document.body, { childList:true, subtree:true, attributes:true, attributeFilter:['class','style','disabled','inert'] }); }
    tastiPianifica();
    /* one line in the guide, on machines with a keyboard-and-mouse pointer */
    if(typeof showHelp==='function'){ const vero=showHelp; showHelp=function(){ const r=vero.apply(this, arguments); try{
      if(window.matchMedia && window.matchMedia('(hover:hover) and (pointer:fine)').matches){ const m=document.getElementById('help-modal'), b=m && m.querySelector('.btn');
        if(m && b && !m.querySelector('.guida-tasti')){ const d=document.createElement('div'); d.className='card guida-tasti';
          d.innerHTML='<div class="ct">'+T('Tastiera')+'</div><div class="log"><div class="li">'+T('<b>1-4</b> scelgono l\'opzione a schermo, <b>Invio</b> o <b>Spazio</b> confermano o avanzano il mese, <b>Esc</b> chiude, le <b>frecce</b> o <b>Tab</b> passano da un comando all\'altro.')+'</div></div>';
          b.parentNode.insertBefore(d, b); } } }catch(_){} return r; }; }
  }
}catch(e){}
/* PANEL-R6 #17 — end */
