"use strict";
/* ================================================================================================================
   PANEL-RB #ordine 3 · LE QUATTRO CRISI (it_crisi, de_crisi, uk_crisi, fr_crisi) COME SEQUENZE DI DECISIONI VERE.
   Prima le otto crisi erano la stessa scala (sali · tieni · scendi, sempre in quest'ordine): «sempre l'ultima scelta» dava tre stelle
   40 volte su 40. Qui ogni crisi ha i suoi CONTI, il suo fine mese e il suo modo di finire:
     it_crisi  una riserva da far durare: il gas consuma ogni mese un inverno, e ogni modo di averne costa altro (soldi, alleati, pazienza)
     de_crisi  due allerte che devono scendere insieme: la Russia risponde a fine mese secondo la tua credibilità, e ogni mese può
               capitare un incidente, tanto più probabile quanto più alte sono le due allerte
     uk_crisi  una trattativa su un prezzo: si può firmare quasi ogni mese al prezzo di oggi; il prezzo lo muove la forza della tua mano,
               il tempo lo misura la pazienza del paese
     fr_crisi  una corsa contro l'orologio atomico: la conferenza che chiude riesce con una probabilità che dipende da fronte e ispezioni
   · I DATI (le carte, in js/crisi-dati.js, generato da .claude/rb-crisi-gen.js): CRISI_CARTE[id]=[{id, f|a,b, k, t, x, ch:[{l, e, d, p, dopo,
     firma, conf, ult}]}]. `f` = mese fisso; `a`-`b` = finestra. d = effetti certi {conto:delta}; p = {q, da, si, no} esito a probabilità
     (q legge i conti DOPO gli effetti certi); dopo = {m, d} effetti che arrivano fra m mesi; firma/conf/ult = i gesti propri della crisi.
   · LE SCELTE: ogni partita mescola le opzioni di ogni carta (seme della sfida): nessuna posizione è mai quella giusta. Ogni opzione
     scrive il suo costo esatto, le probabilità in percentuale e da che cosa dipendono, PRIMA di scegliere.
   · LA FINE si guarda a fine mese (lampoForseFine): un conto finito male chiude la crisi, una firma o un accordo pure.
   Lo stato è S.lampoC (dato puro, solo in queste sfide). Il resto del governo gira, ma non decide: nel mese ci sono solo le carte della crisi.
   Le altre quattro crisi non sono cancellate: LAMPO_CRISI_NASCOSTE (game.js) le toglie dal menu.
   ================================================================================================================ */
/* conti: k chiave · n nome · b nome breve (telefono) · v0 partenza · max · u unità · meno = scende è bene · rosso = da qui in giù (o in su) è allarme.
   ritmo: carte per mese. stelle: soglie, lette dal codice e scritte nella scheda (LAMPO_CRISI). */
const CRISI_SCENE={
  it_crisi:{ mese:10, ritmo:[2,2,2,2,2,2], consumo:[5,9,14,16,13,8], tettoSpesa:20,
    conti:[ {k:'gas', n:'Scorte di gas', b:'Gas', u:'%', v0:28, rosso:20}, {k:'all', n:'Fronte europeo', b:'Fronte', v0:42, rosso:20}, {k:'paese', n:'Pazienza del paese', b:'Pazienza', v0:44, rosso:20},
            {k:'spesa', n:'Spesa d\'emergenza', b:'Fondo', u:' mld', v0:0, meno:true, rosso:15, di:20} ],
    peso:{ gas:1, all:0.8, paese:0.9, spesa:-2 }, immagini:['vittoria','sconfitta'] },
  de_crisi:{ mese:2, ritmo:[1,2,2,1,2,1,1,1],
    conti:[ {k:'noi', n:'Allerta nostra', b:'Noi', v0:3, max:5, meno:true, rosso:4, di:5}, {k:'loro', n:'Allerta russa', b:'Loro', v0:3, max:5, meno:true, rosso:4, di:5},
            {k:'cred', n:'Credibilità', b:'Credib.', v0:50, rosso:20}, {k:'coal', n:'Tenuta del governo', b:'Tenuta', v0:50, rosso:20} ],
    peso:{ noi:-9, loro:-14, cred:0.8, coal:0.8 }, immagini:['vittoria','sconfitta'] },
  uk_crisi:{ mese:6, ritmo:[2,2,1,2,1,1,1], resa:60,
    conti:[ {k:'prezzo', n:'Prezzo chiesto', b:'Prezzo', v0:84, meno:true, rosso:80}, {k:'mano', n:'Forza della tua mano', b:'Mano', v0:50, rosso:20}, {k:'paese', n:'Pazienza del paese', b:'Pazienza', v0:62, rosso:20} ],
    peso:{ prezzo:-1, mano:0.6, paese:0.8 }, immagini:['vittoria','sconfitta'] },
  fr_crisi:{ mese:1, ritmo:[1,2,1,2,1,1,1,1],
    conti:[ {k:'soglia', n:'Programma atomico', b:'Progr.', v0:30, meno:true, rosso:80}, {k:'fronte', n:'Fronte comune', b:'Fronte', v0:40, rosso:20}, {k:'accesso', n:'Accesso degli ispettori', b:'Ispez.', v0:25, rosso:10} ],
    peso:{ soglia:-0.9, fronte:0.8, accesso:0.8 }, immagini:['vittoria','sconfitta'] }
};
function lampoCrisiScena(){ var d=(typeof LAMPO!=='undefined' && LAMPO && typeof lampoDef==='function') ? lampoDef(LAMPO.id) : null; return (d && d.avvio && d.avvio.scena) ? CRISI_SCENE[d.avvio.scena] : null; }
function lampoCrisiNuova(){ return !!lampoCrisiScena(); }   // la sfida in corso è una delle quattro crisi nuove
function crisiDato(){   // il dado della crisi: mulberry32 sul seme della partita (non consuma Math.random)
  var C=S.lampoC, t=(C.seme=(C.seme+0x6D2B79F5)|0); t=Math.imul(t^(t>>>15), 1|t); t=(t+Math.imul(t^(t>>>7), 61|t))^t; return ((t^(t>>>14))>>>0)/4294967296; }
