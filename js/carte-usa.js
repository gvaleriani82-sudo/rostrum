/* PANEL-RG #usa — 37 cards for the present-day United States, pushed into the existing pools. Same machinery as
   js/carte-italia.js (S.rdIt = {card id: month last seen}, 24-month pause, RD_IT_BONUS); load after it.
   On only in careers that START with RG_USA on (js/core.js) as an American politician. */
"use strict";
RD_PAESI.usa={ prefisso:'usx_', acceso:function(){ return typeof RG_USA!=='undefined' && RG_USA; } };
EVENTS.push(
  {id:"usx_reconciliation", rdIt:true, paesi:['usa'], era:'contemporanea', kick:"Congresso", cond:()=>rdItOn("usx_reconciliation")&&S.livello===3&&!S.opposizione&&(!S.congresso||!S.governoDiviso), t:"La corsia del bilancio",
   text:"Con la procedura di riconciliazione basta la maggioranza semplice, ma ci entra solo ciò che tocca il bilancio. Il tuo partito vuole caricarci sopra tutto il programma.", ch:[
   {l:"Un unico grande pacchetto", e:"Passa o salta tutto insieme; il conto è enorme", costo:{debito:1.8}, f:()=>{ S.ind.debt+=1.8; tutteCorrenti(5); stampad(-4); gd('cetomedio',-2); gd('lavoratori',2); gd('imprenditori',2); }},
   {l:"Due leggi più piccole", e:"La prima passa; la seconda aspetta e forse muore", costo:{debito:0.8}, f:()=>{ S.ind.debt+=0.8; tutteCorrenti(-4); repd(1); }},
   {l:"Solo misure coperte", e:"Conti in ordine, programma dimezzato", costo:{debito:-0.6}, f:()=>{ S.ind.debt-=0.6; tutteCorrenti(-7); gd('cetomedio',2); gd('giovani',-3); }} ]},
  {id:"usx_injunction", rdIt:true, paesi:['usa'], era:'contemporanea', kick:"Tribunali", cond:()=>rdItOn("usx_injunction")&&S.livello===3&&!S.opposizione, t:"Il giudice ferma l'ordine",
   text:"Un tribunale federale blocca il tuo ordine esecutivo più pubblicizzato, poche settimane dopo la firma nello Studio Ovale.", ch:[
   {l:"Vai in appello d'urgenza", e:"La partita va in alto; intanto è tutto fermo", f:()=>{ repd(1); stampad(-2); tutteCorrenti(2); gd('cetomedio',-1); gd('giovani',-1); }},
   {l:"Riscrivi l'ordine più stretto", e:"Regge meglio; promette meno", f:()=>{ repd(2); tutteCorrenti(-5); gd('cetomedio',1); }},
   {l:"Attacchi il giudice in pubblico", e:"La base si scalda; tutti gli altri prendono nota", f:()=>{ tutteCorrenti(5); stampad(-6); repd(-4); gd('cetomedio',-3); }} ]},
  {id:"usx_wildfires", rdIt:true, paesi:['usa'], era:'contemporanea', kick:"Emergenza", cond:()=>rdItOn("usx_wildfires")&&S.livello===3&&!S.opposizione, t:"Gli incendi a Ovest",
   text:"Il fuoco ha preso interi quartieri. Il governatore, che non ti ha mai risparmiato una critica, chiede la dichiarazione di grave calamità e i fondi federali.", ch:[
   {l:"Firmi subito e vai sul posto", e:"Gesto largo; il fondo emergenze si assottiglia", costo:{debito:1}, f:()=>{ S.ind.debt+=1; gd('pensionati',3); gd('cetomedio',3); tutteCorrenti(-3); stampad(3); }},
   {l:"Aiuti legati a una nuova gestione dei boschi", e:"Una riforma in cambio di soldi; suona come un ricatto", costo:{debito:0.6}, f:()=>{ S.ind.debt+=0.6; S.ind.ambiente+=2; tutteCorrenti(2); stampad(-4); gd('cetomedio',-2); }},
   {l:"Aspetti la stima ufficiale dei danni", e:"Si segue la procedura, davanti alle case bruciate", f:()=>{ gd('cetomedio',-4); gd('pensionati',-3); stampad(-4); tutteCorrenti(2); }} ]}
);
DOSSIERS.push(
  {id:"usx_filibuster", rdIt:true, paesi:['usa'], era:'contemporanea', min:'interno', kick:"Senato", cond:()=>rdItOn("usx_filibuster")&&S.livello===3&&!S.opposizione&&(!S.congresso||!S.governoDiviso), t:"I sessanta voti",
   text:"La tua legge ha la maggioranza in Senato, ma non i sessanta voti per chiudere il dibattito. Nel tuo partito qualcuno propone di cambiare la regola.", ch:[
   {l:"Spingi per abolire l'ostruzionismo", e:"Legge approvata; la prossima maggioranza ringrazia", pleases:'populista', f:()=>{ tutteCorrenti(5); stampad(-4); repd(-3); gd('cetomedio',-4); gd('giovani',3); }},
   {l:"Tratti con l'altro partito", e:"Passa una legge magra; i tuoi la chiamano resa", pleases:'tecnico', f:()=>{ tutteCorrenti(-6); repd(2); gd('cetomedio',3); }},
   {l:"La fai votare e perdere, a futura memoria", e:"Un tema da campagna, nessuna legge", pleases:'conservatore', f:()=>{ tutteCorrenti(2); stampad(-2); gd('lavoratori',-2); gd('giovani',-2); }} ]},
  {id:"usx_confirmation", rdIt:true, paesi:['usa'], era:'contemporanea', min:'giustizia', kick:"Nomine", cond:()=>rdItOn("usx_confirmation")&&S.livello===3&&!S.opposizione, t:"La conferma che non passa",
   text:"Il tuo candidato a guidare un grande dipartimento ha avuto una brutta audizione. In Senato i voti, oggi, non ci sono.", ch:[
   {l:"Tieni duro fino al voto", e:"Lealtà apprezzata; la conta è a rischio", pleases:'populista', rischio:3, f:()=>{ tutteCorrenti(3); stampad(-5); repd(-1); }},
   {l:"Ritiri il nome", e:"Fine del caso; il primo passo indietro si nota", pleases:'tecnico', f:()=>{ tutteCorrenti(-6); stampad(-2); gd('cetomedio',1); }},
   {l:"Metti un reggente e aggiri il voto", e:"Il dipartimento lavora; il Senato se la lega al dito", pleases:'conservatore', f:()=>{ repd(-2); stampad(-3); tutteCorrenti(-2); gd('cetomedio',-2); }} ]},
  {id:"usx_medicaid", rdIt:true, paesi:['usa'], era:'contemporanea', min:'salute', kick:"Sanità", cond:()=>rdItOn("usx_medicaid")&&S.livello===3&&!S.opposizione, t:"Medicaid e le carte da compilare",
   text:"Le nuove regole di Medicaid pesano sugli Stati. Alcuni governatori avvertono che molti assistiti perderanno la copertura per un modulo; altri dicono che i controlli servono.", ch:[
   {l:"Concedi proroghe e deroghe", e:"Meno persone escluse; il risparmio previsto svanisce", pleases:'progressista', costo:{debito:1}, f:()=>{ S.ind.debt+=1; gd('lavoratori',4); gd('giovani',2); gd('cetomedio',-3); gd('imprenditori',-2); }},
   {l:"Applichi le regole senza sconti", e:"Conti più leggeri; sale d'attesa più nervose", pleases:'conservatore', costo:{debito:-0.6}, f:()=>{ S.ind.debt-=0.6; S.ind.sanita-=2; gd('lavoratori',-5); gd('pensionati',-2); gd('cetomedio',2); gd('imprenditori',2); }},
   {l:"Soldi agli Stati per sistemi automatici di verifica", e:"Più ordine, più spesa, risultati non per domani", pleases:'tecnico', costo:{debito:0.5}, f:()=>{ S.ind.debt+=0.5; S.ind.sanita+=1; gd('lavoratori',-1); gd('imprenditori',-2); gd('cetomedio',-1); }} ]},
  {id:"usx_farmaid", rdIt:true, paesi:['usa'], era:'contemporanea', min:'economia', kick:"Il mondo agricolo", cond:()=>rdItOn("usx_farmaid")&&S.livello===3&&!S.opposizione, t:"Il raccolto che non ripaga",
   text:"I prezzi agricoli non coprono i costi e i senatori degli Stati rurali chiedono un aiuto straordinario prima della semina.", ch:[
   {l:"Un assegno straordinario agli agricoltori", e:"Le campagne respirano; le città chiedono quando tocca a loro", pleases:'conservatore', costo:{debito:1}, f:()=>{ S.ind.debt+=1; gd('imprenditori',4); gd('cattolici',3); gd('giovani',-2); gd('lavoratori',-2); }},
   {l:"Aiuti solo alle aziende familiari", e:"Più equo; le grandi aziende hanno buoni avvocati", pleases:'progressista', costo:{debito:0.4}, f:()=>{ S.ind.debt+=0.4; gd('lavoratori',2); gd('cattolici',1); gd('imprenditori',-4); }},
   {l:"Nessun assegno: assicurazioni e nuovi mercati", e:"Sano sulla carta; la semina non aspetta", pleases:'tecnico', f:()=>{ S.gMod-=0.1; gd('cattolici',-4); gd('imprenditori',-3); tutteCorrenti(-3); gd('cetomedio',1); }} ]},
  {id:"usx_abortionpill", rdIt:true, paesi:['usa'], era:'contemporanea', min:'salute', kick:"Sanità", cond:()=>rdItOn("usx_abortionpill")&&S.livello===3&&!S.opposizione, t:"La pillola per posta",
   text:"L'aborto è tornato materia degli Stati, ma la pillola abortiva viaggia per posta. Tribunali e Stati si contendono le regole, e ti chiedono la linea dell'agenzia del farmaco.", ch:[
   {l:"Difendi la prescrizione a distanza", e:"Chi la vuole libera applaude; per molti è una sfida agli Stati", pleases:'progressista', f:()=>{ gd('giovani',5); gd('cetomedio',1); gd('cattolici',-6); tutteCorrenti(-2); }},
   {l:"Torni alla visita di persona obbligatoria", e:"Chi si oppone è soddisfatto a metà; molte donne fanno più strada", pleases:'conservatore', f:()=>{ gd('cattolici',5); gd('giovani',-6); gd('cetomedio',-2); }},
   {l:"Aspetti la revisione scientifica e i giudici", e:"Prudente; entrambe le parti lo chiamano scappare", pleases:'tecnico', f:()=>{ gd('cattolici',-2); gd('giovani',-2); stampad(-3); tutteCorrenti(-3); }} ]},
  {id:"usx_pardons", rdIt:true, paesi:['usa'], era:'contemporanea', min:'giustizia', kick:"Clemenza", cond:()=>rdItOn("usx_pardons")&&S.livello===3&&!S.opposizione, t:"La lista delle grazie",
   text:"Sul tavolo ci sono le richieste di clemenza: condannati per reati non violenti, qualche caso celebre e il nome di un finanziatore del partito.", ch:[
   {l:"Commuti le pene dei reati non violenti", e:"Molte famiglie felici; uno solo che ricade fa notizia", pleases:'progressista', f:()=>{ S.ind.sicurezza-=1; gd('giovani',4); gd('cattolici',2); gd('pensionati',-4); stampad(-1); }},
   {l:"Firmi anche il nome del finanziatore", e:"Un amico contento; i giornali hanno la settimana piena", pleases:'populista', rischio:4, f:()=>{ tutteCorrenti(4); stampad(-7); repd(-2); gd('cetomedio',-3); }},
   {l:"Non firmi nulla", e:"Nessun rischio; chi aspettava aspetta ancora", pleases:'tecnico', f:()=>{ gd('giovani',-3); gd('cattolici',-2); gd('pensionati',2); }} ]},
  {id:"usx_warpowers", rdIt:true, paesi:['usa'], era:'contemporanea', min:'difesa', kick:"Il Pentagono", cond:()=>rdItOn("usx_warpowers")&&S.livello===3&&!S.opposizione, t:"I poteri di guerra",
   text:"Hai ordinato un'operazione militare limitata. Deputati dei due partiti dicono che toccava al Congresso decidere e preparano un voto.", ch:[
   {l:"Chiedi tu l'autorizzazione", e:"Legittimazione piena, se i voti arrivano", pleases:'tecnico', f:()=>{ repd(-2); tutteCorrenti(-4); gd('giovani',2); gd('cetomedio',2); }},
   {l:"Rivendichi i poteri di comandante in capo", e:"Mani libere; il precedente fa discutere", pleases:'conservatore', f:()=>{ repd(2); stampad(-4); gd('giovani',-4); gd('pensionati',1); tutteCorrenti(-2); }},
   {l:"Chiudi l'operazione in fretta", e:"Il caso si spegne; fuori leggono una ritirata", pleases:'populista', f:()=>{ repd(-5); gd('giovani',3); gd('cattolici',-1); gd('pensionati',-2); }} ]},
  {id:"usx_permits", rdIt:true, paesi:['usa'], era:'contemporanea', min:'infrastrutture', kick:"Cantieri", cond:()=>rdItOn("usx_permits")&&S.livello===3&&!S.opposizione, t:"Dieci anni per un permesso",
   text:"Elettrodotti, gasdotti e impianti aspettano anni tra studi ambientali e ricorsi. Imprese e ambientalisti concordano sul problema, ciascuno per i suoi progetti.", ch:[
   {l:"Scadenze brevi per tutti i progetti", e:"Si costruisce: il gasdotto e la linea del vento insieme", pleases:'conservatore', f:()=>{ S.gMod+=0.2; S.ind.ambiente-=3; gd('imprenditori',5); gd('lavoratori',3); gd('giovani',-4); }},
   {l:"Corsia veloce solo per rete elettrica e rinnovabili", e:"Energia pulita avanti; le regioni del gas protestano", pleases:'progressista', f:()=>{ S.ind.ambiente+=2; gd('giovani',4); gd('imprenditori',-3); gd('lavoratori',-2); }},
   {l:"Più personale agli uffici, regole invariate", e:"Meno arretrato, e lo vedrà il tuo successore", pleases:'tecnico', costo:{debito:0.4}, f:()=>{ S.ind.debt+=0.4; gd('imprenditori',-2); gd('cetomedio',1); gd('lavoratori',-1); }} ]},
  {id:"usx_ai", rdIt:true, paesi:['usa'], era:'contemporanea', min:'sviluppo', kick:"Tecnologia", cond:()=>rdItOn("usx_ai")&&S.livello===3&&!S.opposizione, t:"Cinquanta leggi per l'intelligenza artificiale",
   text:"Ogni Stato scrive le sue regole sull'intelligenza artificiale. Le aziende ne vogliono una sola, preferibilmente leggera; i governatori vogliono tenersi le proprie.", ch:[
   {l:"Una regola federale che scavalca gli Stati", e:"Le aziende brindano; governatori di ogni colore no", pleases:'conservatore', f:()=>{ S.gMod+=0.2; gd('imprenditori',5); gd('cetomedio',-3); tutteCorrenti(-3); }},
   {l:"Lasci fare agli Stati", e:"Cinquanta esperimenti e altrettanti avvocati", pleases:'populista', f:()=>{ gd('imprenditori',-4); gd('cetomedio',1); gd('giovani',-1); stampad(-1); }},
   {l:"Tetto federale minimo, con obblighi veri", e:"Ambizioso; in Congresso ogni parola è una trincea", pleases:'progressista', f:()=>{ gd('lavoratori',3); gd('giovani',2); gd('imprenditori',-5); tutteCorrenti(-2); }} ]},
  {id:"usx_postal", rdIt:true, paesi:['usa'], era:'contemporanea', min:'infrastrutture', kick:"Servizi", cond:()=>rdItOn("usx_postal")&&S.livello===3&&!S.opposizione, t:"La posta senza soldi",
   text:"Il servizio postale avverte che la cassa sta finendo. Nelle contee rurali porta medicine, assegni e schede elettorali.", ch:[
   {l:"Il Congresso ripiana e la consegna resta ovunque", e:"Le campagne ringraziano; il buco torna l'anno prossimo", pleases:'progressista', costo:{debito:1}, f:()=>{ S.ind.debt+=1; gd('pensionati',4); gd('lavoratori',3); gd('imprenditori',-3); }},
   {l:"Meno giorni di consegna e francobolli più cari", e:"Conti migliori; la cassetta vuota si vede", pleases:'tecnico', costo:{debito:-0.3}, f:()=>{ S.ind.debt-=0.3; gd('pensionati',-5); gd('cattolici',-2); gd('cetomedio',-2); gd('imprenditori',1); }},
   {l:"Apri ai privati le tratte redditizie", e:"Più concorrenza; al vecchio servizio restano le strade sterrate", pleases:'conservatore', f:()=>{ gd('imprenditori',5); gd('lavoratori',-6); gd('pensionati',-2); }} ]},
  {id:"usx_midterm", rdIt:true, paesi:['usa'], era:'contemporanea', min:'interno', kick:"Metà mandato", cond:()=>rdItOn("usx_midterm")&&S.livello===3&&!S.opposizione&&typeof meseMandato==='function'&&meseMandato()>=13&&meseMandato()<=22, t:"Dove spendere il Presidente",
   text:"Le elezioni di metà mandato si avvicinano. Alcuni candidati del tuo partito ti vogliono sul palco; altri, con garbo, preferirebbero di no.", ch:[
   {l:"Campagna a tappeto negli Stati in bilico", e:"Folle e titoli; diventa un referendum su di te", pleases:'populista', f:()=>{ tutteCorrenti(5); stampad(-3); repd(-2); gd('cetomedio',-2); }},
   {l:"Solo dove ti chiedono", e:"Meno rischio; i collegi contesi fanno da soli", pleases:'tecnico', f:()=>{ tutteCorrenti(-4); gd('cetomedio',2); }},
   {l:"Resti a governare e raccogli fondi", e:"Casse piene; nel partito si parla di assenza", pleases:'conservatore', f:()=>{ tutteCorrenti(-3); gd('imprenditori',3); gd('lavoratori',-3); }} ]}
);
OPPOSIZIONE_EV.push(
  {id:"usx_o_sotu", rdIt:true, paesi:['usa'], era:'contemporanea', delega:'interno', kick:"Opposizione", cond:()=>rdItOn("usx_o_sotu")&&S.month<=3, t:"La replica al discorso sullo stato dell'Unione",
   text:"Il Presidente ha parlato al Congresso per più di un'ora. La replica tocca al tuo partito: pochi minuti, una telecamera, nessun applauso.", ch:[
   {l:"Scegli un volto giovane e sconosciuto", e:"Può nascere una stella, o un meme", vis:6, base:2, cred:-3, rischio:true},
   {l:"Parli tu, punto per punto", e:"Autorevole e un po' lungo", cred:5, vis:2, centro:2, base:-4},
   {l:"Un governatore che racconta cosa funziona a casa sua", e:"Concreto; e intanto cresce un rivale", centro:4, cred:2, vis:-4, pleases:'tecnico'} ]},
  {id:"usx_o_filibuster", rdIt:true, paesi:['usa'], era:'contemporanea', delega:'giustizia', kick:"Opposizione", cond:()=>rdItOn("usx_o_filibuster")&&(!S.congresso||(typeof quotaSenato==='function'&&quotaSenato()<=59&&quotaSenato()>=41)), t:"Usare i quarantuno",
   text:"La legge di punta del governo ha bisogno di sessanta voti in Senato. I tuoi senatori possono negarglieli, e la base non accetta altro.", ch:[
   {l:"Blocchi tutto", e:"La base esulta; diventi il partito del no", base:6, gov:-4, centro:-4, stampa:-3, pleases:'populista'},
   {l:"Tratti modifiche in cambio dei voti", e:"Legge migliore, firmata da loro", cred:6, centro:3, gov:3, base:-6, pleases:'tecnico'},
   {l:"Libertà di voto ai tuoi senatori di confine", e:"Salvi i seggi fragili; il gruppo si sfalda", centro:4, gov:2, base:-3, corrente:{militanti:-6}} ]},
  {id:"usx_o_proroga", rdIt:true, paesi:['usa'], era:'contemporanea', delega:'economia', kick:"Opposizione", cond:()=>rdItOn("usx_o_proroga"), t:"La proroga di mezzanotte",
   text:"Senza una proroga il governo federale chiude. Il Presidente ha bisogno anche di voti tuoi, e li chiede come se gli spettassero.", ch:[
   {l:"Li dai in cambio di qualcosa di visibile", e:"Uffici aperti e un trofeo; per i duri è poco", cred:4, centro:3, base:-5, pleases:'tecnico'},
   {l:"Niente voti senza la tua priorità", e:"Lotta vera; se chiude, parte della colpa è tua", base:6, vis:5, centro:-5, cred:-3, rischio:true},
   {l:"Li dai gratis e lo dici", e:"Responsabile; in casa sbattono le porte", cred:5, stampa:3, gov:3, base:-7, corrente:{militanti:-6}} ]},
  {id:"usx_o_nomina", rdIt:true, paesi:['usa'], era:'contemporanea', delega:'giustizia', kick:"Opposizione", cond:()=>rdItOn("usx_o_nomina"), t:"Il voto sulla nomina",
   text:"Il Presidente propone un ministro competente e molto di parte. Alcuni dei tuoi lo voterebbero, gli altri lo vogliono sulla graticola.", ch:[
   {l:"Opposizione compatta e audizione dura", e:"Buone clip; se passa comunque hai perso", base:5, vis:4, cred:-3, centro:-3, pleases:'populista'},
   {l:"Voto secondo coscienza", e:"Appari sereno; i militanti contano i traditori", centro:4, cred:3, gov:2, base:-6},
   {l:"Domande tecniche sul bilancio del dipartimento", e:"Utile e noiosa: le telecamere vanno altrove", cred:6, gov:-2, vis:-6, pleases:'tecnico'} ]},
  {id:"usx_o_townhall", rdIt:true, paesi:['usa'], era:'contemporanea', delega:'interno', kick:"Opposizione", cond:()=>rdItOn("usx_o_townhall"), t:"L'assemblea in palestra",
   text:"I deputati di governo evitano le assemblee pubbliche. Tu puoi organizzarne nei loro collegi, con la sedia vuota e il microfono aperto.", ch:[
   {l:"Sedia vuota e telecamere", e:"Funziona in video; qualcuno la chiama sceneggiata", vis:6, gov:-4, cred:-4, pleases:'populista'},
   {l:"Assemblee vere, anche con le domande scomode", e:"Impari molto; una risposta infelice gira ovunque", centro:4, base:3, cred:2, vis:-3, rischio:true},
   {l:"Lasci perdere e pensi alle raccolte fondi", e:"Casse piene, piazze agli altri", gruppi:{imprenditori:4, lavoratori:-3}, base:-4, vis:-2} ]},
  {id:"usx_o_subpoena", rdIt:true, paesi:['usa'], era:'contemporanea', delega:'giustizia', kick:"Opposizione", cond:()=>rdItOn("usx_o_subpoena"), t:"Indagare sulla Casa Bianca",
   text:"Nel tuo partito c'è chi vuole indagare su tutto ciò che fa la Casa Bianca. Il tempo dei parlamentari e dello staff è quello che è: la domanda è quanto spenderne, e per che cosa.", ch:[
   {l:"Indagini a tappeto", e:"La base applaude; il resto sente rumore", base:6, gov:-4, centro:-5, cred:-3, pleases:'populista'},
   {l:"Un'inchiesta sola, fatta bene", e:"Lenta; se trova qualcosa pesa", cred:6, gov:-2, vis:-4, base:-2, pleases:'tecnico'},
   {l:"Meno indagini, più proposte di legge", e:"Ti fai propositivo; il governo respira", centro:4, cred:2, gov:3, base:-5} ]},
  {id:"usx_o_recruit", rdIt:true, paesi:['usa'], era:'contemporanea', delega:'interno', kick:"Opposizione", cond:()=>rdItOn("usx_o_recruit"), t:"La primaria nello Stato in bilico",
   text:"Per il seggio decisivo si presentano un moderato con buoni sondaggi e un combattente amato dai militanti. Tutti aspettano di sapere da che parte stai.", ch:[
   {l:"Appoggi il moderato", e:"Più forte a novembre; la base si sente scavalcata", centro:5, cred:2, base:-6, pleases:'tecnico'},
   {l:"Appoggi il combattente", e:"Entusiasmo e donazioni; il centro esita", base:6, vis:4, centro:-5, pleases:'populista'},
   {l:"Resti fuori", e:"Nessuno ti incolpa; nessuno ti deve niente", cred:-3, base:-2, vis:-3, corrente:{pontieri:4}} ]},
  {id:"usx_o_maps", rdIt:true, paesi:['usa'], era:'contemporanea', delega:'interno', kick:"Opposizione", cond:()=>rdItOn("usx_o_maps"), t:"Ridisegnare a metà decennio",
   text:"Gli altri ridisegnano i collegi prima del censimento per guadagnare seggi. I tuoi governatori chiedono il via libera per rispondere allo stesso modo.", ch:[
   {l:"Via libera: si risponde colpo su colpo", e:"Recuperi seggi; la predica sulle regole è finita", base:5, gov:-3, cred:-6, pleases:'populista'},
   {l:"Chiedi un divieto nazionale per tutti", e:"Coerente; intanto loro disegnano", cred:6, centro:3, gov:3, base:-5, pleases:'tecnico'},
   {l:"Lasci decidere a ogni Stato", e:"Nessuno scontro interno; nessuna linea", cred:-4, base:-2, vis:-3} ]}
);
MINISTRO_CARTE.push(
  {id:"usx_omb", rdIt:true, paesi:['usa'], era:'contemporanea', tipo:'grane', kick:"Dipartimento", cond:()=>rdItOn("usx_omb")&&S.livello===2, t:"La Casa Bianca taglia la richiesta",
   text:"L'ufficio bilancio della Casa Bianca restituisce la tua richiesta con molto rosso e un invito a non parlarne con nessuno.", ch:[
   {l:"Accetti e sacrifichi un programma", e:"Buon soldato; in casa tua qualcuno non perdona", pleases:'tecnico', f:()=>{ capd(3); dicMigliora(-1); corrented('militanti',-4); }},
   {l:"Fai appello direttamente al Presidente", e:"Forse vinci; l'ufficio bilancio non dimentica", f:()=>{ dicMigliora(3); leald(-6); capd(-2); }},
   {l:"Lo fai sapere agli amici in Congresso", e:"I fondi forse tornano; le impronte pure", pleases:'populista', f:()=>{ visd(5); leald(-7); espoSale(3); }} ]},
  {id:"usx_oversight", rdIt:true, paesi:['usa'], era:'contemporanea', tipo:'grane', kick:"Congresso", cond:()=>rdItOn("usx_oversight")&&S.livello===2, t:"L'audizione di controllo",
   text:"La commissione ti convoca. Hanno le tue e-mail, le tue vecchie dichiarazioni e cinque minuti a testa da riempire.", ch:[
   {l:"Rispondi nel merito e ammetti i ritardi", e:"Serio; il titolo è «il segretario ammette»", pleases:'tecnico', f:()=>{ dicMigliora(3); visd(-4); leald(-3); }},
   {l:"Difendi la Casa Bianca su tutta la linea", e:"%PREMIER apprezza; i verbali restano", f:()=>{ leald(5); visd(-2); espoSale(3); }},
   {l:"Rispondi a muso duro", e:"La clip gira; il rapporto arriva cattivo", pleases:'populista', f:()=>{ visd(6); capd(2); dicMigliora(-2); leald(-3); }} ]},
  {id:"usx_ig", rdIt:true, paesi:['usa'], era:'contemporanea', tipo:'grane', kick:"Dipartimento", cond:()=>rdItOn("usx_ig")&&S.livello===2, t:"L'ispettore generale",
   text:"L'ispettore generale del dipartimento sta per pubblicare un rapporto su un appalto gestito male. Te ne anticipa una copia.", ch:[
   {l:"Annunci tu i correttivi prima che esca", e:"La notizia è tua, anche il problema", pleases:'tecnico', f:()=>{ dicMigliora(3); visd(-3); capd(-2); }},
   {l:"Contesti il metodo del rapporto", e:"Reggi qualche giorno; poi arriva l'allegato", pleases:'populista', rischio:4, f:()=>{ leald(3); visd(-2); espoSale(4); }},
   {l:"Scarichi sul funzionario responsabile", e:"Il caso si chiude in fretta; gli uffici si chiudono a riccio", pleases:'conservatore', f:()=>{ leald(2); dicMigliora(-3); capd(1); }} ]},
  {id:"usx_rule", rdIt:true, paesi:['usa'], era:'contemporanea', tipo:'grane', kick:"Tribunali", cond:()=>rdItOn("usx_rule")&&S.livello===2, t:"La regola bloccata",
   text:"Un giudice sospende il regolamento su cui il tuo dipartimento ha lavorato un anno: la procedura di consultazione, scrive, è stata sbrigativa.", ch:[
   {l:"Rifai la consultazione da capo", e:"Mesi persi, regola che regge", pleases:'tecnico', f:()=>{ dicMigliora(3); visd(-4); leald(-2); }},
   {l:"Fai appello", e:"Tieni il punto; il settore resta in sospeso", f:()=>{ leald(3); dicMigliora(-2); espoSale(2); }},
   {l:"Attacchi il giudice in un'intervista", e:"Applausi in sala; il Dipartimento di Giustizia telefona", pleases:'populista', f:()=>{ visd(6); leald(-6); capd(1); }} ]},
  {id:"usx_hold", rdIt:true, paesi:['usa'], era:'contemporanea', tipo:'grane', kick:"Senato", cond:()=>rdItOn("usx_hold")&&S.livello===2, t:"Il veto del senatore",
   text:"Un solo senatore blocca le nomine del tuo vice e di metà della tua squadra. Vuole un impianto federale nel suo Stato.", ch:[
   {l:"Concedi l'impianto", e:"Squadra al completo; la fila dei senatori si allunga", pleases:'conservatore', f:()=>{ dicMigliora(2); capd(-4); corrented('pontieri',4); }},
   {l:"Vai avanti con i reggenti", e:"Si lavora a metà, a testa alta", pleases:'tecnico', f:()=>{ dicMigliora(-3); capd(2); leald(2); }},
   {l:"Lo additi per nome alle telecamere", e:"Buon titolo; il veto ora è personale", pleases:'populista', f:()=>{ visd(6); capd(-2); dicMigliora(-2); leald(-3); }} ]},
  {id:"usx_career", rdIt:true, paesi:['usa'], era:'contemporanea', tipo:'grane', kick:"Dipartimento", cond:()=>rdItOn("usx_career")&&S.livello===2, t:"La riorganizzazione",
   text:"La Casa Bianca vuole un dipartimento più snello. I funzionari di carriera avvertono che con meno gente certi servizi si fermano.", ch:[
   {l:"Tagli quanto ti chiedono", e:"La Casa Bianca è contenta; le code si allungano", pleases:'conservatore', f:()=>{ leald(6); dicMigliora(-3); capd(-2); }},
   {l:"Tagli meno e difendi i servizi", e:"Gli uffici reggono; tu risulti tiepido", pleases:'progressista', f:()=>{ dicMigliora(2); leald(-6); visd(2); }},
   {l:"Chiedi uno studio prima di muoverti", e:"Guadagni tempo, non stima", pleases:'tecnico', f:()=>{ capd(-3); leald(-2); visd(-2); }} ]}
);
LOCALE_EV.push(
  {id:"usx_encampments", rdIt:true, paesi:['usa'], era:'contemporanea', tipo:'città', kick:"Casa", cond:()=>rdItOn("usx_encampments"), t:"Le tende in centro",
   text:"Gli accampamenti si allargano. La Corte Suprema ha lasciato alle città la possibilità di vietarli, e adesso la domanda arriva a te.", ch:[
   {l:"Divieto e sgomberi", e:"Marciapiedi liberi; le tende ricompaiono due isolati più in là", pleases:'conservatore', f:()=>{ locInd('servizi',4); locInd('casa',-5); gd('imprenditori',4); gd('cetomedio',2); gd('giovani',-5); gd('cattolici',-2); }},
   {l:"Alloggi con servizi, prima degli sgomberi", e:"Funziona lentamente, e costa", pleases:'progressista', costo:{pct:1.3}, f:()=>{ locInd('casa',8); locInd('bilancio',-7); gd('cattolici',2); gd('cetomedio',-3); gd('imprenditori',-2); }},
   {l:"Aree autorizzate e gestite", e:"Un ordine provvisorio che nessuno vuole sotto casa", pleases:'tecnico', f:()=>{ locInd('bilancio',-3); locInd('casa',2); locInd('verde',-4); gd('cetomedio',-4); }} ]},
  {id:"usx_police", rdIt:true, paesi:['usa'], era:'contemporanea', tipo:'città', kick:"Sicurezza", cond:()=>rdItOn("usx_police"), t:"Le divise che mancano",
   text:"La polizia è sotto organico e le chiamate aspettano. I residenti chiedono più agenti; altri chiedono prima regole nuove su come intervengono.", ch:[
   {l:"Assunzioni con bonus e straordinari", e:"Più pattuglie; il conto resta", pleases:'conservatore', costo:{pct:1.2}, f:()=>{ locInd('servizi',6); locInd('bilancio',-7); gd('pensionati',4); gd('giovani',-4); }},
   {l:"Operatori sanitari sulle chiamate di disagio", e:"Libera gli agenti, quando la squadra c'è", pleases:'progressista', costo:{pct:1}, f:()=>{ locInd('servizi',3); locInd('bilancio',-4); gd('giovani',4); gd('pensionati',-3); }},
   {l:"Più tecnologia e telecamere", e:"Costa meno; non risponde al citofono", pleases:'tecnico', f:()=>{ locInd('servizi',2); locInd('bilancio',-2); gd('giovani',-3); gd('lavoratori',-1); gd('cetomedio',1); }} ]},
  {id:"usx_downtown", rdIt:true, paesi:['usa'], era:'contemporanea', tipo:'città', kick:"Il bilancio", cond:()=>rdItOn("usx_downtown"), t:"Gli uffici vuoti",
   text:"Il lavoro da casa ha svuotato i grattacieli del centro. Valgono meno, pagano meno tasse, e il buco è nel tuo bilancio.", ch:[
   {l:"Incentivi per trasformarli in case", e:"Case nuove fra qualche anno; sconti fiscali subito", pleases:'tecnico', costo:{pct:1.1}, f:()=>{ locInd('casa',6); locInd('bilancio',-6); gd('imprenditori',3); gd('lavoratori',-2); }},
   {l:"Aumenti l'aliquota sulle case", e:"I conti tornano; i proprietari pure, in municipio", pleases:'progressista', f:()=>{ locInd('bilancio',8); gd('cetomedio',-6); gd('pensionati',-4); }},
   {l:"Tagli i servizi per pareggiare", e:"Nessuna tassa nuova; biblioteche a orario ridotto", pleases:'conservatore', f:()=>{ locInd('bilancio',7); locInd('servizi',-7); gd('giovani',-3); gd('lavoratori',-3); gd('cetomedio',2); }} ]},
  {id:"usx_guard", rdIt:true, paesi:['usa'], era:'contemporanea', tipo:'regione', kick:"Washington", cond:()=>rdItOn("usx_guard"), t:"I soldati in città",
   text:"Washington vuole mandare la Guardia Nazionale nella tua città più grande per una questione di ordine pubblico. Non ti ha chiesto il permesso con molto calore.", ch:[
   {l:"Fai causa", e:"La base applaude; mesi in tribunale", pleases:'progressista', f:()=>{ locInd('bilancio',-3); locInd('sviluppo',-3); gd('giovani',4); gd('pensionati',-3); gd('imprenditori',-2); }},
   {l:"Collabori, con regole scritte", e:"Meno scontro; una parte dei tuoi la chiama resa", pleases:'tecnico', f:()=>{ locInd('sviluppo',2); gd('pensionati',2); gd('giovani',-4); gd('lavoratori',-2); }},
   {l:"Mandi prima i tuoi uomini", e:"Il comando resta a te, il conto anche", pleases:'conservatore', costo:{pct:1}, f:()=>{ locInd('bilancio',-5); locInd('mobilita',-2); gd('cetomedio',3); gd('giovani',-3); }} ]},
  {id:"usx_statemedicaid", rdIt:true, paesi:['usa'], era:'contemporanea', tipo:'regione', kick:"Sanità", cond:()=>rdItOn("usx_statemedicaid"), t:"Il conto di Medicaid",
   text:"Medicaid è tra le voci più pesanti del tuo bilancio, le regole federali cambiano e gli ospedali rurali dicono di non reggere.", ch:[
   {l:"Copri la differenza con soldi dello Stato", e:"Reparti aperti; altre voci a secco", pleases:'progressista', costo:{pct:1.3}, f:()=>{ locInd('sanita',7); locInd('bilancio',-8); gd('lavoratori',3); gd('imprenditori',-2); }},
   {l:"Restringi i requisiti", e:"Il bilancio respira; il pronto soccorso si riempie", pleases:'conservatore', f:()=>{ locInd('bilancio',6); locInd('sanita',-6); gd('lavoratori',-5); gd('pensionati',-2); gd('cetomedio',2); }},
   {l:"Accorpi gli ospedali più piccoli", e:"Più efficiente; una contea resta senza maternità", pleases:'tecnico', f:()=>{ locInd('bilancio',3); locInd('sanita',-2); locInd('mobilita',-3); gd('cattolici',-4); gd('pensionati',-3); }} ]},
  {id:"usx_insurance", rdIt:true, paesi:['usa'], era:'contemporanea', tipo:'regione', kick:"Casa", cond:()=>rdItOn("usx_insurance"), t:"Le assicurazioni se ne vanno",
   text:"Le compagnie disdicono le polizze sulla casa e quelle rimaste alzano i premi. Senza polizza non c'è mutuo.", ch:[
   {l:"Un fondo pubblico di ultima istanza più grande", e:"Tutti assicurati; una tempesta seria e paghi tu", pleases:'progressista', costo:{pct:1.2}, f:()=>{ locInd('casa',7); locInd('bilancio',-7); gd('pensionati',3); gd('imprenditori',-3); }},
   {l:"Lasci che i premi riflettano il rischio", e:"Le compagnie tornano; le famiglie fanno i conti", pleases:'conservatore', f:()=>{ locInd('casa',-5); locInd('sviluppo',3); locInd('bilancio',2); gd('cetomedio',-6); gd('imprenditori',4); }},
   {l:"Contributi per tetti e case più resistenti", e:"Meno danni domani; il premio di oggi resta", pleases:'tecnico', costo:{pct:1}, f:()=>{ locInd('casa',3); locInd('ambiente',4); locInd('bilancio',-5); gd('cetomedio',-2); gd('lavoratori',1); }} ]},
  {id:"usx_fentanyl", rdIt:true, paesi:['usa'], era:'contemporanea', tipo:'entrambi', kick:"Sanità", cond:()=>rdItOn("usx_fentanyl"), t:"Il fentanyl nelle strade",
   text:"Le overdose da fentanyl riempiono le ambulanze. Famiglie, medici e polizia ti chiedono tre cose diverse, tutte urgenti.", ch:[
   {l:"Cure e antidoto ovunque", e:"Si salvano vite; lo spaccio resta all'angolo", pleases:'progressista', costo:{pct:1.1}, f:()=>{ locInd('sanita',6); locInd('bilancio',-6); gd('giovani',3); gd('pensionati',-3); }},
   {l:"Stretta su spaccio e consumo in pubblico", e:"Strade più tranquille; celle più piene", pleases:'conservatore', f:()=>{ locInd('sanita',-2); locInd('bilancio',-3); gd('cetomedio',3); gd('pensionati',2); gd('giovani',-4); gd('lavoratori',-2); }},
   {l:"Tribunali per le tossicodipendenze", e:"Seguire le persone una per una richiede tempo", pleases:'tecnico', costo:{pct:1}, f:()=>{ locInd('sanita',3); locInd('bilancio',-4); gd('cattolici',2); gd('imprenditori',-2); gd('giovani',-1); }} ]}
);
BEAT_LEGGERI.push(
  {id:"usx_eggroll", rdIt:true, paesi:['usa'], era:'contemporanea', registro:'leggero', kick:"Il paese", cond:()=>rdItOn("usx_eggroll")&&S.livello===3&&!S.opposizione&&(S.month===3||S.month===4), t:"Le uova sul prato",
   text:"Sul prato della Casa Bianca si fanno rotolare le uova. Un bambino ti chiede di gareggiare e il prato è in pendenza.", ch:[
   {l:"Accetti la sfida", e:"Vince il bambino, con ampio margine", f:function(){}},
   {l:"Fai da giudice", e:"Arriva subito il primo ricorso", f:function(){}} ]},
  {id:"usx_statefair", rdIt:true, paesi:['usa'], era:'contemporanea', registro:'leggero', kick:"Il paese", cond:()=>rdItOn("usx_statefair")&&(S.month===8||S.month===9), t:"La fiera di fine estate",
   text:"Alla fiera c'è qualcosa di fritto su uno stecco che nessuno sa identificare. Te lo porgono davanti alle telecamere.", ch:[
   {l:"Lo mangi", e:"Eroico, e un po' unto", f:function(){}},
   {l:"Lo passi a un assistente", e:"L'assistente chiede un aumento", f:function(){}} ]}
);
