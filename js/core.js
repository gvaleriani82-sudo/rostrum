/* ============================================================================================================
   L30-1 — IL NOME DELLA LINEA STORICA. Fino a oggi la linea italiana si chiamava 'italia1950', lo stesso nome
   del tag-decade delle sue prime carte: due cose diverse con lo stesso nome, per caso. Con lo scenario che parte
   nel 1970 (e domani l'80, il '90) quel nome sarebbe diventato una bugia permanente — la classe d'errore del
   commento stale. Da qui: **LINEA_IT e la LINEA** (il binario, che va dal 1950 a oggi), **italia1950/60/70 sono
   i TAG-DECADE** del contenuto. `S.era` porta la LINEA; il decennio si deriva da `S.year` dentro LINEE_STORICHE.
   ============================================================================================================ */
const LINEA_IT = 'italia_repubblica';
const LINEA_UK = 'uk_postwar';   // L48-1 — la seconda linea storica: il Regno Unito del dopoguerra
/* L93-1 — LA TERZA LINEA: la Francia. Il nome dice la cosa che la rende diversa dalle altre due — la linea
   attraversa DUE repubbliche. La IV (1946-58) è un parlamentare proporzionale con governi che durano mesi; la V
   (dal 1958) è il semipresidenziale che il presente ha già. Il cambio non si simula a metà porta: `fr1950` è
   tutta IV Repubblica e il 1958 è lo snodo che la chiude (decisione D1, `PIANO-LINEA-FRANCIA.md`). */
const LINEA_FR = 'francia_repubbliche';
/* L107-3 — la quarta linea storica, la Germania del dopoguerra (PIANO-LINEA-GERMANIA.md). Nasce qui con il suo cambio
   all'euro; le porte arriveranno con le schede. */
const LINEA_DE = 'germania_repubbliche';
const VALUTA_MARCO = { sym:'DM', mld:'mld marchi', mln:'mln marchi' };   // L107-3: la valuta delle porte tedesche fino al 2001 (valuta: VALUTA_MARCO)
/* L175-1 — la quinta linea storica, gli Stati Uniti del dopoguerra (PIANO-LINEA-USA.md): presidenziale, due partiti, il Congresso
   derivato di L173-2; niente changeover (il dollaro resta il dollaro). */
const LINEA_US = 'usa_dopoguerra';
const VALUTA_DOLLARO = { sym:'$', mld:'mld dollari', mln:'mln dollari' };   // L175-1 (L171-4 §9): la valuta delle porte americane

"use strict";
/* ============================================================
   CORE — basi condivise da tutti gli altri file.
   Caricato per primo. Contiene: piccoli helper di formato,
   costanti del gioco e lo STATO globale della partita.
   ============================================================ */

/* PANEL-R4 #13 — the demo slice build. One switch, read with `typeof DEMO_SLICE!=='undefined' && DEMO_SLICE`:
   true = no clips and no intro film (stills in their place), no Google Lyria music files. false = the game of before. */
const DEMO_SLICE = true;
/* PANEL-R6 #22b — the local level (mayor, regional president) with accounts that bite and a re-election line at 50.
   true = the rules of LOCALE_CONTI (js/game.js) for every career that STARTS from now on; false = the local game of before
   (line at 40, free spending). A career already saved keeps the rules it started with either way. */
const LOCALE_CONTI_VERI = true;
/* PANEL-RC #governo — careers that START from now on play with the wear of power (in government) and the Voice (in opposition):
   js/carriera-governo.js. false = the careers of before. */
const CARRIERA_USURA = true;
/* PANEL-RD #porte — three incoherent door starts, the headwind side in opposition and a mild growth of the wear with each consecutive mandate
   (js/carriera-governo.js), new careers only; false = the game of branch roundc. */