function crisiConto(k){ return lampoCrisiScena().conti.find(function(c){ return c.k===k; }); }
function crisiTetto(k){ var c=crisiConto(k); return (c && c.max) || 100; }
function crisiPiu(M, d){ Object.keys(d||{}).forEach(function(k){ if(M[k]!=null) M[k]=Math.max(0, Math.min(crisiTetto(k), M[k]+d[k])); }); return M; }
/* la probabilità (0-1) di una scelta coi conti di adesso, DOPO i suoi effetti certi. conf = la conferenza (Francia): fronte + ispezioni */
function crisiQ(ch, M0){
  var M=crisiPiu(Object.assign({}, M0), ch.d), q=null;
  if(ch.conf!=null) q=(M.fronte+M.accesso-50+ch.conf)/100;
  else if(ch.p) q=(typeof ch.p.q==='function') ? ch.p.q(M) : ch.p.q;
  return q==null ? null : Math.max(0.05, Math.min(0.95, q));
}
/* ---------------- l'avvio e il mese ---------------- */
function lampoCrisiNuovaAvvio(def){
  var C=CRISI_SCENE[def.avvio.scena]; if(!C || !S) return false;
  var M={}; C.conti.forEach(function(c){ M[c.k]=c.v0; });
  S.lampoC={ id:def.avvio.scena, seme:(Math.floor(Math.random()*4294967296)>>>0)||1, m:M, m0:Object.assign({}, M), usate:{}, coda:[], storia:[], diario:[], t:0, mese:null, fine:null, note:[] };
  S.crisi=null; lampoCrisiCarte(); return true;
}
/* le carte del mese: le fisse, poi fino al ritmo a caso fra quelle con la finestra aperta */
function lampoCrisiCarte(){
  var C=lampoCrisiScena(), L=S.lampoC, t=lampoTrascorsi(), tutte=CRISI_CARTE[L.id]; if(!C || !L) return;
  var ass=S.year*12+S.month; if(L.mese===ass) return; L.mese=ass; L.t=t; S.agenda=[]; if(S.archi) S.archi=[];
  if(L.fine) return;
  var quante=C.ritmo[t]!=null ? C.ritmo[t] : 1, scelte=tutte.filter(function(c){ return c.f===t && !L.usate[c.id]; });
  while(scelte.length<quante){
    var pool=tutte.filter(function(c){ return c.f==null && t>=c.a && t<=c.b && !L.usate[c.id] && scelte.indexOf(c)<0; }); if(!pool.length) break;
    var ult=pool.filter(function(c){ return c.b===t; }); if(ult.length && crisiDato()<0.5) pool=ult;   // chi sta per scadere ha la precedenza una volta su due
    scelte.push(pool[Math.floor(crisiDato()*pool.length)]); }
  scelte.forEach(function(c){ L.usate[c.id]=1; S.agenda.push({ kind:'event', data:crisiCarta(c), resolved:false }); });
}
function crisiCarta(c){
  var ord=c.ch.map(function(x, i){ return i; });
  for(var i=ord.length-1;i>0;i--){ var j=Math.floor(crisiDato()*(i+1)), z=ord[i]; ord[i]=ord[j]; ord[j]=z; }   // l'ordine delle scelte cambia a ogni partita
  return { id:'cri_'+c.id, crisi4:c.id, era:'universale', min:null, kick:c.k, t:c.t, text:c.x,
    ch:ord.map(function(i){ var o=c.ch[i], x={ l:o.l, e:o.e, dati:o, f:function(){ crisiScegli(c, o); x._esito='<b>'+T(o.l)+'</b>. '+S.lampoC.esito; } }; return x; }) };   // `_esito`: il campo di resolveItemCore letto prima del disegno: la carta decisa dice com'è andata, coi numeri
}
function crisiScegli(c, o){
  var L=S.lampoC, M=L.m, prima=Object.assign({}, M), q=crisiQ(o, M), righe=[];
  crisiPiu(M, o.d);
  if(o.dopo) L.coda.push({ t:lampoTrascorsi()+o.dopo.m, d:o.dopo.d, da:c.t });
  if(o.ult) L.ult=true;
  var bene=null;
  if(o.conf!=null){ bene=crisiDato()<q; if(bene) L.fine={ win:true, m:'accordo' }; else { crisiPiu(M, CRISI_CONF_NO); L.confNo=(L.confNo||0)+1; } righe.push(T(bene ? 'La conferenza chiude con un accordo.' : 'La conferenza fallisce.')); }
  else if(o.p){ bene=crisiDato()<q; crisiPiu(M, bene ? o.p.si : o.p.no); righe.push(T(bene ? 'È andata bene.' : 'Non è andata.')); }
  if(o.firma){ L.fine={ win:M.prezzo<=lampoCrisiScena().resa, m:M.prezzo<=lampoCrisiScena().resa ? 'firma' : 'resa' }; righe.push(T('Hai firmato a un prezzo di %N.').replace('%N', M.prezzo)); }
  var d={}, val=0, P=lampoCrisiScena().peso; Object.keys(M).forEach(function(k){ var x=M[k]-prima[k]; if(x){ d[k]=x; val+=x*(P[k]||0); } });
  L.diario.push({ t:lampoTrascorsi(), mese:S.month, tit:c.t, scelta:o.l, d:d, val:val, bene:bene, dopo:o.dopo ? o.dopo.d : null });
  L.esito=(righe.length ? righe.join(' ')+' ' : '')+(crisiEffTesto(d) || (o.dopo || o.firma || o.conf!=null ? '' : T('I conti della crisi non si muovono.')))+(o.dopo ? ' '+T('Fra %N mesi arriva il resto: %E.').replace('%N', o.dopo.m).replace('%E', crisiEffTesto(o.dopo.d)) : '');
  if(d.paese && S.groups) Object.keys(S.groups).forEach(function(g){ S.groups[g]=clamp(S.groups[g]+d.paese*0.2, 0, 100); });   // la pazienza del paese si vede anche nel gradimento
  if(L.fine) S.agenda=S.agenda.filter(function(it){ return it.resolved || (it.data && it.data.crisi4===c.id); });   // firmato: il resto del mese non conta più
}
const CRISI_CONF_NO={ fronte:-12, soglia:6 };
/* il fine mese: che cosa si muove da solo. Tutto quello che c'è qui è scritto nella riga dell'obiettivo prima che accada (crisiPrevede). */
function lampoCrisiFineMese(){
  var L=S.lampoC, C=lampoCrisiScena(); if(!L || !C || L.fine) return;
  var t=L.t, M=L.m, prima=Object.assign({}, M), note=[], ora=lampoTrascorsi(); if(ora<=t || L.chiuso===t) return; L.chiuso=t;   // il mese t si chiude una volta sola, e solo quando è passato
  if(L.id==='it_crisi'){ var c=C.consumo[t]||0, r=Math.floor(crisiDato()*7)-3; M.gas-=c+r; note.push(T(r>=2 ? 'Mese più freddo del previsto: consumati %N punti di gas.' : r<=-2 ? 'Mese più mite del previsto: consumati %N punti di gas.' : 'Consumati %N punti di gas.').replace('%N', c+r)); M.gas=Math.max(0, M.gas); }
  if(L.id==='de_crisi'){ var R=crisiRussia(M), inc=crisiDato()<R.inc, x=crisiDato();
    if(x<R.giu){ crisiPiu(M, {loro:-1}); note.push(T('La Russia toglie un livello di allerta.')); } else if(x<R.giu+R.su){ crisiPiu(M, {loro:1}); note.push(T('La Russia alza l\'allerta di un livello.')); } else note.push(T('La Russia non si muove.'));
    if(inc){ crisiPiu(M, {coal:-10, cred:-4}); note.push(T('Un incidente al confine: %E.').replace('%E', crisiEffTesto({coal:-10, cred:-4}))); } }
  if(L.id==='uk_crisi'){ var pz=crisiTeheran(M), v=Math.floor(crisiDato()*5)-2, st=4+t; crisiPiu(M, {prezzo:pz+v, paese:-st});
    note.push((pz+v===0 ? T('Il prezzo non si muove') : T('Il prezzo chiesto: %N').replace('%N', crisiSegno(pz+v)))+'; '+T('la pazienza del paese: %N.').replace('%N', crisiSegno(-st))); }
  if(L.id==='fr_crisi'){ var so=crisiOrologio(M), w=Math.floor(crisiDato()*3)-1; crisiPiu(M, {soglia:so+w, fronte:-2}); note.push(T('Il programma avanza di %N punti; il fronte ne perde 2.').replace('%N', so+w)); }
  L.coda=L.coda.filter(function(q){ if(q.t>ora) return true; crisiPiu(M, q.d); note.push(T('«%T»: %E.').replace('%T', T(q.da)).replace('%E', crisiEffTesto(q.d))); return false; });
  L.note=note; L.storia.push({ t:t, mese:((S.month+10)%12)+1, note:note, m:Object.assign({}, M), d:(function(){ var o={}; Object.keys(M).forEach(function(k){ if(M[k]!==prima[k]) o[k]=M[k]-prima[k]; }); return o; })() });
  S.log.unshift({ t:T('La crisi, a fine mese'), x:note.join(' ') });
  L.fine=crisiEsito(L, C, ora);
}
function crisiRussia(M){ return { giu:Math.max(0.05, Math.min(0.75, (M.cred-30)/100+(M.loro>M.noi ? 0.2 : 0))), su:M.loro>=5 ? 0 : Math.max(0.05, Math.min(0.25, (60-M.cred)/100+(M.noi>M.loro ? 0.1 : 0))), inc:Math.min(0.6, 0.02*M.noi*M.loro) }; }
function crisiTeheran(M){ return Math.round((50-M.mano)/4); }
function crisiOrologio(M){ return Math.max(2, Math.round(9-M.accesso/8)); }
/* finita? guardata a fine mese, dopo tutti i movimenti. {win, m} o null */
function crisiEsito(L, C, ora){
  var M=L.m, ultimo=ora>=LAMPO.mesi;
  if(L.id==='it_crisi'){ if(M.gas<=0) return {win:false, m:'gas'}; if(M.all<=0) return {win:false, m:'all'}; if(M.paese<=0) return {win:false, m:'paese'}; if(M.spesa>=C.tettoSpesa) return {win:false, m:'spesa'}; return ultimo ? {win:true, m:'primavera'} : null; }
  if(L.id==='de_crisi'){ if(M.coal<=0) return {win:false, m:'coal'}; if(M.cred<=0) return {win:false, m:'cred'}; if(M.loro>=5) return {win:false, m:'loro'}; if(M.noi<=1 && M.loro<=1) return {win:true, m:'rientro'}; return ultimo ? {win:false, m:'tempo'} : null; }
  if(L.id==='uk_crisi'){ if(M.paese<=0) return {win:false, m:'paese'}; if(M.prezzo>=100) return {win:false, m:'prezzo'}; return ultimo ? {win:false, m:'tempo'} : null; }
  if(L.id==='fr_crisi'){ if(M.soglia>=100) return {win:false, m:'soglia'}; if(M.fronte<=0) return {win:false, m:'fronte'}; return ultimo ? {win:false, m:'tempo'} : null; }
  return null;
}
/* le stelle: le tre condizioni, ognuna {testo, ok}. La prima è riuscire; le altre dicono quanto è costato. */
const CRISI_STELLE={
  it_crisi:[ function(M){ return M.all>=35 && M.spesa<=16; }, function(M){ return M.all>=45 && M.spesa<=14 && M.paese>=30; } ],
  de_crisi:[ function(M){ return M.cred>=30 && M.coal>=30; }, function(M){ return M.cred>=40 && M.coal>=40; } ],
  uk_crisi:[ function(M){ return M.prezzo<=45; }, function(M){ return M.prezzo<=30; } ],
  fr_crisi:[ function(M){ return M.soglia<=75; }, function(M, L){ return M.soglia<=60 && !L.ult; } ]
};
function crisiStelle(L){ if(!L.fine || !L.fine.win) return 0; var K=CRISI_STELLE[L.id]; return K[0](L.m, L) ? (K[1](L.m, L) ? 3 : 2) : 1; }
/* il punteggio (0-100): il record a parità di stelle. La media dei conti finali, girati perché più alto sia meglio */
function crisiPunti(L){ var C=CRISI_SCENE[L.id], s=0; if(!L.fine || !L.fine.win) return 0;
  C.conti.forEach(function(c){ var x=L.m[c.k]/(c.di||c.max||100); s+=c.meno ? 1-x : x; }); return Math.max(1, Math.round(100*s/C.conti.length)); }
