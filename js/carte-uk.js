/* PANEL-RF #uk — 37 cards for the present-day United Kingdom, pushed into the existing pools. Same machinery as
   js/carte-italia.js (S.rdIt = {card id: month last seen}, 24-month pause, RD_IT_BONUS); load after it.
   On only in careers that START with RF_UK on (js/core.js) as a British politician. */
"use strict";
RD_PAESI.regnounito={ prefisso:'ukx_', acceso:function(){ return typeof RF_UK!=='undefined' && RF_UK; } };
EVENTS.push(
  {id:"ukx_obr", rdIt:true, paesi:['regnounito'], era:'contemporanea', kick:"Conti pubblici", cond:()=>rdItOn("ukx_obr")&&S.livello===3&&!S.opposizione, t:"Le previsioni dell'OBR",
   text:"L'ufficio indipendente di bilancio ha rivisto al ribasso la crescita. Il margine con cui rispettavi le tue regole fiscali è sparito prima ancora che il Cancelliere aprisse bocca.", ch:[
   {l:"Alzi le tasse per tenere fede alle regole", e:"I mercati annuiscono; il manifesto un po' meno", costo:{debito:-1.2}, f:()=>{ S.ind.debt-=1.2; S.gMod-=0.2; gd('cetomedio',-5); gd('imprenditori',-3); repd(2); }},
   {l:"Tagli la spesa dei ministeri", e:"Il buco si chiude; i servizi si assottigliano", costo:{debito:-1}, f:()=>{ S.ind.debt-=1; S.ind.sanita-=2; gd('lavoratori',-5); gd('giovani',-3); tutteCorrenti(-4); }},
   {l:"Riscrivi le regole", e:"Respiri oggi; il costo del debito prende nota", costo:{debito:1.5}, f:()=>{ S.ind.debt+=1.5; tutteCorrenti(3); repd(-4); stampad(-4); gd('imprenditori',-2); }} ]},
  {id:"ukx_ribelli", rdIt:true, paesi:['regnounito'], era:'contemporanea', kick:"Westminster", cond:()=>rdItOn("ukx_ribelli")&&S.livello===3&&!S.opposizione, t:"I deputati in rivolta",
   text:"Un taglio ai sussidi va ai voti e un buon numero dei tuoi annuncia che non ci sta. Il capogruppo ha fatto due conti e ha chiesto di sedersi.", ch:[
   {l:"Ritiri la misura", e:"Il gruppo torna a casa; l'inversione a U resta agli atti", costo:{debito:0.8}, f:()=>{ S.ind.debt+=0.8; tutteCorrenti(4); stampad(-6); repd(-1); }},
   {l:"Vai al voto e minacci di espellere chi dissente", e:"La legge passa; il rancore pure", costo:{debito:-0.8}, f:()=>{ S.ind.debt-=0.8; tutteCorrenti(-8); gd('lavoratori',-4); gd('imprenditori',2); }},
   {l:"Concedi eccezioni e una revisione", e:"Passa di misura, e nessuno sa più cosa hai deciso", costo:{debito:-0.2}, f:()=>{ S.ind.debt-=0.2; tutteCorrenti(-2); stampad(-3); gd('lavoratori',-2); }} ]},
  {id:"ukx_acciaio", rdIt:true, paesi:['regnounito'], era:'contemporanea', kick:"Crisi industriale", cond:()=>rdItOn("ukx_acciaio")&&S.livello===3&&!S.opposizione, t:"Gli altiforni",
   text:"Una grande acciaieria perde soldi ogni giorno. Senza denaro pubblico si ferma, e con lei una città che non ha un secondo datore di lavoro.", ch:[
   {l:"Lo Stato prende il controllo", e:"Posti salvi; le perdite ora sono tue", costo:{debito:1.8}, f:()=>{ S.ind.debt+=1.8; gd('lavoratori',7); gd('cetomedio',-3); gd('imprenditori',-3); }},
   {l:"Un prestito in cambio di un forno più pulito", e:"L'impianto resta, con meno operai", costo:{debito:0.8}, f:()=>{ S.ind.debt+=0.8; S.ind.ambiente+=4; gd('lavoratori',-3); gd('giovani',2); gd('pensionati',-1); }},
   {l:"Niente salvataggio, fondi per la riconversione", e:"Il Tesoro ringrazia; la città non dimentica", costo:{debito:0.2}, f:()=>{ S.ind.debt+=0.2; S.uMod+=0.3; gd('lavoratori',-8); gd('pensionati',-2); gd('imprenditori',2); }} ]}
);
DOSSIERS.push(
  {id:"ukx_triplelock", rdIt:true, paesi:['regnounito'], era:'contemporanea', min:'lavoro', kick:"Welfare", cond:()=>S.year<2030&&rdItOn("ukx_triplelock")&&S.livello===3&&!S.opposizione, t:"Il triplo blocco delle pensioni",
   text:"La garanzia che fa salire la pensione statale costa più ogni anno. Il Tesoro vorrebbe allentarla; i pensionati votano con una puntualità ammirevole.", ch:[
   {l:"La difendi senza se e senza ma", e:"Gli anziani sereni; il conto passa a chi lavora", pleases:'populista',costo:{debito:1.2}, f:()=>{ S.ind.debt+=1.2; gd('pensionati',6); gd('giovani',-4); gd('cetomedio',-1); }},
   {l:"La leghi ai soli salari", e:"Conti più sani; titoli pessimi", pleases:'tecnico',costo:{debito:-1.2}, f:()=>{ S.ind.debt-=1.2; gd('pensionati',-7); gd('giovani',3); stampad(-4); }},
   {l:"La affidi a una commissione", e:"Non decidi, e tutti se ne accorgono piano", f:()=>{ tutteCorrenti(-3); repd(-2); gd('pensionati',-1); gd('giovani',-2); }} ]},
  {id:"ukx_liste", rdIt:true, paesi:['regnounito'], era:'contemporanea', min:'salute', kick:"Sanità", cond:()=>rdItOn("ukx_liste")&&S.livello===3&&!S.opposizione, t:"Le liste d'attesa del servizio sanitario",
   text:"Il servizio sanitario ti manda il numero di chi aspetta un intervento. Hai promesso di ridurlo; i reparti sono pieni e i muri perdono.", ch:[
   {l:"Paghi interventi nelle cliniche private", e:"La fila scende; il partito storce il naso", pleases:'conservatore',costo:{debito:0.8}, f:()=>{ S.ind.debt+=0.8; S.ind.sanita+=3; gd('pensionati',3); gd('lavoratori',-4); }},
   {l:"Investi in muri, macchine e posti letto", e:"Serve davvero; si vedrà fra anni", pleases:'progressista',costo:{debito:1.8}, f:()=>{ S.ind.debt+=1.8; S.ind.sanita+=5; gd('lavoratori',3); gd('cetomedio',-4); gd('imprenditori',-2); }},
   {l:"Obiettivi stretti e direttori sotto esame", e:"Costa poco; i numeri migliorano, sulla carta per primi", pleases:'tecnico', f:()=>{ S.ind.sanita+=1; repd(1); gd('lavoratori',-3); gd('pensionati',-2); }} ]},
  {id:"ukx_spesa", rdIt:true, paesi:['regnounito'], era:'contemporanea', min:'economia', kick:"Conti pubblici", cond:()=>rdItOn("ukx_spesa")&&S.livello===3&&!S.opposizione, t:"La revisione della spesa",
   text:"Ogni ministero chiede più soldi e ha una ragione eccellente. Il Cancelliere porta un foglio in cui le ragioni eccellenti superano le entrate.", ch:[
   {l:"Proteggi sanità e difesa, tagli il resto", e:"Due bandiere salve; tribunali e Comuni a secco", costo:{debito:-0.6}, f:()=>{ S.ind.debt-=0.6; S.ind.sanita+=2; S.ind.sicurezza-=3; gd('giovani',-3); tutteCorrenti(-3); }},
   {l:"Aumenti per tutti, a debito", e:"Ministri contenti; il mercato dei titoli meno", pleases:'populista',costo:{debito:2}, f:()=>{ S.ind.debt+=2; tutteCorrenti(5); gd('lavoratori',3); repd(-4); gd('imprenditori',-3); }},
   {l:"Investimenti sì, spese correnti ferme", e:"Buono per la crescita; duro per chi è allo sportello", pleases:'tecnico',costo:{debito:0.6}, f:()=>{ S.ind.debt+=0.6; S.gMod+=0.3; gd('imprenditori',4); gd('lavoratori',-5); }} ]},
  {id:"ukx_comuni", rdIt:true, paesi:['regnounito'], era:'contemporanea', min:'interno', kick:"Affari interni", cond:()=>rdItOn("ukx_comuni")&&S.livello===3&&!S.opposizione, t:"I Comuni al limite",
   text:"Diversi Comuni avvertono che non riescono a chiudere il bilancio. Assistenza sociale e alloggi d'emergenza mangiano tutto, e le biblioteche sono già finite.", ch:[
   {l:"Un salvataggio dal centro", e:"Servizi salvi; la lezione per i conti è che si paga", pleases:'progressista',costo:{debito:1.2}, f:()=>{ S.ind.debt+=1.2; gd('lavoratori',3); gd('pensionati',3); gd('imprenditori',-3); }},
   {l:"Lasci alzare l'imposta locale", e:"Il Tesoro non paga; le famiglie sì", pleases:'tecnico', f:()=>{ gd('cetomedio',-6); gd('pensionati',-2); stampad(-3); }},
   {l:"Prestiti straordinari in cambio di vendite e tagli", e:"Si rinvia il crollo, e si vende il palazzetto", pleases:'conservatore',costo:{debito:0.3}, f:()=>{ S.ind.debt+=0.3; gd('giovani',-4); gd('lavoratori',-3); gd('imprenditori',2); }} ]},
  {id:"ukx_barche", rdIt:true, paesi:['regnounito'], era:'contemporanea', min:'interno', kick:"Frontiere", cond:()=>rdItOn("ukx_barche")&&S.livello===3&&!S.opposizione, t:"Le barche nella Manica",
   text:"Con il mare calmo le traversate riprendono. I tuoi vogliono un risultato entro l'estate, e la Manica non prende appuntamenti.", ch:[
   {l:"Espulsioni rapide e meno ricorsi", e:"I titoli giusti; i tribunali e l'estero no", pleases:'populista', f:()=>{ S.ind.sicurezza+=2; repd(-5); gd('cattolici',-4); gd('cetomedio',4); gd('giovani',-3); }},
   {l:"Più funzionari per smaltire le domande", e:"Si svuotano gli alberghi; il gommone arriva lo stesso", pleases:'tecnico',costo:{debito:0.6}, f:()=>{ S.ind.debt+=0.6; repd(2); gd('cetomedio',-2); tutteCorrenti(-4); }},
   {l:"Un accordo di riammissione con i vicini", e:"Funziona in parte, e chiede qualcosa in cambio", pleases:'conservatore',costo:{debito:0.4}, f:()=>{ S.ind.debt+=0.4; S.ind.sicurezza+=1; repd(3); gd('lavoratori',-2); gd('pensionati',-3); }} ]},
  {id:"ukx_acqua", rdIt:true, paesi:['regnounito'], era:'contemporanea', min:'sviluppo', kick:"Ambiente", cond:()=>rdItOn("ukx_acqua")&&S.livello===3&&!S.opposizione, t:"Le società dell'acqua",
   text:"Fogne scaricate nei fiumi, bollette in salita e una grande società indebitata fino al collo. I nuotatori della domenica hanno imparato a fare le analisi.", ch:[
   {l:"Amministrazione pubblica per chi fallisce", e:"Gesto forte; il conto e il rischio passano allo Stato", pleases:'progressista',costo:{debito:1.5}, f:()=>{ S.ind.debt+=1.5; S.ind.ambiente+=4; gd('lavoratori',4); gd('imprenditori',-6); }},
   {l:"Multe e un controllore più severo", e:"Serio e lento; i fiumi aspettano", pleases:'tecnico', f:()=>{ S.ind.ambiente+=1; gd('giovani',-3); gd('pensionati',-1); stampad(-2); }},
   {l:"Bollette più alte in cambio di investimenti", e:"I tubi si rifanno; le famiglie pagano due volte", pleases:'conservatore', f:()=>{ S.ind.ambiente+=4; gd('cetomedio',-5); gd('pensionati',-4); gd('imprenditori',3); }} ]},
  {id:"ukx_case", rdIt:true, paesi:['regnounito'], era:'contemporanea', min:'infrastrutture', kick:"Casa", cond:()=>rdItOn("ukx_case")&&S.livello===3&&!S.opposizione, t:"Le case da costruire",
   text:"L'obiettivo di nuove case è lontano. Ogni collegio ne chiede di più, preferibilmente nel collegio accanto.", ch:[
   {l:"Scavalchi i Comuni e apri la cintura verde", e:"Si costruisce; i tuoi deputati di campagna sbiancano", pleases:'progressista', f:()=>{ S.gMod+=0.3; S.ind.ambiente-=3; gd('giovani',6); gd('cetomedio',-4); tutteCorrenti(-4); }},
   {l:"Lo Stato costruisce case popolari", e:"Case vere, debito vero", pleases:'tecnico',costo:{debito:1.6}, f:()=>{ S.ind.debt+=1.6; gd('lavoratori',5); gd('giovani',3); gd('imprenditori',-3); gd('cetomedio',-2); }},
   {l:"Lasci l'ultima parola agli enti locali", e:"Quiete nei villaggi; affitti alle stelle", pleases:'conservatore', f:()=>{ gd('cetomedio',3); gd('pensionati',2); gd('giovani',-6); gd('imprenditori',-2); S.gMod-=0.2; }} ]},
  {id:"ukx_send", rdIt:true, paesi:['regnounito'], era:'contemporanea', min:'istruzione', kick:"Scuola", cond:()=>rdItOn("ukx_send")&&S.livello===3&&!S.opposizione, t:"I bisogni educativi speciali",
   text:"I costi del sostegno scolastico hanno scavato voragini nei conti locali, e i genitori raccontano anni di ricorsi per ottenere un posto. Entrambe le cose sono vere.", ch:[
   {l:"Ripiani i deficit e finanzi i posti", e:"Famiglie sollevate; il conto è pesante", pleases:'progressista',costo:{debito:1.4}, f:()=>{ S.ind.debt+=1.4; gd('cetomedio',4); gd('giovani',3); gd('imprenditori',-3); }},
   {l:"Restringi il diritto al piano individuale", e:"I bilanci respirano; i genitori si organizzano", pleases:'conservatore',costo:{debito:-0.6}, f:()=>{ S.ind.debt-=0.6; gd('cetomedio',-6); tutteCorrenti(-4); stampad(-4); }},
   {l:"Più sostegno nelle scuole ordinarie", e:"Sensato; chiede insegnanti che non hai", pleases:'tecnico',costo:{debito:0.5}, f:()=>{ S.ind.debt+=0.5; gd('lavoratori',-3); gd('cetomedio',-1); gd('giovani',2); }} ]},
  {id:"ukx_europa", rdIt:true, paesi:['regnounito'], era:'contemporanea', min:'esteri', kick:"Rapporti con l'Europa", cond:()=>rdItOn("ukx_europa")&&S.livello===3&&!S.opposizione, t:"Il riavvicinamento a Bruxelles",
   text:"Bruxelles offre scambi più fluidi in cambio di più regole europee da seguire. Metà dei giornali ha già pronto il titolo sul tradimento.", ch:[
   {l:"Firmi l'intesa più ampia", e:"Le imprese festeggiano; l'altra metà del referendum no", pleases:'progressista', f:()=>{ S.gMod+=0.3; repd(4); gd('imprenditori',5); gd('pensionati',-5); gd('cetomedio',-2); }},
   {l:"Solo accordi tecnici, settore per settore", e:"Poco rumore, poco guadagno", pleases:'tecnico', f:()=>{ repd(1); gd('imprenditori',1); gd('giovani',-2); }},
   {l:"Nessun nuovo vincolo", e:"La sovranità è salva; i camion fanno la fila", pleases:'populista', f:()=>{ repd(-3); gd('pensionati',3); gd('imprenditori',-5); gd('giovani',-3); }} ]},
  {id:"ukx_lord", rdIt:true, paesi:['regnounito'], era:'contemporanea', min:'giustizia', kick:"Istituzioni", cond:()=>rdItOn("ukx_lord")&&S.livello===3&&!S.opposizione, t:"I Lord rimandano la legge",
   text:"La Camera dei Lord ha emendato la tua legge di punta e l'ha rispedita ai Comuni, con molta cortesia e l'aria di chi ha tutto il tempo del mondo.", ch:[
   {l:"Cancelli gli emendamenti e la rimandi su", e:"Ping-pong: vinci, ma mesi dopo", pleases:'populista', f:()=>{ tutteCorrenti(3); stampad(-4); repd(-1); }},
   {l:"Accetti la parte migliore", e:"Legge più solida; i tuoi la chiamano resa", pleases:'tecnico', f:()=>{ repd(2); tutteCorrenti(-5); gd('cetomedio',2); }},
   {l:"Apri la battaglia per riformare la Camera alta", e:"Applausi ai comizi; il calendario si intasa", pleases:'progressista', f:()=>{ gd('giovani',3); gd('pensionati',-3); tutteCorrenti(-2); stampad(2); repd(-2); }} ]},
  {id:"ukx_ulster", rdIt:true, paesi:['regnounito'], era:'contemporanea', min:'interno', kick:"Irlanda del Nord", cond:()=>rdItOn("ukx_ulster")&&S.livello===3&&!S.opposizione, t:"Le merci per Belfast",
   text:"A Belfast diversi unionisti dicono che le regole sulle merci in arrivo dalla Gran Bretagna li lasciano mezzo fuori dal Regno. Dublino e Bruxelles leggono ogni tua parola.", ch:[
   {l:"Riapri il negoziato con l'Europa", e:"Belfast ascolta; Bruxelles si irrigidisce", pleases:'conservatore', f:()=>{ repd(-4); gd('imprenditori',-3); gd('pensionati',2); tutteCorrenti(3); }},
   {l:"Paghi le imprese per le scartoffie", e:"Calma comprata, rinnovabile ogni anno", pleases:'tecnico',costo:{debito:0.6}, f:()=>{ S.ind.debt+=0.6; gd('imprenditori',3); gd('cetomedio',-2); }},
   {l:"Difendi l'accordo così com'è", e:"Fuori apprezzano; l'unionismo si sente solo", pleases:'progressista', f:()=>{ repd(3); gd('cattolici',-3); gd('pensionati',-3); tutteCorrenti(-3); }} ]}
);
OPPOSIZIONE_EV.push(
  {id:"ukx_o_pmqs", rdIt:true, paesi:['regnounito'], era:'contemporanea', delega:'interno', kick:"Opposizione", cond:()=>rdItOn("ukx_o_pmqs"), t:"Domande al Primo Ministro",
   text:"Mezzogiorno di mercoledì: hai poche domande al Primo Ministro e un'aula che urla. Il governo ha avuto una pessima settimana, con due scandaletti e un dato economico serio.", ch:[
   {l:"La battuta sullo scandaletto", e:"Finisce nei telegiornali; domani è dimenticata", vis:6, base:4, cred:-4, pleases:'populista'},
   {l:"Domande secche sul dato economico", e:"Metti in difficoltà il premier; si addormenta metà Paese", cred:6, gov:-3, vis:-3, pleases:'tecnico'},
   {l:"La lettera di un elettore", e:"Toccante; e il premier risponde con garbo", centro:4, stampa:3, gov:1, base:-3} ]},
  {id:"ukx_o_suppletiva", rdIt:true, paesi:['regnounito'], era:'contemporanea', delega:'interno', kick:"Opposizione", cond:()=>rdItOn("ukx_o_suppletiva"), t:"L'elezione suppletiva",
   text:"Si vota in un collegio per sostituire un deputato. Il governo lo teneva bene e ora annaspa; il tuo partito lì di solito arriva lontano.", ch:[
   {l:"Ci butti tutto", e:"Se sfondi è un terremoto; se no è il tuo", vis:8, base:5, gov:-4, cred:-4, rischio:true},
   {l:"Campagna seria, senza proclami", e:"Ti salvi la faccia comunque", cred:3, gov:-2, vis:-2},
   {l:"Lasci il campo a chi può batterli", e:"Il governo trema; i tuoi militanti di più", gov:-5, centro:3, base:-5, corrente:{militanti:-6}} ]},
  {id:"ukx_o_manovra", rdIt:true, paesi:['regnounito'], era:'contemporanea', delega:'economia', kick:"Opposizione", cond:()=>rdItOn("ukx_o_manovra"), t:"La risposta al bilancio",
   text:"Il Cancelliere si siede e il tuo partito deve rispondere subito, con il documento ancora caldo. La fregatura di solito sta in una tabella verso il fondo.", ch:[
   {l:"Lo stronchi tutto in blocco", e:"I tuoi esultano; domani si scopre cosa c'era", base:5, vis:4, cred:-5, pleases:'populista'},
   {l:"Proponi un'alternativa con i numeri", e:"Ti fai serio, e attaccabile", cred:6, vis:-2, gruppi:{imprenditori:3, pensionati:-3}, pleases:'tecnico'},
   {l:"Aspetti le analisi degli esperti", e:"Colpisci preciso, a titoli già scritti", cred:3, gov:-2, vis:-6} ]},
  {id:"ukx_o_barche", rdIt:true, paesi:['regnounito'], era:'contemporanea', delega:'interno', kick:"Opposizione", cond:()=>rdItOn("ukx_o_barche"), t:"Un altro giorno di traversate",
   text:"Le immagini dei gommoni aprono i notiziari. Ti chiedono cosa faresti tu, e «fermarli» non vale come risposta.", ch:[
   {l:"Chiedi la linea più dura", e:"Ti ascoltano a destra; in casa tua brontolano", centro:3, vis:5, cred:-3, corrente:{militanti:-6}, pleases:'populista'},
   {l:"Rotte legali e accordi internazionali", e:"Coerente; i titoli saranno ostili", base:5, cred:3, stampa:-4, centro:-4, pleases:'progressista'},
   {l:"Attacchi i costi e l'inefficienza", e:"Terreno comodo, e non dici la tua", gov:-4, cred:-3, vis:2} ]},
  {id:"ukx_o_fiumi", rdIt:true, paesi:['regnounito'], era:'contemporanea', delega:'sviluppo', kick:"Opposizione", cond:()=>rdItOn("ukx_o_fiumi"), t:"La giornata dell'opposizione",
   text:"Al tuo partito tocca un giorno di dibattito. Puoi costringere i deputati di governo a votare, in pubblico, sugli scarichi nei fiumi.", ch:[
   {l:"Testo studiato per metterli in trappola", e:"I volantini sono pronti; l'aula sa di trucco", gov:-5, vis:4, cred:-4, pleases:'populista'},
   {l:"Proposta concreta che anche loro potrebbero votare", e:"Qualcuno di loro ci sta; il merito si divide", cred:5, stampa:3, gov:2, base:-3, pleases:'tecnico'},
   {l:"Cambi tema: il costo della vita", e:"Più vicino alle tasche; gli ambientalisti si offendono", centro:4, base:3, gruppi:{giovani:-4}, cred:-1} ]},
  {id:"ukx_o_commissione", rdIt:true, paesi:['regnounito'], era:'contemporanea', delega:'giustizia', kick:"Opposizione", cond:()=>rdItOn("ukx_o_commissione"), t:"La poltrona in commissione",
   text:"La presidenza di una commissione parlamentare è libera e spetta ai tuoi. Lì si fa lavoro serio, lontano dalle urla.", ch:[
   {l:"Mandi il tuo esperto più stimato", e:"Rapporti che contano; un volto in meno in tv", cred:6, vis:-4, pleases:'tecnico'},
   {l:"Mandi un combattente", e:"Audizioni da clip; la commissione si spacca", vis:6, gov:-3, cred:-5, pleases:'populista'},
   {l:"La offri a una corrente scontenta", e:"Pace in casa; fuori nessuno nota", corrente:{pontieri:8}, cred:-3, base:-2} ]},
  {id:"ukx_o_scioperi", rdIt:true, paesi:['regnounito'], era:'contemporanea', delega:'salute', kick:"Opposizione", cond:()=>rdItOn("ukx_o_scioperi"), t:"Lo sciopero dei medici",
   text:"I medici ospedalieri incrociano le braccia e gli appuntamenti saltano. I tuoi vogliono vederti al picchetto, i pazienti vogliono la visita.", ch:[
   {l:"Stai con i medici", e:"La base applaude; chi aspetta un'operazione no", base:6, gruppi:{lavoratori:4, pensionati:-4}, centro:-4, pleases:'progressista'},
   {l:"Condanni lo sciopero", e:"Suoni responsabile, e il partito mugugna", centro:5, base:-5, gruppi:{lavoratori:-4}, pleases:'conservatore'},
   {l:"Accusi il governo di non trattare", e:"Comodo; ti chiederanno quanto offriresti", gov:-4, vis:3, cred:-4} ]},
  {id:"ukx_o_nazioni", rdIt:true, paesi:['regnounito'], era:'contemporanea', delega:'economia', kick:"Opposizione", cond:()=>rdItOn("ukx_o_nazioni"), t:"Edimburgo, Cardiff e la cassa",
   text:"I governi delle nazioni dicono che la formula che ripartisce i soldi li penalizza. In certe zone dell'Inghilterra dicono l'esatto contrario, sempre della stessa formula.", ch:[
   {l:"Prometti di rivederla", e:"Coraggioso: qualcuno ci perderà e l'ha già capito", cred:4, vis:4, centro:-4, gruppi:{pensionati:-3}, rischio:true},
   {l:"Più poteri alle regioni inglesi", e:"Piace a sindaci e città; scalda poco altrove", cred:3, gruppi:{imprenditori:3, lavoratori:2}, vis:-4, base:-2, pleases:'tecnico'},
   {l:"Accusi il governo di dividere il Regno", e:"Facile, e senza una riga di proposta", gov:-4, cred:-4, base:3} ]}
);
MINISTRO_CARTE.push(
  {id:"ukx_audizione", rdIt:true, paesi:['regnounito'], era:'contemporanea', tipo:'grane', kick:"Ministero", cond:()=>rdItOn("ukx_audizione")&&S.livello===2, t:"Davanti alla commissione",
   text:"La commissione parlamentare ti convoca. Hanno i tuoi numeri, le tue vecchie dichiarazioni e tutta la mattina.", ch:[
   {l:"Ammetti i ritardi e porti un calendario", e:"Credibile; il titolo è «il ministro ammette»", pleases:'tecnico', f:()=>{ dicMigliora(3); visd(-4); leald(-3); }},
   {l:"Difendi ogni virgola", e:"%PREMIER apprezza; la commissione prende appunti", f:()=>{ leald(5); visd(-2); espoSale(3); }},
   {l:"Passi all'attacco del presidente", e:"La clip gira; il rapporto arriva cattivo", pleases:'populista', f:()=>{ visd(6); capd(2); dicMigliora(-2); leald(-3); }} ]},
  {id:"ukx_tesoro", rdIt:true, paesi:['regnounito'], era:'contemporanea', tipo:'grane', kick:"Ministero", cond:()=>rdItOn("ukx_tesoro")&&S.livello===2, t:"Il Tesoro dice no",
   text:"Il tuo piano torna dal Tesoro con una sola annotazione a margine, e non è un complimento.", ch:[
   {l:"Tagli un programma tuo per pagarlo", e:"Si fa; in casa tua qualcuno non ti perdona", pleases:'tecnico', f:()=>{ capd(3); dicMigliora(-1); corrented('militanti',-4); }},
   {l:"Porti la questione a %PREMIER", e:"Forse vinci; il Cancelliere non dimentica", f:()=>{ dicMigliora(3); leald(-6); capd(-2); }},
   {l:"Fai trapelare che i fondi sono stati negati", e:"Pressione utile; l'impronta si riconosce", pleases:'populista', f:()=>{ visd(5); leald(-7); espoSale(3); }} ]},
  {id:"ukx_mandarini", rdIt:true, paesi:['regnounito'], era:'contemporanea', tipo:'grane', kick:"Ministero", cond:()=>rdItOn("ukx_mandarini")&&S.livello===2, t:"Il segretario permanente",
   text:"Il capo dei funzionari del tuo ministero ti spiega che la riforma è senz'altro possibile, con i tempi dovuti. Lo dice da tre riunioni.", ch:[
   {l:"Pretendi un ordine scritto e una data", e:"Si muove tutto; la responsabilità ora è solo tua", f:()=>{ dicMigliora(3); espoSale(3); capd(-2); }},
   {l:"Lavori con i funzionari e rivedi il piano", e:"Meglio scritto, molto più tardi", pleases:'tecnico', f:()=>{ dicMigliora(2); visd(-4); leald(-2); }},
   {l:"Te la prendi con Whitehall sui giornali", e:"Titoli facili; il ministero rallenta ancora", pleases:'populista', f:()=>{ visd(5); capd(2); dicMigliora(-3); }} ]},
  {id:"ukx_urgente", rdIt:true, paesi:['regnounito'], era:'contemporanea', tipo:'grane', kick:"Westminster", cond:()=>rdItOn("ukx_urgente")&&S.livello===2, t:"La domanda urgente",
   text:"Il tuo annuncio è uscito sui giornali prima che in aula. Lo Speaker concede una domanda urgente e il tuo nome è sul tabellone.", ch:[
   {l:"Ti scusi e rispondi a tutto", e:"Un'ora scomoda, poi è finita", pleases:'tecnico', f:()=>{ capd(2); visd(-3); leald(-2); }},
   {l:"Mandi il tuo sottosegretario", e:"Eviti la gogna; i deputati se la segnano", f:()=>{ capd(-4); visd(1); leald(2); }},
   {l:"Dai la colpa a una fuga di notizie altrui", e:"Regge finché nessuno controlla", pleases:'populista', rischio:4, f:()=>{ visd(3); leald(-3); espoSale(4); }} ]},
  {id:"ukx_emendamento", rdIt:true, paesi:['regnounito'], era:'contemporanea', tipo:'grane', kick:"Westminster", cond:()=>rdItOn("ukx_emendamento")&&S.livello===2, t:"Il deputato con l'emendamento",
   text:"Un deputato del tuo partito deposita un emendamento alla tua legge e ha raccolto firme da mezzo gruppo. Non è del tutto sbagliato.", ch:[
   {l:"Lo assorbi nel testo", e:"Legge salva; %PREMIER nota chi comanda", pleases:'tecnico', f:()=>{ dicMigliora(2); capd(2); leald(-5); }},
   {l:"Lo combatti col capogruppo", e:"Tieni il punto e perdi amici", f:()=>{ leald(4); capd(-4); corrented('pontieri',-4); }},
   {l:"Prometti di occupartene ai Lord", e:"Rinvio elegante, cambiale in scadenza", pleases:'conservatore', f:()=>{ capd(1); dicMigliora(-1); espoSale(2); }} ]},
  {id:"ukx_ricorso", rdIt:true, paesi:['regnounito'], era:'contemporanea', tipo:'grane', kick:"Ministero", cond:()=>rdItOn("ukx_ricorso")&&S.livello===2, t:"Il ricorso in tribunale",
   text:"L'Alta Corte accoglie un ricorso contro la tua decisione: la consultazione è stata, per usare la parola dei giudici, frettolosa.", ch:[
   {l:"Rifai la consultazione come si deve", e:"Mesi persi, decisione che regge", pleases:'tecnico', f:()=>{ dicMigliora(3); visd(-4); leald(-2); }},
   {l:"Fai appello", e:"Tieni il punto; il settore resta in sospeso", f:()=>{ leald(3); dicMigliora(-2); espoSale(2); }},
   {l:"Attacchi i giudici che fanno politica", e:"Applausi in sala; il Guardasigilli ti telefona", pleases:'populista', f:()=>{ visd(6); leald(-6); capd(1); }} ]}
);
LOCALE_EV.push(
  {id:"ukx_c114", rdIt:true, paesi:['regnounito'], era:'contemporanea', tipo:'città', kick:"Il bilancio", cond:()=>rdItOn("ukx_c114")&&!!S.locale&&S.locale.nome!=='Glasgow', t:"La comunicazione 114",
   text:"Il direttore finanziario avverte che i conti non tornano e che potrebbe dover bloccare ogni spesa non obbligatoria. Lo dice con la calma di chi ha già scritto la lettera.", ch:[
   {l:"Tagli biblioteche, centri giovani e verde", e:"I conti tornano; la città si accorge", pleases:'conservatore', f:()=>{ locInd('bilancio',10); locInd('servizi',-6); locInd('verde',-5); gd('giovani',-4); }},
   {l:"Alzi l'imposta locale al massimo consentito", e:"Servizi quasi salvi; bollette indigeste", pleases:'tecnico', f:()=>{ locInd('bilancio',7); gd('cetomedio',-5); gd('pensionati',-3); }},
   {l:"Vendi un immobile e prendi tempo", e:"Nessun taglio quest'anno; il problema resta", pleases:'populista', f:()=>{ locInd('bilancio',3); locInd('servizi',2); locInd('casa',-4); gd('imprenditori',2); }} ]},
  {id:"ukx_bidoni", rdIt:true, paesi:['regnounito'], era:'contemporanea', tipo:'città', kick:"Servizi", cond:()=>rdItOn("ukx_bidoni"), t:"Lo sciopero dei netturbini",
   text:"I sacchi si accumulano sui marciapiedi e i gabbiani hanno votato per la continuazione. I netturbini chiedono paga e turni.", ch:[
   {l:"Accetti le richieste", e:"Strade pulite in una settimana; conto permanente", pleases:'progressista',costo:{pct:1.1}, f:()=>{ locInd('servizi',7); locInd('bilancio',-7); gd('lavoratori',4); gd('cetomedio',-2); }},
   {l:"Tieni duro e chiami una ditta esterna", e:"I conti reggono; la città puzza per un po'", pleases:'conservatore', f:()=>{ locInd('bilancio',3); locInd('servizi',-6); gd('lavoratori',-6); gd('imprenditori',3); }},
   {l:"Chiedi un arbitrato", e:"Ragionevole; intanto i sacchi crescono", pleases:'tecnico', f:()=>{ locInd('servizi',-3); locInd('bilancio',-2); gd('cetomedio',-2); }} ]},
  {id:"ukx_palazzi", rdIt:true, paesi:['regnounito'], era:'contemporanea', tipo:'città', kick:"Casa", cond:()=>rdItOn("ukx_palazzi"), t:"Alloggi d'emergenza",
   text:"Le famiglie senza casa finiscono in stanze d'albergo pagate dal Comune. Costa moltissimo e i bambini fanno i compiti sul letto.", ch:[
   {l:"Il Comune compra e ristruttura case", e:"Si spende ora per risparmiare poi", pleases:'progressista',costo:{pct:1.3}, f:()=>{ locInd('casa',9); locInd('bilancio',-7); gd('lavoratori',3); gd('cetomedio',-2); }},
   {l:"Grandi torri private vicino alla stazione", e:"Gru e oneri; poche case a prezzo basso", pleases:'conservatore', f:()=>{ locInd('casa',4); locInd('bilancio',3); locInd('verde',-5); gd('imprenditori',4); gd('pensionati',-3); }},
   {l:"Sistemi le famiglie fuori città", e:"Costa meno; è la parte che non annunci", pleases:'tecnico', f:()=>{ locInd('bilancio',5); locInd('casa',-4); gd('lavoratori',-4); gd('giovani',-2); }} ]},
  {id:"ukx_bus", rdIt:true, paesi:['regnounito'], era:'contemporanea', tipo:'regione', kick:"Trasporti", cond:()=>rdItOn("ukx_bus"), t:"Gli autobus della regione",
   text:"Le corse dei paesi spariscono una alla volta: non rendono, dicono le società. Per chi non guida rendevano parecchio.", ch:[
   {l:"La regione riprende il controllo delle linee", e:"Orari decisi da te; ritardi anche", pleases:'progressista',costo:{pct:1.3}, f:()=>{ locInd('mobilita',10); locInd('bilancio',-7); gd('pensionati',3); gd('imprenditori',-3); }},
   {l:"Sussidi alle sole linee che restano", e:"Spendi il giusto; i paesi restano fuori", pleases:'tecnico', f:()=>{ locInd('mobilita',3); locInd('bilancio',-2); gd('pensionati',-3); }},
   {l:"Lasci fare al mercato e ripari le strade", e:"Gli automobilisti contenti; le fermate deserte", pleases:'conservatore', f:()=>{ locInd('mobilita',-6); locInd('sviluppo',4); locInd('bilancio',2); gd('giovani',-5); gd('imprenditori',3); }} ]},
  {id:"ukx_corsie", rdIt:true, paesi:['regnounito'], era:'contemporanea', tipo:'regione', kick:"Sanità", cond:()=>rdItOn("ukx_corsie"), t:"Barelle in corridoio",
   text:"La foto di un anziano in barella nel corridoio del pronto soccorso è ovunque. Il direttore sanitario parla di picco stagionale, come ogni stagione.", ch:[
   {l:"Posti letto e personale in più", e:"La fila si accorcia; la cassa pure", pleases:'progressista',costo:{pct:1.2}, f:()=>{ locInd('sanita',8); locInd('bilancio',-7); gd('pensionati',4); gd('imprenditori',-2); }},
   {l:"Accentri l'urgenza in un solo ospedale", e:"Più efficiente; una cittadina scende in piazza", pleases:'tecnico', f:()=>{ locInd('sanita',4); locInd('bilancio',3); gd('pensionati',-5); gd('cetomedio',-2); }},
   {l:"Fondi all'assistenza domiciliare", e:"Libera i letti, ma non questa settimana", pleases:'conservatore',costo:{pct:1}, f:()=>{ locInd('sanita',3); locInd('bilancio',-4); gd('pensionati',2); gd('lavoratori',-2); gd('giovani',-2); }} ]},
  {id:"ukx_invaso", rdIt:true, paesi:['regnounito'], era:'contemporanea', tipo:'regione', kick:"Ambiente", cond:()=>rdItOn("ukx_invaso"), t:"Il nuovo bacino",
   text:"Ogni estate asciutta porta divieti di annaffiare. Il bacino che li eviterebbe sommergerebbe una valle, con dentro alcune fattorie molto loquaci.", ch:[
   {l:"Appoggi il bacino", e:"Acqua per decenni; una valle contro", pleases:'tecnico', f:()=>{ locInd('sviluppo',6); locInd('ambiente',-5); locInd('bilancio',-3); gd('imprenditori',3); gd('cetomedio',-3); }},
   {l:"Caccia alle perdite nei tubi", e:"Saggio e invisibile: strade aperte ovunque", pleases:'progressista',costo:{pct:1}, f:()=>{ locInd('ambiente',6); locInd('mobilita',-4); locInd('bilancio',-4); }},
   {l:"Aspetti una primavera piovosa", e:"Gratis, finché piove", pleases:'populista', f:()=>{ locInd('sviluppo',-4); locInd('ambiente',-3); locInd('bilancio',2); gd('imprenditori',-3); gd('pensionati',1); }} ]},
  {id:"ukx_buche", rdIt:true, paesi:['regnounito'], era:'contemporanea', tipo:'entrambi', kick:"Strade", cond:()=>rdItOn("ukx_buche"), t:"Le buche",
   text:"Dopo il gelo le strade sembrano un paesaggio lunare. Un cittadino ha piantato dei fiori in una buca e la foto ha un certo successo.", ch:[
   {l:"Rifacimento completo delle strade peggiori", e:"Durerà anni; costa subito", pleases:'tecnico',costo:{pct:1.2}, f:()=>{ locInd('mobilita',8); locInd('bilancio',-6); gd('lavoratori',2); }},
   {l:"Rattoppi rapidi ovunque", e:"Tutti contenti fino al prossimo gelo", pleases:'populista', f:()=>{ locInd('mobilita',3); locInd('bilancio',-3); gd('pensionati',1); gd('imprenditori',-2); }},
   {l:"I soldi vanno altrove", e:"Conti salvi; le foto si moltiplicano", pleases:'conservatore', f:()=>{ locInd('mobilita',-6); locInd('bilancio',4); gd('cetomedio',-4); }} ]}
);
BEAT_LEGGERI.push(
  {id:"ukx_gatto", rdIt:true, paesi:['regnounito'], era:'contemporanea', registro:'leggero', kick:"Il paese", cond:()=>rdItOn("ukx_gatto")&&S.livello===3&&!S.opposizione, t:"Il gatto del Numero Dieci",
   text:"Il gatto di Downing Street si è addormentato sulla soglia mentre arrivava un ospite straniero. Le telecamere hanno scelto lui.", ch:[
   {l:"Lo scavalchi con un sorriso", e:"Il gatto non commenta", f:function(){}},
   {l:"Chiedi al portavoce di occuparsene", e:"Seguirà nota, forse", f:function(){}} ]},
  {id:"ukx_foglie", rdIt:true, paesi:['regnounito'], era:'contemporanea', registro:'leggero', kick:"Il paese", cond:()=>rdItOn("ukx_foglie")&&(S.month===10||S.month===11), t:"Foglie sui binari",
   text:"I treni rallentano perché sono cadute le foglie. L'autunno, pare, ha colto di nuovo tutti di sorpresa.", ch:[
   {l:"Ci scherzi su alla radio", e:"Ride chi non era in banchina", f:function(){}},
   {l:"Dici che è un problema serio", e:"Lo è, e le foglie continuano a cadere", f:function(){}} ]}
);
