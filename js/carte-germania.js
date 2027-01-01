/* PANEL-RH #germania — 37 cards for the present-day Germany, pushed into the existing pools. Same machinery as
   js/carte-italia.js (S.rdIt = {card id: month last seen}, 24-month pause, RD_IT_BONUS); load after it.
   On only in careers that START with RH_GERMANIA on (js/core.js) as a German politician. */
"use strict";
RD_PAESI.germania={ prefisso:'dex_', acceso:function(){ return typeof RH_GERMANIA!=='undefined' && RH_GERMANIA; } };
EVENTS.push(
  {id:"dex_koalition", rdIt:true, paesi:['germania'], era:'contemporanea', kick:"Coalizione", cond:()=>rdItOn("dex_koalition")&&S.livello===3&&!S.opposizione&&S.coalizione&&S.coalizione.length>1, t:"La notte del comitato di coalizione",
   text:"I partiti di governo si chiudono in Cancelleria con una pila di questioni rinviate. Alle tre di notte i capi sono ancora seduti e il portavoce chiede che cosa annunciare.", ch:[
   {l:"Un pacchetto con qualcosa per ogni partito", e:"Tutti escono con un trofeo; il conto lo paga il bilancio", costo:{debito:1}, f:()=>{ S.ind.debt+=1; tutteCorrenti(3); stampad(-2); gd('cetomedio',-2); gd('pensionati',2); gd('lavoratori',2); }},
   {l:"Rinvii ancora i nodi più duri", e:"La notte finisce; la lite ricomincia in pubblico", f:()=>{ stampad(-6); tutteCorrenti(-2); gd('imprenditori',-3); }},
   {l:"Tieni tutti finché si decide su tutto", e:"Si decide davvero; qualcuno torna a casa umiliato", rischio:3, f:()=>{ repd(3); tutteCorrenti(-7); gd('cetomedio',2); }} ]},
  {id:"dex_karlsruhe", rdIt:true, paesi:['germania'], era:'contemporanea', kick:"Karlsruhe", cond:()=>rdItOn("dex_karlsruhe")&&S.livello===3&&!S.opposizione, t:"La legge cade a Karlsruhe",
   text:"La Corte costituzionale federale dichiara incostituzionale una legge su cui avevi messo la faccia e fissa un termine per rimediare.", ch:[
   {l:"Riscrivi subito, nei limiti indicati", e:"Rapido e ordinato; la legge nuova promette meno", f:()=>{ repd(2); tutteCorrenti(-4); gd('cetomedio',1); gd('lavoratori',-1); }},
   {l:"Usi tutto il tempo e consulti", e:"Testo più solido; mesi di incertezza", f:()=>{ stampad(-3); gd('imprenditori',-4); gd('cetomedio',-1); tutteCorrenti(1); }},
   {l:"Proponi di cambiare la Legge fondamentale", e:"Servono i due terzi: l'opposizione presenta il conto", rischio:4, costo:{debito:0.6}, f:()=>{ S.ind.debt+=0.6; tutteCorrenti(3); repd(-3); stampad(-2); }} ]},
  {id:"dex_fiducia", rdIt:true, paesi:['germania'], era:'contemporanea', kick:"Bundestag", cond:()=>rdItOn("dex_fiducia")&&S.livello===3&&!S.opposizione, t:"La fiducia legata alla legge",
   text:"Alcuni deputati della maggioranza non vogliono votare una legge centrale. Puoi legarla alla questione di fiducia: o passa, o si apre la crisi.", ch:[
   {l:"Poni la questione di fiducia", e:"La legge passa; il rancore resta", rischio:5, f:()=>{ repd(4); tutteCorrenti(-7); stampad(-2); gd('cetomedio',1); }},
   {l:"Concedi ai ribelli ciò che chiedono", e:"Voti in tasca; la prossima ribellione è prenotata", costo:{debito:0.7}, f:()=>{ S.ind.debt+=0.7; repd(-4); tutteCorrenti(2); gd('lavoratori',1); }},
   {l:"Ritiri la legge", e:"Nessuna crisi; un impegno in meno", f:()=>{ repd(-6); stampad(-4); gd('imprenditori',-2); gd('giovani',-2); }} ]}
);
DOSSIERS.push(
  {id:"dex_vermittlung", rdIt:true, paesi:['germania'], era:'contemporanea', min:'economia', kick:"Stato e Länder", cond:()=>rdItOn("dex_vermittlung")&&S.livello===3&&!S.opposizione, t:"Al comitato di mediazione",
   text:"Il Bundesrat manda la tua riforma fiscale al comitato di mediazione: i Länder perderebbero entrate e vogliono essere compensati.", ch:[
   {l:"Compensi i Länder", e:"La riforma passa intera; paga il bilancio federale", pleases:'tecnico', costo:{debito:1}, f:()=>{ S.ind.debt+=1; gd('imprenditori',3); gd('cetomedio',3); gd('pensionati',-1); }},
   {l:"Accetti una riforma più piccola", e:"Si chiude senza spendere; il taglio quasi non si vede", pleases:'conservatore', f:()=>{ gd('cetomedio',-3); gd('imprenditori',-2); tutteCorrenti(-3); }},
   {l:"Lasci la colpa ai Länder", e:"Bel duello in tv; la riforma resta ferma", pleases:'populista', f:()=>{ tutteCorrenti(3); stampad(-3); gd('imprenditori',-4); gd('cetomedio',-1); repd(-2); }} ]},
  {id:"dex_fondo", rdIt:true, paesi:['germania'], era:'contemporanea', min:'infrastrutture', kick:"Conti pubblici", cond:()=>rdItOn("dex_fondo")&&S.livello===3&&!S.opposizione, t:"A che cosa serve il fondo speciale",
   text:"Il fondo speciale per le infrastrutture doveva pagare opere in più. Economisti e controllori dicono che copre spese che il bilancio ordinario avrebbe fatto comunque.", ch:[
   {l:"Vincoli il fondo alle sole opere aggiuntive", e:"Più cantieri nuovi; nel bilancio si apre un buco da coprire", pleases:'tecnico', f:()=>{ S.gMod+=0.15; gd('imprenditori',3); gd('pensionati',-3); gd('lavoratori',-1); tutteCorrenti(-4); }},
   {l:"Difendi la flessibilità", e:"Il bilancio respira; la promessa delle opere si sbiadisce", f:()=>{ stampad(-5); gd('imprenditori',-3); gd('giovani',-3); tutteCorrenti(2); }},
   {l:"Pubblichi l'elenco dei progetti, uno per uno", e:"Trasparenza piena, ritardi compresi", pleases:'progressista', f:()=>{ repd(2); stampad(-2); gd('cetomedio',1); tutteCorrenti(-2); }} ]},
  {id:"dex_perequazione", rdIt:true, paesi:['germania'], era:'contemporanea', min:'economia', kick:"Stato e Länder", cond:()=>rdItOn("dex_perequazione")&&S.livello===3&&!S.opposizione, t:"Chi paga per chi",
   text:"Un Land ricco contesta la perequazione finanziaria tra i Länder: dice di pagare troppo. Chi riceve risponde che senza quei soldi chiude servizi.", ch:[
   {l:"Difendi il sistema com'è", e:"I Länder che ricevono tirano il fiato; chi paga si irrigidisce", pleases:'progressista', f:()=>{ gd('lavoratori',3); gd('pensionati',2); gd('imprenditori',-3); gd('cetomedio',-2); }},
   {l:"Offri un tavolo per rivederlo", e:"Si abbassano i toni; tutti temono di perdere", pleases:'tecnico', f:()=>{ stampad(-2); tutteCorrenti(-4); repd(2); }},
   {l:"Metti soldi federali per tutti", e:"Pace comprata: il conto arriva a Berlino", pleases:'conservatore', costo:{debito:0.9}, f:()=>{ S.ind.debt+=0.9; gd('cetomedio',2); gd('lavoratori',1); gd('giovani',-2); }} ]},
  {id:"dex_industriestrom", rdIt:true, paesi:['germania'], era:'contemporanea', min:'sviluppo', kick:"Industria", cond:()=>rdItOn("dex_industriestrom")&&S.livello===3&&!S.opposizione, t:"La corrente scontata per le fabbriche",
   text:"Il prezzo agevolato dell'elettricità aiuta le imprese più energivore. Artigiani e medie imprese chiedono perché a loro no.", ch:[
   {l:"Lo allarghi a più imprese", e:"Più posti al riparo; il sussidio si gonfia", costo:{debito:1.1}, f:()=>{ S.ind.debt+=1.1; gd('imprenditori',5); gd('lavoratori',3); gd('giovani',-2); gd('cetomedio',-2); }},
   {l:"Abbassi un poco le tasse sull'elettricità per tutti", e:"Aiuto diffuso e sottile; i grandi dicono che non basta", costo:{debito:0.9}, f:()=>{ S.ind.debt+=0.9; gd('cetomedio',4); gd('pensionati',2); gd('imprenditori',-2); gd('lavoratori',-2); }},
   {l:"Lo lasci temporaneo e ristretto", e:"Conti salvi; qualche impianto guarda all'estero", pleases:'tecnico', f:()=>{ S.uMod+=0.1; gd('imprenditori',-4); gd('lavoratori',-3); gd('giovani',1); }} ]},
  {id:"dex_zona", rdIt:true, paesi:['germania'], era:'contemporanea', min:'sviluppo', kick:"Energia", cond:()=>rdItOn("dex_zona")&&S.livello===3&&!S.opposizione, t:"Un prezzo solo, Nord e Sud",
   text:"Il vento soffia al Nord, molte fabbriche stanno al Sud e le linee non bastano. Dall'Europa si torna a chiedere se dividere il paese in due zone di prezzo dell'elettricità.", ch:[
   {l:"Difendi il prezzo unico e paghi le linee", e:"Il Sud è tranquillo; elettrodotti da finanziare e da far digerire", costo:{debito:0.8}, f:()=>{ S.ind.debt+=0.8; S.ind.ambiente-=1; gd('imprenditori',2); gd('lavoratori',2); gd('cetomedio',-3); }},
   {l:"Accetti di discutere due zone", e:"Il Nord risparmia; il Sud si sente venduto", pleases:'tecnico', rischio:3, f:()=>{ tutteCorrenti(-6); gd('imprenditori',-3); gd('giovani',3); repd(2); }},
   {l:"Rinvii e paghi i costi di rete", e:"Nessuna lite oggi; bollette più care domani", f:()=>{ gd('cetomedio',-3); gd('pensionati',-2); gd('imprenditori',-1); S.ind.ambiente-=1; }} ]},
  {id:"dex_grundsicherung", rdIt:true, paesi:['germania'], era:'contemporanea', min:'lavoro', kick:"Lavoro", cond:()=>rdItOn("dex_grundsicherung")&&S.livello===3&&!S.opposizione, t:"Le regole nuove allo sportello",
   text:"La sicurezza di base, più severa del Bürgergeld con chi non si presenta, arriva agli sportelli. I centri per l'impiego dicono di non avere il personale per applicarla.", ch:[
   {l:"Applichi le sanzioni fino in fondo", e:"Il segnale è chiaro; tra i sanzionati ci sono famiglie", pleases:'conservatore', f:()=>{ S.uMod-=0.1; gd('cetomedio',3); gd('imprenditori',3); gd('lavoratori',-3); gd('cattolici',-4); }},
   {l:"Più personale per collocare e formare", e:"Serve tempo e denaro; i risultati arrivano tardi", pleases:'tecnico', costo:{debito:0.7}, f:()=>{ S.ind.debt+=0.7; S.uMod-=0.15; gd('giovani',3); gd('lavoratori',1); gd('cetomedio',-3); }},
   {l:"Lasci margine ai singoli centri", e:"Flessibile; da una città all'altra cambia tutto", f:()=>{ stampad(-4); gd('lavoratori',1); gd('imprenditori',-3); gd('cetomedio',-2); }} ]},
  {id:"dex_eta", rdIt:true, paesi:['germania'], era:'contemporanea', min:'lavoro', kick:"Pensioni", cond:()=>rdItOn("dex_eta")&&S.livello===3&&!S.opposizione, t:"Lavorare più a lungo",
   text:"La commissione sulle pensioni consiglia di alzare, col tempo, l'età d'uscita. Nella maggioranza nessuno vuole essere il primo a dirlo.", ch:[
   {l:"Prendi la proposta intera", e:"I conti reggono meglio; le piazze si riempiono", pleases:'tecnico', f:()=>{ S.ind.debt-=0.8; gd('lavoratori',-7); gd('giovani',2); gd('imprenditori',4); tutteCorrenti(-4); }},
   {l:"Esenti chi ha lavorato molti anni", e:"Più giusto per alcuni; il risparmio si assottiglia", f:()=>{ gd('lavoratori',-2); gd('pensionati',1); gd('giovani',-3); gd('imprenditori',-1); tutteCorrenti(-2); }},
   {l:"Rinvii a dopo le prossime elezioni", e:"Pace oggi; i giovani capiscono chi pagherà", pleases:'populista', costo:{debito:0.6}, f:()=>{ S.ind.debt+=0.6; gd('pensionati',3); gd('giovani',-5); stampad(-3); }} ]},
  {id:"dex_pflege", rdIt:true, paesi:['germania'], era:'contemporanea', min:'salute', kick:"Assistenza", cond:()=>rdItOn("dex_pflege")&&S.livello===3&&!S.opposizione, t:"La cassa dell'assistenza",
   text:"L'assicurazione per la non autosufficienza spende più di quanto incassa e le famiglie pagano rette sempre più alte nelle case di riposo.", ch:[
   {l:"Alzi i contributi", e:"La cassa regge; la busta paga si alleggerisce", pleases:'progressista', f:()=>{ S.ind.sanita+=2; gd('pensionati',3); gd('lavoratori',-4); gd('imprenditori',-4); }},
   {l:"Tagli le prestazioni più leggere", e:"Contributi fermi; le famiglie si arrangiano", pleases:'conservatore', f:()=>{ S.ind.sanita-=2; gd('pensionati',-5); gd('cattolici',-3); gd('imprenditori',3); gd('lavoratori',1); }},
   {l:"Copri con le tasse", e:"Nessuno se ne accorge subito; il debito sì", costo:{debito:1}, f:()=>{ S.ind.debt+=1; gd('pensionati',2); gd('cetomedio',1); gd('giovani',-4); }} ]},
  {id:"dex_dublino", rdIt:true, paesi:['germania'], era:'contemporanea', min:'interno', kick:"Asilo", cond:()=>rdItOn("dex_dublino")&&S.livello===3&&!S.opposizione, t:"I rientri che non avvengono",
   text:"Molti richiedenti asilo dovrebbero tornare nel primo paese europeo di arrivo, ma diversi governi non se li riprendono.", ch:[
   {l:"Alzi la voce e minacci contromisure", e:"Applausi in patria; i partner si chiudono", pleases:'populista', f:()=>{ gd('pensionati',3); gd('cetomedio',2); gd('giovani',-4); gd('imprenditori',-3); repd(-3); }},
   {l:"Tratti uno scambio: rientri contro fondi", e:"Qualche volo in più, e una fattura", pleases:'tecnico', costo:{debito:0.5}, f:()=>{ S.ind.debt+=0.5; repd(3); gd('cetomedio',-1); gd('pensionati',-2); }},
   {l:"Acceleri qui le procedure e gli esami", e:"Meno attese; chi non parte resta comunque", pleases:'progressista', costo:{debito:0.4}, f:()=>{ S.ind.debt+=0.4; gd('cattolici',3); gd('lavoratori',-2); gd('pensionati',-2); gd('giovani',2); }} ]},
  {id:"dex_wehrdienst", rdIt:true, paesi:['germania'], era:'contemporanea', min:'difesa', kick:"Bundeswehr", cond:()=>rdItOn("dex_wehrdienst")&&S.livello===3&&!S.opposizione, t:"Se i volontari non bastano",
   text:"Il nuovo servizio militare parte volontario. I numeri dei candidati preoccupano i generali, che chiedono di stabilire subito che cosa succede se non bastano.", ch:[
   {l:"Prepari una chiamata obbligatoria per sorteggio", e:"I reparti avranno organici; i ragazzi protestano", pleases:'conservatore', f:()=>{ S.ind.sicurezza+=2; repd(3); gd('giovani',-8); gd('pensionati',2); tutteCorrenti(-2); }},
   {l:"Paga e vantaggi più alti per i volontari", e:"Niente obbligo; costa, e non è detto che basti", costo:{debito:0.8}, f:()=>{ S.ind.debt+=0.8; gd('giovani',3); gd('cetomedio',-2); repd(-1); }},
   {l:"Rinvii la decisione ai numeri dell'anno prossimo", e:"Nessuna lite; alleati e generali prendono nota", pleases:'tecnico', f:()=>{ repd(-4); S.ind.sicurezza-=1; gd('giovani',1); gd('imprenditori',-1); }} ]},
  {id:"dex_scuole", rdIt:true, paesi:['germania'], era:'contemporanea', min:'istruzione', kick:"Scuola", cond:()=>rdItOn("dex_scuole")&&S.livello===3&&!S.opposizione, t:"I computer comprati, e poi",
   text:"I fondi federali per la scuola digitale pagano apparecchi e reti. Assistenza e ricambi restano a Länder e comuni, che ora chiedono al governo federale di metterci anche quelli.", ch:[
   {l:"Paghi anche la manutenzione", e:"Aule che funzionano; il federalismo si paga a Berlino", pleases:'progressista', costo:{debito:0.8}, f:()=>{ S.ind.debt+=0.8; gd('giovani',5); gd('cetomedio',2); gd('pensionati',-2); }},
   {l:"La scuola è dei Länder: paghino loro", e:"Coerente con le competenze; i portatili invecchiano", pleases:'conservatore', f:()=>{ gd('giovani',-4); gd('cetomedio',-3); tutteCorrenti(2); }},
   {l:"Soldi solo in cambio di risultati misurati", e:"Confronto fra Länder; qualcuno non firma", pleases:'tecnico', costo:{debito:0.4}, f:()=>{ S.ind.debt+=0.4; repd(2); stampad(-3); gd('giovani',1); gd('lavoratori',-2); }} ]}
);
OPPOSIZIONE_EV.push(
  {id:"dex_o_generaldebatte", rdIt:true, paesi:['germania'], era:'contemporanea', delega:'economia', kick:"Opposizione", cond:()=>rdItOn("dex_o_generaldebatte"), t:"La Generaldebatte",
   text:"Nel dibattito generale sul bilancio tocca all'opposizione aprire contro il Cancelliere. Tutti i telegiornali ne prenderanno un minuto.", ch:[
   {l:"Un attacco frontale", e:"La base si scalda; di proposte non resta traccia", base:6, vis:5, centro:-4, cred:-2, pleases:'populista'},
   {l:"Un bilancio alternativo con le coperture", e:"Serio; ogni taglio indicato diventa un nemico", cred:7, centro:3, vis:-3, base:-4, pleases:'tecnico'},
   {l:"Lasci parlare il volto emergente del gruppo", e:"Aria nuova; e nel partito si nota chi non ha parlato", vis:4, base:2, cred:-2, corrente:{pontieri:-5}, rischio:true} ]},
  {id:"dex_o_inchiesta", rdIt:true, paesi:['germania'], era:'contemporanea', delega:'giustizia', kick:"Opposizione", cond:()=>rdItOn("dex_o_inchiesta"), t:"La commissione d'inchiesta",
   text:"Su un affare del governo si può chiedere una commissione d'inchiesta: serve un quarto dei deputati e poi anni di carte e audizioni.", ch:[
   {l:"La chiedi subito e cerchi le firme", e:"Titoli garantiti; ti scegli anche i compagni di firma", vis:6, gov:-5, cred:-3, centro:-3, rischio:true},
   {l:"Prima le interrogazioni scritte", e:"Lavoro paziente; la notizia si raffredda", cred:6, gov:-2, vis:-4, base:-3, pleases:'tecnico'},
   {l:"Lasci perdere e torni ai temi di casa", e:"Parli di prezzi; i tuoi chiedono perché taci", centro:4, gov:2, base:-5, vis:-2} ]},
  {id:"dex_o_karlsruhe", rdIt:true, paesi:['germania'], era:'contemporanea', delega:'giustizia', kick:"Opposizione", cond:()=>rdItOn("dex_o_karlsruhe"), t:"Portarla a Karlsruhe",
   text:"Il governo ha fatto passare una legge che per i tuoi giuristi viola la Legge fondamentale. Con abbastanza firme si può ricorrere; vincere è un'altra cosa.", ch:[
   {l:"Ricorri", e:"Se vinci, è un colpo vero; se perdi, hanno il bollo della Corte", vis:4, base:4, cred:-2, gov:-4, rischio:true},
   {l:"Proponi emendamenti e una legge migliore", e:"Costruttivo; nessuno lo leggerà", cred:5, centro:3, vis:-5, base:-3, pleases:'tecnico'},
   {l:"Campagna nel paese, niente giudici", e:"La politica resta politica; la legge resta in vigore", base:5, vis:3, centro:-3, stampa:-3, pleases:'populista'} ]},
  {id:"dex_o_zweidrittel", rdIt:true, paesi:['germania'], era:'contemporanea', delega:'economia', kick:"Opposizione", cond:()=>rdItOn("dex_o_zweidrittel"), t:"I due terzi",
   text:"Per cambiare la Legge fondamentale al governo mancano voti, e bussa anche da voi. In cambio potete chiedere molto.", ch:[
   {l:"Tratti: voti in cambio di punti vostri", e:"Porti a casa qualcosa; per la base è un favore al governo", cred:6, centro:3, gov:4, base:-6, pleases:'tecnico'},
   {l:"No, qualunque sia l'offerta", e:"Linea netta; ti diranno che blocchi il paese", base:6, gov:-5, centro:-5, stampa:-3, pleases:'populista'},
   {l:"Alzi il prezzo e aspetti", e:"Potresti ottenere di più, o restare fuori", vis:4, cred:-3, gov:-2, rischio:true} ]},
  {id:"dex_o_land", rdIt:true, paesi:['germania'], era:'contemporanea', delega:'interno', kick:"Opposizione", cond:()=>rdItOn("dex_o_land"), t:"Nel Land non ci sono maggioranze facili",
   text:"Dopo un voto regionale i conti non tornano. Il tuo partito nel Land vuole sapere se può trattare a modo suo o se la linea arriva dalla sede nazionale.", ch:[
   {l:"Decide il partito del Land", e:"Si governa o si conta; e ne rispondi tu", cred:-3, gov:2, centro:2, base:-2, corrente:{pontieri:6}, rischio:true},
   {l:"Linea nazionale: solo alleati collaudati", e:"Identità intatta; nel Land forse si resta fuori", base:5, cred:3, vis:-2, corrente:{pontieri:-6}},
   {l:"Appoggio dall'esterno su pochi punti", e:"Pesi senza poltrone; e senza difese quando va male", gov:3, cred:2, centro:3, base:-4, vis:-3} ]},
  {id:"dex_o_treni", rdIt:true, paesi:['germania'], era:'contemporanea', delega:'interno', kick:"Opposizione", cond:()=>rdItOn("dex_o_treni"), t:"Il treno in ritardo",
   text:"Un guasto lascia migliaia di passeggeri sui binari per una sera intera. Le telecamere cercano qualcuno dell'opposizione in stazione.", ch:[
   {l:"Vai in stazione e attacchi il governo", e:"Facile e visibile; il problema è più vecchio di questo governo", vis:6, base:3, cred:-5, pleases:'populista'},
   {l:"Presenti un piano per la rete", e:"Solido; costa, e ti chiedono dove trovi i soldi", cred:6, centro:3, vis:-4, base:-3, pleases:'tecnico'},
   {l:"Chiedi risarcimenti più semplici per i viaggiatori", e:"Piccolo e concreto; dalle ferrovie non cambia nulla", gruppi:{pensionati:3, giovani:3, imprenditori:-2}, vis:-2, cred:-1} ]},
  {id:"dex_o_candidato", rdIt:true, paesi:['germania'], era:'contemporanea', delega:'interno', kick:"Opposizione", cond:()=>rdItOn("dex_o_candidato"), t:"Il nome per la Cancelleria",
   text:"I giornali vogliono sapere chi candiderete alla Cancelleria. Manca tempo, ma nel partito c'è già chi si scalda.", ch:[
   {l:"Decidi presto", e:"Un volto per la campagna, e un bersaglio lungo", vis:6, base:3, cred:-3, corrente:{pontieri:-4}, rischio:true},
   {l:"Lasci correre i pretendenti", e:"Dibattito vivo; i colpi li danno i tuoi", vis:3, cred:-4, base:2, corrente:{militanti:4, pontieri:-6}},
   {l:"Prima il programma, poi il nome", e:"Ordine in casa; per i giornali siete senza guida", cred:4, centro:3, vis:-6, stampa:-2, pleases:'tecnico'} ]},
  {id:"dex_o_sfiducia", rdIt:true, paesi:['germania'], era:'contemporanea', delega:'interno', kick:"Opposizione", cond:()=>rdItOn("dex_o_sfiducia"), t:"La sfiducia costruttiva",
   text:"Il governo vacilla. Per farlo cadere non basta dire no: bisogna eleggere un successore con la maggioranza dei deputati, e i conti per ora non ci sono.", ch:[
   {l:"La presenti lo stesso, col tuo nome", e:"Una giornata tutta tua, e una conta persa", vis:7, base:4, cred:-6, gov:4, rischio:true},
   {l:"Sondi in silenzio gli altri gruppi", e:"Forse si apre una strada; se trapela, sono guai", cred:3, centro:2, vis:-4, corrente:{militanti:-5}, rischio:true},
   {l:"Aspetti le elezioni", e:"Prudente; chi voleva la spallata si raffredda", cred:5, gov:2, base:-6, vis:-3} ]}
);
MINISTRO_CARTE.push(
  {id:"dex_rechnungshof", rdIt:true, paesi:['germania'], era:'contemporanea', tipo:'grane', kick:"Corte dei conti", cond:()=>rdItOn("dex_rechnungshof")&&S.livello===2, t:"I rilievi della Corte dei conti",
   text:"La Corte dei conti federale contesta come il tuo ministero ha affidato alcune consulenze. Il rapporto sarà pubblico.", ch:[
   {l:"Accogli i rilievi e cambi le procedure", e:"Pulito; per mesi tutto va più lento", pleases:'tecnico', f:()=>{ dicMigliora(-1); visd(-2); leald(3); capd(1); }},
   {l:"Contesti punto per punto", e:"La tua squadra si sente difesa; il caso continua", rischio:3, f:()=>{ visd(3); leald(-4); espoSale(4); dicMigliora(1); }},
   {l:"Incarichi un revisore esterno", e:"Guadagni tempo; un'altra consulenza, appunto", pleases:'conservatore', f:()=>{ capd(-3); visd(-3); dicMigliora(2); }} ]},
  {id:"dex_haushalt", rdIt:true, paesi:['germania'], era:'contemporanea', tipo:'grane', kick:"Bundestag", cond:()=>rdItOn("dex_haushalt")&&S.livello===2, t:"La commissione bilancio blocca i fondi",
   text:"La commissione bilancio del Bundestag tiene fermi i soldi del tuo programma finché non presenti conti più precisi. I relatori sono anche della maggioranza.", ch:[
   {l:"Rifai i conti e aspetti", e:"I fondi arriveranno; il programma slitta", pleases:'tecnico', f:()=>{ dicMigliora(-2); leald(3); visd(-3); corrented('pontieri',3); }},
   {l:"Tratti sottobanco con i relatori", e:"Si sblocca, in cambio di qualche collegio accontentato", f:()=>{ dicMigliora(2); capd(-4); corrented('militanti',-3); }},
   {l:"Denunci il blocco in pubblico", e:"Figura da combattente; i relatori non dimenticano", pleases:'populista', f:()=>{ visd(6); leald(-6); dicMigliora(-1); }} ]},
  {id:"dex_laender", rdIt:true, paesi:['germania'], era:'contemporanea', tipo:'grane', kick:"Länder", cond:()=>rdItOn("dex_laender")&&S.livello===2, t:"La conferenza dei ministri dei Länder",
   text:"I ministri dei Länder competenti approvano la tua idea, a patto che il conto dell'attuazione lo paghi il governo federale.", ch:[
   {l:"Trovi i soldi nel tuo bilancio", e:"L'intesa c'è; altri capitoli restano a secco", pleases:'progressista', f:()=>{ dicMigliora(3); visd(2); capd(-3); leald(-2); }},
   {l:"Parti con i Länder disposti", e:"Si comincia; una mappa a macchie", pleases:'tecnico', f:()=>{ dicMigliora(1); visd(-2); corrented('militanti',-3); }},
   {l:"Dici che le competenze sono loro, anche i ritardi", e:"La colpa si sposta; il progetto si ferma", pleases:'conservatore', f:()=>{ visd(3); dicMigliora(-3); leald(2); }} ]},
  {id:"dex_ressort", rdIt:true, paesi:['germania'], era:'contemporanea', tipo:'grane', kick:"Governo", cond:()=>rdItOn("dex_ressort")&&S.livello===2, t:"La bozza ferma tra i ministeri",
   text:"Un altro ministero blocca la tua bozza nella concertazione interna: senza il suo assenso non arriva in Consiglio.", ch:[
   {l:"Accetti le modifiche", e:"La legge passa, mezza tua", pleases:'tecnico', f:()=>{ dicMigliora(1); capd(2); visd(-4); corrented('militanti',-4); }},
   {l:"Porti la lite a %PREMIER", e:"Forse ti dà ragione; di certo ti segna", rischio:3, f:()=>{ dicMigliora(2); leald(-6); visd(2); }},
   {l:"Fai uscire la bozza sui giornali", e:"Pressione sull'altro; tutti sanno chi è stato", pleases:'populista', f:()=>{ visd(5); leald(-7); espoSale(3); capd(-1); }} ]},
  {id:"dex_befragung", rdIt:true, paesi:['germania'], era:'contemporanea', tipo:'grane', kick:"Bundestag", cond:()=>rdItOn("dex_befragung")&&S.livello===2, t:"L'ora delle domande al governo",
   text:"Tocca a te rispondere in aula, senza sapere le domande. Un deputato ha in mano una lettera partita dai tuoi uffici.", ch:[
   {l:"Ammetti l'errore e lo correggi", e:"La vicenda si spegne, con la tua firma sopra", pleases:'tecnico', f:()=>{ visd(-4); leald(2); capd(1); dicMigliora(1); }},
   {l:"Rispondi per iscritto, più avanti", e:"Salvi la giornata; sembra che tu non sapessi", f:()=>{ visd(-3); espoSale(3); capd(-1); }},
   {l:"Contrattacchi", e:"I tuoi applaudono; la lettera resta", pleases:'populista', rischio:3, f:()=>{ visd(5); corrented('militanti',5); leald(-3); espoSale(2); }} ]},
  {id:"dex_portale", rdIt:true, paesi:['germania'], era:'contemporanea', tipo:'grane', kick:"Ministero", cond:()=>rdItOn("dex_portale")&&S.livello===2, t:"Il portale che non parte",
   text:"Il servizio digitale promesso dal tuo ministero è in ritardo e costa più del previsto. Uffici e comuni continuano con la carta.", ch:[
   {l:"Lanci una versione ridotta", e:"Qualcosa funziona; si vedrà quanto manca", f:()=>{ dicMigliora(2); visd(-3); capd(-1); }},
   {l:"Rifai la gara da capo", e:"Forse è la volta buona; non sotto il tuo mandato", pleases:'tecnico', f:()=>{ dicMigliora(-2); leald(-2); capd(2); corrented('pontieri',3); }},
   {l:"Difendi il progetto e metti altre risorse", e:"La data regge sui giornali; il conto sale", pleases:'conservatore', rischio:3, f:()=>{ visd(4); dicMigliora(1); capd(-4); espoSale(3); }} ]}
);
LOCALE_EV.push(
  {id:"dex_c_debiti", rdIt:true, paesi:['germania'], era:'contemporanea', tipo:'città', kick:"Bilancio", cond:()=>rdItOn("dex_c_debiti"), t:"I conti in rosso",
   text:"La cassa vive di anticipi e chi vigila sui conti chiede un piano di risanamento prima di approvare il bilancio.", ch:[
   {l:"Alzi le imposte locali", e:"Il piano passa; proprietari e negozi protestano", f:()=>{ locInd('bilancio',7); locInd('casa',-3); gd('imprenditori',-5); gd('cetomedio',-3); }},
   {l:"Tagli servizi e cultura", e:"Risparmi veri; serrande abbassate in biblioteca", pleases:'conservatore', f:()=>{ locInd('bilancio',6); locInd('servizi',-7); gd('giovani',-4); gd('pensionati',-3); gd('imprenditori',2); }},
   {l:"Rinvii e chiedi aiuto al Land e a Berlino", e:"Nessun taglio oggi; il buco cresce", pleases:'populista', f:()=>{ locInd('bilancio',-6); locInd('servizi',1); gd('lavoratori',2); gd('cetomedio',-2); }} ]},
  {id:"dex_c_mercatino", rdIt:true, paesi:['germania'], era:'contemporanea', tipo:'città', kick:"Sicurezza", cond:()=>rdItOn("dex_c_mercatino"), t:"Il mercatino di Natale",
   text:"Le barriere e la sorveglianza chieste per il mercatino di Natale costano più di quanto gli ambulanti possano pagare.", ch:[
   {l:"Paga il Comune", e:"Mercatino salvo; si taglia altrove", costo:{pct:1}, f:()=>{ locInd('sicurezza',5); locInd('bilancio',-5); gd('imprenditori',3); gd('giovani',-2); }},
   {l:"Fai pagare organizzatori e ambulanti", e:"Conti salvi; banchi più cari e qualcuno che rinuncia", pleases:'conservatore', f:()=>{ locInd('bilancio',1); locInd('sicurezza',3); gd('imprenditori',-5); gd('cetomedio',-2); }},
   {l:"Un mercatino più piccolo", e:"Costa meno e si controlla meglio; il centro si svuota", pleases:'tecnico', f:()=>{ locInd('sicurezza',2); locInd('bilancio',-1); locInd('servizi',-3); gd('cattolici',-3); gd('imprenditori',-2); }} ]},
  {id:"dex_c_calore", rdIt:true, paesi:['germania'], era:'contemporanea', tipo:'città', kick:"Casa", cond:()=>rdItOn("dex_c_calore"), t:"Il piano del calore",
   text:"La legge chiede al Comune di dire quali quartieri avranno il teleriscaldamento. Chi resta fuori dovrà arrangiarsi, e vuole saperlo.", ch:[
   {l:"Rete ampia, costruita dall'azienda comunale", e:"Molti quartieri serviti; un debito lungo", pleases:'progressista', costo:{pct:1.3}, f:()=>{ locInd('verde',6); locInd('casa',3); locInd('bilancio',-8); gd('cetomedio',2); gd('imprenditori',-2); }},
   {l:"Solo dove conviene, il resto alle famiglie", e:"Prudente; in periferia si sentono dimenticati", pleases:'tecnico', f:()=>{ locInd('bilancio',2); locInd('casa',-4); locInd('verde',1); gd('pensionati',-3); gd('cetomedio',-2); }},
   {l:"Approvi il minimo e prendi tempo", e:"Nessuno spende; nessuno sa che caldaia comprare", pleases:'conservatore', f:()=>{ locInd('verde',-4); locInd('casa',-2); locInd('bilancio',2); gd('imprenditori',-2); gd('giovani',-3); }} ]},
  {id:"dex_r_lehrer", rdIt:true, paesi:['germania'], era:'contemporanea', tipo:'regione', kick:"Scuola", cond:()=>rdItOn("dex_r_lehrer"), t:"Le cattedre scoperte",
   text:"Mancano insegnanti e le ore saltano. Si può aprire le aule a laureati senza abilitazione, formandoli mentre lavorano.", ch:[
   {l:"Assumi dalle altre professioni", e:"Le ore tornano; genitori e docenti temono la qualità", f:()=>{ locInd('sviluppo',3); locInd('bilancio',-3); gd('giovani',2); gd('cetomedio',-4); }},
   {l:"Aumenti gli stipendi per attirare abilitati", e:"Arrivano, anche rubandoli al Land vicino", pleases:'progressista', costo:{pct:1.3}, f:()=>{ locInd('sviluppo',4); locInd('bilancio',-8); gd('lavoratori',3); gd('imprenditori',-3); }},
   {l:"Classi più grandi e orario ridotto", e:"Non costa; le famiglie se ne accorgono subito", pleases:'conservatore', f:()=>{ locInd('bilancio',3); locInd('sviluppo',-5); gd('cetomedio',-5); gd('giovani',-3); }} ]},
  {id:"dex_r_zulieferer", rdIt:true, paesi:['germania'], era:'contemporanea', tipo:'regione', kick:"Occupazione", cond:()=>rdItOn("dex_r_zulieferer"), t:"Il fornitore che chiude",
   text:"Un fornitore dell'industria dell'auto annuncia la chiusura dello stabilimento. In quel circondario è il datore di lavoro più grande.", ch:[
   {l:"Entra il Land con una garanzia", e:"I posti respirano; se va male, il conto è tuo", pleases:'progressista', rischio:4, costo:{pct:1.2}, f:()=>{ locInd('sviluppo',4); locInd('bilancio',-7); gd('lavoratori',5); gd('imprenditori',-2); }},
   {l:"Riqualificazione e nuovi insediamenti", e:"La strada lunga; qualcuno non aspetterà", pleases:'tecnico', costo:{pct:1}, f:()=>{ locInd('sviluppo',2); locInd('bilancio',-4); gd('giovani',3); gd('lavoratori',-3); }},
   {l:"Lasci decidere al mercato", e:"Nessun soldo pubblico; il circondario si svuota", pleases:'conservatore', f:()=>{ locInd('sviluppo',-5); locInd('bilancio',2); gd('imprenditori',2); gd('lavoratori',-6); gd('pensionati',-2); }} ]},
  {id:"dex_r_vento", rdIt:true, paesi:['germania'], era:'contemporanea', tipo:'regione', kick:"Ambiente", cond:()=>rdItOn("dex_r_vento"), t:"Le aree per l'eolico",
   text:"La legge federale obbliga il Land a riservare superficie all'eolico. I comuni che toccherebbero a loro hanno già scritto.", ch:[
   {l:"Designi tutto il richiesto, e presto", e:"Investimenti in arrivo; paesi in rivolta", pleases:'progressista', f:()=>{ locInd('ambiente',6); locInd('sviluppo',3); gd('giovani',4); gd('pensionati',-4); gd('cattolici',-3); }},
   {l:"Più lontano dalle case, con i comuni", e:"Meno proteste; i tempi si allungano", pleases:'tecnico', f:()=>{ locInd('ambiente',1); locInd('sviluppo',-3); gd('pensionati',1); gd('imprenditori',-3); }},
   {l:"Quota ai comuni che ospitano", e:"Il consenso si compra meglio che si impone; il Land incassa meno", costo:{pct:1}, f:()=>{ locInd('ambiente',4); locInd('bilancio',-5); gd('cetomedio',2); gd('lavoratori',-1); gd('giovani',1); }} ]},
  {id:"dex_x_ticket", rdIt:true, paesi:['germania'], era:'contemporanea', tipo:'entrambi', kick:"Trasporti", cond:()=>rdItOn("dex_x_ticket"), t:"Il biglietto per tutta la Germania",
   text:"Il biglietto unico per bus e treni locali lascia buchi nei conti delle aziende di trasporto. Qualcuno deve coprirli.", ch:[
   {l:"Copri con i tuoi soldi", e:"Corse garantite; il bilancio soffre", costo:{pct:1.1}, f:()=>{ locInd('mobilita',5); locInd('bilancio',-6); gd('giovani',4); gd('imprenditori',-2); }},
   {l:"Riduci le corse meno usate", e:"Conti in ordine; chi non ha l'auto aspetta di più", pleases:'tecnico', f:()=>{ locInd('mobilita',-6); locInd('bilancio',4); gd('pensionati',-4); gd('lavoratori',-3); gd('cetomedio',2); }},
   {l:"Rialzi abbonamenti e tariffe locali", e:"Entrate subito; studenti e pendolari brontolano", pleases:'conservatore', f:()=>{ locInd('mobilita',-1); locInd('bilancio',3); gd('giovani',-5); gd('lavoratori',-2); }} ]}
);
BEAT_LEGGERI.push(
  {id:"dex_spargel", rdIt:true, paesi:['germania'], era:'contemporanea', registro:'leggero', kick:"Il paese", cond:()=>rdItOn("dex_spargel")&&S.livello===3&&!S.opposizione&&(S.month===4||S.month===5), t:"La stagione degli asparagi",
   text:"A una festa degli asparagi ti mettono in mano un coltello per pelarli davanti alle telecamere. La signora accanto ne ha già pelati una cassa.", ch:[
   {l:"Ci provi", e:"Ne esce uno stecchino", f:function(){}},
   {l:"Ti limiti ad assaggiare", e:"Con burro fuso, per dovere istituzionale", f:function(){}} ]},
  {id:"dex_treno", rdIt:true, paesi:['germania'], era:'contemporanea', registro:'leggero', kick:"Il paese", cond:()=>rdItOn("dex_treno")&&S.livello===3&&!S.opposizione, t:"In treno",
   text:"Per dare l'esempio vai in treno. Il treno si ferma in aperta campagna e il vagone ristorante è chiuso.", ch:[
   {l:"Resti al tuo posto", e:"I passeggeri chiedono spiegazioni a te", f:function(){}},
   {l:"Dividi i panini della scorta", e:"La scorta la prende malissimo", f:function(){}} ]}
);
