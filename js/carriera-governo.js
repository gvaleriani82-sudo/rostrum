/* PANEL-RC #governo — WEAR OF POWER (head of government) and the VOICE (opposition leader) in careers.
   Switch: CARRIERA_USURA (js/core.js). Only careers STARTED with it on carry S.usura (set in initStatoBase); old saves and the
   challenges (LAMPO) keep the rules of before.
   GOVERNMENT: each month the anchor the polls spring back to (forzaAncora) moves a little from the governing bloc to the others,
   up to a cap, and starts again at each new mandate. Approval above 55 and a deficit within 3% give some of it back; a deficit
   above 3% makes it much faster.
   OPPOSITION: the polls move each month by (Voice - 45)/10 x 0.7, and Visibility fades by 2 a month, not 4: a career meets
   0.1-0.7 opposition cards a month against several in a challenge, so with the challenge's numbers the Voice sat at 15-40 whatever the player did (Voice = root of Visibility x Credibility, the rule of the
   two opposition challenges), and the door's headwind sits on the anchors against the player.
   ONE number per door and role, written by .claude/rc-calibra.js (never by hand): USURA_PORTE = anchor points of wear a month,
   VENTO_PORTE = anchor points against the opposition. Negative = the door helps. */
const USURA_K={ soglia:3, extra:0.12, molt:0.25, approva:55, ridaApprova:0.10, ridaConti:0.08, tetto:25, mesiTetto:48, voceK:0.7, voceZero:45, calo:2 };
/* PANEL-RD #porte (switch CARRIERA_PORTE2, js/core.js; only NEW careers: S.usura.v=3; careers of round D keep v=2).
   1. PARTENZA_PORTE: doors whose start contradicts its own role (the player's side holds the majority while in opposition, or a
      government with no majority that falls within months). At the start seats, polls and anchors move to the share in the table.
   2. In opposition «my side» is bloccoIds() also under the 1953 electoral law (hook in bloccoElettorale): bloccoApparentato()
      took the government's lists, so headwind, Voice and campaign of the opposition all helped the government.
   3. From the second consecutive government mandate the wear changes by MANDATI_PORTE[door] x a luck between 0 and 2 drawn once when
      the mandate opens (S.usura.sorte): with a fixed number every door flipped from «always kept» to «always lost». The goal line
      prints the wear that results. */
const PORTE2_K={ altri:0.04, chiamataUsa:58 };
const PARTENZA_PORTE={ 'italia/italia1950':{opposiz:51}, 'germania/de1960':{opposiz:51}, 'francia/fr1950':{governo:51} };
function porte2On(){ return !!(typeof S!=='undefined' && S && S.usura && S.usura.v>=2); }
/* 4. italia1980: in 1994 the historical collapse of the DC leaves it under half its opening strength, so the lost vote ended the
   career in the same month (other doors of the past did the same). In every new career the «collapsed party» threshold is measured again from the strength the party
   has when it goes into opposition (the f0Rientro of L237-2ter). Called by goOpposizione. */
function porte2Ribasa(){ if(porte2On() && (S.usura.v===3 || S.usura.porta==='italia/italia1980') && S.forze) S.f0Rientro=Math.min(mioPartito().forza, S.forze[S.partito]||0); }
/* seats, polls and anchors: n points from the parties in `da` to those in `a`, each side shared by seats */
/* present-day USA: the presidential calendar is fixed, so a call to government that comes at capital 70 leaves a few months
   before the White House changes hands; there the call comes from 58 */
