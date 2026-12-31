/* PANEL-RC #scala — THE CAREER LADDER (round C). Switch RC_SCALA (js/core.js); only careers started with it on carry S.rcScala.
   1. A lost local vote costs the term: back to organising (activist), capital and standing down, at least 12 months before standing
      again; three lost local votes in a row end the career.
   2. A lost leadership challenge (minister, opposition leader, mid-term congress) costs standing and a 12-month wait; the third ends it.
      The primary on the eve of the vote of a sitting head of government keeps its old rule.
   3. A minister may challenge from RC.capSfida of political capital, after RC.mesiMinistro months; capital also grows in office.
   4. A diplomat who sends no mission loses standing each month, and is recalled after RC.richiamoMesi months under RC.richiamo.
   5. One progress line per level (#lampo-meta, outside challenges). */
'use strict';
const RC={ attesa:12, sconfitte:3, capSfida:50, mesiMinistro:18, capMese:0.5, erosione:2, richiamo:35, richiamoMesi:3, salto:6 };
function rcScalaOn(){ return typeof RC_SCALA!=='undefined' && RC_SCALA && typeof S!=='undefined' && !!S && !!S.rcScala && !(typeof LAMPO!=='undefined' && LAMPO); }
function rcScalaNuova(){ if(typeof RC_SCALA!=='undefined' && RC_SCALA && S && !(typeof LAMPO!=='undefined' && LAMPO)) S.rcScala={ loc:0, sfide:0, attesa:null, cap:null, minDal:null, sotto:0 }; }
function rcMese(){ return S.year*12+S.month; }
function rcAttesa(){ return (rcScalaOn() && S.rcScala.attesa!=null) ? Math.max(0, S.rcScala.attesa-rcMese()) : 0; }
function rcRiga(t, x){ S.log.unshift({t:t, x:x}); }

/* 1 · the lost local vote. true = handled (the career goes on, or ends here at the third) */
function rcLocaleSconfitta(){
  if(!rcScalaOn()) return false;
  var R=S.rcScala; R.loc++;
  if(R.loc>=RC.sconfitte) return false;   // the old ending
  var dove=S.locale.nome, ruolo=ruoloLocale();
  R.cap=Math.round((S.capitale||0)*0.6); R.attesa=rcMese()+RC.attesa;
  bioFatto(T('Sconfitta al voto per %R: si ricomincia dal movimento.').replace('%R', function(){ return ruolo; }));
  S.attivista={ base:40, autorev:35, mesi:0, paceMul:calcPaceMul(S.eta, S.diff||'normale'), campagna:null, campUltimo:0, campOfferta:false, campStoria:[], evUltimo:0, evRecent:[], evCorrente:null };
  S.livello=0; S.locale=null; S.capitale=null; S.visibilita=null; S.credibilita=null; S.prevSettore=null; S.occUltima=null; S.mesiAltoCap=0;
  allG(-3);
  rcRiga(T('Sconfitta al voto locale'), T('Gli elettori %DL scelgono un altro. Torni nel movimento: potrai ricandidarti fra %N mesi, quando base, gruppi e autorevolezza saranno di nuovo sopra le soglie. Alla terza sconfitta di fila la carriera finisce.').replace('%DL', diLuogo(dove)).replace('%N', RC.attesa));
  if(typeof radiciInit==='function') radiciInit();   // as at the start of an activist career (a load would add them otherwise)
  S.tab='gov';
  genAgenda(false); render(); commitSnap();
  return true;
}
function rcLocaleVinta(){ if(rcScalaOn()) S.rcScala.loc=0; }
function rcDiventaLocale(){ if(!rcScalaOn()) return; if(S.rcScala.cap!=null){ S.capitale=Math.max(S.capitale||0, S.rcScala.cap); S.rcScala.cap=null; } S.rcScala.attesa=null; }

/* 2 · the leadership challenge: the odds of the real rule.
   minister: capital*0.8 + mean mood*0.2 + die(-8..8) >= 50 · primary: basePrimaria().base + die(-3..3) >= soglia */