/* da lampoForseFine (game.js), alla fine di ogni mese. true = la crisi è gestita qui */
function lampoCrisiNuovaFine(){
  if(!lampoCrisiNuova() || !S.lampoC) return false; var L=S.lampoC;
  if(!L.fine) lampoCrisiFineMese();   // se genAgenda non è passata (un mese senza agenda), il mese si chiude qui
  if(L.fine){ LAMPO.fineCrisi=crisiFineDati(); lampoFine({ stelle:crisiStelle(L), punti:crisiPunti(L), riga:'' }); }
  return true;
}
function crisiFineDati(){ var L=S.lampoC, su=null, giu=null;
  L.diario.forEach(function(x){ var v=x.val; if(x.dopo) Object.keys(x.dopo).forEach(function(k){ v+=x.dopo[k]*(CRISI_SCENE[L.id].peso[k]||0); }); if(v>0 && (!su || v>su.v)) su={v:v, x:x}; if(v<0 && (!giu || v<giu.v)) giu={v:v, x:x}; });
  /* una crisi persa su un conto: la decisione che è costata di più è quella che ha colpito di più QUEL conto */
  var kf=L.fine && !L.fine.win && L.m0[L.fine.m]!=null ? L.fine.m : (L.fine && L.fine.m==='resa' ? 'prezzo' : null);
  if(kf){ var seg=crisiConto(kf).meno ? 1 : -1, pg=null; L.diario.forEach(function(x){ var w=(x.d[kf]||0)*seg; if(w>0 && (!pg || w>pg.w)) pg={w:w, x:x}; }); if(pg) giu=pg; }
  var auto={}; L.storia.forEach(function(s){ Object.keys(s.d).forEach(function(k){ auto[k]=(auto[k]||0)+s.d[k]; }); });
  return { id:L.id, m:Object.assign({}, L.m), m0:L.m0, fine:L.fine, stelle:crisiStelle(L), su:su && su.x, giu:giu && giu.x, auto:auto, n:L.diario.length, mesi:lampoTrascorsi(), ult:!!L.ult, confNo:L.confNo||0 }; }
