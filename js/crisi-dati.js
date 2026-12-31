"use strict";
/* PANEL-RB #ordine 3 · le carte delle quattro crisi. GENERATO da .claude/rb-crisi-gen.js (il testo italiano e i numeri; l'inglese sta in lang-en.js).
   I campi sono spiegati in testa a js/crisi.js. I fatti, i nomi delle navi e le frasi sono inventati; le azioni sono di Stati e di persone, mai di un partito. */
const CRISI_CARTE={
 it_crisi:[
  {id:'gasdotto', f:0, k:'Energia', t:'Metà gasdotto',
   x:'Da stanotte dal gasdotto arriva metà del gas. Mosca parla di un guasto tecnico; al ministero nessuno ci crede. Senza altre misure le scorte finiscono in pieno inverno.', ch:[
    {l:'Compri sul mercato, al prezzo di oggi', e:'Il gas arriva subito, e il conto anche', d:{gas:12, spesa:4}},
    {l:'Limiti i consumi di uffici e fabbriche', e:'Si risparmia davvero, e si vede', d:{gas:8, paese:-7}},
    {l:'Tratti da solo con Mosca', e:'I flussi risalgono; a Bruxelles lo sanno in un\'ora', d:{gas:10, all:-13}} ]},
  {id:'bollette', a:0, b:1, k:'Famiglie', t:'Le bollette raddoppiate',
   x:'Le bollette d\'autunno sono il doppio di un anno fa. I sindacati e le associazioni dei consumatori chiedono un aiuto prima di dicembre.', ch:[
    {l:'Un bonus a tutte le famiglie', e:'Costa molto, e chi consuma non rallenta', d:{paese:11, spesa:4, gas:-2}},
    {l:'Un aiuto solo ai redditi bassi', e:'Costa meno; il ceto medio protesta', d:{paese:3, spesa:2}},
    {l:'Sconto solo a chi consuma meno', e:'Il risparmio è vero, la rabbia pure', d:{gas:7, paese:-6}} ]},
  {id:'metaniera', a:1, b:2, k:'Energia', t:'La nave al largo',
   x:'Una nave di gas liquefatto è al largo della Sardegna senza un compratore. Un\'offerta asiatica scade a mezzanotte.', ch:[
    {l:'Rilanci sull\'offerta asiatica', e:'La nave è tua, a caro prezzo', d:{gas:11, spesa:4}},
    {l:'La compri a metà con Berlino', e:'Metà gas, metà conto, un alleato in più', d:{gas:5, spesa:2, all:6}},
    {l:'Aspetti che il prezzo scenda', e:'Se nessuno rilancia, la prendi a poco', p:{q:0.4, da:null, si:{gas:11, spesa:1}, no:{paese:-3}}} ]},
  {id:'tetto', a:1, b:2, k:'Bruxelles', t:'Il tetto al prezzo',
   x:'I governi europei votano un tetto al prezzo del gas russo. Mosca ha già detto che a chi lo vota ridurrà ancora i flussi.', ch:[
    {l:'Voti sì, senza condizioni', e:'Il fronte tiene, e il gasdotto cala', d:{all:11, gas:-7}},
    {l:'Voti sì e chiedi una deroga', e:'Mezzo passo, notato da tutti', d:{all:-3, gas:-2}},
    {l:'Blocchi il voto', e:'Mosca ringrazia; gli altri governi no', d:{all:-15, gas:7}} ]},
  {id:'rigassificatore', a:1, b:3, k:'Infrastrutture', t:'Il terminale nel porto',
   x:'Un terminale galleggiante potrebbe rifornire la rete entro due mesi. La città che dovrebbe ospitarlo è scesa in strada.', ch:[
    {l:'Lo autorizzi con poteri speciali', e:'Il gas arriverà; il porto non dimentica', d:{paese:-9}, dopo:{m:2, d:{gas:15}}},
    {l:'Tratti le compensazioni col comune', e:'Si fa, più tardi e pagando', d:{spesa:3, paese:-1}, dopo:{m:3, d:{gas:11}}},
    {l:'Rinunci al terminale', e:'Il porto festeggia', d:{paese:6}} ]},
  {id:'natale', f:2, k:'Mosca', t:'L\'offerta di Natale',
   x:'Mosca offre all\'Italia, e solo all\'Italia, flussi pieni fino ad aprile. In cambio chiede che Roma sospenda la sua parte di sanzioni. Vuole una risposta entro la settimana.', ch:[
    {l:'Accetti, e sospendi le sanzioni', e:'Case calde, e una sedia vuota a Bruxelles', d:{gas:26, all:-32}},
    {l:'Prendi tempo', e:'Mosca riduce i flussi per farti decidere', d:{gas:-3, all:-3}},
    {l:'Rendi pubblica l\'offerta e rifiuti', e:'Gli alleati applaudono; il gasdotto cala', d:{all:10, paese:3, gas:-8}} ]},
  {id:'fabbriche', a:2, b:3, k:'Industria', t:'I forni spenti',
   x:'Vetrerie, ceramiche e acciaierie consumano un quinto del gas del paese. Chiedono di sapere entro domani se possono restare accese.', ch:[
    {l:'Le fermi, e paghi gli stipendi', e:'Un mese di gas risparmiato, a spese dello Stato', d:{gas:10, spesa:4, paese:-2}},
    {l:'Restano accese', e:'Il lavoro è salvo, le scorte meno', d:{gas:-6, paese:7}},
    {l:'Turni a giorni alterni', e:'Un po\' di gas, un po\' di malumore', d:{gas:5, paese:-5}} ]},
  {id:'freddo', f:3, k:'Emergenza', t:'Il grande freddo',
   x:'Dieci giorni sotto zero da Torino a Bari. I consumi sono saliti di un terzo e le previsioni non promettono niente di buono.', ch:[
    {l:'Diciotto gradi in tutte le case, per decreto', e:'Funziona, e nessuno te lo perdona', d:{gas:11, paese:-11}},
    {l:'Riaccendi le centrali a carbone', e:'Gas risparmiato, impegni europei rotti', d:{gas:9, all:-7, spesa:1}},
    {l:'Compri a qualunque prezzo', e:'Le case restano calde, il bilancio no', d:{gas:11, spesa:5}} ]},
  {id:'vicini', a:3, b:4, k:'Bruxelles', t:'I vicini al freddo',
   x:'Austria e Slovenia hanno scorte per due settimane. Le regole europee dicono di aiutarsi; l\'inverno dice altro.', ch:[
    {l:'Mandi quello che chiedono', e:'Se ne ricorderanno', d:{gas:-8, all:13}},
    {l:'Mandi la metà', e:'Meno di quanto speravano', d:{gas:-4, all:5}},
    {l:'Dici che prima viene l\'Italia', e:'Applausi in casa, gelo fuori', d:{all:-11, paese:5}} ]},
  {id:'fornai', a:3, b:4, k:'Piazza', t:'I fornai in piazza',
   x:'Diecimila fra fornai, parrucchieri e lavandaie sfilano con la bolletta in mano: per molti è più alta dell\'affitto.', ch:[
    {l:'Prestiti garantiti dallo Stato', e:'Respirano, e paga il bilancio', d:{spesa:3, paese:8}},
    {l:'Li ricevi, ma non prometti niente', e:'Può calmare la piazza, o offenderla', p:{q:0.5, da:null, si:{paese:7}, no:{paese:-6}}},
    {l:'Chiedi di resistere fino a marzo', e:'Coerente, e impopolare', d:{paese:-7, all:2}} ]},
  {id:'guasto', f:4, k:'Mosca', t:'Il secondo guasto',
   x:'Il gasdotto si è fermato del tutto. Mosca dice che la riparazione può durare un giorno o un mese, e che dipende dal clima. Non parla del tempo.', ch:[
    {l:'Nuove sanzioni, insieme agli alleati', e:'La risposta è compatta, i tubi sono vuoti', d:{all:9, gas:-10}},
    {l:'Protesti e compri altrove', e:'Una parte del buco si copre', d:{gas:-4, spesa:3}},
    {l:'Mandi un inviato a Mosca', e:'Il guasto si ripara in due giorni', d:{gas:4, all:-12}} ]},
  {id:'deposito', a:4, b:5, k:'Mercato', t:'Il gas che riparte',
   x:'Un operatore vuole rivendere all\'estero il gas che tiene nei depositi italiani: fuori lo pagano il doppio. La legge glielo permette.', ch:[
    {l:'Vieti l\'esportazione', e:'Il gas resta; il mercato comune protesta', d:{gas:7, all:-8}},
    {l:'Lo ricompri tu', e:'Paghi due volte lo stesso gas', d:{gas:7, spesa:3}},
    {l:'Lasci decidere al mercato', e:'Le regole sono salve, le scorte scendono', d:{gas:-5, all:4}} ]},
  {id:'marzo', f:5, k:'Energia', t:'Marzo senza sole',
   x:'La primavera non arriva. Mancano tre settimane al caldo, e i tecnici ti portano un foglio con tre colonne: quanto costa, chi si arrabbia, che cosa resta.', ch:[
    {l:'Un ultimo acquisto', e:'Si arriva in fondo pagando', d:{gas:9, spesa:3}},
    {l:'Prolunghi i limiti ai consumi', e:'Tre settimane in più di pazienza', d:{gas:7, paese:-8}},
    {l:'Accetti un carico russo', e:'Nessuno lo chiama un favore, ma lo è', d:{gas:12, all:-13}} ]},
  {id:'aula', a:4, b:5, k:'Parlamento', t:'Il voto sulle sanzioni',
   x:'Le sanzioni scadono a fine mese e il Parlamento deve rinnovarle. In aula i numeri ci sono, nelle case un po\' meno.', ch:[
    {l:'Le rinnovi per un anno', e:'Un segnale chiaro, e una pazienza più corta', d:{all:8, paese:-6}},
    {l:'Le rinnovi se l\'Europa divide il conto', e:'Dipende da quanto gli alleati si fidano di te', p:{q:function(M){ return M.all/100; }, da:'all', si:{spesa:-4, all:3}, no:{all:-6}}},
    {l:'Le rinnovi per un mese solo', e:'Le case respirano, gli alleati contano i giorni', d:{all:-9, paese:6}} ]},
 ],
 de_crisi:[
  {id:'brigate', f:0, k:'Fianco orientale', t:'Le brigate al confine',
   x:'Le foto dal satellite mostrano due brigate russe in più davanti al Baltico. Di qua c\'è una brigata tedesca, in allerta da tre settimane. Nessuno dei due si è mosso per primo: lo dicono tutti e due.', ch:[
    {l:'Mandi una seconda brigata', e:'Ti credono di più, e si rischia di più', d:{noi:1, cred:12, coal:-7}},
    {l:'Resti fermo dove sei', e:'Una settimana guadagnata, niente altro', d:{cred:1, coal:-2}},
    {l:'Arretri i reparti di cinquanta chilometri', e:'Meno rischio; qualcuno la chiama ritirata', d:{noi:-1, cred:-9, coal:4}} ]},
  {id:'linea', a:1, b:3, k:'Comandi', t:'La linea fra i comandi',
   x:'I due stati maggiori non si parlano da un mese. Un generale propone una linea diretta, giorno e notte, per evitare che un errore diventi una guerra.', ch:[
    {l:'La apri tu, stanotte', e:'Se rispondono, abbassano la guardia', p:{q:0.5, da:null, si:{loro:-1}, no:{cred:-6}}},
    {l:'Solo insieme agli alleati', e:'Più lento, più solido', d:{cred:5, coal:-4}},
    {l:'Prima ritirino le brigate', e:'Fermo, e senza risposta', d:{cred:6, coal:-6}} ]},
  {id:'drone', f:2, k:'Incidente', t:'Il drone nel campo',
   x:'Un drone militare è caduto in un campo del Brandeburgo. Nessun ferito, nessuna sigla. I giornali vogliono sapere come lo chiami.', ch:[
    {l:'«Un attacco»', e:'Gli alleati si schierano; loro pure', d:{cred:11, loro:1, coal:-5}},
    {l:'«Un\'inchiesta è in corso»', e:'Prudente, e un po\' muto', d:{cred:-2, coal:-2}},
    {l:'«Un incidente»', e:'La tensione cala; il dubbio resta', d:{cred:-9, coal:5}} ]},
  {id:'baltici', a:1, b:4, k:'Alleati', t:'La richiesta dei baltici',
   x:'Estonia, Lettonia e Lituania chiedono soldati tedeschi stabili, con famiglie, scuole e caserme. Non una rotazione: una presenza.', ch:[
    {l:'Sì, una presenza stabile', e:'La promessa più costosa che puoi fare', d:{cred:14, coal:-10}},
    {l:'Una rotazione di sei mesi', e:'Meno di quanto chiedono', d:{cred:5, coal:-4}},
    {l:'Non adesso', e:'A Berlino si respira, a Tallinn no', d:{cred:-9, coal:6}} ]},
  {id:'scambio', f:3, k:'Negoziato', t:'Passo contro passo',
   x:'A Vienna gli esperti hanno una bozza: tu togli un livello d\'allerta, loro ne tolgono uno. Resta da scrivere chi comincia.', ch:[
    {l:'Cominci tu', e:'Seguono se ti credono', d:{noi:-1, cred:-6}, p:{q:function(M){ return (M.cred+5)/100; }, da:'cred', si:{loro:-1}, no:{coal:-5}}},
    {l:'Insieme, con gli osservatori', e:'O tutti e due, o nessuno', p:{q:function(M){ return M.cred/100; }, da:'cred', si:{noi:-1, loro:-1}, no:{cred:-5, coal:-4}}},
    {l:'Cominciano loro', e:'Se rifiutano, alzano la posta', p:{q:function(M){ return (M.cred-25)/100; }, da:'cred', si:{loro:-1, cred:6}, no:{loro:1}}} ]},
  {id:'spd', a:2, b:6, k:'Coalizione', t:'Il gesto che chiede la SPD',
   x:'I socialdemocratici, tuoi alleati di governo, chiedono un segnale di distensione che la gente possa vedere. Lo chiedono in pubblico.', ch:[
    {l:'Un reparto torna a casa, davanti alle telecamere', e:'Il governo si ricompatta; a est prendono nota', d:{noi:-1, coal:8, cred:-10}},
    {l:'Una commissione parlamentare', e:'Tutti ascoltati, niente deciso', d:{coal:4, cred:-3}},
    {l:'Rispondi che decidi tu', e:'Chiaro ai russi e agli alleati di governo', d:{coal:-10, cred:7}} ]},
  {id:'jet', a:1, b:6, k:'Incidente', t:'Otto metri sul Baltico',
   x:'Due caccia, uno tedesco e uno russo, si sono sfiorati sul Baltico: otto metri. I piloti stanno bene. I video girano già.', ch:[
    {l:'Proponi una distanza minima comune', e:'Se accettano, è un livello in meno per loro', p:{q:0.45, da:null, si:{loro:-1, coal:2}, no:{cred:-5}}},
    {l:'Raddoppi i voli', e:'Il messaggio arriva, il rischio anche', d:{noi:1, cred:10}},
    {l:'Sospendi i voli per un mese', e:'Cielo più calmo, alleati più nervosi', d:{noi:-1, cred:-10, coal:3}} ]},
  {id:'esercitazione', a:3, b:5, k:'Alleanza', t:'La grande esercitazione',
   x:'Trentamila soldati alleati, prevista da due anni, a cento chilometri dal confine. Mosca chiede di rinviarla. Gli alleati di non farlo.', ch:[
    {l:'Si fa, come previsto', e:'Una prova di forza, letta come tale', d:{noi:1, cred:12, coal:-5}},
    {l:'Si fa più piccola e più lontana', e:'Scontenta un po\' tutti', d:{cred:3, coal:-3}},
    {l:'La rinvii', e:'Un gesto che può avere risposta, o no', d:{cred:-9, coal:3}, p:{q:0.5, da:null, si:{loro:-1}, no:{}}} ]},
  {id:'costo', a:2, b:6, k:'Bilancio', t:'Il conto dell\'allerta',
   x:'Ogni mese d\'allerta costa come cento scuole. Il ministro delle Finanze lo ha detto in aula, e adesso lo ripetono tutti.', ch:[
    {l:'Un fondo speciale, a debito', e:'I soldi ci sono, la lite pure', d:{cred:6, coal:-6}},
    {l:'Nessun soldo in più', e:'Il governo è sollevato, i generali no', d:{cred:-7, coal:6}},
    {l:'Chiedi agli alleati di dividere', e:'Dipende da quanto conti per loro', p:{q:function(M){ return M.cred/100; }, da:'cred', si:{cred:4, coal:5}, no:{cred:-4, coal:-3}}} ]},
  {id:'treno', f:5, k:'Confine', t:'Il treno fermo',
   x:'Un treno di rifornimenti russi per l\'exclave di Kaliningrad è fermo a una stazione lituana. Vilnius aspetta una parola da Berlino.', ch:[
    {l:'Passa dopo un\'ispezione comune', e:'Se accettano di aprire i vagoni, scendono loro', p:{q:function(M){ return (M.cred+10)/100; }, da:'cred', si:{loro:-1, cred:3}, no:{cred:-6}}},
    {l:'Resta fermo', e:'Una prova di forza su un binario', d:{cred:9, loro:1, coal:-3}},
    {l:'Passa, senza aprire niente', e:'Loro scendono, e tu perdi la faccia', d:{loro:-1, cred:-15}} ]},
  {id:'mandato', f:6, k:'Bundestag', t:'Il mandato delle truppe',
   x:'Il mandato del Bundestag per le truppe a est scade. Serve un voto, e serve decidere quanto chiedere.', ch:[
    {l:'Mandato pieno, un altro anno', e:'A est capiscono, in aula meno', d:{cred:10, coal:-9}},
    {l:'Mandato ridotto', e:'Un livello in meno, scritto nella legge', d:{noi:-1, cred:-8, coal:4}},
    {l:'Mandato pieno, con una data di fine', e:'Il governo tiene; loro contano i giorni', d:{coal:3, cred:-3}} ]},
  {id:'verifica', f:7, k:'Negoziato', t:'L\'ultima firma',
   x:'Il tavolo di Vienna chiude questa settimana. Dopo, ognuno resta con l\'allerta che ha.', ch:[
    {l:'Rientro comune, con gli osservatori', e:'Firmano se la tua parola vale', p:{q:function(M){ return (M.cred+10)/100; }, da:'cred', si:{noi:-1, loro:-1}, no:{cred:-5}}},
    {l:'Rientri da solo', e:'Fai la tua parte, e speri', d:{noi:-2, cred:-12}},
    {l:'Un ultimo scambio: due livelli contro due', e:'Tutto o niente', p:{q:function(M){ return (M.cred-15)/100; }, da:'cred', si:{noi:-2, loro:-2}, no:{coal:-8, loro:1}}} ]},
 ],
 uk_crisi:[
  {id:'petroliere', f:0, k:'Stretto di Hormuz', t:'Quarantatré marinai',
   x:'Due petroliere britanniche sono state fermate nello stretto e portate in un porto iraniano. A bordo ci sono quarantatré marinai. Teheran chiede la fine delle sanzioni, la nave trattenuta a Gibilterra e delle scuse.', ch:[
    {l:'Mandi due fregate nello stretto', e:'Tratti da più in alto, e loro si irrigidiscono', d:{mano:13, paese:-4, prezzo:5}},
    {l:'Chiedi una scorta comune agli alleati', e:'Più lenta, meno sola', d:{mano:6, paese:-3}},
    {l:'Chiami Teheran la notte stessa', e:'Il prezzo scende; hai mostrato fretta', d:{prezzo:-10, mano:-8}} ]},
  {id:'famiglie', a:0, b:1, k:'Le famiglie', t:'Le famiglie a Londra',
   x:'Le famiglie dei marinai sono arrivate a Londra e chiedono di vederti. Fuori ci sono sei troupe televisive.', ch:[
    {l:'Le ricevi davanti alle telecamere', e:'Il paese è con te, e Teheran guarda la TV', d:{paese:11, prezzo:6}},
    {l:'Le ricevi in privato', e:'Nessuna foto; qualcuno si chiede perché', d:{paese:3, mano:-2}},
    {l:'Mandi il ministro degli Esteri', e:'Freddo, e utile al tavolo', d:{paese:-6, mano:6}} ]},
  {id:'video', a:1, b:3, k:'Propaganda', t:'Il video dei marinai',
   x:'La TV iraniana mostra tre marinai che ringraziano per il trattamento. Leggono da un foglio.', ch:[
    {l:'Non commenti', e:'A Teheran resta un\'arma scarica, a casa un silenzio', d:{mano:6, paese:-7}},
    {l:'Parli al paese, la sera stessa', e:'Ti ascoltano tutti, anche loro', d:{paese:8, prezzo:6}},
    {l:'Chiedi alla Croce Rossa di visitarli', e:'Se la lasciano entrare, le famiglie respirano', p:{q:0.55, da:null, si:{paese:8}, no:{paese:-5, mano:-2}}} ]},
  {id:'rotte', a:1, b:4, k:'Mercati', t:'La benzina a due sterline',
   x:'Gli assicuratori non coprono più le navi nello stretto, e la benzina ha passato le due sterline al litro.', ch:[
    {l:'Lo Stato garantisce le navi', e:'La benzina scende; Teheran vede dove fa male', d:{paese:8, mano:-6}},
    {l:'Convogli scortati', e:'Lenti, costosi, e molto visibili', d:{mano:9, paese:-5}},
    {l:'Le navi fanno il giro dell\'Africa', e:'Teheran perde la leva, tu tre settimane', d:{prezzo:-6, paese:-6}} ]},
  {id:'offerta1', f:2, k:'Trattativa', t:'La prima offerta',
   x:'Il mediatore dell\'Oman porta una prima bozza. Dice che si può chiudere anche stasera, alle condizioni di oggi.', ch:[
    {l:'Firmi oggi', e:'I marinai tornano a casa al prezzo di oggi', firma:1},
    {l:'Rilanci', e:'Cedono se ti temono', p:{q:function(M){ return (M.mano+10)/100; }, da:'mano', si:{prezzo:-14}, no:{prezzo:3, paese:-4}}},
    {l:'Ti alzi dal tavolo', e:'Un punto per te al tavolo, uno in meno a casa', d:{mano:9, paese:-8}} ]},
  {id:'gibilterra', a:1, b:3, k:'Tribunali', t:'La nave di Gibilterra',
   x:'La petroliera iraniana trattenuta a Gibilterra può essere rilasciata con una tua firma. È il pegno più grosso che hai, e il gesto più facile.', ch:[
    {l:'La rilasci, come gesto', e:'Il prezzo scende subito, il pegno non c\'è più', d:{prezzo:-15, mano:-12}},
    {l:'Non la rilasci', e:'Il pegno vale, e loro lo sanno', d:{mano:9, prezzo:4}},
    {l:'La offri in cambio di un equipaggio', e:'Uno scambio alla pari, se lo vogliono', p:{q:function(M){ return M.mano/100; }, da:'mano', si:{prezzo:-15, paese:7}, no:{prezzo:4, mano:-4}}} ]},
  {id:'mediatore', a:2, b:4, k:'Diplomazia', t:'Il mediatore',
   x:'L\'Oman offre una sala, un traduttore e il silenzio. In cambio vuole che nessuno minacci nessuno mentre si parla.', ch:[
    {l:'Accetti le sue condizioni', e:'Il prezzo scende, le fregate pure', d:{prezzo:-10, mano:-6}},
    {l:'Solo trattative dirette', e:'Più duro, più lento', d:{mano:6, paese:-4}},
    {l:'Prima tornino i malati', e:'Se cedono, tornano sei marinai', p:{q:0.55, da:null, si:{paese:10, prezzo:-3}, no:{paese:-4}}} ]},
  {id:'washington', a:3, b:5, k:'Alleati', t:'La proposta di Washington',
   x:'Gli Stati Uniti ti invitano nella loro missione navale: più navi, regole più dure, e il comando a loro.', ch:[
    {l:'Ti unisci', e:'Una mano più forte, e un prezzo più alto', d:{mano:15, prezzo:7, paese:-3}},
    {l:'Una missione europea, tua e di altri quattro', e:'Meno navi, più voce', d:{mano:6, paese:-3}},
    {l:'Resti fuori', e:'Teheran apprezza; Washington prende nota', d:{prezzo:-9, mano:-8}} ]},
  {id:'offerta2', f:4, k:'Trattativa', t:'La seconda offerta',
   x:'La bozza è cambiata: meno pagine, più virgole. Il mediatore dice che a Teheran qualcuno ha fretta quanto te.', ch:[
    {l:'Firmi oggi', e:'I marinai tornano a casa al prezzo di oggi', firma:1},
    {l:'Rilanci', e:'Cedono se ti temono', p:{q:function(M){ return (M.mano+10)/100; }, da:'mano', si:{prezzo:-14}, no:{prezzo:4, paese:-5}}},
    {l:'Interrompi per una settimana', e:'La pazienza di casa paga il conto', d:{mano:8, paese:-9}} ]},
  {id:'capitano', a:3, b:5, k:'I marinai', t:'Il capitano malato',
   x:'Il capitano della prima nave ha avuto un infarto. È curato in un ospedale iraniano, e la figlia ha parlato alla radio.', ch:[
    {l:'Paghi un favore per riaverlo subito', e:'Torna in due giorni, e si sa quanto è costato', d:{paese:11, prezzo:7}},
    {l:'Lasci fare ai medici', e:'Prudente, e difficile da spiegare', d:{paese:-4, mano:2}},
    {l:'Accusi Teheran all\'ONU', e:'Il mondo ascolta, il tavolo si raffredda', d:{mano:8, prezzo:4, paese:-2}} ]},
  {id:'comuni', a:1, b:5, k:'Westminster', t:'Le domande ai Comuni',
   x:'Mercoledì, ai Comuni, l\'unica domanda sarà se stai trattando. La risposta la sentiranno anche a Teheran.', ch:[
    {l:'«Nessuno resterà indietro»', e:'Una frase che si paga al tavolo', d:{paese:8, prezzo:5}},
    {l:'«Non commento le trattative»', e:'Giusto, e fischiato', d:{mano:5, paese:-5}},
    {l:'Informi i leader dell\'opposizione, in riservato', e:'Il paese è più unito, il segreto meno', d:{paese:5, mano:-4}} ]},
  {id:'notte', f:5, k:'Trattativa', t:'La notte di Mascate',
   x:'Le delegazioni sono nello stesso albergo, su due piani diversi. Le carte salgono e scendono con l\'ascensore.', ch:[
    {l:'Firmi oggi', e:'I marinai tornano a casa al prezzo di oggi', firma:1},
    {l:'Rilanci, e fissi una scadenza', e:'Rende di più, e costa di più se va male', p:{q:function(M){ return M.mano/100; }, da:'mano', si:{prezzo:-18}, no:{prezzo:7, paese:-5}}},
    {l:'Offri di togliere una sanzione', e:'Un pezzo di prezzo pagato subito', d:{prezzo:-9, mano:-10, paese:-3}} ]},
  {id:'offerta3', f:6, k:'Trattativa', t:'L\'ultima offerta',
   x:'Il mediatore ha l\'aereo alle sei. Quello che c\'è sul tavolo è quello che c\'è: puoi prenderlo, o provare a cambiarlo un\'ultima volta. Poi si firma.', ch:[
    {l:'Firmi oggi', e:'I marinai tornano a casa al prezzo di oggi', firma:1},
    {l:'Un ultimo rilancio, poi firmi', e:'Firmi in ogni caso, meglio o peggio', p:{q:function(M){ return M.mano/100; }, da:'mano', si:{prezzo:-12}, no:{prezzo:8}}, firma:1},
    {l:'Offri la nave di Gibilterra e firmi', e:'Il prezzo scende, e a casa si vede', d:{prezzo:-6, paese:-14}, firma:1} ]},
 ],
 fr_crisi:[
  {id:'rapporto', f:0, k:'Ispettori', t:'Il rapporto degli ispettori',
   x:'Gli ispettori dell\'agenzia atomica scrivono che in due siti iraniani le telecamere sono spente e che l\'uranio è più ricco di prima. Il rapporto è sul tuo tavolo, non ancora sui giornali.', ch:[
    {l:'Lo porti al Consiglio di sicurezza', e:'Il fronte si stringe, le porte si chiudono', d:{fronte:10, accesso:-7}},
    {l:'Ne parli prima con Londra e Berlino', e:'Una settimana persa bene', d:{fronte:6, soglia:3}},
    {l:'Mandi un inviato a Teheran', e:'Una porta si apre; gli altri non lo sapevano', d:{accesso:9, fronte:-8}} ]},
  {id:'londraberlino', a:1, b:3, k:'Alleati', t:'Londra e Berlino',
   x:'Londra vuole nuove sanzioni subito. Berlino vuole aspettare il prossimo rapporto. Tutte e due vogliono sapere con chi stai.', ch:[
    {l:'Con Londra: sanzioni', e:'Il programma rallenta, gli ispettori restano fuori', d:{soglia:-7, accesso:-6, fronte:2}},
    {l:'Con Berlino: si aspetta', e:'Gli ispettori lavorano, le centrifughe anche', d:{accesso:7, soglia:4}},
    {l:'Un testo comune che non dice niente', e:'Tutti lo firmano, e il tempo passa', d:{fronte:9, soglia:6}} ]},
  {id:'ricercatore', a:1, b:4, k:'Consolato', t:'Il ricercatore arrestato',
   x:'Un ricercatore francese è stato arrestato a Teheran con l\'accusa di spionaggio. L\'università dice che studiava i tappeti.', ch:[
    {l:'Uno scambio riservato', e:'Torna, e il canale resta aperto; gli alleati lo scoprono', d:{accesso:8, fronte:-8}},
    {l:'Ne fai un caso pubblico', e:'Il fronte si indigna con te, Teheran si chiude', d:{fronte:8, accesso:-8}},
    {l:'Lavori in silenzio', e:'A volte basta, a volte sembra niente', p:{q:0.5, da:null, si:{accesso:7, fronte:2}, no:{fronte:-5}}} ]},
  {id:'golfo', a:1, b:4, k:'Golfo', t:'Le monarchie del Golfo',
   x:'I paesi del Golfo vogliono garanzie: se il negoziato fallisce, i primi missili arriverebbero da loro.', ch:[
    {l:'Vendi loro difese aeree', e:'Restano con te; a Teheran la leggono male', d:{fronte:11, accesso:-7}},
    {l:'Li fai sedere al tavolo', e:'Più voci, più lentezza', d:{fronte:6, soglia:4}},
    {l:'Il tavolo resta com\'è', e:'Teheran è più comoda, loro no', d:{accesso:7, fronte:-6}} ]},
  {id:'telecamere', f:2, k:'Ispettori', t:'Le telecamere in cambio',
   x:'Teheran offre di riaccendere le telecamere se una sanzione viene sospesa. È la prima offerta vera, e costa una vera divisione fra gli alleati.', ch:[
    {l:'Sospendi la sanzione', e:'Si vede di nuovo dentro; il fronte scricchiola', d:{accesso:16, fronte:-12}},
    {l:'Prima le telecamere, poi la sanzione', e:'Accettano se il fronte è compatto', p:{q:function(M){ return (M.fronte+10)/100; }, da:'fronte', si:{accesso:14}, no:{accesso:-3, soglia:4}}},
    {l:'Rifiuti: le telecamere sono un obbligo', e:'Hai ragione, e resti al buio', d:{fronte:7, accesso:-6}} ]},
  {id:'esplosione', a:3, b:5, k:'Emergenza', t:'L\'esplosione nel sito',
   x:'Un\'esplosione ha fermato una sala di centrifughe. Teheran accusa agenti stranieri. Nessuno rivendica, e tutti guardano le capitali.', ch:[
    {l:'Condanni ogni sabotaggio', e:'Teheran lo nota; qualche alleato pure', d:{accesso:9, fronte:-8, soglia:-3}},
    {l:'Non commenti', e:'Il programma rallenta, la fiducia anche', d:{soglia:-8, accesso:-6}},
    {l:'Chiedi di mandare subito gli ispettori', e:'Li fanno entrare se già si fidano', p:{q:function(M){ return (M.accesso+20)/100; }, da:'accesso', si:{accesso:13, soglia:-4}, no:{soglia:3, accesso:-4}}} ]},
  {id:'fretta', a:3, b:5, k:'Alleati', t:'Washington ha fretta',
   x:'Washington vuole chiudere entro un mese, con le buone o con le cattive, e chiede da che parte sta Parigi.', ch:[
    {l:'Freni Washington', e:'Il negoziato respira, l\'alleanza meno', d:{accesso:9, fronte:-9}},
    {l:'Ti allinei', e:'Un fronte solo, e una porta in meno', d:{fronte:10, accesso:-8}},
    {l:'Chiedi trenta giorni', e:'Te li danno se il fronte è solido', p:{q:function(M){ return (M.fronte+5)/100; }, da:'fronte', si:{fronte:4, accesso:6}, no:{fronte:-7}}} ]},
  {id:'marsiglia', a:1, b:5, k:'Dogana', t:'I pezzi di Marsiglia',
   x:'A Marsiglia la dogana ha trovato tubi speciali diretti in Iran, dichiarati come ricambi per frigoriferi.', ch:[
    {l:'Un sequestro davanti alla stampa', e:'Il programma perde mesi, il dialogo pure', d:{soglia:-8, accesso:-6}},
    {l:'Segui la rete, in silenzio', e:'Può fermare tutto, o farlo sparire', p:{q:0.5, da:null, si:{soglia:-12}, no:{soglia:4}}},
    {l:'Li rimandi indietro con una nota', e:'Un gesto che a Teheran capiscono', d:{accesso:6, fronte:-4, soglia:-2}} ]},
  {id:'conferenza1', f:4, k:'Ginevra', t:'Convocare Ginevra',
   x:'Il tavolo di Ginevra si può convocare già adesso. Se riesce, è finita. Se fallisce davanti a tutti, sarà più difficile rifarlo.', ch:[
    {l:'La convochi adesso', e:'L\'accordo dipende da fronte e ispezioni', conf:0},
    {l:'Prima i tecnici', e:'Le ispezioni avanzano, il programma anche', d:{accesso:10, soglia:3}},
    {l:'Prima serri i ranghi', e:'Il fronte tiene, il tempo corre', d:{fronte:10, soglia:3}} ]},
  {id:'lineaRossa', f:5, k:'Eliseo', t:'La linea rossa',
   x:'I consiglieri militari dicono che senza una minaccia credibile nessuno firma. I diplomatici dicono che con una minaccia nessuno si siede.', ch:[
    {l:'Poni un ultimatum', e:'Ferma le centrifughe solo se il fronte è con te', p:{q:function(M){ return M.fronte/100; }, da:'fronte', si:{soglia:-24}, no:{soglia:10, fronte:-10, accesso:-6}}, ult:1},
    {l:'Dici dov\'è la linea, senza una data', e:'Un avvertimento, letto come tale', d:{soglia:-5, accesso:-4, fronte:2}},
    {l:'Togli la minaccia dal tavolo', e:'Gli ispettori entrano, gli alleati si voltano', d:{accesso:13, fronte:-11}} ]},
  {id:'conferenza2', f:6, k:'Ginevra', t:'Il tavolo di Ginevra',
   x:'Le bandiere sono già nella sala. Teheran manda il ministro, non il vice: vuol dire che si può firmare, o rompere.', ch:[
    {l:'Apri la conferenza', e:'L\'accordo dipende da fronte e ispezioni', conf:0},
    {l:'Offri un\'altra sanzione, poi apri', e:'Più facile che firmino, più caro averlo ottenuto', d:{fronte:-12}, conf:30},
    {l:'Rinvii di un mese', e:'Gli ispettori hanno più tempo, gli altri pure', d:{accesso:7, fronte:-3}} ]},
  {id:'conferenza3', f:7, k:'Ginevra', t:'L\'ultima notte',
   x:'È l\'ultima notte utile. Dopo, gli ispettori dicono che non si potrà più sapere quanto manca.', ch:[
    {l:'Metti ai voti il testo', e:'L\'accordo dipende da fronte e ispezioni', conf:0},
    {l:'Cedi sull\'arricchimento', e:'Un accordo più facile, e molto più debole', d:{soglia:22, fronte:-10}, conf:45},
    {l:'Aggiungi una condizione', e:'Un accordo migliore, se arriva', d:{soglia:-10}, conf:-20} ]},
 ],
};