function rcQuota(x){ return Math.round(clamp(x,0,1)*100); }
/* PANEL-RE: careers that START as a minister (S.rcScala.dura, startMinistro; who climbed from below keeps the old odds) need RC.salto points more to win the challenge as minister: at capital 50 the printed odds
   are about one in four instead of two in three, so waiting and building capital is a real choice */
function rcSalto(){ return (rcScalaOn() && S.rcScala.dura) ? RC.salto : 0; }
function rcOddsMinistro(){ return rcQuota(((S.capitale||0)*0.8+umoreMedio()*0.2+8-50-rcSalto())/16); }
function rcOddsPrimaria(base, soglia){ return rcQuota((base+3-soglia)/6); }
function rcRigaOddsMinistro(){
  if(!rcScalaOn()) return '';
  return '<div class="atext"><b>'+T('Probabilità di vincere: %P%').replace('%P', rcOddsMinistro())+'</b> · '+T('Se perdi: capitale -20, il premier si fida meno, per %N mesi non puoi ritentare. Sconfitte: %S di %T.').replace('%N', RC.attesa).replace('%S', S.rcScala.sfide).replace('%T', RC.sconfitte)+'</div>';
}
function rcPrimariaNuova(tipo){ return rcScalaOn() && !(tipo==='vigilia' && !S.opposizione); }
function rcRigaOddsPrimaria(tipo, base, soglia){
  if(!rcScalaOn()) return '';
  var p=T('Probabilità di vincere: %P%').replace('%P', rcOddsPrimaria(base, soglia));
  var coda=rcPrimariaNuova(tipo) ? T('Se perdi: resti in carica indebolito; alla sconfitta numero %T la carriera finisce. Sconfitte: %S.').replace('%T', RC.sconfitte).replace('%S', S.rcScala.sfide) : T('Se perdi, la carriera finisce.');
  return '<div style="padding:0 18px 8px;font-size:13px"><b>'+p+'</b> · '+coda+'</div>';
}
/* a challenge lost as minister: true = the career ended */
function rcSfidaMinistroPersa(){
  var R=S.rcScala; R.sfide++;
  if(R.sfide>=RC.sconfitte){ gameOver('primaria'); return true; }
  R.attesa=rcMese()+RC.attesa;
  S.capitale=clamp((S.capitale||0)-20,0,100);
  if(S.premier && S.premier.lealta!=null) S.premier.lealta=clamp(S.premier.lealta-15,25,100);
  if(S.visibilita!=null) S.visibilita=clamp(S.visibilita-8,0,100);
  return false;
}
/* a primary lost as leader: true = handled here (the caller must not end the career) */
function rcPrimariaPersa(tipo){
  if(!rcPrimariaNuova(tipo)) return false;
  var R=S.rcScala; R.sfide++;
  if(R.sfide>=RC.sconfitte) return false;
  if(S.credibilita!=null) S.credibilita=clamp(S.credibilita-15,0,100);
  if(S.visibilita!=null) S.visibilita=clamp(S.visibilita-10,0,100);
  tutteCorrenti(8);
  S.sfida=null; S.primariaUltima=rcMese();
  rcRiga(T('Congresso perduto'), T('La conta va allo sfidante. Resti alla guida sotto tutela, con meno credito: per un anno nessuno riaprirà la partita.'));
  return true;
}
function rcPrimariaModale(tipo){
  var v=(typeof PRIM!=='undefined' && PRIM) ? PRIM.tipo : tipo;
  document.getElementById('modal').innerHTML='<div class="mt"><div class="kicker">'+T('Primarie · esito')+'</div><h2>'+T('Congresso perduto')+'</h2></div><div class="mtext">'+T('La conta va allo sfidante. Resti alla guida sotto tutela, con meno credito: per un anno nessuno riaprirà la partita.')+'</div><div class="choices"><button class="opt" style="border-color:var(--acc)" onclick="rcPrimariaChiudi(\''+v+'\')"><span class="ol">'+T('Continua →')+'</span></button></div>';
}
function rcPrimariaChiudi(tipo){ PRIM=null; document.getElementById('ov').classList.remove('on'); if(tipo==='vigilia') election(); else { render(); commitSnap(); } }