/* ---------------- le scritte: i costi sulle opzioni, la riga dell'obiettivo, la fine ---------------- */
function crisiSegno(x){ return (x>0 ? '+' : x<0 ? '−' : '')+Math.abs(x); }
function crisiEffPezzi(d){ return lampoCrisiScena().conti.filter(function(c){ return d && d[c.k]; }).map(function(c){ var x=d[c.k], bene=c.meno ? x<0 : x>0; return { t:T(c.n)+' '+crisiSegno(x)+(c.u && c.u!=='%' ? T(c.u) : ''), bene:bene }; }); }
function crisiEffTesto(d){ return crisiEffPezzi(d).map(function(x){ return x.t; }).join(', '); }
function crisiEffHtml(d){ var L=crisiEffPezzi(d); return L.length ? L.map(function(x){ return '<b class="'+(x.bene ? 'cq-su' : 'cq-giu')+'">'+x.t+'</b>'; }).join(' · ') : T('nessun effetto'); }
/* la riga sotto ogni opzione (ui.js, accanto a lampoRCartaRiga): '' fuori da queste crisi */
function crisiOpzioneRiga(data, i){
  if(!data || !data.crisi4 || !lampoCrisiNuova() || !S.lampoC) return '';
  var o=data.ch[i].dati, M=S.lampoC.m, q=crisiQ(o, M), h='';
  if(o.d) h+='<span class="cq-riga">'+crisiEffHtml(o.d)+'</span>';
  if(o.dopo) h+='<span class="cq-riga">'+T('Fra %N mesi:').replace('%N', o.dopo.m)+' '+crisiEffHtml(o.dopo.d)+'</span>';
  if(q!=null){ var pc=Math.round(q*100), da=o.conf!=null ? T('sale con il fronte comune e con l\'accesso degli ispettori') : o.p.da ? T('sale con: %C').replace('%C', T(crisiConto(o.p.da).n)) : '';
    h+='<span class="cq-riga"><b class="mono">'+pc+'%</b> '+(o.conf!=null ? T('accordo, e la crisi è chiusa') : crisiEffHtml(o.p.si))+' · <b class="mono">'+(100-pc)+'%</b> '+crisiEffHtml(o.conf!=null ? CRISI_CONF_NO : o.p.no)+(da ? ' <small>('+da+')</small>' : '')+'</span>'; }
  if(o.firma && q==null){ var pz=crisiPiu(Object.assign({}, M), o.d).prezzo; h+='<span class="cq-riga">'+T('Prezzo:')+' <b class="mono '+(pz<=60 ? 'cq-su' : 'cq-giu')+'">'+pz+'</b> · '+T(pz<=30 ? 'tre stelle' : pz<=45 ? 'due stelle' : pz<=60 ? 'una stella' : 'sopra 60 è una resa: nessuna stella')+'</span>'; }
  if(o.ult) h+='<span class="cq-riga"><small>'+T('Con un ultimatum la terza stella è persa.')+'</small></span>';
  return '<span class="cq">'+h+'</span>';
}
/* che cosa farà il fine mese, coi conti di adesso */
function crisiPrevede(){
  var L=S.lampoC, M=L.m, t=L.t, C=lampoCrisiScena(), pc=function(x){ return Math.round(x*100)+'%'; }, h='';
  if(L.id==='it_crisi'){ var c=C.consumo[t]||0, poi=0; for(var i=t+1;i<C.consumo.length;i++) poi+=C.consumo[i];
    h=T('il freddo consuma fra %A e %B punti di gas').replace('%A', c-3).replace('%B', c+3)+(poi ? '; '+T('nei mesi dopo, circa %N in tutto').replace('%N', poi) : ''); }
  if(L.id==='de_crisi'){ var R=crisiRussia(M); h=T('la Russia scende di un livello: %A; sale: %B; incidente al confine: %C').replace('%A', pc(R.giu)).replace('%B', pc(R.su)).replace('%C', pc(R.inc))+' <small>('+T('scende più spesso se ti crede e se ha l\'allerta più alta della tua')+')</small>'; }
  if(L.id==='uk_crisi'){ var p=crisiTeheran(M); h=T('prezzo fra %A e %B').replace('%A', crisiSegno(p-2)||'0').replace('%B', crisiSegno(p+2)||'0')+' <small>('+T('scende se la tua mano è sopra 50')+')</small>; '+T('pazienza del paese %N').replace('%N', crisiSegno(-(4+t))); }
  if(L.id==='fr_crisi'){ var s=crisiOrologio(M); h=T('il programma avanza di circa %N punti').replace('%N', s)+' <small>('+T('meno, se gli ispettori vedono di più')+')</small>; '+T('fronte comune −2'); }
  L.coda.forEach(function(q){ h+=' · '+T('fra %N mesi:').replace('%N', q.t-t)+' '+crisiEffTesto(q.d); });
  return h;
}
const CRISI_OBIETTIVI={
  it_crisi:'arriva a fine marzo con gas nelle scorte, senza rompere con l\'Europa, col paese o coi conti (20 miliardi)',
  de_crisi:'porta a 1 o meno sia la tua allerta sia quella russa entro settembre',
  uk_crisi:'riporta a casa i marinai firmando a un prezzo di 60 o meno',
  fr_crisi:'chiudi un accordo a Ginevra prima che il programma arrivi a 100'
};
function crisiMetaHtml(){
  if(!lampoCrisiNuova() || !S || !S.lampoC || LAMPO.mese0==null) return '';
  var L=S.lampoC, C=lampoCrisiScena(), n=lampoRestano(), tempo=n<=1 ? T('ultimo mese') : T('%N mesi alla fine').replace('%N', n);
  var ud=L.diario[L.diario.length-1], ultima=(ud && ud.t===lampoTrascorsi() && L.esito) ? T(ud.scelta)+'. '+L.esito : '';   // sopra i 1000 px la carta decisa si chiude: l'esito (e com'è andata una scelta incerta) si legge qui
  var male=function(c){ var v=L.m[c.k]; return c.meno ? v>=c.rosso : v<=c.rosso; };
  var val=function(c, corto){ return '<b class="mono"'+(male(c) ? ' style="color:var(--neg)"' : '')+'>'+L.m[c.k]+(c.di ? '/'+c.di : '')+(c.u && !corto ? T(c.u) : '')+'</b>'; };
  return plur1('<span class="lm-chi">'+((typeof lampoRaChiSei==='function' && lampoRaChiSei()) || T('Sei il Presidente del Consiglio'))+'</span>'
    +'<span class="lm-ob"><b>'+T('Obiettivo')+'</b> '+T(CRISI_OBIETTIVI[L.id])+'</span><span class="lm-t">'+tempo+'</span><span class="lm-acapo"></span>'
    +C.conti.map(function(c){ var p=Math.max(0, Math.min(100, 100*L.m[c.k]/(c.di||c.max||100))); return '<span class="lm-q lm-conto">'+T(c.n)+' '+val(c)+'<i class="lm-tacca" aria-hidden="true"><i style="width:'+p+'%;background:var('+(male(c) ? '--neg' : '--acc')+')"></i></i></span>'; }).join('')
    +'<span class="lm-riga2"><span class="lm-c"><b>'+T('A fine mese')+'</b> '+crisiPrevede()+'</span>'+(ultima ? '<span class="lm-c"><b>'+T('Ultima scelta')+'</b> '+ultima+'</span>' : L.note.length ? '<span class="lm-c"><b>'+T('Il mese scorso')+'</b> '+L.note.join(' ')+'</span>' : '')+'</span>'
    +'<span class="lm-tel"><span class="lm-tel-s">'+C.conti.map(function(c){ return T(c.b)+' '+val(c, true); }).join(' · ')+'</span><span class="lm-tel-t">'+(n<=1 ? T('ultimo mese') : T('%N mesi').replace('%N', n))+'</span></span>');
}
/* i testi della fine: titolo, com'è andata, che cosa viene dopo. Per ogni crisi: la riuscita (3 = piena, 1 = cara) e ogni modo di perdere */
const CRISI_FINI={
  it_crisi:{
    w3:['L\'inverno è passato.','È aprile, e nelle scorte c\'è ancora gas. Il paese ha avuto freddo ma non è rimasto al buio, e a Bruxelles la tua sedia è al suo posto. Mosca riapre i rubinetti senza chiedere niente in cambio: non ha più niente da offrire.','Il prossimo inverno comincia fra sei mesi. Stavolta avete il tempo di prepararlo.'],
    w1:['L\'inverno è passato, a caro prezzo.','È aprile, e le case sono rimaste calde. Ma il conto è lungo: quello che hai chiesto agli alleati, al paese o al bilancio dovrai restituirlo.','Il gas torna a scorrere. La fiducia, più piano.'],
    gas:['Le scorte sono finite.','Una sera di freddo i tecnici ti telefonano: nei depositi non c\'è più niente. Si spengono le fabbriche, poi le scuole, poi interi quartieri a turno.','Il giorno dopo la coalizione ti chiede di lasciare. Al tavolo con Mosca si siederà un altro, e tratterà al buio.'],
    all:['L\'Italia è rimasta sola.','L\'ultimo voto a Bruxelles si è fatto senza aspettarti. Gli altri governi dividono il loro gas fra loro, e il tuo lo decide Mosca.','I partiti della coalizione non vogliono governare un paese isolato: il governo cade.'],
    paese:['Il paese ha smesso di seguirti.','I limiti, i rincari e le promesse hanno finito la pazienza. I sindaci riaccendono i termosifoni contro i decreti, e nessuno li ferma.','Il governo cade in piazza prima che in Parlamento.'],
    spesa:['I soldi sono finiti prima dell\'inverno.','Il fondo d\'emergenza ha superato i venti miliardi e il Parlamento non ne vota altri. L\'ultima nave di gas è ripartita senza scaricare.','Il ministro dell\'Economia si dimette, e dopo di lui il governo.'] },
  de_crisi:{
    w3:['Le due allerte sono rientrate.','I soldati tornano in caserma da una parte e dall\'altra del confine, sotto gli occhi degli osservatori. Nessuno ha vinto, e gli alleati a est sanno di poter ancora contare su di te.','A Vienna si comincia a parlare di regole. È la notizia più noiosa dell\'anno, ed era l\'obiettivo.'],
    w1:['Le allerte sono rientrate, la fiducia no.','I reparti tornano in caserma. Ma nel governo o fra gli alleati qualcuno ricorda quanto è costato arrivarci, e lo dirà.','La crisi è chiusa. La prossima comincerà con meno credito.'],
    coal:['Il governo è caduto.','La coalizione si è rotta sull\'allerta prima che si rompesse il confine. I socialdemocratici sono usciti, e in aula i numeri non ci sono più.','Le truppe restano dove sono, in attesa di un cancelliere.'],
    cred:['Nessuno ti crede più.','A est hanno smesso di aspettare Berlino e fanno da soli. A Mosca hanno smesso di rispondere: non c\'è motivo di trattare con chi cede comunque.','Un altro alleato prende la guida della trattativa, e del comando.'],
    loro:['La Russia è all\'allerta massima.','Nella notte tutte le brigate al confine sono passate all\'ultimo livello. Non è una guerra, ma da adesso basta un errore.','Gli alleati prendono in mano la crisi, e ti chiedono di farti da parte.'],
    tempo:['Il tavolo si è chiuso senza accordo.','Vienna ha spento le luci e le allerte sono ancora su. Nessuno le toglierà da solo, e nessuno sa più a chi chiederlo.','L\'allerta diventa la normalità: più cara, più stanca, e altrettanto pericolosa.'] },
  uk_crisi:{
    w3:['I marinai sono a casa.','L\'aereo atterra all\'alba con quarantatré marinai a bordo. Quello che hai concesso sta in mezza pagina, e nessuno a Teheran la mostra in televisione.','Le petroliere riprendono la rotta. Le assicurazioni, stavolta, scendono.'],
    w1:['I marinai sono a casa, e si discute del prezzo.','L\'aereo atterra all\'alba con quarantatré marinai a bordo. A mezzogiorno i giornali hanno già il testo dell\'accordo, e contano le concessioni una per una.','Le navi riprendono la rotta. La prossima volta Teheran saprà da quale cifra partire.'],
    resa:['I marinai sono a casa. Hai pagato tutto.','L\'aereo atterra all\'alba. Le famiglie piangono di gioia, e in Parlamento nessuno applaude: l\'accordo dà a Teheran quasi tutto quello che aveva chiesto il primo giorno.','Due mesi dopo viene fermata un\'altra nave.'],
    paese:['Il paese non ha più aspettato.','Le famiglie hanno lasciato Londra dopo l\'ennesima settimana senza notizie, e con loro se n\'è andata la pazienza di tutti. Il partito ti chiede di lasciare.','A trattare sarà il prossimo Primo Ministro, che comincerà da capo.'],
    prezzo:['Teheran si è alzata dal tavolo.','La richiesta è salita fino a non essere più una richiesta. Il mediatore è ripartito, e i marinai sono stati trasferiti in una città che nessuno vuole nominare.','Adesso ci vorranno mesi, e un altro governo.'],
    tempo:['Il mediatore è ripartito.','L\'aereo è decollato alle sei e sul tavolo è rimasta una bozza senza firma.','I marinai restano dove sono. Tu, per poco.'] },
  fr_crisi:{
    w3:['Accordo a Ginevra.','Si firma alle quattro del mattino. Le centrifughe si fermano, le telecamere si riaccendono, e gli alleati escono dalla sala insieme. Gli ispettori dicono che c\'era ancora tempo: è il complimento migliore.','Da domani comincia il lavoro noioso: controllare.'],
    w1:['Un accordo, all\'ultimo.','Si firma alle quattro del mattino. È un accordo vero, ma arriva tardi: quello che Teheran ha già imparato non si cancella con una firma.','Gli ispettori tornano nei siti. Avranno molto da fare.'],
    soglia:['Il programma ha passato il limite.','L\'agenzia atomica lo scrive in una riga: non è più possibile escludere un\'arma. Tutto quello che c\'era sul tavolo di Ginevra, da stamattina, è carta.','La parola passa ai militari di altri paesi. Tu puoi solo ascoltare.'],
    fronte:['Il fronte si è rotto.','Londra firma le sue sanzioni, Berlino i suoi contratti, Washington non risponde. Teheran aspetta e sorride: non deve più trattare con nessuno.','Senza alleati, la linea rossa della Francia è una frase.'],
    tempo:['Ginevra è finita senza firma.','Le bandiere tornano nelle casse. Nessuno ha rotto, nessuno ha firmato, e le centrifughe girano.','Gli ispettori non sanno più dire quanto manca. È la cosa peggiore che potevano scrivere.'] }
};
function crisiFineSchermo(e, F){
  var d=lampoDef(LAMPO.id)||{titolo:'', stelle:[]}, C=CRISI_SCENE[F.id], w=F.fine.win, P=CRISI_FINI[F.id][w ? (F.stelle>=2 ? 'w3' : 'w1') : F.fine.m];
  var K=CRISI_STELLE[F.id], ok=[w, w && K[0](F.m, F), w && K[0](F.m, F) && K[1](F.m, F)];
  var conti=C.conti.map(function(c){ var u=(c.di ? '/'+c.di : '')+(c.u ? T(c.u) : ''), x=F.m[c.k]-F.m0[c.k], bene=c.meno ? x<0 : x>0;
    return '<span class="cf-conto">'+T(c.n)+' <b class="mono">'+F.m[c.k]+u+'</b> <small class="'+(x ? (bene ? 'cq-su' : 'cq-giu') : '')+'">('+T('era %N').replace('%N', F.m0[c.k])+')</small></span>'; }).join('');
  var dec=function(x){ return T('«%T»').replace('%T', T(x.tit))+', '+T('la tua scelta: %S').replace('%S', T(x.scelta))+' ('+T(MONTHS[(x.mese-1+12)%12])+'). '+(x.bene===true ? T('È andata bene.')+' ' : x.bene===false ? T('Non è andata.')+' ' : '')+(Object.keys(x.d).length ? crisiEffTesto(x.d)+'.' : '')+(x.dopo ? ' '+T('Più tardi: %E.').replace('%E', crisiEffTesto(x.dopo)) : ''); };
  var cause=[], aut=crisiEffTesto(F.auto);
  cause.push('<b>'+T('Quello che si è mosso da solo.')+'</b> '+(aut ? T('A fine mese, in tutto: %E. Il resto l\'hanno fatto le tue %N scelte.').replace('%E', aut).replace('%N', F.n) : T('La crisi si è chiusa prima di un fine mese.')));
  if(F.su) cause.push('<b>'+T('La decisione che ti ha aiutato di più.')+'</b> '+dec(F.su));
  if(F.giu) cause.push('<b>'+T('La decisione che ti è costata di più.')+'</b> '+dec(F.giu));
  var scelta=w ? (F.su||F.giu) : (F.giu||F.su), ric=scelta ? T('Di questi mesi resterà una scelta: «%T».').replace('%T', T(scelta.scelta)) : '';
  var img=(typeof SCENA_MOMENTO!=='undefined' && SCENA_MOMENTO.notte) ? SCENA_MOMENTO.notte[w ? 'vittoria' : 'sconfitta'] : null, parole=T(e.stelle===1 ? '1 stella su 3' : '%N stelle su 3').replace('%N', e.stelle);
  var o=document.getElementById('ov'); if(o) o.classList.remove('on');
  document.getElementById('over').innerHTML=(img ? '<div class="mscene-box fin"><img class="mscene" src="'+img+'" alt=""></div>' : '')
    +'<div class="screen center lampo-fine lampo-fine-slice lampo-fine-crisi"><div class="em contorno">'+T('Sfide veloci')+' · '+T(d.titolo)+'</div><h2>'+T(P[0])+'</h2>'
    +'<div class="lampo-stelle" role="img" aria-label="'+escAttr(parole)+'">'+lampoStelleHtml(e.stelle, 'lampo-st lampo-st-fine')+'</div>'
    +'<div class="lampo-stelle-parole contorno">'+parole+(e.record ? ' · '+T('Record!') : '')+'</div>'
    +'<p class="lampo-esito lampo-seggi cf-conti">'+conti+'</p>'
    +'<div class="lampo-testo-fine"><p>'+T(P[1])+'</p>'+(ric ? '<p>'+ric+'</p>' : '')+'<p>'+T(P[2])+'</p></div>'
    +'<div class="contorno lampo-etich">'+T('Le tre stelle')+'</div><ul class="cf-stelle">'+d.stelle.map(function(s, i){ return '<li class="'+(ok[i] ? 'si' : 'no')+'"><span aria-hidden="true">'+(ok[i] ? '✓' : '✗')+'</span> '+'★★★'.slice(0, i+1)+' '+T(s)+' <span class="cf-sr">'+T(ok[i] ? '(raggiunta)' : '(mancata)')+'</span></li>'; }).join('')+'</ul>'
    +'<div class="contorno lampo-etich">'+T('Perché è andata così')+'</div><ol class="lampo-cause">'+cause.map(function(s){ return '<li>'+s+'</li>'; }).join('')+'</ol>'
    +(e.giorno ? lampoFineGiornoHtml(e, d) : '')
    +'<div class="barra-avanti lampo-bottoni"><button class="btn" onclick="lampoRigioca()">'+T(e.giorno ? 'Rigioca (allenamento)' : 'Rigioca')+'</button>'
    +'<button class="btn lampo-menu-btn" onclick="lampoAltre()">'+T('Altre sfide')+'</button>'
    +'<button class="btn lampo-menu-btn" onclick="lampoTornaHome()">'+T('Torna al menu')+'</button></div></div>';
  document.getElementById('game').style.display='none';
  document.getElementById('over').style.display='block';
  window.scrollTo(0,0);
  if(e.stelle && typeof suona==='function') suona(e.stelle===3 ? 'fanfara' : 'traguardo');
}
/* PANEL-RB #ordine 3 · FINE */
