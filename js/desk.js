/* ================================================================================================================
   PANEL-R6 #21 — LAYOUT "S+" (work3/design/LAYOUT-SPEC.md items 5-8): the dark desktop skin, the fixed decision column with
   one decision at a time, the decision's still large on the stage. Desktop only: (min-width:1000px) and (orientation:landscape).
   ONE SWITCH: `DESK_LAYOUT` in js/core.js — 'S+' (dark) or 'S' (the light Stage 1 layout). For a side-by-side look without
   editing the file, the address may carry `?layout=S` or `?layout=Splus`; it overrides the constant for that page load only.
   How it works: this file puts the class `splus` on <html> (css/r6-shell.css does the rest), swaps the two JS colour tables the
   stylesheet comment names (PROFCOL here; the countries' accent is overridden in the CSS), and runs after every render():
     · at "home" (S.tab 'tavolo') it renders the Government section into the column, which the CSS keeps on screen;
     · deskCoda(): the first open decision stays a card, every other item of the month becomes a one-line row (click to open);
     · deskScena(): the open decision's scene image, if it has one, covers the stage; «Map» brings the board back.
   Nothing here is stored and nothing touches S: with the class off the page is the Stage 1 page. Loaded after ui.js, before game.js.
   ================================================================================================================ */
const DESK_MQ='(min-width:1000px) and (orientation:landscape)';
const PROFCOL_CHIARO=Object.assign({}, PROFCOL), PROFCOL_SCURO={ tecnico:'#7fa1e0', progressista:'#4fbf85', conservatore:'#a39bea', populista:'#e3b04b' };
let DESK_CARTA=null;        // the card the player opened from the queue (data-carta key), or null = the first open decision
let DESK_LETTA=null;        // a decided card reopened to read its outcome
let DESK_MAPPA=null;        // the card whose still the player put away to see the map (key), so it stays away for that card
let DESK_MESE=null;         // the month the three above belong to: a new month starts from the first open decision again
let DESK_ERA=null;          // was the dark skin on at the last check (to re-render once when the window crosses 1000 px)
function deskLayout(){
  let v=(typeof DESK_LAYOUT!=='undefined' && DESK_LAYOUT==='S+') ? 'S+' : 'S';
  try{ const m=/[?&]layout=(Splus|S%2B|S\+|S)(&|$)/i.exec(location.search||''); if(m) v=(m[1].toUpperCase()==='S') ? 'S' : 'S+'; }catch(e){}
  return v;
}
function deskSplus(){ try{ return deskLayout()==='S+' && !!window.matchMedia && window.matchMedia(DESK_MQ).matches; }catch(e){ return false; } }
function deskApplica(){
  const on=deskSplus(), r=document.documentElement;
  r.classList.toggle('splus', on);
  Object.assign(PROFCOL, on ? PROFCOL_SCURO : PROFCOL_CHIARO);
  if(DESK_ERA!==null && DESK_ERA!==on){ try{ if(S && document.getElementById('game').style.display!=='none') render(); }catch(e){} }
  DESK_ERA=on;
  if(!on) deskScenaVia();
  return on;
}
function deskScenaEl(){
  let el=document.getElementById('sp-scena');
  if(!el){ el=document.createElement('div'); el.id='sp-scena'; el.setAttribute('aria-hidden','true'); el.innerHTML='<img alt=""><div class="sp-did"><div class="k"></div><div class="t"></div></div>';
    (document.getElementById('game')||document.body).appendChild(el); }
  return el;
}
function deskTavoloInerte(su){   // the board under the still cannot be reached with Tab (the still covers it); only our own mark is ever removed
  const t=document.getElementById('tavolo'); if(!t) return;
  if(su){ if(!t.hasAttribute('inert')){ t.setAttribute('inert',''); t.setAttribute('data-sp-inerte','1'); } }
  else if(t.getAttribute('data-sp-inerte')){ t.removeAttribute('data-sp-inerte'); t.removeAttribute('inert'); }
}
function deskScenaVia(){ const el=document.getElementById('sp-scena'); if(el) el.classList.remove('on'); const b=document.getElementById('sp-mappa-btn'); if(b) b.style.display='none'; deskTavoloInerte(false); }
function deskMappaBtn(){
  let b=document.getElementById('sp-mappa-btn');
  if(!b){ b=document.createElement('button'); b.id='sp-mappa-btn'; b.className='sp-mappa-btn'; b.type='button'; b.setAttribute('onclick','deskMappaScena()'); (document.getElementById('game')||document.body).appendChild(b); }
  return b;
}
function deskMappaScena(){ const k=deskCartaAperta(); if(!k) return; DESK_MAPPA=(DESK_MAPPA===k.key) ? null : k.key; deskScena(); try{ if(typeof suona==='function') suona('tocco'); }catch(e){} }
function deskChiave(el, i){ return el.getAttribute('data-carta') || ('i'+i); }
/* the cards of the month in the column: [{el, key, pend, done}] */
function deskCarte(){
  const box=document.querySelector('#sec-gov.on .agbox'); if(!box) return [];
  return Array.prototype.filter.call(box.children, function(e){ return e.classList && e.classList.contains('ag'); }).map(function(el, i){
    const done=el.classList.contains('done'), pend=!done && !!el.querySelector('.opts .opt, .choices .opt, button.opt, .ag-voce');
    return { el:el, key:deskChiave(el, i), pend:pend, done:done }; });
}
function deskCartaAperta(){ const C=deskCarte().filter(function(c){ return c.pend; }); if(!C.length) return null;
  return C.filter(function(c){ return c.key===DESK_CARTA; })[0] || C[0]; }