/* 3 · the minister: capital grows in office; the opening at a stated threshold. undefined = the old rules decide */
function rcMinistroCapitale(cm){
  if(!rcScalaOn()) return;
  if(S.rcScala.minDal==null) S.rcScala.minDal=rcMese()-1;
  S.capitale=clamp((S.capitale||0)+RC.capMese*cm,0,100);
}
function rcMesiMinistro(){ return (rcScalaOn() && S.rcScala.minDal!=null) ? rcMese()-S.rcScala.minDal : 0; }
function rcOccasioneMinistro(mese){
  if(!rcScalaOn()) return undefined;
  if(rcMesiMinistro()<RC.mesiMinistro) return null;
  if(S.premCrisiMesi>=3 && S.capitale>=40 && (!partnerAttivo() || partnerPuoSuccedere())){ S.occUltima=mese; return { kind:'occasione', tipo:'successione', resolved:false }; }
  if(!rcAttesa() && S.capitale>=RC.capSfida && !partnerAttivo()){ S.occUltima=mese; return { kind:'occasione', tipo:'primaria', resolved:false }; }
  return null;
}

/* 4 · the diplomat: a month without a mission costs standing; under the printed line for three months = recalled. true = career ended */
function rcDiploMese(){
  if(!rcScalaOn() || !S.diplo || typeof bilAttivi!=='function' || !bilAttivi()) return false;
  var R=S.rcScala;
  if(S.diplo.missioneMese!==bilMeseAss()-1) creditoMuovi(-RC.erosione);
  if(S.diplo.credito<RC.richiamo){
    R.sotto++;
    if(R.sotto===1) rcRiga(T('Il ministero è inquieto'), T('Il tuo credito è sotto %L: fra %N mesi, se non risale, ti richiamano.').replace('%L', RC.richiamo).replace('%N', RC.richiamoMesi-1));
    if(R.sotto>=RC.richiamoMesi){ gameOver('richiamo'); return true; }
  } else R.sotto=0;
  return false;
}

