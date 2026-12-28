/* ================================================================================================================
   PANEL-R4 #14 — THE NOTICE BEFORE THE FIRST AI-MADE CONTENT, THE FICTION DISCLAIMER AND THE CREDITS.
   Texts: work3/legal/annex.md §5.1 (AI-content notice), §5.2 (fiction and real-names disclaimer), §5.3 (credits), Italian and
   English as drafted there (Italian is the source string, English in js/lang-en.js under «PANEL-R4 shell»).
   · FIRST LAUNCH: this file is loaded BEFORE game.js (whose boot gives the home its pictures), and at load it opens `#avviso`,
     an opaque sheet over the whole window with text only: the notice is read before any generated picture, voice or music.
     «Continua» closes it and stores `hos_avviso_ai` on the device (localStorage, never in S); from then on the game opens on the home.
   · ALWAYS REACHABLE: «Crediti e avvisi» on the home screen opens the same sheet with the credits added (mostraCrediti()).
   · The language buttons in the sheet call the game's own setLang(): the notice can be read in either language before anything else.
   · CREDITI_AUTORE: the name for the credit and copyright lines. EMPTY = the lines say «lo sviluppatore» / "the developer".
     ⚠ The owner must fill it before a public build (one constant). CREDITI_STRUMENTI lists only tools whose output is in THIS build:
     with DEMO_SLICE the clips (so no video tool) and the Gemini/Lyria music are out, so the music line names Eleven Music alone.
   Nothing here touches S or the simulation.
   ================================================================================================================ */
const AVVISO_CHIAVE='hos_avviso_ai';
const CREDITI_AUTORE='';   // ⚠ owner: your name here (shown in «Ideazione, testi e direzione», «Programmazione» and the © line)
const CREDITI_ANNO='2027';
let AVVISO_APERTO=false, AVVISO_CREDITI=false;
function avvisoVisto(){ try{ return localStorage.getItem(AVVISO_CHIAVE)==='1'; }catch(e){ return false; } }
function avvisoMusicaLyria(){ return !(typeof DEMO_SLICE!=='undefined' && DEMO_SLICE); }   // the Gemini music tracks are in the build only outside the demo slice
function avvisoTestoAI(){ return T('Questo gioco contiene immagini, ritratti, voci, musiche ed effetti sonori realizzati con strumenti di intelligenza artificiale generativa, poi selezionati e rielaborati dallo sviluppatore. Le scene sono illustrazioni, non immagini d\'archivio. I ritratti predefiniti raffigurano persone inventate.'); }
function avvisoTestoFinzione(){ return T('Rostrum è un\'opera di fantasia e una simulazione. Paesi, istituzioni ed eventi storici datati sono reali; il protagonista, i ministri, i consiglieri e le loro vicende sono inventati, e ogni somiglianza con persone reali, viventi o scomparse, è casuale. I partiti politici compaiono solo per descrivere il contesto: ciò che fanno nel gioco è prodotto dalla simulazione e non è un\'affermazione su partiti o persone reali. Il gioco non è affiliato, sponsorizzato né approvato da alcun partito, governo o istituzione. Valori come debito e crescita sono stilizzati e non sono dati ufficiali.'); }
function avvisoCreditiHtml(){
  const chi=CREDITI_AUTORE ? CREDITI_AUTORE : T('lo sviluppatore');
  const r=[
    T('Ideazione, testi e direzione: %N').replace('%N', chi),
    T('Programmazione: %N, con Claude Code (Anthropic)').replace('%N', chi),
    T('Illustrazioni e ritratti: realizzati con ChatGPT (OpenAI) e Gemini (Google), rielaborati dallo sviluppatore'),
    T('Voci ed effetti sonori: realizzati con ElevenLabs'),
    avvisoMusicaLyria() ? T('Musiche: realizzate con Eleven Music (ElevenLabs) e Gemini (Google)') : T('Musiche: realizzate con Eleven Music (ElevenLabs)'),
    T('Caratteri: Fraunces, IBM Plex Sans, IBM Plex Mono (SIL Open Font License 1.1)')
  ];
  return '<div class="av-crediti"><h3>'+T('Crediti')+'</h3>'+r.map(function(x){ return '<p>'+x+'</p>'; }).join('')
    +'<p class="av-fine">'+T('Gli eventi storici sono tratti da fonti pubbliche. I nomi di questi strumenti sono marchi dei rispettivi titolari, che non hanno approvato il gioco.')+'</p>'
    +'<p class="av-fine">© '+CREDITI_ANNO+' '+(CREDITI_AUTORE ? CREDITI_AUTORE : T('lo sviluppatore di Rostrum'))+'. '+T('Tutti i diritti riservati.')+'</p></div>';
}
function avvisoHtml(){
  const en=(typeof curLang==='function' && curLang()==='en');
  return '<div class="av-col"><span class="wm wm-scuro" aria-hidden="true"><span class="wm-w">Rostrum</span></span><h2 class="sr-only">Rostrum</h2>'
    +'<div class="av-lingua"><button type="button" class="'+(en?'':'on')+'" onclick="avvisoLingua(\'it\')">Italiano</button><button type="button" class="'+(en?'on':'')+'" onclick="avvisoLingua(\'en\')">English</button></div>'
    +'<h3>'+T('Contenuti generati con l\'IA')+'</h3><p>'+avvisoTestoAI()+'</p>'
    +'<h3>'+T('Opera di fantasia')+'</h3><p>'+avvisoTestoFinzione()+'</p>'
    +(AVVISO_CREDITI ? avvisoCreditiHtml() : '')
    +'<button type="button" class="av-ok" id="avviso-ok" onclick="chiudiAvviso()">'+T(AVVISO_CREDITI ? 'Chiudi' : 'Continua')+'</button></div>';
}
function avvisoDisegna(){
  let el=document.getElementById('avviso');
  if(!el){ el=document.createElement('div'); el.id='avviso'; el.setAttribute('role','dialog'); el.setAttribute('aria-modal','true'); document.body.appendChild(el); }
  el.setAttribute('aria-label', T(AVVISO_CREDITI ? 'Crediti e avvisi' : 'Avviso'));
  el.innerHTML=avvisoHtml();
  try{ document.getElementById('avviso-ok').focus({preventScroll:true}); }catch(e){}
}
function avvisoTasto(e){ if(e.key==='Escape' && AVVISO_CREDITI){ e.preventDefault(); chiudiAvviso(); } }   // the first-launch notice closes only with its button
function mostraAvviso(crediti){
  if(typeof document==='undefined' || !document.body || !document.createElement) return;
  AVVISO_APERTO=true; AVVISO_CREDITI=!!crediti;
  avvisoDisegna();
  try{ document.addEventListener('keydown', avvisoTasto, true); }catch(e){}
}
function mostraCrediti(){ if(typeof suona==='function'){ try{ suona('scorri'); }catch(e){} } mostraAvviso(true); }
function avvisoLingua(l){ try{ if(typeof setLang==='function') setLang(l); }catch(e){} if(AVVISO_APERTO) avvisoDisegna(); }
function chiudiAvviso(){
  if(!AVVISO_APERTO) return;
  if(!AVVISO_CREDITI){ try{ localStorage.setItem(AVVISO_CHIAVE, '1'); }catch(e){} }
  AVVISO_APERTO=false; AVVISO_CREDITI=false;
  try{ document.removeEventListener('keydown', avvisoTasto, true); }catch(e){}
  try{ const el=document.getElementById('avviso'); if(el) el.remove(); }catch(e){}
}
try{ if(typeof document!=='undefined' && document.body && document.createElement && !avvisoVisto()) mostraAvviso(false); }catch(e){}