function deskApriCarta(key){ DESK_CARTA=key; DESK_LETTA=null; deskCoda(); deskScena(); try{ if(typeof suona==='function') suona('tocco'); }catch(e){} try{ document.querySelector('#game > main').scrollTop=0; }catch(e){} }
function deskLeggiCarta(key){ DESK_LETTA=(DESK_LETTA===key) ? null : key; deskCoda(); }
function deskCoda(){
  const box=document.querySelector('#sec-gov.on .agbox'); if(!box) return;
  const C=deskCarte(), ap=deskCartaAperta();
  let tit=box.querySelector('.sp-coda-tit'), altre=0;
  C.forEach(function(c){
    const el=c.el, aperta=!!(ap && c.pend && c.key===ap.key), letta=(c.done && DESK_LETTA===c.key);
    const riga=(c.pend || c.done) && !aperta && !letta;
    el.classList.toggle('sp-aperta', aperta); el.classList.toggle('sp-riga', riga); el.classList.toggle('sp-letta', letta);
    if(riga || letta){ altre++;
      el.setAttribute('data-sp', (c.done ? 'l:' : 'a:')+c.key);
      if(riga){ el.setAttribute('role','button'); el.setAttribute('tabindex','0');
        const h=el.querySelector('h3'), o=el.querySelector('.outcome');
        el.setAttribute('aria-label', (h ? h.textContent : '')+(c.done ? ' · '+T('decisa') : ' · '+T('da decidere'))); if(c.done && o) el.setAttribute('title', o.textContent.trim().slice(0,240)); }
      else { el.removeAttribute('role'); el.removeAttribute('tabindex'); }
    } else { el.removeAttribute('data-sp'); el.removeAttribute('role'); el.removeAttribute('tabindex'); el.removeAttribute('title'); }
  });
  if(altre && ap){ if(!tit){ tit=document.createElement('div'); tit.className='sp-coda-tit'; box.appendChild(tit); } tit.textContent=T('Anche questo mese'); }
  else if(altre){ if(!tit){ tit=document.createElement('div'); tit.className='sp-coda-tit'; box.appendChild(tit); } tit.textContent=T('Deciso questo mese'); }
  else if(tit) tit.remove();
}
/* the month's planner («three free days») as a card of the queue: same markup and same handlers as the sheet over the map (agendaBloccoHtml) */
function deskAgendaMese(){
  const box=document.querySelector('#sec-gov.on .agbox'); if(!box) return;
  const el0=box.querySelector('.sp-agenda');
  if(!(typeof agendaUiViva==='function' && agendaUiViva() && typeof agendaBloccoHtml==='function')){ if(el0) el0.remove(); return; }
  const el=el0 || document.createElement('div');
  if(!el0){ el.className='ag sp-agenda'; el.setAttribute('data-carta','sp:agenda'); box.appendChild(el); }
  const h='<div class="ah"><div class="kick">'+T('L\'agenda del mese')+' · '+T(MONTHS[S.month-1])+'</div><h3>'+T('Tre giornate: dove le metti?')+'</h3></div><div class="sp-agenda-c">'+agendaBloccoHtml()+'</div>';
  if(el.innerHTML!==h) el.innerHTML=h;
}
function deskScena(){
  const gm=document.getElementById('game');
  if(!deskSplus() || !S || !gm || gm.style.display==='none' || !gm.classList.contains('con-tavolo') || document.body.classList.contains('notte-sul-tavolo')){ deskScenaVia(); return; }
  const ap=deskCartaAperta(), img=ap && ap.el.querySelector('.ag-scene img'), src=img && (img.currentSrc || img.getAttribute('src'));
  const b=deskMappaBtn();
  if(!src || (typeof MAPSEL!=='undefined' && MAPSEL!=null)){ deskScenaVia(); return; }   // no still, or an area of the map is selected: the board
  const via=(DESK_MAPPA===ap.key), el=deskScenaEl();
  b.style.display=''; b.textContent=T(via ? 'Mostra la scena' : 'Mostra la mappa');
  if(via){ el.classList.remove('on'); deskTavoloInerte(false); return; }
  const im=el.querySelector('img'); if(im.getAttribute('src')!==src){ im.setAttribute('src', src); im.style.animation='none'; void im.offsetWidth; im.style.animation=''; }
  const k=ap.el.querySelector('.kick'), t=ap.el.querySelector('h3');
  el.querySelector('.k').textContent=k ? k.textContent : ''; el.querySelector('.t').textContent=t ? t.textContent : '';
  el.classList.add('on'); deskTavoloInerte(true);
}
/* ================================================================================================================
   PANEL-R6 · THE GOAL LINE ON THE PHONE (below 1000 px; css/r6-shell.css, block «phone goal line»). Stage 1 hid #lampo-meta there.
   Now one line under the figures: seats today against the majority, the margin, the months left; a tap opens the full breakdown
   (the same spans the desktop shows: polls, last month by cause, trend, deficit); a group in revolt is always shown.
   The short line is built here from lampoMetaDati() (game.js) and put into #lampo-meta after render() has refilled it.
   Open/closed is transient (TEL_META_APERTA), never stored.
   ================================================================================================================ */