function porteSogliaChiamata(){ return porte2On() && S.scenario==='presente' && S.paese==='usa' ? PORTE2_K.chiamataUsa : 70; }
function porte2Sposta(da, a, n){
  var peso=function(ids){ return ids.reduce(function(t,id){ return t+Math.max(0.1,S.seggi[id]||0); },0); };
  [[da,-n],[a,n]].forEach(function(l){ var tot=peso(l[0]);
    l[0].forEach(function(id){ var d=l[1]*Math.max(0.1,S.seggi[id]||0)/tot;
      S.seggi[id]=Math.max(0,(S.seggi[id]||0)+d); S.forze[id]=Math.max(0.5,(S.forze[id]||0)+d);
      S.ancoraTappa[id]=(S.ancoraTappa[id]||0)+d; }); });
}
/* called once by startGame (government) and startOpposizione, after seats and government coalition exist */
function partenzaEquilibrio(){
  if(!porte2On() || !S.seggi || !S.forze || (typeof LAMPO!=='undefined' && LAMPO)) return;
  var t=PARTENZA_PORTE[S.usura.porta], obiettivo=t && t[S.opposizione?'opposiz':'governo']; if(!obiettivo) return;
  var mio=S.partito, altri=PAESE.partiti.map(function(p){ return p.id; }).filter(function(id){ return id!==mio && (S.seggi[id]||0)>0; });
  for(var i=0;i<60;i++){
    if(S.opposizione){
      if(maggioranzaCamere(S.coalizione)>=obiettivo && !(PAESE.sfiduciaCostruttiva && criccaMia().seggi>=50)) break;
      porte2Sposta([mio], [S.governoAvversario], 1);
      if(S.camera2) S.camera2={ seggi:calcSeggiAlta(S.seggi, S.year), anno:S.year };
    } else {
      var miei=[mio].concat(senzaAppoggio(compatibiliMiei(S.seggi), mio).map(function(p){ return p.id; }));
      if(seggiCoalizione(miei,S.seggi)>=obiettivo) break;
      porte2Sposta(altri, [mio], 1);
      if(S.camera2) S.camera2={ seggi:calcSeggiAlta(S.seggi, S.year), anno:S.year };
    }
  }
  S.forzePrev=Object.assign({},S.forze); S.tappaForzaPrec=S.forze[mio];
  if(S.forzaUrnaPrec!=null) S.forzaUrnaPrec=S.forze[mio];
}

/* RD-CALIBRA:BEGIN — wear a month added in the [2nd, 3rd and later] consecutive government mandate, times the luck of the mandate; negative =
   relief (in many doors of the past the old incumbency wear made the second vote a certain loss). Written by .claude/rd-calibra.js */
const MANDATI_PORTE={"svezia/presente":[-1.5,-1.7],"italia/presente":[0.09,0.09],"germania/presente":[-0.06,-0.04],"regnounito/presente":[0.25,0.175],"usa/presente":[0.4,0.4],"francia/presente":[0.21,0.21],"italia/italia1950":[-0.8,-0.35],"italia/italia1960":[0.025,-0.2],"italia/italia1970":[-1.6,-0.4],"italia/italia1990":[-1.6,-0.088],"italia/italia2000":[-0.8,-1],"regnounito/uk1950":[0.113,0.2],"regnounito/uk1960":[-0.1,-0.3],"regnounito/uk1970":[0,0.013],"regnounito/uk1990":[-0.4,-3.2],"regnounito/uk2000":[-0.8,-0.5],"germania/de1950":[0.2,0.1],"germania/de1960":[-2.8,-1.2],"germania/de1980":[0.1,0.05],"germania/de1990":[-2.1,-1.6],"germania/de2000":[-0.4,-0.05],"francia/fr1950":[-8,-6],"francia/fr1980":[-0.6,-0.5],"francia/fr1990":[-0.45,-0.3],"francia/fr2000":[-0.2,-0.35],"francia/fr1960":[-0.4,-0.188],"francia/fr1970":[-0.6,0],"regnounito/uk1980":[-0.05,-0.6],"italia/italia1980":[0.15,-0.588]};
/* RD-CALIBRA:END */
/* round E (S.usura.v=3): doors on a knife edge at the FIRST vote get a luck of plus or minus this wear a month, drawn at the start */
const SORTE_PORTE={ 'francia/fr1950':0.5 };
/* doors where the public accounts must count more: deficit points above the threshold cost `extra`, accounts in order earn `rida`,
   and the relief can pile up to `fondo` */