const CARRIERA_PORTE2 = true;
/* PANEL-RC #scala — the career ladder (js/carriera-scala.js) for careers that start from now on; false = the game of branch roundb. */
const RC_SCALA = true;
/* PANEL-RD #italia — careers that start from now on as an Italian meet the 36 cards of js/carte-italia.js; false = the game of branch roundc. */
const RD_ITALIA = true;
/* PANEL-RF #uk — careers that start from now on as a British politician meet the cards of js/carte-uk.js; false = the game of branch rounde. */
const RF_UK = true;
/* PANEL-RG #usa — careers that start from now on as an American politician meet the cards of js/carte-usa.js; false = the game of branch rf-uk. */
const RG_USA = true;
/* PANEL-RH #germania — careers that start from now on as a German politician meet the cards of js/carte-germania.js; false = the game of branch rg-usa. */
const RH_GERMANIA = true;
/* PANEL-RH #francia — careers that start from now on as a French politician meet the cards of js/carte-francia.js; false = the game of branch rg-usa. */
const RH_FRANCIA = true;
/* PANEL-RI #opposizione — new present-day careers: the opposition leader is not removed within the first year (js/carriera-governo.js); false = before. */
const CARRIERA_OPP3 = true;
/* PANEL-RI #germania — new careers in present-day Germany: the declared alliances (`alleati`, PAESI.germania), nobody with the AfD; a player who leads the AfD keeps the old rule; false = before. */
const ALLEATI_DE = true;
/* PANEL-R6 #21 — the desktop layout. 'S+' = the dark desktop skin with header icons, the fixed decision column and large stills
   (js/desk.js, css/r6-shell.css); 'S' = the light Stage 1 layout. Desktop only (1000 px wide or more, landscape): the phone never changes.
   To compare without editing: open the page with ?layout=S or ?layout=Splus. */
const DESK_LAYOUT = 'S+';
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const fmt=(n,d=1)=>{ const s=Number(n).toFixed(d); return (typeof curLang==='function'&&curLang()==='en')?s:s.replace('.',','); };   // i18n: punto decimale in EN, virgola in IT
const sign=(n,d=1)=>(n>0?'+':'')+fmt(n,d);
const MONTHS=["Gennaio","Febbraio","Marzo","Aprile","Maggio","Giugno","Luglio","Agosto","Settembre","Ottobre","Novembre","Dicembre"];
const PROF={tecnico:"Tecnico",progressista:"Progressista",conservatore:"Conservatore",populista:"Populista"};
/* Colori profilo (chip/avatar): HEX, così la tinta inline `${PROFCOL[p]}22` (8 cifre = ~13% alpha) è CSS valido.
   Tema scuro archiviato: tecnico #6f93d6, progressista #3fae74, conservatore #8f86d8, populista #e3b04b. */
const PROFCOL={tecnico:"#2f6fbf",progressista:"#1a7d44",conservatore:"#6a4fb0",populista:"#946112"};

/* Stato globale del gioco.
   S   = partita in corso (null finché non si inizia).
   APT = stato temporaneo della schermata di nomina dei ministri. */
let S=null, APT=null;
/* livello di difficoltà scelto nella schermata iniziale (transitorio finché non parte la partita;
   poi salvato in S.diff e non più modificabile). */
let chosenDiff='normale';
/* paese e partito scelti nella schermata iniziale (transitori; il partito finisce in S.partito).
   chosenPartito viene impostato da setCountry() sul partito più forte del paese scelto. */
let chosenCountry='italia', chosenPartito=null;
/* Build B — scenario d'epoca scelto nel setup: 'presente' (default, com'era) o un id di SCENARI (es. 'italia1950'). */
let chosenScenario='presente';
/* ruolo d'avvio scelto nella schermata iniziale: 'governo' (default, com'era) o 'opposizione' (parti da sfidante). */
let chosenMode='governo';
/* schermata "Chi sei" (sistema narrativo, lotto 2): raccolta transitoria come APT — initStatoBase la copia
   in S.personaggio/S.eta e applica i crediti d'esordio. null = saltata → personaggio neutro. */
let CREA=null;
