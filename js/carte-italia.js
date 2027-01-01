/* PANEL-RD #italia — 36 cards for present-day Italy, pushed into the existing pools (loaded after js/data.js).
   On only in careers that START with RD_ITALIA on (js/core.js) as an Italian: S.rdIt = {card id: month last seen}.
   A card does not come back for RD_IT_PAUSA months; RD_IT_BONUS is the chance that a draw from a pool takes one of them.
   No S.rdIt (switch off, older save, other country) = no card eligible and no random number drawn. */
"use strict";
const RD_IT_BONUS=0.3, RD_IT_BONUS_ALTRI=0.5, RD_IT_PAUSA=24;   // PANEL-RH: 0.5 outside the head of government, whose pools are drawn from less often
function rdItQuota(){ return (S.livello===3 && !S.opposizione) ? RD_IT_BONUS : RD_IT_BONUS_ALTRI; }
/* PANEL-RF #uk — the same machinery for other countries: each deck file adds its own row (card id prefix + its switch in js/core.js). */
const RD_PAESI={ italia:{ prefisso:'itx_', acceso:function(){ return typeof RD_ITALIA!=='undefined' && RD_ITALIA; } } };
function rdItMia(id){ const p=RD_PAESI[S.paese]; return !!p && String(id).indexOf(p.prefisso)===0; }
function rdItNuova(paese){ const p=RD_PAESI[paese]; if(p && p.acceso() && !(typeof LAMPO!=='undefined' && LAMPO)) S.rdIt={}; }
function rdItOn(id){ if(typeof S==='undefined' || !S || !S.rdIt || !rdItMia(id)) return false; const u=S.rdIt[id]; return u==null || (S.year*12+S.month)-u>=RD_IT_PAUSA; }
function rdItBonus(pool){
  if(typeof S==='undefined' || !S || !S.rdIt || !pool) return null;
  const mie=pool.filter(function(c){ return c.rdIt; }); if(!mie.length || Math.random()>=rdItQuota()) return null;
  const nuove=mie.filter(function(c){ return S.rdIt[c.id]==null; }), da=nuove.length?nuove:mie;
  return da[Math.floor(Math.random()*da.length)];
}
function rdItSegna(item){
  if(!S || !S.rdIt) return;
  (item?[item]:(S.agenda||[])).forEach(function(a){ const id=a && a.data && a.data.id; if(id && rdItMia(id)) S.rdIt[id]=S.year*12+S.month; });
}
EVENTS.push(
  {id:"itx_manovra", rdIt:true, paesi:['italia'], era:'contemporanea', kick:"Conti del governo", cond:()=>rdItOn("itx_manovra")&&S.livello===3&&!S.opposizione, t:"La manovra va a Bruxelles",
   text:"La legge di bilancio è chiusa: la maggioranza ha aggiunto, la Commissione europea vorrebbe togliere. Entrambe chiedono una risposta entro la settimana.", ch:[
   {l:"Riscrivi i saldi insieme a Bruxelles", e:"I mercati apprezzano; le promesse dimagriscono", costo:{debito:-1.2}, f:()=>{ S.ind.debt-=1.2; S.gMod-=0.2; gd('imprenditori',3); gd('pensionati',-4); gd('lavoratori',-3); }},
   {l:"Difendi il testo com'è", e:"La maggioranza applaude; i conti pagano", costo:{debito:1.5}, f:()=>{ S.ind.debt+=1.5; gd('lavoratori',4); gd('pensionati',3); gd('imprenditori',-4); repd(-3); }},
   {l:"Rinvia le misure più care all'anno prossimo", e:"Nessuno perde oggi; nessuno ti crede del tutto", f:()=>{ tutteCorrenti(-4); repd(-1); gd('cetomedio',-2); }} ]},
  {id:"itx_spread", rdIt:true, paesi:['italia'], era:'contemporanea', kick:"Crisi del debito", cond:()=>rdItOn("itx_spread")&&S.livello===3&&!S.opposizione&&S.ind.debt>125, t:"Lo spread torna a salire",
   text:"Il differenziale con i titoli tedeschi si allarga e torna la parola che i telegiornali pronunciano come un malanno di stagione.", ch:[
   {l:"Annunci tagli di spesa subito", e:"I mercati si calmano; i ministeri no", costo:{debito:-1}, f:()=>{ S.ind.debt-=1; S.gMod-=0.3; gd('imprenditori',4); gd('lavoratori',-5); gd('giovani',-3); tutteCorrenti(-3); }},
   {l:"Rassicuri a parole e aspetti", e:"Costa poco oggi; se non basta, di più domani", costo:{debito:1}, f:()=>{ S.ind.debt+=1; repd(-3); gd('cetomedio',-2); }},
   {l:"Proponi un prelievo straordinario sui grandi patrimoni", e:"Conti al sicuro; capitali in agitazione", costo:{debito:-1.5}, f:()=>{ S.ind.debt-=1.5; gd('imprenditori',-8); gd('cetomedio',-4); gd('lavoratori',4); gd('giovani',2); }} ]},
  {id:"itx_acciaieria", rdIt:true, paesi:['italia'], era:'contemporanea', kick:"Crisi industriale", cond:()=>rdItOn("itx_acciaieria")&&S.livello===3&&!S.opposizione, t:"L'acciaieria: il lavoro o l'aria",
   text:"Il grande impianto siderurgico del Sud perde soldi e preoccupa i medici. La città è divisa, spesso dentro la stessa famiglia.", ch:[
   {l:"Lo Stato entra e finanzia la riconversione", e:"Lavoro salvo e aria migliore; conto salato", costo:{debito:2}, f:()=>{ S.ind.debt+=2; S.ind.ambiente+=4; gd('lavoratori',6); gd('cetomedio',-3); gd('imprenditori',-2); }},
   {l:"Proroghi la produzione così com'è", e:"Gli stipendi arrivano; i referti anche", f:()=>{ S.ind.ambiente-=4; S.ind.sanita-=2; gd('lavoratori',3); gd('imprenditori',3); gd('giovani',-5); }},
   {l:"Chiudi l'area a caldo e paghi gli ammortizzatori", e:"La città respira; la busta paga no", costo:{debito:1}, f:()=>{ S.ind.debt+=1; S.uMod+=0.3; S.ind.ambiente+=6; gd('giovani',4); gd('lavoratori',-8); gd('imprenditori',-4); }} ]}
);
DOSSIERS.push(
  {id:"itx_pensioni", rdIt:true, paesi:['italia'], era:'contemporanea', min:"lavoro", kick:"Welfare", cond:()=>rdItOn("itx_pensioni")&&S.livello===3&&!S.opposizione, t:"Pensioni, l'ennesima riforma",
   text:"Sta per scadere l'ultima deroga per uscire prima. Il ministro porta tre tabelle; in tutte, qualcuno lavora più di quanto sperava.", ch:[
   {l:"Allarga le uscite anticipate", e:"Chi è vicino esulta; il conto va ai più giovani", pleases:'populista',costo:{debito:1.2}, f:()=>{ S.ind.debt+=1.2; gd('pensionati',5); gd('lavoratori',3); gd('giovani',-4); }},
   {l:"Lascia scadere la deroga", e:"Conti più solidi, piazze più piene", pleases:'tecnico',costo:{debito:-0.9}, f:()=>{ S.ind.debt-=0.9; gd('lavoratori',-5); gd('pensionati',-3); gd('imprenditori',2); }},
   {l:"Uscita flessibile con assegno ridotto", e:"Libertà di scelta, pagata da chi la esercita", pleases:'conservatore', f:()=>{ gd('cetomedio',2); gd('lavoratori',-2); gd('pensionati',-1); }} ]},
  {id:"itx_cuneo", rdIt:true, paesi:['italia'], era:'contemporanea', min:"economia", kick:"Fisco", cond:()=>rdItOn("itx_cuneo")&&S.livello===3&&!S.opposizione, t:"Il cuneo fiscale",
   text:"Tutti vogliono buste paga più pesanti e costo del lavoro più leggero. Il disaccordo, puntuale, è su chi paga la differenza.", ch:[
   {l:"Taglio per i redditi bassi, in deficit", e:"Netto più alto; debito pure", pleases:'progressista',costo:{debito:1}, f:()=>{ S.ind.debt+=1; gd('lavoratori',6); gd('giovani',2); gd('imprenditori',-1); }},
   {l:"Taglio per le imprese, coperto da minori detrazioni", e:"Si assume di più; il ceto medio rifà i conti", pleases:'conservatore', f:()=>{ S.uMod-=0.3; gd('imprenditori',5); gd('cetomedio',-5); }},
   {l:"Un taglio piccolo, ma coperto", e:"Serio e quasi invisibile in busta paga", pleases:'tecnico',costo:{debito:-0.2}, f:()=>{ S.ind.debt-=0.2; gd('lavoratori',1); gd('cetomedio',1); gd('giovani',-2); }} ]},
  {id:"itx_cartelle", rdIt:true, paesi:['italia'], era:'contemporanea', min:"economia", kick:"Fisco", cond:()=>rdItOn("itx_cartelle")&&S.livello===3&&!S.opposizione, t:"La «pace fiscale»",
   text:"Milioni di cartelle mai pagate intasano la riscossione. Un pezzo di maggioranza propone uno sconto e lo chiama riconciliazione.", ch:[
   {l:"Saldo e stralcio per tutti", e:"Cassa subito; chi ha pagato si sente sciocco", pleases:'populista',costo:{debito:-0.4},rischio:4, f:()=>{ S.ind.debt-=0.4; gd('imprenditori',5); gd('cetomedio',1); gd('lavoratori',-4); repd(-2); }},
   {l:"Solo rate lunghe, senza sconti", e:"Equo e lento", pleases:'tecnico', f:()=>{ gd('cetomedio',2); gd('imprenditori',-2); tutteCorrenti(-3); }},
   {l:"Nessuna sanatoria, più controlli incrociati", e:"Entrate vere; partite IVA sul piede di guerra", pleases:'progressista',costo:{debito:-0.8}, f:()=>{ S.ind.debt-=0.8; gd('lavoratori',3); gd('imprenditori',-6); }} ]},
  {id:"itx_bonus_casa", rdIt:true, paesi:['italia'], era:'contemporanea', min:"economia", kick:"Conti del governo", cond:()=>rdItOn("itx_bonus_casa")&&S.livello===3&&!S.opposizione, t:"Il conto del bonus edilizio",
   text:"Il generoso incentivo sulle ristrutturazioni è costato molto più del previsto. Restano cantieri a metà, crediti bloccati e facciate splendide.", ch:[
   {l:"Chiudi il rubinetto subito", e:"I conti respirano; i cantieri si fermano", pleases:'tecnico',costo:{debito:-1.2}, f:()=>{ S.ind.debt-=1.2; S.gMod-=0.3; gd('imprenditori',-6); gd('cetomedio',-3); }},
   {l:"Chiusura graduale e crediti sbloccati", e:"Si salva il salvabile, a spese di tutti", pleases:'progressista',costo:{debito:0.8}, f:()=>{ S.ind.debt+=0.8; gd('imprenditori',3); gd('cetomedio',3); gd('giovani',-3); }},
   {l:"Lo riservi alle case dei redditi bassi", e:"Più equo, più piccolo, più complicato", pleases:'conservatore',costo:{debito:-0.5}, f:()=>{ S.ind.debt-=0.5; S.ind.ambiente+=1; gd('lavoratori',3); gd('cetomedio',-4); gd('imprenditori',-2); }} ]},
  {id:"itx_autonomia", rdIt:true, paesi:['italia'], era:'contemporanea', min:"interno", kick:"Istituzioni", cond:()=>rdItOn("itx_autonomia")&&S.livello===3&&!S.opposizione, t:"Autonomia differenziata",
   text:"Alcune Regioni chiedono più competenze e più risorse. Le altre chiedono prima che cosa resterà a loro.", ch:[
   {l:"Avvia le intese con chi le chiede", e:"Il Nord incassa; il Sud protesta", pleases:'conservatore', f:()=>{ gd('imprenditori',5); gd('cetomedio',2); gd('pensionati',-4); gd('lavoratori',-3); }},
   {l:"Prima si garantiscono i servizi essenziali ovunque", e:"Giusto sulla carta, costoso nei fatti", pleases:'progressista',costo:{debito:1.2}, f:()=>{ S.ind.debt+=1.2; S.ind.sanita+=3; gd('lavoratori',3); gd('imprenditori',-3); }},
   {l:"Tieni tutto in un tavolo di studio", e:"Nessuno strappo; gli alleati contano i mesi", pleases:'tecnico', f:()=>{ tutteCorrenti(-5); gd('pensionati',1); }} ]},
  {id:"itx_processi", rdIt:true, paesi:['italia'], era:'contemporanea', min:"giustizia", kick:"Giustizia", cond:()=>rdItOn("itx_processi")&&S.livello===3&&!S.opposizione, t:"I processi che non finiscono",
   text:"Una causa civile può durare più di un matrimonio. L'Europa lo fa notare, le imprese lo mettono a bilancio.", ch:[
   {l:"Assumi magistrati e cancellieri", e:"Serve davvero; si vede tardi e si paga presto", pleases:'progressista',costo:{debito:0.8}, f:()=>{ S.ind.debt+=0.8; repd(3); gd('giovani',3); gd('cetomedio',-1); }},
   {l:"Filtri e sbarramenti ai ricorsi", e:"Tribunali più leggeri; avvocati in sciopero", pleases:'tecnico', f:()=>{ repd(2); gd('imprenditori',4); gd('cetomedio',-4); gd('lavoratori',-2); }},
   {l:"Sposti le liti minori fuori dalle aule", e:"Rapido ed economico; chi è debole tratta peggio", pleases:'conservatore', f:()=>{ gd('imprenditori',2); gd('lavoratori',-3); gd('pensionati',-1); }} ]},
  {id:"itx_sbarchi", rdIt:true, paesi:['italia'], era:'contemporanea', min:"interno", kick:"Frontiere", cond:()=>rdItOn("itx_sbarchi")&&S.livello===3&&!S.opposizione, t:"Lampedusa e il ricollocamento",
   text:"Il centro sull'isola è pieno oltre misura. Gli altri governi europei esprimono solidarietà, un bene che non occupa posti letto.", ch:[
   {l:"Trasferimenti nelle Regioni, quota per tutti", e:"L'isola respira; i sindaci telefonano", pleases:'progressista',costo:{debito:0.4}, f:()=>{ S.ind.debt+=0.4; gd('cattolici',5); gd('cetomedio',-5); S.ind.sicurezza-=1; }},
   {l:"Blocca i porti alle navi di soccorso", e:"Il messaggio arriva; anche le proteste da fuori", pleases:'populista', f:()=>{ S.ind.sicurezza+=2; repd(-5); gd('cattolici',-5); gd('cetomedio',4); }},
   {l:"Porti il caso a Bruxelles e tieni il punto", e:"Serve tempo; l'isola non ne ha", pleases:'tecnico', f:()=>{ repd(2); gd('cetomedio',-2); gd('giovani',-1); S.ind.sicurezza-=2; }} ]},
  {id:"itx_balneari", rdIt:true, paesi:['italia'], era:'contemporanea', min:"sviluppo", kick:"Turismo", cond:()=>rdItOn("itx_balneari")&&S.livello===3&&!S.opposizione, t:"Le spiagge in concessione",
   text:"Le concessioni balneari vanno messe a gara, lo chiedono le regole europee. Chi ha l'ombrellone da tre generazioni ha un'altra idea.", ch:[
   {l:"Indici le gare quest'anno", e:"Canoni veri e Bruxelles contenta; gestori furiosi", pleases:'tecnico',costo:{debito:-0.4}, f:()=>{ S.ind.debt-=0.4; repd(3); gd('imprenditori',-5); gd('giovani',3); }},
   {l:"Proroga ancora", e:"Estate tranquilla; lettera di richiamo in arrivo", pleases:'populista', f:()=>{ repd(-4); gd('imprenditori',5); gd('giovani',-2); }},
   {l:"Gare con indennizzo a chi ha investito", e:"Un compromesso che scontenta con garbo", pleases:'conservatore',costo:{debito:0.3}, f:()=>{ S.ind.debt+=0.3; repd(1); gd('imprenditori',-1); gd('cetomedio',-1); }} ]},
  {id:"itx_ponte", rdIt:true, paesi:['italia'], era:'contemporanea', min:"infrastrutture", kick:"Infrastrutture", cond:()=>rdItOn("itx_ponte")&&S.livello===3&&!S.opposizione, t:"Il Ponte sullo Stretto",
   text:"Il progetto torna sul tavolo, come fa da decenni. Sulle due sponde c'è chi vede lavoro e chi ricorda che i treni per arrivarci sono lenti.", ch:[
   {l:"Apri i cantieri", e:"Una foto storica e una spesa storica", pleases:'conservatore',costo:{debito:1.8}, f:()=>{ S.ind.debt+=1.8; S.gMod+=0.3; gd('imprenditori',5); gd('lavoratori',3); S.ind.ambiente-=3; gd('giovani',-3); }},
   {l:"Prima strade e ferrovie sulle due sponde", e:"Meno gloria, più coincidenze prese", pleases:'tecnico',costo:{debito:0.8}, f:()=>{ S.ind.debt+=0.8; gd('pensionati',3); gd('lavoratori',2); gd('imprenditori',-2); }},
   {l:"Archivi il progetto", e:"Risparmi; e qualcuno al Sud se la lega al dito", pleases:'progressista', f:()=>{ S.ind.ambiente+=2; gd('imprenditori',-4); gd('giovani',2); tutteCorrenti(-3); }} ]},
  {id:"itx_colle", rdIt:true, paesi:['italia'], era:'contemporanea', min:"interno", kick:"Istituzioni", cond:()=>rdItOn("itx_colle")&&S.livello===3&&!S.opposizione, t:"I rilievi del Colle",
   text:"Dal Quirinale arriva, con la consueta cortesia, l'osservazione che nel tuo decreto c'è dentro un po' di tutto. La cortesia non la rende facoltativa.", ch:[
   {l:"Togli le norme estranee", e:"Istituzioni serene; alleati a mani vuote", pleases:'tecnico', f:()=>{ repd(2); stampad(3); tutteCorrenti(-6); }},
   {l:"Le sposti in un disegno di legge", e:"Forma salva; se ne parlerà con calma, molta calma", pleases:'conservatore', f:()=>{ tutteCorrenti(-2); gd('imprenditori',-2); }},
   {l:"Tiri dritto col testo", e:"La maggioranza incassa; il rapporto si raffredda", pleases:'populista',rischio:3, f:()=>{ tutteCorrenti(5); stampad(-6); repd(-3); }} ]},
  {id:"itx_vertice_magg", rdIt:true, paesi:['italia'], era:'contemporanea', min:"interno", kick:"Politica interna", cond:()=>rdItOn("itx_vertice_magg")&&S.livello===3&&!S.opposizione&&(S.coalizione||[]).length>1, t:"Vertice di maggioranza",
   text:"Cena riservata con gli alleati, annunciata da tre agenzie. Ognuno arriva con una priorità non negoziabile e un appetito negoziabile.", ch:[
   {l:"Una misura bandiera a ciascuno", e:"Pace fino alla prossima cena; la fattura resta", pleases:'populista',costo:{debito:1}, f:()=>{ S.ind.debt+=1; tutteCorrenti(5); gd('cetomedio',1); stampad(-2); }},
   {l:"Una sola priorità, decisa da te", e:"Guida chiara; musi lunghi", pleases:'tecnico', f:()=>{ tutteCorrenti(-6); stampad(4); gd('imprenditori',2); }},
   {l:"Rinvii tutto a un tavolo tecnico", e:"Si esce col sorriso e senza una riga scritta", f:()=>{ tutteCorrenti(1); stampad(-4); gd('giovani',-2); }} ]}
);
OPPOSIZIONE_EV.push(
  {id:"itx_o_fiducia", rdIt:true, paesi:['italia'], era:'contemporanea', delega:"interno", kick:"Opposizione", cond:()=>rdItOn("itx_o_fiducia"), t:"Decreto e fiducia",
   text:"Il governo pone la fiducia su un decreto, togliendo di mezzo i tuoi emendamenti. In opposizione si protestava anche prima: ora tocca a te farlo bene.", ch:[
   {l:"Ostruzionismo fino all'alba", e:"I tuoi si esaltano; fuori si capisce poco", base:6, vis:4, cred:-4, pleases:'populista'},
   {l:"Un intervento solo, sul merito", e:"Poco rumore, buoni verbali", cred:5, vis:-2, stampa:3, pleases:'tecnico'},
   {l:"Appello sull'abuso dei decreti, con le altre opposizioni", e:"Larghezza; e il microfono condiviso", cred:3, gov:-3, vis:-3, corrente:{militanti:-4}} ]},
  {id:"itx_o_sciopero", rdIt:true, paesi:['italia'], era:'contemporanea', delega:"lavoro", kick:"Opposizione", cond:()=>rdItOn("itx_o_sciopero"), t:"Lo sciopero generale",
   text:"I sindacati proclamano lo sciopero contro la manovra. Ti invitano sul palco; i moderati del partito ti invitano a ricordare che hanno figli a scuola e treni da prendere.", ch:[
   {l:"In piazza, in prima fila", e:"La base ti riconosce; il centro cambia canale", base:7, vis:5, centro:-5, gruppi:{lavoratori:4, imprenditori:-4}, pleases:'progressista'},
   {l:"Sostegno a distanza", e:"Nessuno si offende, nessuno si scalda", centro:1, base:-3},
   {l:"Controproposta sulla manovra, niente corteo", e:"Ti fai serio; il sindacato se lo annota", cred:6, gruppi:{lavoratori:-4}, corrente:{militanti:-6}, pleases:'tecnico'} ]},
  {id:"itx_o_regionali", rdIt:true, paesi:['italia'], era:'contemporanea', delega:"interno", kick:"Opposizione", cond:()=>rdItOn("itx_o_regionali"), t:"Le regionali",
   text:"Si vota in una Regione che il governo dà per sua. Tutti diranno che è un voto locale, fino allo spoglio.", ch:[
   {l:"Ci metti la faccia in tutta la Regione", e:"Se va bene è tuo; se va male pure", vis:8, base:4, gov:-4, cred:-3, rischio:true},
   {l:"Candidato civico e coalizione larga", e:"Più voti possibili, meno bandiera", centro:5, cred:2, vis:-2, corrente:{militanti:-5}},
   {l:"Lasci correre i dirigenti locali", e:"Ti proteggi; il territorio lo ricorda", cred:2, base:-4, vis:-3} ]},
  {id:"itx_o_liste", rdIt:true, paesi:['italia'], era:'contemporanea', delega:"salute", kick:"Opposizione", cond:()=>rdItOn("itx_o_liste"), t:"Sei mesi per una visita",
   text:"Una tua elettrice mostra la prenotazione per un esame: la data è lontana, la clinica privata ha posto domani. La storia gira.", ch:[
   {l:"Piano straordinario di assunzioni, coperture incluse", e:"Credibile, e per finanziarlo scontenti qualcuno", cred:5, gov:-3, gruppi:{pensionati:3, imprenditori:-4}, pleases:'tecnico'},
   {l:"Prometti: visite nei tempi, o paga lo Stato", e:"Applausi, e una promessa da mantenere", vis:6, base:4, cred:-4, promessa:'pensionati', pleases:'populista'},
   {l:"Attacchi le gestioni regionali, di ogni colore", e:"Sembri libero; i tuoi presidenti meno contenti", stampa:5, centro:3, corrente:{pontieri:-6}} ]},
  {id:"itx_o_consulta", rdIt:true, paesi:['italia'], era:'contemporanea', delega:"giustizia", kick:"Opposizione", cond:()=>rdItOn("itx_o_consulta"), t:"La Consulta boccia una legge",
   text:"La Corte costituzionale ha cancellato un pezzo di una legge del governo. Avevi avvisato, e hai la tentazione di ricordarlo per un mese.", ch:[
   {l:"«L'avevamo detto»: campagna sul governo incapace", e:"Colpisci il governo; sembri in festa", gov:-5, vis:4, cred:-4},
   {l:"Presenti il testo corretto", e:"Un favore al Paese, e un po' al governo", cred:7, gov:2, base:-3, pleases:'tecnico'},
   {l:"Rispetto per la sentenza, poche parole", e:"Composto; i titoli li fa qualcun altro", cred:3, stampa:2, vis:-5} ]},
  {id:"itx_o_precari", rdIt:true, paesi:['italia'], era:'contemporanea', delega:"istruzione", kick:"Opposizione", cond:()=>rdItOn("itx_o_precari"), t:"I precari della scuola",
   text:"A settembre mancheranno ancora cattedre e abbonderanno supplenti. I precari chiedono assunzioni; chi aspetta il concorso chiede il concorso.", ch:[
   {l:"Stabilizzazione per chi insegna da anni", e:"I precari con te; i neolaureati no", base:5, gruppi:{lavoratori:4, giovani:-4}, promessa:'lavoratori', pleases:'progressista'},
   {l:"Concorsi regolari ogni anno", e:"Principio solido, supplenti delusi", cred:5, gruppi:{giovani:4, lavoratori:-3}, corrente:{militanti:-3}, pleases:'tecnico'},
   {l:"Attacchi il caos e non scegli", e:"Facile oggi; qualcuno ti chiederà «e tu?»", gov:-4, vis:3, cred:-5} ]},
  {id:"itx_o_tv", rdIt:true, paesi:['italia'], era:'contemporanea', delega:"interno", kick:"Opposizione", cond:()=>rdItOn("itx_o_tv"), t:"Nomine alla televisione pubblica",
   text:"La maggioranza rinnova i vertici della televisione pubblica con la delicatezza di un trasloco. Ti offrono una direzione, piccola.", ch:[
   {l:"Accetti: meglio una voce che nessuna", e:"Spazio in onda; la denuncia si spegne", vis:5, cred:-5, pleases:'conservatore', rischio:true},
   {l:"Rifiuti e denunci la spartizione", e:"Coerente, e un po' meno inquadrato", cred:5, gov:-3, vis:-4, pleases:'progressista'},
   {l:"Proponi una riforma delle nomine", e:"Seria e sbadigliata", cred:4, centro:2, base:-4, pleases:'tecnico'} ]},
  {id:"itx_o_bollette", rdIt:true, paesi:['italia'], era:'contemporanea', delega:"economia", kick:"Opposizione", cond:()=>rdItOn("itx_o_bollette"), t:"Le bollette dell'inverno",
   text:"Le bollette salgono e il governo dice che dipende dai mercati internazionali. È vero, e non scalda nessuno.", ch:[
   {l:"Chiedi il taglio degli oneri in bolletta", e:"Popolare; la copertura è un dettaglio che ti chiederanno", base:4, centro:4, cred:-4, pleases:'populista'},
   {l:"Aiuti mirati, pagati dagli extraprofitti", e:"Equo per molti, indigesto per le imprese", gov:-3, gruppi:{lavoratori:4, imprenditori:-5}, pleases:'progressista'},
   {l:"Un piano sulle fonti rinnovabili", e:"Lungimirante; la bolletta è di questo mese", cred:5, gruppi:{giovani:3, pensionati:-4}, vis:-2, pleases:'tecnico'} ]}
);
MINISTRO_CARTE.push(
  {id:"itx_m_tar", rdIt:true, paesi:['italia'], era:'contemporanea', tipo:"grane", cond:()=>rdItOn("itx_m_tar")&&S.livello===2, t:"Il TAR ferma tutto",
   text:"Il tribunale amministrativo sospende il tuo provvedimento su ricorso di chi ne era scontento. In Italia è quasi un secondo parere.", ch:[
   {l:"Ricorri al Consiglio di Stato", e:"Tieni il punto; il settore aspetta", f:()=>{ capd(2); dicMigliora(-2); }},
   {l:"Riscrivi l'atto tenendo conto dei rilievi", e:"Passa davvero; sembra una marcia indietro", pleases:'tecnico', f:()=>{ dicMigliora(3); visd(-3); }},
   {l:"Denunci in televisione i ricorsi a catena", e:"Si parla di te; non sempre bene a Palazzo", pleases:'populista', f:()=>{ visd(6); leald(-5); }} ]},
  {id:"itx_m_coperture", rdIt:true, paesi:['italia'], era:'contemporanea', tipo:"grane", cond:()=>rdItOn("itx_m_coperture")&&S.livello===2, t:"Mancano le coperture",
   text:"La Ragioneria dello Stato non bollina la tua norma: scritta benissimo, finanziata a speranza.", ch:[
   {l:"Tagli altrove nel tuo ministero", e:"La norma passa; qualcuno in casa tua la paga", pleases:'tecnico', f:()=>{ capd(2); dicMigliora(-2); visd(3); }},
   {l:"Chiedi i soldi a %PREMIER", e:"Forse arrivano; il credito con chi guida si consuma", f:()=>{ dicMigliora(3); leald(-6); }},
   {l:"Ridimensioni la norma", e:"Legge piccola, figura discreta", pleases:'conservatore', f:()=>{ leald(3); visd(-3); dicMigliora(1); }} ]},
  {id:"itx_m_decreti", rdIt:true, paesi:['italia'], era:'contemporanea', tipo:"grane", cond:()=>rdItOn("itx_m_decreti")&&S.livello===2, t:"I decreti attuativi",
   text:"La legge è approvata e festeggiata. Per funzionare aspetta ancora i decreti attuativi, che dormono negli uffici %DICDI.", ch:[
   {l:"Settimane sui testi, uno per uno", e:"La riforma esiste; i fotografi no", pleases:'tecnico', f:()=>{ dicMigliora(4); visd(-4); }},
   {l:"Passi alla prossima legge da annunciare", e:"Titoli nuovi; riforma ferma", f:()=>{ visd(6); capd(1); dicMigliora(-2); }},
   {l:"Sostituisci i dirigenti lenti", e:"Segnale forte; la struttura si chiude a riccio", f:()=>{ capd(3); dicMigliora(-1); espoSale(2); }} ]},
  {id:"itx_m_regioni", rdIt:true, paesi:['italia'], era:'contemporanea', tipo:"grane", cond:()=>rdItOn("itx_m_regioni")&&S.livello===2, t:"In Conferenza Stato-Regioni",
   text:"I presidenti di Regione, di ogni colore, hanno trovato un raro accordo: il tuo schema di riparto non va.", ch:[
   {l:"Concedi più risorse alle Regioni", e:"Firmano; il tuo bilancio si assottiglia", f:()=>{ capd(2); dicMigliora(-2); corrented('pontieri',4); }},
   {l:"Tiri dritto col tuo schema", e:"Autorità; ricorsi in arrivo", pleases:'conservatore', f:()=>{ visd(4); leald(3); dicMigliora(-1); espoSale(2); }},
   {l:"Tratti criterio per criterio", e:"Accordo buono e tardivo; %PREMIER tamburella", pleases:'tecnico', f:()=>{ dicMigliora(3); leald(-4); }} ]},
  {id:"itx_m_proroghe", rdIt:true, paesi:['italia'], era:'contemporanea', tipo:"grane", cond:()=>rdItOn("itx_m_proroghe")&&S.livello===2, t:"Il decreto milleproroghe",
   text:"A fine anno arriva il treno delle proroghe e tutti vogliono un posto. Anche le categorie che seguono il tuo ministero.", ch:[
   {l:"Fai salire le loro richieste", e:"Amici riconoscenti; riforme rimandate", rischio:4, f:()=>{ capd(3); dicMigliora(-2); espoSale(3); }},
   {l:"Nessuna proroga dal tuo ministero", e:"Serietà; telefoni bollenti", pleases:'tecnico',trasparenza:3, f:()=>{ dicMigliora(2); capd(-2); visd(3); }},
   {l:"Una sola, per chi non può davvero farcela", e:"Misurato; e nessuno ringrazia", f:()=>{ leald(3); corrented('militanti',-3); }} ]},
  {id:"itx_m_concorso", rdIt:true, paesi:['italia'], era:'contemporanea', tipo:"grane", cond:()=>rdItOn("itx_m_concorso")&&S.livello===2, t:"Il concorso del ministero",
   text:"Il concorso per rinforzare gli uffici ha decine di candidati per posto e una data già slittata due volte.", ch:[
   {l:"Procedura rapida a quiz", e:"Assunti presto; qualcuno contesta le domande", f:()=>{ dicMigliora(2); visd(3); gd('giovani',2); espoSale(2); }},
   {l:"Prove scritte e orali, come si deve", e:"Gente preparata, l'anno prossimo", pleases:'tecnico', f:()=>{ dicMigliora(4); capd(-2); gd('giovani',-2); }},
   {l:"Stabilizzi i precari già in ufficio", e:"Uffici grati; chi studiava fuori molto meno", pleases:'progressista', f:()=>{ capd(2); gd('lavoratori',2); gd('giovani',-3); }} ]}
);
LOCALE_EV.push(
  {id:"itx_l_affitti", rdIt:true, paesi:['italia'], era:'contemporanea', tipo:"città", kick:"Centro storico", cond:()=>rdItOn("itx_l_affitti"), t:"Il centro e gli affitti brevi",
   text:"In centro ci sono più cassette per le chiavi che campanelli con un cognome. I residenti se ne vanno, i trolley restano.", ch:[
   {l:"Tetto ai nuovi affitti turistici", e:"I residenti respirano; proprietari e albo dei ricorsi", pleases:'progressista', f:()=>{ locInd('casa',8); locInd('bilancio',-3); gd('imprenditori',-4); gd('giovani',3); }},
   {l:"Più imposta di soggiorno e lasci fare", e:"Cassa piena; il quartiere si svuota", pleases:'conservatore', f:()=>{ locInd('bilancio',7); locInd('casa',-6); gd('imprenditori',3); }},
   {l:"Incentivi a chi affitta ai residenti", e:"Nessuno si arrabbia; pochi aderiscono", pleases:'tecnico',costo:{pct:1}, f:()=>{ locInd('casa',4); locInd('bilancio',-5); gd('cetomedio',2); }} ]},
  {id:"itx_l_taxi", rdIt:true, paesi:['italia'], era:'contemporanea', tipo:"città", kick:"Mobilità", cond:()=>rdItOn("itx_l_taxi"), t:"La fila per il taxi",
   text:"Alla stazione la coda è lunga e i taxi pochi. La categoria assicura che il problema è il traffico.", ch:[
   {l:"Nuove licenze", e:"Code più corte; clacson sotto il municipio", pleases:'conservatore', f:()=>{ locInd('mobilita',8); gd('imprenditori',2); gd('lavoratori',-4); }},
   {l:"Turni più flessibili concordati", e:"Un po' meglio, senza guerra", pleases:'tecnico', f:()=>{ locInd('mobilita',3); gd('lavoratori',2); gd('giovani',-2); }},
   {l:"Potenzi i bus notturni", e:"Aiuta chi non prende taxi; e costa", pleases:'progressista',costo:{pct:1.1}, f:()=>{ locInd('mobilita',6); locInd('bilancio',-5); gd('giovani',3); }} ]},
  {id:"itx_l_rifiuti", rdIt:true, paesi:['italia'], era:'contemporanea', tipo:"città", kick:"Ambiente", cond:()=>rdItOn("itx_l_rifiuti"), t:"Dove mettere l'impianto",
   text:"I rifiuti della città partono ogni giorno per impianti lontani, a caro prezzo. Tutti vogliono un impianto nuovo, preferibilmente nel Comune di qualcun altro.", ch:[
   {l:"Lo costruisci in periferia", e:"Conti e strade meglio; un quartiere contro", pleases:'tecnico', f:()=>{ locInd('servizi',8); locInd('bilancio',4); locInd('verde',-6); gd('cetomedio',-3); }},
   {l:"Continui a spedirli fuori", e:"Nessun comitato; conto sempre più alto", pleases:'conservatore',costo:{pct:1.2}, f:()=>{ locInd('bilancio',-6); locInd('servizi',-2); gd('cetomedio',2); }},
   {l:"Porta a porta spinto, poi si vede", e:"Più verde, più bidoni, più telefonate", pleases:'progressista', f:()=>{ locInd('verde',7); locInd('servizi',3); locInd('bilancio',-3); gd('pensionati',-3); gd('giovani',2); }} ]},
  {id:"itx_l_prefetto", rdIt:true, paesi:['italia'], era:'contemporanea', tipo:"città", kick:"Ordine pubblico", cond:()=>rdItOn("itx_l_prefetto"), t:"Il tavolo dal Prefetto",
   text:"Risse vicino alla stazione. Il Prefetto convoca il comitato per l'ordine pubblico e ti chiede, gentilmente, cosa ci metti tu.", ch:[
   {l:"Telecamere e vigili di sera", e:"Più sicurezza, meno bilancio", pleases:'conservatore',costo:{pct:1}, f:()=>{ locInd('sicurezza',8); locInd('bilancio',-5); gd('cetomedio',3); gd('giovani',-2); }},
   {l:"Riapri la piazza con attività e servizi", e:"Lento; quando funziona dura", pleases:'progressista', f:()=>{ locInd('sicurezza',3); locInd('servizi',5); locInd('bilancio',-4); gd('giovani',3); }},
   {l:"Chiedi più agenti al Ministero", e:"Gratis; la risposta arriverà, un giorno", pleases:'tecnico', f:()=>{ locInd('sicurezza',1); gd('cetomedio',-2); }} ]},
  {id:"itx_l_pendolari", rdIt:true, paesi:['italia'], era:'contemporanea', tipo:"regione", kick:"Trasporti", cond:()=>rdItOn("itx_l_pendolari"), t:"I treni dei pendolari",
   text:"Il regionale delle sette arriva quando può. I pendolari hanno creato un comitato e, avendo molto tempo in banchina, è organizzatissimo.", ch:[
   {l:"Più corse e treni nuovi", e:"Si viaggia; i conti meno", pleases:'progressista',costo:{pct:1.3}, f:()=>{ locInd('mobilita',10); locInd('bilancio',-6); gd('lavoratori',3); }},
   {l:"Penali al gestore e orari rivisti", e:"Costa nulla; migliora poco", pleases:'tecnico', f:()=>{ locInd('mobilita',3); gd('imprenditori',-2); }},
   {l:"Sposti i fondi sulle strade", e:"Gli automobilisti contenti; la banchina no", pleases:'conservatore', f:()=>{ locInd('sviluppo',5); locInd('mobilita',-5); gd('imprenditori',3); gd('giovani',-3); }} ]},
  {id:"itx_l_borghi", rdIt:true, paesi:['italia'], era:'contemporanea', tipo:"regione", kick:"Territorio", cond:()=>rdItOn("itx_l_borghi"), t:"Il paese che si svuota",
   text:"In un paese di montagna chiude l'ultima scuola. Restano la piazza, la farmacia a giorni alterni e un sindaco molto insistente.", ch:[
   {l:"Tieni aperti scuola e presidio sanitario", e:"Il paese resiste; costa molto per abitante", pleases:'progressista',costo:{pct:1.1}, f:()=>{ locInd('sanita',5); locInd('bilancio',-6); gd('pensionati',3); }},
   {l:"Accorpi i servizi a valle", e:"Efficiente, e la montagna si sente sola", pleases:'tecnico', f:()=>{ locInd('bilancio',6); locInd('sanita',2); locInd('sviluppo',-4); gd('pensionati',-4); }},
   {l:"Incentivi a chi va a viverci", e:"Una bella storia; i numeri si vedranno", pleases:'conservatore', f:()=>{ locInd('sviluppo',6); locInd('ambiente',2); locInd('bilancio',-4); gd('giovani',3); gd('cetomedio',-2); }} ]}
);
BEAT_LEGGERI.push(
  {id:"itx_b_clickday", rdIt:true, paesi:['italia'], era:'contemporanea', registro:'leggero', kick:"Il paese", cond:()=>rdItOn("itx_b_clickday"), t:"Il giorno del clic",
   text:"Un contributo pubblico va a chi si prenota per primo. Alle nove in punto il paese intero scopre di avere una connessione lenta.", ch:[
   {l:"Chiedi quanto è durato il sito", e:"Meno di un caffè", f:function(){}},
   {l:"Fingi di non averlo saputo", e:"Si riapre, pare, a primavera", f:function(){}} ]},
  {id:"itx_b_festival", rdIt:true, paesi:['italia'], era:'contemporanea', registro:'leggero', kick:"Il paese", cond:()=>rdItOn("itx_b_festival"), t:"La settimana del festival",
   text:"Per cinque sere il paese parla solo di canzoni. Una ha un verso che qualcuno vuole leggere in chiave politica, cioè come parla di te.", ch:[
   {l:"Dici la tua canzone preferita", e:"Metà del paese dissente, con calore", f:function(){}},
   {l:"Giuri di non averlo visto", e:"Non ti crede nessuno", f:function(){}} ]}
);