/* 5 · the progress line: [long parts], short, months */
function rcDati(){
  if(!rcScalaOn()) return null;
  var b=function(x, ok){ return '<b class="mono" style="color:'+(ok ? 'var(--pos)' : 'var(--neg)')+'">'+x+'</b>'; };
  var mesiT=function(n){ return n<=0 ? T('si vota questo mese') : n===1 ? T('1 mese al voto') : T('%N mesi al voto').replace('%N', n); };
  var voto=function(){ return Math.max(0, (PAESE.mandatoMesi||60)-meseMandato()); };
  var att=rcAttesa();
  if(S.livello===0 && S.attivista){
    var A=S.attivista, L=LAUREA_SOGLIE, rep=Math.floor(mediaGruppi()), ba=Math.floor(A.base), au=Math.floor(A.autorev);
    var k=(ba>=L.base?1:0)+(rep>=L.rep?1:0)+(au>=L.autorev?1:0);
    var coda=A.laurea ? T('puoi candidarti') : att ? T('ricandidatura fra %N mesi').replace('%N', att) : '';
    return { lungo:'<b>'+T('Per candidarti')+'</b> · '+T('Base')+' '+b(ba, ba>=L.base)+' / '+L.base+' · '+T('Gruppi')+' '+b(rep, rep>=L.rep)+' / '+L.rep+' · '+T('Autorevolezza')+' '+b(au, au>=L.autorev)+' / '+L.autorev+(coda ? ' · '+coda : ''),
      breve:T('Soglie per candidarti')+' '+b(k, k===3)+' / 3', destra:coda };
  }
  if(S.livello===1 && S.locale){
    var c=Math.round(S.locale.consenso), so=localeSoglia(), t=mesiT(voto());
    return { lungo:'<b>'+T('Rielezione')+'</b> · '+T('Consenso')+' '+b(c+'%', S.locale.consenso>=so)+' · '+T('serve %S%').replace('%S', so)+' · '+t+(S.rcScala.loc ? ' · '+T('sconfitte di fila: %S di %T').replace('%S', S.rcScala.loc).replace('%T', RC.sconfitte) : ''),
      breve:T('Consenso')+' '+b(c+'%', S.locale.consenso>=so)+' / '+so+'%', destra:t };
  }
  if(S.livello===2 && !S.opposizione){
    var cap=Math.floor(S.capitale||0), mm=Math.max(0, RC.mesiMinistro-rcMesiMinistro());
    var st=partnerAttivo() ? T('da alleato, il partito che guida sceglie il premier') : att ? T('nuova sfida fra %N mesi').replace('%N', att) : mm ? T('sfida possibile fra %N mesi').replace('%N', mm) : cap>=RC.capSfida ? T('puoi sfidare il premier: vinceresti al %P%').replace('%P', rcOddsMinistro()) : T('serve capitale %S per sfidare').replace('%S', RC.capSfida);
    return { lungo:'<b>'+T('Verso la guida')+'</b> · '+T('Capitale')+' '+b(cap, cap>=RC.capSfida)+' / '+RC.capSfida+' · '+st, breve:T('Capitale')+' '+b(cap, cap>=RC.capSfida)+' / '+RC.capSfida, destra:att ? T('fra %N mesi').replace('%N', att) : mm ? T('fra %N mesi').replace('%N', mm) : '' };
  }
  if(S.livello===2 || S.livello===3){
    if(!S.forze) return null;
    var t2=mesiT(voto()), lungo, breve;
    if(PAESE.sistema==='presidenziale' || PAESE.sistema==='semipresidenziale'){
      var q=testaATesta().myPct;
      lungo=T('Testa a testa a oggi')+' '+b(fmt(q,1)+'%', q>50)+' · '+T('serve più del 50%'); breve=T('Testa a testa')+' '+b(fmt(q,1)+'%', q>50);
    } else {
      if(!S.seggi) return null;
      var tot=seggiTotali(), qs=seggiCoalizione(bloccoNotte(), calcSeggi()), sg=Math.round(qs*tot/100), soglia=Math.floor(tot/2)+1; if(qs>=50 && sg<soglia) sg=soglia;
      lungo=T('Seggi a oggi')+' '+b(sg, sg>=soglia)+' · '+T('maggioranza %S').replace('%S', soglia); breve=T('Seggi a oggi')+' '+b(sg, sg>=soglia)+' / '+soglia;
    }
    var u='';
    if(typeof usuraInfo==='function'){ var w=usuraInfo(), n=(typeof w==='number') ? w : (w && (w.mese!=null ? w.mese : w.valore)); if(typeof n==='number' && n) u=' · '+T('usura del potere %N al mese').replace('%N', sign(n,1)); }
    return { lungo:'<b>'+T('Alle urne')+'</b> · '+lungo+' · '+t2+u, breve:breve, destra:t2 };
  }
  if(S.livello===5 && S.diplo){
    var cr=Math.round(S.diplo.credito), g2=S.diplo.grado>=2, meta=g2 ? T('per %R: consesso %C di 75').replace('%R', T(ruoloIntl())).replace('%C', Math.round((S.relInt && S.relInt.consesso)||0)) : T('per %R: credito 70').replace('%R', T(ruoloDiplo(2)));
    var riv=(typeof concAttivo==='function' && concAttivo() && S.diplo.conc.grado<3) ? ' · '+T('corsa: tu %A, %N %B').replace('%A', Math.round(corsaDiplo())).replace('%N', S.diplo.conc.nome).replace('%B', Math.round(S.diplo.conc.punti)) : '';
    return { lungo:'<b>'+T('Carriera')+'</b> · '+T('Credito')+' '+b(cr, S.diplo.credito>=RC.richiamo)+' · '+meta+' · '+T('richiamo sotto %L').replace('%L', RC.richiamo)+(bilAttivi() ? ' · '+T('mese senza missione: credito −%N').replace('%N', RC.erosione) : '')+riv, breve:T('Credito')+' '+b(cr, S.diplo.credito>=RC.richiamo)+' · '+T('richiamo sotto %L').replace('%L', RC.richiamo), destra:g2 ? '' : T('promozione a 70') };
  }
  return null;
}
function rcMetaHtml(){
  var d=null; try{ d=rcDati(); }catch(e){ try{ console.error('scala', e); }catch(_){} }
  if(!d) return '';
  return '<span class="lm-ob rc-d">'+d.lungo+'</span><span class="lm-tel rc-t"><span class="lm-tel-s">'+d.breve+'</span><span class="lm-tel-t">'+d.destra+'</span></span>';
}
