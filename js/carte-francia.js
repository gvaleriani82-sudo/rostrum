/* PANEL-RH #francia — 38 cards for present-day France, pushed into the existing pools. Same machinery as
   js/carte-italia.js (S.rdIt = {card id: month last seen}, 24-month pause, RD_IT_BONUS); load after it.
   On only in careers that START with RH_FRANCIA on (js/core.js) as a French politician. */
"use strict";
RD_PAESI.francia={ prefisso:'frx_', acceso:function(){ return typeof RH_FRANCIA!=='undefined' && RH_FRANCIA; } };
EVENTS.push(
  {id:"frx_matignon", rdIt:true, paesi:['francia'], era:'contemporanea', kick:"Matignon", cond:()=>rdItOn("frx_matignon")&&S.livello===3&&!S.opposizione&&!S.coabitazione, t:"Chi va a Matignon",
   text:"Il Primo ministro ha rimesso il mandato. Il nome del successore dirà a tutti dove vuoi andare, e a qualcuno dove non andrai.", ch:[
   {l:"Un fedelissimo del tuo campo", e:"Governa in sintonia; per gli altri sei sempre tu", f:()=>{ tutteCorrenti(5); stampad(-3); gd('cetomedio',-2); gd('pensionati',2); }},
   {l:"Una figura di un altro campo", e:"Qualche voto in più in aula, molti musi lunghi in casa", f:()=>{ tutteCorrenti(-8); stampad(3); repd(2); gd('cetomedio',3); }},
   {l:"Un tecnico venuto dalla società civile", e:"Volto nuovo, nessun gruppo alle spalle", f:()=>{ tutteCorrenti(-5); repd(1); gd('imprenditori',3); gd('lavoratori',-3); stampad(-1); }} ]},
  {id:"frx_censura", rdIt:true, paesi:['francia'], era:'contemporanea', kick:"Assemblea", cond:()=>rdItOn("frx_censura")&&S.livello===3&&!S.opposizione&&!S.coabitazione&&!!S.minoranza, t:"La mozione di censura",
   text:"Una mozione di censura è depositata e il governo non ha la maggioranza. Un gruppo potrebbe non votarla, ma vuole sapere che cosa ci guadagna.", ch:[
   {l:"Una concessione di peso in cambio", e:"Il governo resta; il programma è meno tuo", costo:{debito:1.2}, f:()=>{ S.ind.debt+=1.2; tutteCorrenti(-4); repd(1); gd('lavoratori',3); gd('pensionati',3); gd('imprenditori',-3); }},
   {l:"Nessuno scambio: che votino", e:"Coerente; se va male, va male davanti a tutti", f:()=>{ tutteCorrenti(5); stampad(-4); repd(-3); gd('cetomedio',-4); }},
   {l:"Promesse a singoli deputati, collegio per collegio", e:"Costa meno di un accordo e si legge peggio", costo:{debito:0.5}, f:()=>{ S.ind.debt+=0.5; stampad(-6); tutteCorrenti(-2); gd('cattolici',2); gd('giovani',-4); }} ]},
  {id:"frx_scioglimento", rdIt:true, paesi:['francia'], era:'contemporanea', kick:"Assemblea", cond:()=>rdItOn("frx_scioglimento")&&S.livello===3&&!S.opposizione&&!S.coabitazione&&!!S.minoranza&&(S.legislaturaDa==null?meseMandato()>12:(S.year*12+S.month)-S.legislaturaDa>=12), t:"La parola «scioglimento»",
   text:"Con l'Assemblea bloccata, tutti ti chiedono se la scioglierai. Puoi farlo una volta e poi aspettare almeno un anno, e la risposta pesa già adesso.", ch:[
   {l:"Lo escludi pubblicamente", e:"I gruppi si calmano e alzano il prezzo", f:()=>{ tutteCorrenti(-4); repd(2); gd('imprenditori',3); gd('cetomedio',1); gd('giovani',-1); stampad(-2); }},
   {l:"Lasci la porta aperta", e:"La minaccia disciplina l'aula e agita i mercati", f:()=>{ tutteCorrenti(4); S.gMod-=0.2; gd('imprenditori',-4); gd('pensionati',-2); }},
   {l:"Offri un patto di non censura per un anno", e:"Un anno tranquillo, pagato capitolo per capitolo", costo:{debito:0.8}, f:()=>{ S.ind.debt+=0.8; tutteCorrenti(-6); stampad(3); gd('lavoratori',2); gd('imprenditori',-1); }} ]},
  {id:"frx_referendum", rdIt:true, paesi:['francia'], era:'contemporanea', kick:"Istituzioni", cond:()=>rdItOn("frx_referendum")&&S.livello===3&&!S.opposizione&&!S.coabitazione, t:"Chiedere direttamente ai francesi",
   text:"I consiglieri propongono un referendum per scavalcare lo stallo. I francesi rispondono volentieri, non sempre alla domanda che hai fatto.", ch:[
   {l:"Un quesito sulla riforma che conta", e:"Se vinci riparti; se perdi, hai perso tu", f:()=>{ tutteCorrenti(4); stampad(-3); repd(-2); gd('cetomedio',-2); gd('giovani',3); gd('lavoratori',2); }},
   {l:"Un quesito popolare e poco rischioso", e:"Vittoria probabile, e qualcuno chiederà a che serviva", costo:{debito:0.3}, f:()=>{ S.ind.debt+=0.3; stampad(-4); gd('pensionati',3); gd('cetomedio',2); tutteCorrenti(-2); }},
   {l:"Nessun referendum", e:"Nessun azzardo; lo stallo resta dov'era", f:()=>{ tutteCorrenti(-4); gd('giovani',-3); gd('lavoratori',-2); repd(1); }} ]}
);
DOSSIERS.push(
  {id:"frx_risparmi", rdIt:true, paesi:['francia'], era:'contemporanea', min:'economia', kick:"Bilancio", cond:()=>rdItOn("frx_risparmi")&&S.livello===3&&!S.opposizione&&!S.coabitazione, t:"Dove tagliare",
   text:"Il prossimo bilancio non torna. Bercy ha preparato tre strade, ciascuna con il nome di chi la pagherà.", ch:[
   {l:"Un anno senza rivalutazioni per tutti", e:"Uguale per tutti, e tutti lo notano", pleases:'tecnico', costo:{debito:-1.5}, f:()=>{ S.ind.debt-=1.5; gd('pensionati',-4); gd('lavoratori',-3); gd('giovani',-1); gd('imprenditori',3); gd('cetomedio',1); }},
   {l:"Contributo dai redditi alti e dalle grandi imprese", e:"Popolare finché non si parla di investimenti", pleases:'progressista', costo:{debito:-1}, f:()=>{ S.ind.debt-=1; S.gMod-=0.2; gd('imprenditori',-5); gd('cetomedio',-1); gd('lavoratori',4); gd('pensionati',2); }},
   {l:"Tagli ai ministeri e agli enti", e:"Nessuna tassa nuova; i servizi si assottigliano", pleases:'conservatore', costo:{debito:-0.8}, f:()=>{ S.ind.debt-=0.8; S.ind.sanita-=1; gd('lavoratori',-3); gd('giovani',-3); gd('imprenditori',4); gd('cetomedio',2); }} ]},
  {id:"frx_pesticidi", rdIt:true, paesi:['francia'], era:'contemporanea', min:'sviluppo', kick:"Campagne", cond:()=>rdItOn("frx_pesticidi")&&S.livello===3&&!S.opposizione&&!S.coabitazione, t:"Il pesticida del vicino",
   text:"Alcuni coltivatori chiedono un pesticida vietato in Francia e ammesso altrove in Europa. Medici e apicoltori chiedono che il divieto resti.", ch:[
   {l:"Deroga limitata e a tempo", e:"I raccolti si salvano; il ricorso è già scritto", pleases:'conservatore', f:()=>{ S.ind.ambiente-=3; gd('imprenditori',4); gd('cattolici',3); gd('giovani',-5); gd('cetomedio',-2); }},
   {l:"Il divieto resta, con aiuti per le alternative", e:"Le alternative arrivano dopo la semina", pleases:'progressista', costo:{debito:0.5}, f:()=>{ S.ind.debt+=0.5; S.ind.ambiente+=1; gd('giovani',3); gd('cattolici',-4); gd('imprenditori',-2); }},
   {l:"Porti la questione in Europa: regole uguali", e:"Giusto e lento; i coltivatori vogliono una data", pleases:'tecnico', f:()=>{ repd(2); gd('cattolici',-2); gd('imprenditori',-2); gd('giovani',-1); tutteCorrenti(-2); }} ]},
  {id:"frx_sncf", rdIt:true, paesi:['francia'], era:'contemporanea', min:'infrastrutture', kick:"Ferrovie", cond:()=>rdItOn("frx_sncf")&&S.livello===3&&!S.opposizione&&!S.coabitazione, t:"Lo sciopero sotto le feste",
   text:"I ferrovieri annunciano lo sciopero nei giorni delle partenze di fine anno. Le famiglie hanno già i biglietti.", ch:[
   {l:"Premi e assunzioni per chiudere subito", e:"I treni partono; le altre categorie prendono nota", pleases:'progressista', costo:{debito:0.5}, f:()=>{ S.ind.debt+=0.5; gd('lavoratori',4); gd('cetomedio',2); gd('imprenditori',-3); }},
   {l:"Limiti allo sciopero nei periodi di punta", e:"I viaggiatori approvano; i sindacati promettono il seguito", pleases:'conservatore', f:()=>{ gd('cetomedio',4); gd('pensionati',3); gd('lavoratori',-6); gd('giovani',-2); }},
   {l:"Lasci la trattativa all'azienda", e:"Non è affar tuo, finché non lo diventa", pleases:'tecnico', f:()=>{ stampad(-4); gd('cetomedio',-4); gd('pensionati',-2); gd('lavoratori',1); }} ]},
  {id:"frx_classi", rdIt:true, paesi:['francia'], era:'contemporanea', min:'istruzione', kick:"Scuola", cond:()=>rdItOn("frx_classi")&&S.livello===3&&!S.opposizione&&!S.coabitazione, t:"Meno bambini, meno classi?",
   text:"Gli iscritti calano anno dopo anno. Si possono chiudere classi e risparmiare, oppure tenerle aperte con meno alunni.", ch:[
   {l:"Classi più piccole, stessi insegnanti", e:"Si insegna meglio; il conto non scende", pleases:'progressista', costo:{debito:0.7}, f:()=>{ S.ind.debt+=0.7; gd('lavoratori',2); gd('giovani',3); gd('imprenditori',-3); }},
   {l:"I posti seguono gli iscritti", e:"Conti in ordine; nei paesi chiude la scuola", pleases:'conservatore', costo:{debito:-0.5}, f:()=>{ S.ind.debt-=0.5; gd('lavoratori',-4); gd('cattolici',-3); gd('giovani',-2); gd('imprenditori',2); gd('cetomedio',1); }},
   {l:"Nessuna chiusura nei comuni rurali, tagli altrove", e:"Le campagne ringraziano; le città fanno i conti", pleases:'tecnico', f:()=>{ gd('cattolici',4); gd('pensionati',2); gd('giovani',-3); gd('cetomedio',-2); }} ]},
  {id:"frx_urgenze", rdIt:true, paesi:['francia'], era:'contemporanea', min:'salute', kick:"Sanità", cond:()=>rdItOn("frx_urgenze")&&S.livello===3&&!S.opposizione&&!S.coabitazione, t:"Il pronto soccorso chiude di notte",
   text:"In diversi ospedali di provincia il pronto soccorso chiude la notte per mancanza di medici. La prefettura manda l'elenco, i sindaci mandano la fascia tricolore.", ch:[
   {l:"Paghi di più i turni di notte e d'estate", e:"I reparti riaprono finché dura il premio", pleases:'progressista', costo:{debito:0.8}, f:()=>{ S.ind.debt+=0.8; S.ind.sanita+=2; gd('pensionati',3); gd('lavoratori',1); gd('imprenditori',-3); }},
   {l:"Meno pronto soccorso, ma completi", e:"Più sicuri sulla carta, più lontani sulla strada", pleases:'tecnico', f:()=>{ S.ind.sanita+=1; gd('pensionati',-5); gd('cattolici',-3); gd('cetomedio',1); }},
   {l:"Obbligo di turni anche per i medici privati", e:"Le notti si coprono; gli ambulatori protestano", pleases:'conservatore', f:()=>{ gd('imprenditori',-4); gd('cetomedio',-2); gd('pensionati',2); stampad(-1); }} ]},
  {id:"frx_carceri", rdIt:true, paesi:['francia'], era:'contemporanea', min:'giustizia', kick:"Giustizia", cond:()=>rdItOn("frx_carceri")&&S.livello===3&&!S.opposizione&&!S.coabitazione, t:"Materassi per terra",
   text:"Le carceri contengono molti più detenuti di quanti posti abbiano. Agenti e magistrati lo dicono con parole diverse e lo stesso tono.", ch:[
   {l:"Un piano di nuovi posti", e:"Costa molto e apre fra anni", pleases:'conservatore', costo:{debito:0.9}, f:()=>{ S.ind.debt+=0.9; S.ind.sicurezza+=1; gd('pensionati',3); gd('lavoratori',2); gd('giovani',-4); gd('cetomedio',-1); }},
   {l:"Pene alternative per i reati minori", e:"Le celle respirano; ogni recidiva è un titolo", pleases:'progressista', f:()=>{ S.ind.sicurezza-=1; gd('giovani',3); gd('cattolici',2); gd('pensionati',-5); gd('cetomedio',-2); }},
   {l:"Numero chiuso: si entra quando c'è posto", e:"Dignità garantita; le condanne restano in attesa", pleases:'tecnico', rischio:3, f:()=>{ repd(2); stampad(-5); gd('pensionati',-4); gd('cetomedio',-3); gd('giovani',2); }} ]},
  {id:"frx_deterrente", rdIt:true, paesi:['francia'], era:'contemporanea', min:'difesa', kick:"Difesa", cond:()=>rdItOn("frx_deterrente")&&S.livello===3&&!S.opposizione, t:"L'ombrello sugli alleati",
   text:"Alcuni governi europei vogliono contare di più sulla deterrenza francese. La decisione sull'impiego resta tua; il conto si può discutere.", ch:[
   {l:"Esercitazioni e forze comuni con chi ci sta", e:"Più peso in Europa, e più bersaglio", pleases:'progressista', f:()=>{ repd(4); gd('imprenditori',4); gd('pensionati',-2); gd('giovani',-1); tutteCorrenti(-3); }},
   {l:"Lo allarghi solo se i partner pagano", e:"Giusto in casa, freddo fuori", pleases:'tecnico', costo:{debito:-0.3}, f:()=>{ S.ind.debt-=0.3; repd(-2); gd('cetomedio',2); gd('imprenditori',-1); }},
   {l:"La forza di dissuasione resta solo nazionale", e:"Nessuna ambiguità; gli alleati guardano altrove", pleases:'conservatore', f:()=>{ repd(-4); gd('pensionati',3); gd('cattolici',1); gd('imprenditori',-2); }} ]},
  {id:"frx_prestito", rdIt:true, paesi:['francia'], era:'contemporanea', min:'esteri', kick:"Europa", cond:()=>rdItOn("frx_prestito")&&S.livello===3&&!S.opposizione, t:"Il debito comune",
   text:"A Bruxelles proponi un nuovo prestito europeo per industria e difesa. Diversi partner rispondono che il conto, alla fine, ha un indirizzo.", ch:[
   {l:"Insisti, anche a costo di una crisi", e:"Leadership o isolamento, si saprà dopo", pleases:'progressista', rischio:3, f:()=>{ repd(3); gd('imprenditori',3); gd('cetomedio',-3); tutteCorrenti(-2); }},
   {l:"Un prestito più piccolo, con i favorevoli", e:"Qualcosa si fa; il progetto grande si allontana", pleases:'tecnico', costo:{debito:0.6}, f:()=>{ S.ind.debt+=0.6; repd(1); gd('imprenditori',2); gd('pensionati',-2); gd('lavoratori',-1); }},
   {l:"Lasci cadere e tratti su altro", e:"Incassi un favore; la proposta era la tua", pleases:'conservatore', f:()=>{ repd(-3); gd('cattolici',2); gd('cetomedio',1); gd('imprenditori',-2); stampad(-2); }} ]},
  {id:"frx_carovita", rdIt:true, paesi:['francia'], era:'contemporanea', min:'interno', kick:"Oltremare", cond:()=>rdItOn("frx_carovita")&&S.livello===3&&!S.opposizione&&!S.coabitazione, t:"La spesa che costa di più",
   text:"Nei territori d'oltremare la spesa alimentare costa molto più che nella metropoli. Comincia con i carrelli vuoti in piazza e non sempre finisce lì.", ch:[
   {l:"Meno dazi locali e aiuti al trasporto", e:"I prezzi scendono un po'; i comuni perdono entrate", pleases:'progressista', costo:{debito:0.6}, f:()=>{ S.ind.debt+=0.6; gd('lavoratori',3); gd('pensionati',2); gd('imprenditori',1); gd('cetomedio',-3); }},
   {l:"Obblighi di prezzo e trasparenza alla distribuzione", e:"I prezzi si vedono meglio; gli importatori ricorrono", pleases:'populista', f:()=>{ gd('lavoratori',2); gd('giovani',1); gd('imprenditori',-5); gd('cetomedio',-1); }},
   {l:"Investi nella produzione locale", e:"La cura giusta, con i tempi di un frutteto", pleases:'tecnico', costo:{debito:0.4}, f:()=>{ S.ind.debt+=0.4; gd('cattolici',2); gd('imprenditori',1); gd('lavoratori',-3); gd('giovani',-2); }} ]},
  {id:"frx_caledonia", rdIt:true, paesi:['francia'], era:'contemporanea', min:'interno', kick:"Nuova Caledonia", cond:()=>rdItOn("frx_caledonia")&&S.livello===3&&!S.opposizione&&!S.coabitazione, t:"Lo statuto che non si chiude",
   text:"In Nuova Caledonia lealisti e indipendentisti non si sono accordati sul futuro dell'arcipelago. Ogni calendario che proponi ha qualcuno contro.", ch:[
   {l:"Niente scadenze finché non c'è un accordo", e:"Calma apparente; l'economia aspetta", pleases:'tecnico', f:()=>{ repd(1); gd('imprenditori',-3); gd('giovani',-1); gd('pensionati',2); stampad(-1); }},
   {l:"Presenti tu un testo e lo metti ai voti", e:"Si decide; chi perde può non riconoscerlo", pleases:'conservatore', rischio:3, f:()=>{ tutteCorrenti(3); repd(-3); gd('pensionati',2); gd('giovani',-3); }},
   {l:"Un mediatore e un piano di ricostruzione", e:"Soldi e pazienza, senza garanzie", pleases:'progressista', costo:{debito:0.5}, f:()=>{ S.ind.debt+=0.5; repd(2); gd('giovani',2); gd('pensionati',-2); gd('cetomedio',-2); }} ]},
  {id:"frx_passoire", rdIt:true, paesi:['francia'], era:'contemporanea', min:'infrastrutture', kick:"Casa", cond:()=>rdItOn("frx_passoire")&&S.livello===3&&!S.opposizione&&!S.coabitazione, t:"Le case che non si possono più affittare",
   text:"La legge toglie per gradi dal mercato degli affitti le case che consumano più energia. I proprietari chiedono tempo; gli inquilini, case e bollette sopportabili.", ch:[
   {l:"Rinvii il divieto per chi avvia i lavori", e:"Più alloggi subito; le bollette restano alte", pleases:'conservatore', f:()=>{ S.ind.ambiente-=2; gd('pensionati',3); gd('imprenditori',2); gd('giovani',-3); gd('lavoratori',-2); }},
   {l:"Calendario confermato, con aiuti ai lavori", e:"Case migliori, e un conto per lo Stato", pleases:'progressista', costo:{debito:0.8}, f:()=>{ S.ind.debt+=0.8; S.ind.ambiente+=2; gd('giovani',3); gd('imprenditori',2); gd('cetomedio',-2); gd('pensionati',-2); }},
   {l:"Calendario confermato, senza nuovi fondi", e:"Conti intatti; molti annunci spariscono", pleases:'tecnico', f:()=>{ S.ind.ambiente+=2; gd('cetomedio',-4); gd('pensionati',-2); gd('giovani',-3); gd('lavoratori',1); }} ]}
);
OPPOSIZIONE_EV.push(
  {id:"frx_o_censura", rdIt:true, paesi:['francia'], era:'contemporanea', delega:'interno', kick:"Opposizione", cond:()=>rdItOn("frx_o_censura"), t:"La censura degli altri",
   text:"Un altro gruppo d'opposizione deposita una mozione di censura. Non l'hai scritta tu, ma il tuo voto si conta come il loro.", ch:[
   {l:"La voti", e:"Duro col governo; ti trovi in compagnia scomoda", base:6, vis:3, gov:-5, cred:-4, pleases:'populista'},
   {l:"Non la voti e spieghi perché", e:"Responsabile per alcuni, stampella per altri", cred:5, centro:4, gov:3, base:-7, corrente:{militanti:-6}, pleases:'tecnico'},
   {l:"Ne depositi una tua, con parole tue", e:"Identità salva; i numeri si dividono", vis:5, base:2, cred:-3, gov:1} ]},
  {id:"frx_o_controbilancio", rdIt:true, paesi:['francia'], era:'contemporanea', delega:'economia', kick:"Opposizione", cond:()=>rdItOn("frx_o_controbilancio"), t:"Il contro-bilancio",
   text:"Comincia l'esame del bilancio. Criticare è facile; presentarne uno proprio significa scrivere anche chi paga.", ch:[
   {l:"Un bilancio alternativo completo", e:"Ti fai serio, e offri un bersaglio", cred:6, vis:2, base:-3, gruppi:{cetomedio:-3, imprenditori:2}, pleases:'tecnico'},
   {l:"Poche misure bandiera, coperture vaghe", e:"Si capiscono subito; anche i buchi", vis:6, base:5, cred:-6, pleases:'populista'},
   {l:"Solo emendamenti mirati", e:"Qualcosa passa; la regia resta al governo", gov:3, centro:4, cred:2, base:-5} ]},
  {id:"frx_o_corteo", rdIt:true, paesi:['francia'], era:'contemporanea', delega:'lavoro', kick:"Opposizione", cond:()=>rdItOn("frx_o_corteo"), t:"Il corteo di giovedì",
   text:"I sindacati chiamano alla mobilitazione e ti chiedono se ci sarai. In testa al corteo c'è posto, e ci sono le telecamere.", ch:[
   {l:"Sfili in testa", e:"La piazza ti riconosce; ogni vetrina rotta pure", base:6, vis:5, centro:-5, cred:-2, rischio:true, gruppi:{lavoratori:3, imprenditori:-4}, pleases:'progressista'},
   {l:"Ricevi i sindacati, ma non sfili", e:"Nessuna foto sbagliata, nessuna foto", centro:2, cred:2, vis:-4, base:-2},
   {l:"Dici che le riforme si fanno in aula", e:"Gli automobilisti bloccati approvano; il corteo no", cred:4, centro:4, base:-5, gruppi:{lavoratori:-4, cetomedio:3}, pleases:'conservatore'} ]},
  {id:"frx_o_conseil", rdIt:true, paesi:['francia'], era:'contemporanea', delega:'giustizia', kick:"Opposizione", cond:()=>rdItOn("frx_o_conseil"), t:"La strada del Consiglio costituzionale",
   text:"La legge è passata. Ai tuoi parlamentari resta il ricorso al Consiglio costituzionale, che giudica il diritto e non le intenzioni.", ch:[
   {l:"Ricorso su tutto il testo", e:"Battaglia totale; un rigetto sembra una benedizione", base:5, vis:3, gov:-3, cred:-5},
   {l:"Ricorso solo sui punti deboli", e:"Si può vincere qualcosa, senza titoli grandi", cred:6, gov:-3, vis:-4, base:-2, pleases:'tecnico'},
   {l:"Nessun ricorso: la risposta saranno le urne", e:"Messaggio chiaro; la legge intanto si applica", vis:3, gov:3, centro:-2, base:2, cred:-3} ]},
  {id:"frx_o_proporzionale", rdIt:true, paesi:['francia'], era:'contemporanea', delega:'interno', kick:"Opposizione", cond:()=>rdItOn("frx_o_proporzionale"), t:"La legge elettorale",
   text:"Si torna a parlare di proporzionale per l'Assemblea. Nel tuo partito ognuno ha fatto il conto del proprio collegio.", ch:[
   {l:"Sostieni il proporzionale", e:"Il principio piace; i signori dei collegi meno", cred:3, centro:3, gov:2, corrente:{pontieri:-8}},
   {l:"Difendi il maggioritario a due turni", e:"Coerenza istituzionale; i piccoli si offendono", cred:3, base:2, centro:-4, pleases:'conservatore'},
   {l:"Dici che le priorità sono altre", e:"Vero, e qualcuno deciderà senza di te", vis:-4, cred:-2, base:1, gruppi:{lavoratori:2}} ]},
  {id:"frx_o_salone", rdIt:true, paesi:['francia'], era:'contemporanea', delega:'sviluppo', kick:"Opposizione", cond:()=>rdItOn("frx_o_salone"), t:"Una giornata al Salone dell'agricoltura",
   text:"Al salone di Parigi i politici si misurano in ore passate fra gli stand. Gli allevatori hanno domande, e una memoria lunga.", ch:[
   {l:"Tutta la giornata, senza filtri", e:"Strette di mano vere; un fischio fa il giro", vis:6, base:3, cred:-2, rischio:true, gruppi:{cattolici:3, giovani:-2}},
   {l:"Arrivi con una proposta sui prezzi", e:"La ascoltano; la grande distribuzione pure", cred:4, gruppi:{cattolici:3, imprenditori:-4}, vis:-1, pleases:'tecnico'},
   {l:"Una visita breve e ben fotografata", e:"Nessun incidente; si vede che avevi fretta", vis:3, centro:2, cred:-4, base:-3} ]},
  {id:"frx_o_scuola", rdIt:true, paesi:['francia'], era:'contemporanea', delega:'istruzione', kick:"Opposizione", cond:()=>rdItOn("frx_o_scuola"), t:"La classe che chiude",
   text:"In un comune i genitori occupano la scuola contro la chiusura di una classe. Ti chiamano prima ancora del deputato.", ch:[
   {l:"Vai a dormire in palestra con loro", e:"Bella immagine; ora vogliono che la classe resti", vis:6, base:3, cred:-4, promessa:'cattolici', pleases:'populista'},
   {l:"Proponi una regola per tutte le scuole rurali", e:"Seria; quella classe chiude lo stesso", cred:5, gov:-2, vis:-3, base:-2, pleases:'tecnico'},
   {l:"Attacchi i tagli del governo", e:"Facile, finché non chiedono i tuoi numeri", gov:-5, base:3, cred:-3, centro:-2} ]},
  {id:"frx_o_primarie", rdIt:true, paesi:['francia'], era:'contemporanea', delega:'interno', kick:"Opposizione", cond:()=>rdItOn("frx_o_primarie"), t:"Come si sceglie il candidato",
   text:"Per le prossime presidenziali qualcuno vuole le primarie e qualcuno il candidato naturale. Ciascuno ha già in mente chi vincerebbe.", ch:[
   {l:"Primarie aperte", e:"Partecipazione e mesi di colpi fra compagni", vis:5, centro:4, cred:-3, corrente:{militanti:-6, pontieri:5}, rischio:true},
   {l:"Voto degli iscritti", e:"La base è contenta; gli elettori guardano da fuori", base:5, centro:-4, vis:-2, corrente:{militanti:5}},
   {l:"Rinvii: prima il programma", e:"Saggio; i pretendenti cominciano da soli", cred:3, base:-4, vis:-4, pleases:'tecnico'} ]}
);
MINISTRO_CARTE.push(
  {id:"frx_plafond", rdIt:true, paesi:['francia'], era:'contemporanea', tipo:'grane', kick:"Ministero", cond:()=>rdItOn("frx_plafond")&&S.livello===2, t:"La lettera di Matignon",
   text:"È arrivata la lettera con il tetto di spesa del tuo ministero. È più basso di quanto avevi promesso ai tuoi uffici.", ch:[
   {l:"Accetti e tagli un programma", e:"Lealtà al governo; in casa qualcuno non perdona", pleases:'tecnico', f:()=>{ capd(3); leald(2); dicMigliora(-3); corrented('militanti',-4); }},
   {l:"Chiedi un arbitrato", e:"Forse recuperi; Matignon annota", f:()=>{ dicMigliora(3); leald(-6); capd(-2); }},
   {l:"Fai filtrare il tuo malcontento", e:"I fondi forse tornano; le impronte restano", pleases:'populista', f:()=>{ visd(5); leald(-7); espoSale(3); }} ]},
  {id:"frx_qag", rdIt:true, paesi:['francia'], era:'contemporanea', tipo:'grane', kick:"Assemblea", cond:()=>rdItOn("frx_qag")&&S.livello===2, t:"Le domande del martedì",
   text:"Alle domande al governo un deputato ti legge in diretta il caso di una famiglia lasciata senza risposta dai tuoi uffici.", ch:[
   {l:"Ti scusi e prendi in mano il caso", e:"Umano; domani arrivano altre cento lettere", f:()=>{ visd(3); dicMigliora(-1); capd(-3); }},
   {l:"Rispondi con i dati del ministero", e:"Corretto e freddo: la clip è sua", pleases:'tecnico', f:()=>{ dicMigliora(1); leald(3); visd(-5); }},
   {l:"Contrattacchi sul suo partito", e:"La maggioranza batte le mani; il caso resta", pleases:'populista', f:()=>{ visd(5); leald(3); capd(-2); espoSale(3); }} ]},
  {id:"frx_consiglio_stato", rdIt:true, paesi:['francia'], era:'contemporanea', tipo:'grane', kick:"Giustizia amministrativa", cond:()=>rdItOn("frx_consiglio_stato")&&S.livello===2, t:"Il decreto annullato",
   text:"Il Consiglio di Stato annulla il tuo decreto più importante per un vizio di procedura.", ch:[
   {l:"Rifai tutto con le consultazioni", e:"Mesi persi, testo che regge", pleases:'tecnico', f:()=>{ dicMigliora(3); visd(-4); leald(-2); }},
   {l:"Infili la norma in una legge", e:"Più veloce; il Parlamento se ne accorge", f:()=>{ leald(2); capd(-4); dicMigliora(2); espoSale(2); }},
   {l:"Protesti contro il governo dei giudici", e:"Applausi; Matignon avrebbe preferito il silenzio", pleases:'populista', f:()=>{ visd(6); leald(-6); capd(1); }} ]},
  {id:"frx_visita", rdIt:true, paesi:['francia'], era:'contemporanea', tipo:'grane', kick:"Sul territorio", cond:()=>rdItOn("frx_visita")&&S.livello===2, t:"La visita contestata",
   text:"Domani visiti un servizio del tuo ministero. Il prefetto avverte che ad aspettarti ci sarà una piccola folla armata di pentole.", ch:[
   {l:"Vai e ti fermi a parlare", e:"Coraggio apprezzato; la risposta improvvisata meno", rischio:3, f:()=>{ visd(5); capd(2); leald(-3); }},
   {l:"Entri dal retro con un cordone", e:"Visita fatta, e una foto del cordone", pleases:'conservatore', f:()=>{ dicMigliora(2); visd(-4); capd(-2); }},
   {l:"Rinvii per ragioni di agenda", e:"Nessun incidente; tutti capiscono", pleases:'tecnico', f:()=>{ visd(-4); capd(-3); leald(2); }} ]},
  {id:"frx_municipali", rdIt:true, paesi:['francia'], era:'contemporanea', tipo:'grane', kick:"Carriera", cond:()=>rdItOn("frx_municipali")&&S.livello===2, t:"La città che ti aspetta",
   text:"I tuoi ti chiedono di guidare la lista alle prossime elezioni nella città dove hai cominciato. La legge e l'uso rendono scomodo tenere due poltrone.", ch:[
   {l:"Guidi la lista", e:"Radici salde; il ministero ti vede meno", f:()=>{ visd(4); capd(3); dicMigliora(-3); leald(-3); }},
   {l:"Sostieni un altro da lontano", e:"Resti al lavoro; un territorio si sente lasciato", pleases:'tecnico', f:()=>{ dicMigliora(2); capd(-4); leald(2); }},
   {l:"Ti metti in fondo alla lista", e:"C'è e non c'è: si nota entrambe le cose", f:()=>{ visd(2); capd(-1); corrented('pontieri',-4); }} ]},
  {id:"frx_commissione", rdIt:true, paesi:['francia'], era:'contemporanea', tipo:'grane', kick:"Parlamento", cond:()=>rdItOn("frx_commissione")&&S.livello===2, t:"La commissione d'inchiesta",
   text:"Una commissione d'inchiesta parlamentare ti convoca sotto giuramento su decisioni prese dai tuoi uffici.", ch:[
   {l:"Ammetti gli errori e porti i documenti", e:"Credibile; il titolo è «il ministro ammette»", pleases:'tecnico', f:()=>{ dicMigliora(3); visd(-4); leald(-3); }},
   {l:"Difendi il governo su tutta la linea", e:"Matignon apprezza; i verbali restano", f:()=>{ leald(5); visd(-2); espoSale(3); }},
   {l:"Rispondi a muso duro ai commissari", e:"La clip gira; il rapporto arriva cattivo", pleases:'populista', f:()=>{ visd(6); capd(2); dicMigliora(-2); leald(-3); }} ]}
);
LOCALE_EV.push(
  {id:"frx_armata", rdIt:true, paesi:['francia'], era:'contemporanea', tipo:'città', kick:"Sicurezza", cond:()=>rdItOn("frx_armata"), t:"Armare la polizia municipale",
   text:"Dopo una serie di aggressioni la tua polizia municipale chiede l'arma di servizio. La scelta spetta al Comune.", ch:[
   {l:"Armi e formazione", e:"Agenti più sicuri; un incidente sarebbe tuo", pleases:'conservatore', costo:{pct:1}, f:()=>{ locInd('sicurezza',6); locInd('bilancio',-5); gd('pensionati',4); gd('giovani',-5); }},
   {l:"Niente armi, più educatori di strada", e:"Lavoro lungo; le aggressioni di stasera restano", pleases:'progressista', costo:{pct:0.8}, f:()=>{ locInd('sicurezza',-3); locInd('servizi',4); locInd('bilancio',-3); gd('giovani',4); gd('pensionati',-4); }},
   {l:"Telecamere e accordo con la Polizia nazionale", e:"Costa meno e dipende dalla buona volontà altrui", pleases:'tecnico', f:()=>{ locInd('sicurezza',2); locInd('bilancio',-2); gd('giovani',-2); gd('lavoratori',-2); gd('cetomedio',1); }} ]},
  {id:"frx_turistici", rdIt:true, paesi:['francia'], era:'contemporanea', tipo:'città', kick:"Casa", cond:()=>rdItOn("frx_turistici"), t:"Le chiavi nella cassettina",
   text:"Gli affitti brevi si moltiplicano e le famiglie non trovano casa. La legge ti permette di stringere sulle seconde vite dei portoni.", ch:[
   {l:"Limite severo e controlli", e:"Tornano alloggi; proprietari e albergo diffuso insorgono", pleases:'progressista', f:()=>{ locInd('casa',7); locInd('bilancio',-3); gd('giovani',5); gd('cetomedio',-5); gd('imprenditori',-3); }},
   {l:"Regole solo nel centro storico", e:"Il problema si sposta di due fermate", pleases:'tecnico', f:()=>{ locInd('casa',2); locInd('servizi',-2); gd('cetomedio',-2); gd('giovani',-1); gd('lavoratori',-1); }},
   {l:"Lasci fare e incassi la tassa di soggiorno", e:"Conti più sani; i residenti traslocano", pleases:'conservatore', f:()=>{ locInd('bilancio',6); locInd('casa',-7); gd('imprenditori',4); gd('giovani',-4); gd('lavoratori',-3); }} ]},
  {id:"frx_vetrine", rdIt:true, paesi:['francia'], era:'contemporanea', tipo:'città', kick:"Commercio", cond:()=>rdItOn("frx_vetrine"), t:"Le saracinesche in centro",
   text:"Nelle vie del centro le saracinesche abbassate sono sempre di più, mentre i parcheggi del centro commerciale fuori città sono pieni.", ch:[
   {l:"Il Comune compra i locali e li affitta a poco", e:"Le luci si riaccendono, a carico del bilancio", pleases:'progressista', costo:{pct:1.2}, f:()=>{ locInd('servizi',5); locInd('bilancio',-7); gd('imprenditori',3); gd('cetomedio',-2); }},
   {l:"Parcheggi gratuiti e auto di nuovo in centro", e:"I commercianti contenti; l'aria un po' meno", pleases:'conservatore', f:()=>{ locInd('mobilita',-5); locInd('verde',-4); locInd('bilancio',-2); gd('imprenditori',4); gd('pensionati',2); gd('giovani',-5); }},
   {l:"Trasformi i negozi vuoti in alloggi", e:"Case in più; la via smette di essere una via di negozi", pleases:'tecnico', f:()=>{ locInd('casa',5); locInd('servizi',-4); gd('giovani',2); gd('imprenditori',-4); gd('cattolici',-1); }} ]},
  {id:"frx_cortili", rdIt:true, paesi:['francia'], era:'contemporanea', tipo:'città', kick:"Scuola", cond:()=>rdItOn("frx_cortili"), t:"La canicola in classe",
   text:"A giugno nelle scuole elementari del Comune non si respira. Le famiglie chiedono che cosa farai prima dell'estate prossima.", ch:[
   {l:"Cortili alberati e isolamento, scuola per scuola", e:"Soluzione vera, cantieri per anni", pleases:'progressista', costo:{pct:1.3}, f:()=>{ locInd('verde',7); locInd('bilancio',-8); gd('giovani',3); gd('cattolici',1); gd('cetomedio',-2); }},
   {l:"Climatizzatori subito", e:"Fresco a giugno; bolletta e critiche a luglio", pleases:'populista', costo:{pct:0.9}, f:()=>{ locInd('servizi',5); locInd('verde',-3); locInd('bilancio',-5); gd('pensionati',1); gd('giovani',-1); }},
   {l:"Orari ridotti nei giorni di caldo", e:"Costa nulla al Comune, molto ai genitori", pleases:'tecnico', f:()=>{ locInd('bilancio',2); locInd('servizi',-6); gd('lavoratori',-5); gd('cetomedio',-2); }} ]},
  {id:"frx_treni", rdIt:true, paesi:['francia'], era:'contemporanea', tipo:'regione', kick:"Trasporti", cond:()=>rdItOn("frx_treni"), t:"Chi guida i treni regionali",
   text:"La Regione può mettere a gara le linee regionali invece di rinnovare tutto alla SNCF. I pendolari chiedono soprattutto che il treno arrivi.", ch:[
   {l:"Metti a gara una parte delle linee", e:"Forse più corse; sciopero quasi certo", pleases:'conservatore', f:()=>{ locInd('mobilita',5); locInd('sviluppo',-2); gd('imprenditori',3); gd('lavoratori',-6); }},
   {l:"Rinnovi alla SNCF con penali sui ritardi", e:"Pace sociale; i miglioramenti sono promessi", pleases:'progressista', f:()=>{ locInd('mobilita',-3); locInd('bilancio',-2); gd('lavoratori',4); gd('cetomedio',-3); }},
   {l:"Più corse e materiale nuovo, con chiunque", e:"Il servizio migliora; il bilancio si vede rosso", pleases:'tecnico', costo:{pct:1.3}, f:()=>{ locInd('mobilita',7); locInd('bilancio',-8); gd('giovani',2); gd('imprenditori',-1); }} ]},
  {id:"frx_licei", rdIt:true, paesi:['francia'], era:'contemporanea', tipo:'regione', kick:"Scuola", cond:()=>rdItOn("frx_licei"), t:"I licei che cadono a pezzi",
   text:"I licei dipendono dalla Regione. Fra tetti, mense e laboratori, la lista dei lavori è più lunga del bilancio.", ch:[
   {l:"Un grande piano finanziato a debito", e:"Cantieri in tutta la regione; rate per anni", pleases:'progressista', costo:{pct:1.4}, f:()=>{ locInd('sviluppo',5); locInd('bilancio',-9); gd('giovani',5); gd('lavoratori',2); gd('cetomedio',-2); }},
   {l:"Prima le urgenze, il resto aspetta", e:"Nessun crollo, nessun nastro da tagliare", pleases:'tecnico', f:()=>{ locInd('bilancio',3); locInd('sviluppo',-3); gd('giovani',-4); gd('cetomedio',1); }},
   {l:"Partenariato con privati", e:"Si parte subito; il canone resta a chi verrà", pleases:'conservatore', f:()=>{ locInd('sviluppo',3); locInd('bilancio',-3); gd('imprenditori',4); gd('lavoratori',-3); gd('giovani',1); }} ]},
  {id:"frx_medici_regione", rdIt:true, paesi:['francia'], era:'contemporanea', tipo:'regione', kick:"Sanità", cond:()=>rdItOn("frx_medici_regione"), t:"I medici pagati dalla Regione",
   text:"La salute è competenza dello Stato, ma le zone senza medico bussano alla Regione. Puoi assumerne, se decidi di pagare.", ch:[
   {l:"Centri con medici stipendiati", e:"Ambulatori aperti, e una spesa che era di altri", pleases:'progressista', costo:{pct:1.2}, f:()=>{ locInd('sanita',7); locInd('bilancio',-7); gd('pensionati',3); gd('imprenditori',-2); }},
   {l:"Borse di studio a chi poi resta in regione", e:"Rende fra molti anni", pleases:'tecnico', costo:{pct:0.5}, f:()=>{ locInd('sanita',2); locInd('bilancio',-3); gd('giovani',3); gd('pensionati',-3); }},
   {l:"Rimandi la richiesta a Parigi", e:"Conti salvi; i sindaci sanno chi ha detto no", pleases:'conservatore', f:()=>{ locInd('bilancio',3); locInd('sanita',-5); gd('pensionati',-4); gd('cattolici',-2); gd('cetomedio',1); }} ]}
);
BEAT_LEGGERI.push(
  {id:"frx_fava", rdIt:true, paesi:['francia'], era:'contemporanea', registro:'leggero', kick:"Il paese", cond:()=>rdItOn("frx_fava")&&S.month===1, t:"La fava nella galette",
   text:"All'Epifania qualcuno porta una galette e la fava finisce nella tua fetta. Ti mettono in testa una corona di carta.", ch:[
   {l:"La tieni in testa", e:"La foto esce: almeno un regno è sicuro", f:function(){}},
   {l:"La passi al vicino", e:"Abdicazione in meno di un minuto", f:function(){}} ]},
  {id:"frx_patrimonio", rdIt:true, paesi:['francia'], era:'contemporanea', registro:'leggero', kick:"Il paese", cond:()=>rdItOn("frx_patrimonio")&&S.month===9, t:"Le giornate del patrimonio",
   text:"A settembre si aprono al pubblico palazzi di solito chiusi. Un visitatore chiede se la sedia su cui sei seduto è autentica.", ch:[
   {l:"Rispondi di sì con sicurezza", e:"Il custode tossisce", f:function(){}},
   {l:"Ti alzi e gliela lasci provare", e:"La fila per sedersi arriva al cortile", f:function(){}} ]}
);