const CONTI_PORTE={ 'regnounito/uk1970':{ extra:0.35, rida:0.15, fondo:5 } };
function contiPorta(){ var P=(typeof globalThis!=='undefined') ? globalThis.__USURA_PROVA : null; return (porte2On() && S.usura.v===3) ? ((P && P.conti) || CONTI_PORTE[S.usura.porta] || null) : null; }
/* RC-CALIBRA:BEGIN */
const USURA_PORTE={"italia/presente":0.075,"francia/presente":-0.3,"usa/presente":-0.175,"regnounito/presente":0.075,"germania/presente":0.67,"italia/italia1950":0.725,"italia/italia1970":-0.018,"italia/italia1960":0.438,"regnounito/uk1950":-0.488,"regnounito/uk1960":-0.05,"regnounito/uk1970":-0.05,"regnounito/uk1980":0.138,"regnounito/uk1990":0.5,"regnounito/uk2000":0.238,"francia/fr1950":0.2,"francia/fr1960":-0.05,"francia/fr1970":0.2,"francia/fr1980":0.463,"francia/fr1990":-0.05,"francia/fr2000":0.55,"germania/de1950":0.671,"germania/de1960":2.525,"germania/de1970":0.2,"germania/de1980":-0.15,"germania/de1990":2.638,"germania/de2000":0.138,"usa/us1950":0.238,"usa/us1960":0.253,"usa/us1970":0.253,"usa/us1980":0.288,"usa/us1990":-0.112,"usa/us2000":-0.05,"italia/italia2000":0.375,"italia/italia1990":0.012,"italia/italia1980":-0.488,"australia/presente":0.638,"india/presente":-0.112,"sudafrica/presente":0.725,"argentina/presente":0.463,"giappone/presente":0.638,"canada/presente":0.9,"spagna/presente":0.288,"coreasud/presente":0.463,"brasile/presente":-0.675,"messico/presente":0.075,"nigeria/presente":0.2,"danimarca/presente":0.463,"paesibassi/presente":0.55,"svezia/presente":2.1,"norvegia/presente":0.55,"belgio/presente":0.138};
const VENTO_PORTE={"italia/presente":29.5,"francia/presente":16.9,"usa/presente":33.3,"regnounito/presente":20,"germania/presente":27.5,"italia/italia1950":0,"italia/italia1970":12.2,"italia/italia1960":13,"regnounito/uk1950":31.9,"regnounito/uk1960":14.6,"regnounito/uk1970":11,"regnounito/uk1980":13.3,"regnounito/uk1990":14.5,"regnounito/uk2000":12.2,"francia/fr1950":12,"francia/fr1960":28.6,"francia/fr1970":31.7,"francia/fr1980":21,"francia/fr1990":35.3,"francia/fr2000":25.2,"germania/de1950":30.9,"germania/de1960":0,"germania/de1970":15.5,"germania/de1980":29.9,"germania/de1990":0,"germania/de2000":0,"usa/us1950":26.4,"usa/us1960":24.7,"usa/us1970":29.2,"usa/us1980":21.7,"usa/us1990":27.9,"usa/us2000":27.4,"italia/italia2000":16.7,"italia/italia1990":22.1,"italia/italia1980":5.5,"australia/presente":31.2,"india/presente":29.8,"sudafrica/presente":37.7,"argentina/presente":34.3,"giappone/presente":34.9,"canada/presente":28,"spagna/presente":32,"coreasud/presente":33.5,"brasile/presente":0,"messico/presente":33.4,"nigeria/presente":12,"danimarca/presente":32,"paesibassi/presente":28,"svezia/presente":30.6,"norvegia/presente":32,"belgio/presente":32};
/* RC-CALIBRA:END */
function usuraAttiva(){ return !!(!(typeof globalThis!=='undefined' && globalThis.__USURA_PROVA && globalThis.__USURA_PROVA.off) && typeof CARRIERA_USURA!=='undefined' && CARRIERA_USURA && typeof S!=='undefined' && S && S.usura && S.livello===3 && !(typeof LAMPO!=='undefined' && LAMPO)); }
function voceCarrieraOn(){ return usuraAttiva() && !!S.opposizione; }
/* PANEL-RD #porte: the doors retuned in round D; with the switch off the round C tables above apply */
const PORTE2_TAVOLA={ usura:{ 'regnounito/uk1970':-0.08, 'francia/fr1950':4.1 }, vento:{ 'germania/de1960':8 } };
function usuraValore(tipo){
  var P=(typeof globalThis!=='undefined') ? globalThis.__USURA_PROVA : null;   // the calibration bench only
  if(P && P[tipo]!=null) return P[tipo];
  if(porte2On() && PORTE2_TAVOLA[tipo][S.usura.porta]!=null) return PORTE2_TAVOLA[tipo][S.usura.porta];
  var v=(tipo==='vento' ? VENTO_PORTE : USURA_PORTE)[S.usura.porta]; return v||0;
}
/* what the next month adds to the wear (positive = the government loses) */
function porte2Crescita(){
  if(!porte2On()) return 0;
  var u=S.usura, P=(typeof globalThis!=='undefined') ? globalThis.__USURA_PROVA : null, m=MANDATI_PORTE[u.porta], sorte=(typeof u.sorte==='number') ? u.sorte : 1;
  if(!u.seq) return (u.v===3 && SORTE_PORTE[u.porta] && typeof u.sorte==='number') ? SORTE_PORTE[u.porta]*(sorte-1) : 0;
  if(u.v===2 && S.scenario!=='presente') return 0;   // careers of round D: present-day only
  var i=Math.min(u.seq,2)-1, k=(P && P.k && P.k[i]!=null) ? P.k[i] : (m ? m[i] : (S.scenario==='presente' ? PORTE2_K.altri : 0));
  return k*sorte;
}
function porte2Sorte(){ return S.usura.seq ? (S.usura.v===3 || S.scenario==='presente') : (S.usura.v===3 && !!SORTE_PORTE[S.usura.porta]); }
function usuraMensile(){ return usuraValore('usura') + porte2Crescita(); }
function usuraPasso(){
  var d=usuraMensile(), def=(typeof computeDeficit==='function') ? computeDeficit() : (S.ind.deficit||0), m=d, c=contiPorta();
  if(def>USURA_K.soglia) m+=(def-USURA_K.soglia)*((c ? c.extra : USURA_K.extra)+Math.max(0,d)*USURA_K.molt);
  else m-=c ? c.rida : USURA_K.ridaConti;
  if((S.ind.consenso||0)>USURA_K.approva) m-=USURA_K.ridaApprova;
  return m;
}
function usuraLimiti(){ var d=usuraMensile()*USURA_K.mesiTetto; var c=contiPorta(); return { min:Math.min(0,d)-(c ? c.fondo : 0), max:Math.max(USURA_K.tetto,d) }; }
/* for the goal line (another file): {mensile, totale, tetto} in anchor points lost by the government (negative = gained);
   in opposition totale = the headwind and mensile = the Voice's monthly effect on the polls (positive = the player gains). null = no rule. */