let TEL_META_APERTA=false;
function telMeta(){
  const el=document.getElementById('lampo-meta'); if(!el) return;
  el.classList.toggle('aperta', TEL_META_APERTA);
  if(el.querySelector('.lm-tel')) return;
  const d=(typeof lampoMetaDati==='function') ? lampoMetaDati() : null; if(!d) return;
  const su=d.seggi>=d.soglia, col=su ? 'var(--pos)' : 'var(--neg)', diff=d.seggi-d.soglia, tt=(typeof lampoRbTel==='function') ? lampoRbTel(d) : null;   // PANEL-RB #campo: tt = the head-to-head share, where a President is elected
  const tempo=(d.restano===0) ? T('si vota questo mese') : (d.restano===1 ? T('1 mese al voto') : T('%N mesi al voto').replace('%N', d.restano));
  const sp=document.createElement('span'); sp.className='lm-tel';
  sp.innerHTML=(tt ? '<span class="lm-tel-s">'+tt.testo+' <b class="mono" style="color:'+tt.col+'">'+tt.val+'</b> <b class="mono" style="color:'+tt.col+'">('+tt.diff+')</b></span>' : '<span class="lm-tel-s">'+T('Seggi a oggi')+' <b class="mono" style="color:'+col+'">'+d.seggi+'</b> / '+d.soglia+' <b class="mono" style="color:'+col+'">('+(diff>0 ? '+' : diff<0 ? '−' : '±')+Math.abs(diff)+')</b></span>')
    +'<span class="lm-tel-t">'+tempo+'</span>';
  el.insertBefore(sp, el.firstChild);
  el.setAttribute('aria-expanded', TEL_META_APERTA ? 'true' : 'false');
}
function telMetaTocca(){ TEL_META_APERTA=!TEL_META_APERTA; try{ if(typeof suona==='function') suona('tocco'); }catch(e){} render(); }
function deskDopoRender(){
  try{ telMeta(); }catch(e){}
  const gm=document.getElementById('game'); if(!gm) return;
  const on=deskSplus() && !!S, tv=on && typeof tavoloAttivo==='function' && tavoloAttivo();
  gm.classList.toggle('sp-casa', !!(tv && S.tab==='tavolo')); gm.classList.toggle('sp-gov', !!(tv && S.tab==='gov'));
  if(!on){ deskScenaVia(); return; }
  const mk=S.year*12+S.month; if(DESK_MESE!==mk){ DESK_MESE=mk; DESK_CARTA=null; DESK_LETTA=null; DESK_MAPPA=null; }
  if(tv && S.tab==='tavolo'){
    /* home: the column shows the Government section. render() wrote nothing into it (no tab is open), so it is written here. */
    renderGov();
    const sec=document.getElementById('sec-gov'); if(sec) sec.classList.add('on');
    const pend=S.agenda.filter(function(a){ return !a.resolved; }).length, adv=document.getElementById('advbtn');
    if(adv && pend>0) adv.disabled=true;   // the decisions are on screen: the bar's button has nothing to open
  }
  /* the bar's button in S+: always «Advance», switched off until the month's decisions are taken (in S it reads «Deal with it» and opens the drawer) */
  if(tv && (S.tab==='tavolo' || S.tab==='gov')){ const a2=document.getElementById('advbtn'); if(a2 && a2.disabled) a2.textContent=T('Avanza →'); }
  const vai=document.querySelector('#sec-gov.on .agbox > .ag.da-tavolo');   // a token of the map was clicked: that card is the open one
  if(vai){ const i=Array.prototype.indexOf.call(vai.parentNode.querySelectorAll(':scope > .ag'), vai); if(!vai.classList.contains('done')) DESK_CARTA=deskChiave(vai, i); }
  deskAgendaMese(); deskCoda(); deskScena();
}
try{
  deskApplica();
  window.addEventListener('resize', deskApplica);
  /* after every render(): the wrapper keeps render's own return and never throws into it */
  (function(){ const vero=render; render=function(){ const r=vero.apply(this, arguments); try{ deskDopoRender(); }catch(e){ try{ console.error('desk', e); }catch(_){} } return r; }; })();
  /* the phone goal line opens and closes on a tap (only where the short line is shown: below 1000 px) */
  document.addEventListener('click', function(ev){
    const el=ev.target && ev.target.closest && ev.target.closest('#lampo-meta'); if(!el) return;
    const t=el.querySelector('.lm-tel'); if(!t || !t.getClientRects().length) return;
    if(ev.target.closest('.lm-linea button')) return;   // PANEL-RB #campo: the media-line buttons do not close the panel
    telMetaTocca();
  }, false);
  /* a row of the queue: one listener on the document (the rows are rewritten by every render) */
  document.addEventListener('click', function(ev){
    const el=ev.target && ev.target.closest && ev.target.closest('.ag[data-sp]'); if(!el || !deskSplus()) return;
    if(!el.classList.contains('sp-riga') && !(ev.target.closest('.ah') && !ev.target.closest('button'))) return;   // a reopened decided card closes from its heading only
    const v=el.getAttribute('data-sp'); ev.stopPropagation(); if(v.charAt(0)==='a') deskApriCarta(v.slice(2)); else deskLeggiCarta(v.slice(2));
  }, true);
}catch(e){}
/* PANEL-R6 #21 — end */
/* ================================================================================================================
   PANEL-R6 · Stage 1 leftover: THE VOICE CAPTION NEVER LINGERS. audio.js takes the caption away when the audio source ends. Where the
   audio clock does not run (no output device, a suspended context, a tab in the background) that moment never comes and the caption
   of «The polls are closed…» stayed through the whole count. Here every caption also gets its own clock: the line's real length
   plus 0.9 s when the buffer is known, else a reading time from its length (3.5 to 14 s). Whichever comes first removes it.
   ================================================================================================================ */
let SOTT_TIMER=0;
try{ (function(){ if(typeof voceSottotitolo!=='function') return; const vero=voceSottotitolo;
  voceSottotitolo=function(testo){ const r=vero.apply(this, arguments);
    try{ clearTimeout(SOTT_TIMER);
      if(testo){ let ms=Math.max(3500, Math.min(14000, 1500+String(testo).length*75));
        try{ const V=(typeof VOCE_ORA!=='undefined') ? VOCE_ORA : null, d=V && V.src && V.src.buffer && V.src.buffer.duration; if(d>0) ms=Math.round(d*1000)+900; }catch(e){}
        SOTT_TIMER=setTimeout(function(){ try{ const el=document.getElementById('voce-sott'); if(el) el.classList.remove('on'); }catch(e){} }, ms); } }catch(e){}
    return r; }; })(); }catch(e){}
/* PANEL-R6 caption — end */
