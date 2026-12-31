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
/* RC-CALIBRA:BEGIN */
const USURA_PORTE={"italia/presente":0.075,"francia/presente":-0.237,"usa/presente":-0.237,"regnounito/presente":-0.01,"germania/presente":0.412,"italia/italia1950":0.725,"italia/italia1970":-0.018,"italia/italia1960":0.438,"regnounito/uk1950":-0.488,"regnounito/uk1960":-0.05,"regnounito/uk1970":-0.05,"regnounito/uk1980":0.138,"regnounito/uk1990":0.5,"regnounito/uk2000":0.238,"francia/fr1950":0.2,"francia/fr1960":-0.05,"francia/fr1970":0.2,"francia/fr1980":0.463,"francia/fr1990":-0.05,"francia/fr2000":0.55,"germania/de1950":0.671,"germania/de1960":2.525,"germania/de1970":0.2,"germania/de1980":-0.15,"germania/de1990":2.638,"germania/de2000":0.138,"usa/us1950":0.238,"usa/us1960":0.253,"usa/us1970":0.253,"usa/us1980":0.288,"usa/us1990":-0.112,"usa/us2000":-0.05,"italia/italia2000":0.375,"italia/italia1990":0.012,"italia/italia1980":-0.488,"australia/presente":0.638,"india/presente":-0.112,"sudafrica/presente":0.725,"argentina/presente":0.463,"giappone/presente":0.638,"canada/presente":0.9,"spagna/presente":0.288,"coreasud/presente":0.463,"brasile/presente":-0.675,"messico/presente":0.075,"nigeria/presente":0.2,"danimarca/presente":0.463,"paesibassi/presente":0.55,"svezia/presente":0.2,"norvegia/presente":0.55,"belgio/presente":0.138};
const VENTO_PORTE={"italia/presente":29.5,"francia/presente":16.9,"usa/presente":33.3,"regnounito/presente":7.9,"germania/presente":25.4,"italia/italia1950":0,"italia/italia1970":12.2,"italia/italia1960":13,"regnounito/uk1950":31.9,"regnounito/uk1960":14.6,"regnounito/uk1970":11,"regnounito/uk1980":13.3,"regnounito/uk1990":14.5,"regnounito/uk2000":12.2,"francia/fr1950":12,"francia/fr1960":28.6,"francia/fr1970":31.7,"francia/fr1980":21,"francia/fr1990":35.3,"francia/fr2000":25.2,"germania/de1950":30.9,"germania/de1960":0,"germania/de1970":15.5,"germania/de1980":29.9,"germania/de1990":0,"germania/de2000":0,"usa/us1950":26.4,"usa/us1960":24.7,"usa/us1970":29.2,"usa/us1980":21.7,"usa/us1990":27.9,"usa/us2000":27.4,"italia/italia2000":16.7,"italia/italia1990":22.1,"italia/italia1980":5.5,"australia/presente":31.2,"india/presente":29.8,"sudafrica/presente":37.7,"argentina/presente":34.3,"giappone/presente":34.9,"canada/presente":-13.5,"spagna/presente":32,"coreasud/presente":33.5,"brasile/presente":-45,"messico/presente":33.4,"nigeria/presente":-29.2,"danimarca/presente":32,"paesibassi/presente":17.2,"svezia/presente":30.6,"norvegia/presente":-13.5,"belgio/presente":-4.5};
/* RC-CALIBRA:END */
function usuraAttiva(){ return !!(!(typeof globalThis!=='undefined' && globalThis.__USURA_PROVA && globalThis.__USURA_PROVA.off) && typeof CARRIERA_USURA!=='undefined' && CARRIERA_USURA && typeof S!=='undefined' && S && S.usura && S.livello===3 && !(typeof LAMPO!=='undefined' && LAMPO)); }
function voceCarrieraOn(){ return usuraAttiva() && !!S.opposizione; }
function usuraValore(tipo){
  var P=(typeof globalThis!=='undefined') ? globalThis.__USURA_PROVA : null;   // the calibration bench only
  if(P && P[tipo]!=null) return P[tipo];
  var v=(tipo==='vento' ? VENTO_PORTE : USURA_PORTE)[S.usura.porta]; return v||0;
}
/* what the next month adds to the wear (positive = the government loses) */
function usuraPasso(){
  var d=usuraValore('usura'), def=(typeof computeDeficit==='function') ? computeDeficit() : (S.ind.deficit||0), m=d;
  if(def>USURA_K.soglia) m+=(def-USURA_K.soglia)*(USURA_K.extra+Math.max(0,d)*USURA_K.molt);
  else m-=USURA_K.ridaConti;
  if((S.ind.consenso||0)>USURA_K.approva) m-=USURA_K.ridaApprova;
  return m;
}
function usuraLimiti(){ var d=usuraValore('usura')*USURA_K.mesiTetto; return { min:Math.min(0,d), max:Math.max(USURA_K.tetto,d) }; }
/* for the goal line (another file): {mensile, totale, tetto} in anchor points lost by the government (negative = gained);
   in opposition totale = the headwind and mensile = the Voice's monthly effect on the polls (positive = the player gains). null = no rule. */
function usuraInfo(){
  if(!usuraAttiva()) return null;
  if(S.opposizione) return { mensile:voceCarrieraPunti(), totale:usuraValore('vento'), tetto:usuraValore('vento') };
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
/* once a month, from evolvePartiti */
function usuraMese(){
  if(!usuraAttiva()) return null;
  if(S.opposizione){ S.usura.chi=null; S.usura.tot=0; return usuraDelta(usuraLato(), -usuraValore('vento')); }
  if(S.usura.chi!==S.mandate){ S.usura.chi=S.mandate; S.usura.tot=0; }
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
  return '<div class="contorno usura-riga" style="font-size:12px;color:var(--mut);line-height:1.45;margin:0 2px 10px">'+t+'</div>';
}