function usuraInfo(){
  if(!usuraAttiva()) return null;
  if(S.opposizione) return { mensile:voceCarrieraPunti(), totale:usuraVento(), tetto:usuraValore('vento') };
  var L=usuraLimiti(), tot=(S.usura.chi===S.mandate) ? S.usura.tot : 0;
  return { mensile:clamp(tot+usuraPasso(), L.min, L.max)-tot, totale:tot, tetto:L.max };
}
/* x anchor points to `lato` (negative = from it), shared by anchor size; the others take the opposite */
function usuraDelta(lato, x){
  if(!x) return null;
  var a=function(p){ return Math.max(1, p.forzaAncora!=null ? p.forzaAncora : p.forza); }, sa=0, sb=0, out={};
  PAESE.partiti.forEach(function(p){ if(lato.indexOf(p.id)>-1) sa+=a(p); else sb+=a(p); });
  if(!sa || !sb) return null;
  PAESE.partiti.forEach(function(p){ out[p.id]=(lato.indexOf(p.id)>-1) ? x*a(p)/sa : -x*a(p)/sb; });
  return out;
}
/* is this career's vote a duel between two candidates (the rule of testaATesta)? */
function usuraDuello(){ return PAESE.comeSiVince!=='parlamentare' && !(typeof urnaLegislativa==='function' && urnaLegislativa()); }
/* the player's side in opposition: in a duel, the same split as the count (testaATesta): me and whoever is closer to me than to the rival.
   bloccoNotte() would put the rival himself on my side where he is a "compatible" party (Brazil). */
function usuraLato(){
  if(!usuraDuello()) return bloccoNotte();
  var tt=testaATesta(), meA=mioPartito().asse, oa=tt.opp.asse;
  return [S.partito].concat(PAESE.partiti.filter(function(p){ return p.id!==S.partito && p.id!==tt.opp.id && Math.abs(p.asse-meA)<Math.abs(p.asse-oa); }).map(function(p){ return p.id; }));
}
/* PANEL-RI #opposizione (switch CARRIERA_OPP3, js/core.js; only NEW present-day careers, S.usura.op=1). A leader of the opposition was
   removed within a year or so: the whole headwind sat on the anchors from month 1, a rival government without a majority fell at month 13,
   and under half the opening strength the party closed the career on the spot. Now:
   1. the headwind grows to its full size over OPP3_K.rampa months (S.usura.mo = months in opposition, 0 again after a government);
   2. the rival government is safe for OPP3_K.grazia months (probSfiduciaAvversario), not 12;
   3. a collapse first brings an ultimatum (S.usura.ult = month of it), and the career ends only if the party is still under the line
      OPP3_K.ultimatum months later. Back over the line, the ultimatum is withdrawn. */
const OPP3_K={ rampa:24, grazia:24, ultimatum:6, caduta:0.35 };
function opp3On(){ return !!(S && S.usura && S.usura.op===1); }
function usuraVento(){ var v=usuraValore('vento'); return opp3On() ? v*Math.min(1,(S.usura.mo||0)/OPP3_K.rampa) : v; }
/* true = the party removes you now. Called once a month with the verdict of the old rule */
function opp3Crollo(sotto){
  if(!opp3On()) return sotto;
  var ora=S.year*12+S.month, u=S.usura;
  if(!sotto){ if(u.ult){ delete u.ult; S.log.unshift({t:T('Il partito'), x:T('I sondaggi risalgono: il partito ritira l’ultimatum.')}); } return false; }
  if(!u.ult){ u.ult=ora; S.log.unshift({t:T('Il partito'), x:T('Ultimatum: %N mesi per risalire nei sondaggi, o il congresso ti sostituisce.').replace('%N', OPP3_K.ultimatum)}); return false; }
  return ora-u.ult>=OPP3_K.ultimatum;
}
function opp3Riga(){
  if(!opp3On() || !S.opposizione || !S.usura.ult) return '';
  var m=Math.max(0, OPP3_K.ultimatum-(S.year*12+S.month-S.usura.ult));
  return ' <b style="color:var(--neg)">'+T('Ultimatum del partito: torna sopra il %S% entro %N mesi.').replace('%S', fmt(sogliaCrollo(f0Crollo()),1)).replace('%N', m)+'</b>';
}
/* once a month, from evolvePartiti */
function usuraMese(){
  if(!usuraAttiva()) return null;
  if(S.opposizione){ S.usura.chi=null; S.usura.tot=0; if(opp3On()) S.usura.mo=(S.usura.mo||0)+1; return usuraDelta(usuraLato(), -usuraVento()); }
  if(S.usura.mo) S.usura.mo=0; if(S.usura.ult) delete S.usura.ult;
  if(S.usura.chi!==S.mandate){ if(porte2On()) { S.usura.seq=(S.usura.chi==null) ? 0 : (S.usura.seq||0)+1; if(porte2Sorte()) S.usura.sorte=2*Math.random(); else delete S.usura.sorte; } S.usura.chi=S.mandate; S.usura.tot=0; }
  var L=usuraLimiti(); S.usura.tot=clamp(S.usura.tot+usuraPasso(), L.min, L.max);
  return usuraDelta(bloccoNotte(), -S.usura.tot);
}
function voceCarrieraPunti(){ return (lampoRVoce()-USURA_K.voceZero)/10*USURA_K.voceK; }
function voceCarrieraMese(){
  if(!voceCarrieraOn() || !S.forze) return;
  var x=voceCarrieraPunti(), prev=S.forzePrev;
  if(usuraDuello()) lampoRSpinta(x);
  else applicaSlancio(bloccoNotte(), x);
  S.forzePrev=prev;
}
/* the one line on the government / opposition panel */
function usuraRiga(){
  var u=usuraInfo(); if(!u) return '';
  var n=function(x){ var y=Math.round(x*10)/10; return '<b class="mono" style="color:'+(y>0 ? 'var(--pos)' : y<0 ? 'var(--neg)' : 'inherit')+'">'+(y>0 ? '+' : '')+fmt(y,1)+'</b>'; }, t;
  if(S.opposizione) t=T('La tua Voce %V (Visibilità %A, Credibilità %C): %N al mese nei sondaggi; sopra %Z salgono.').replace('%V', '<b class="mono">'+fmt(lampoRVoce(),0)+'</b>').replace('%A', fmt(S.visibilita||0,0)).replace('%C', fmt(S.credibilita||0,0)).replace('%N', n(u.mensile)).replace('%Z', USURA_K.voceZero);
  else t=T('Logorio del potere: %N al mese per il tuo blocco (finora %T). Lo frenano consenso sopra %A e deficit entro il %S%.').replace('%N', n(-u.mensile)).replace('%T', n(-u.totale)).replace('%A', USURA_K.approva).replace('%S', USURA_K.soglia);
  return '<div class="contorno usura-riga" style="font-size:12px;color:var(--mut);line-height:1.45;margin:0 2px 10px">'+t+opp3Riga()+'</div>';
}
