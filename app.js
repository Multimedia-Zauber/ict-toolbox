(() => {
'use strict';
const T=window.Toolbox, $=id=>document.getElementById(id);
const dictionary={
skip:['Zum Inhalt','Skip to content'],local:['Offline · lokal','Offline · local'],privacy:['Deine Eingaben und Dateien verlassen dieses Gerät nicht.','Your inputs and files stay on this device.'],
numbers:['Zahlensysteme','Number systems'],numbersDesc:['Ganzzahlen zwischen Binär, Oktal, Dezimal und Hexadezimal umrechnen.','Convert integers between binary, octal, decimal and hexadecimal.'],
ascii:['ASCII','ASCII'],asciiDesc:['Text in ASCII-Codes umwandeln und die vollständige 7-Bit-Tabelle durchsuchen.','Convert text to ASCII codes and search the complete 7-bit table.'],
size:['Bit & Byte','Bit & byte'],sizeDesc:['Speichermengen und Bits mit dezimalen SI- und binären IEC-Einheiten umrechnen.','Convert bits and storage sizes using decimal SI and binary IEC units.'],
network:['IPv4 Subnetze','IPv4 subnets'],networkDesc:['Netzwerkadresse, Maske, Hostbereich und Adressanzahl aus IPv4 und CIDR bestimmen.','Calculate network address, mask, host range and address count from IPv4 and CIDR.'],
base64:['Base64','Base64'],base64Desc:['UTF-8-Text lokal in Base64 oder Base64URL kodieren und dekodieren.','Encode and decode UTF-8 text locally using Base64 or Base64URL.'],
hash:['Prüfsummen','Checksums'],hashDesc:['SHA-Prüfsummen und CRC32 für Text oder Dateien berechnen und vergleichen.','Calculate and compare SHA digests and CRC32 for text or files.'],
input:['Eingabe','Input'],results:['Ergebnis','Result'],calculate:['Berechnen','Calculate'],convert:['Umwandeln','Convert'],example:['Beispiel','Example'],clear:['Leeren','Clear'],copy:['Kopieren','Copy'],copied:['Kopiert','Copied'],copyFail:['Kopieren nicht möglich – bitte Text markieren.','Unable to copy – select the text manually.'],
decimal:['Dezimal','Decimal'],binary:['Binär','Binary'],octal:['Oktal','Octal'],hex:['Hexadezimal','Hexadecimal'],integer:['Ungültige Ganzzahl für dieses Zahlensystem (max. 256 Ziffern).','Invalid integer for this base (max. 256 digits).'],base:['Ungültiges Zahlensystem.','Invalid number base.'],
sourceBase:['Eingabe-Zahlensystem','Input base'],value:['Wert','Value'],steps:['Rechenweg: Division mit Rest','Working: division with remainder'],target:['Zielbasis','Target base'],dividend:['Dividend','Dividend'],quotient:['Quotient','Quotient'],remainder:['Rest','Remainder'],readReverse:['Reste von unten nach oben lesen; bei negativen Zahlen Minuszeichen ergänzen.','Read remainders from bottom to top; add the minus sign for negative numbers.'],intHint:['Ganzzahlen mit optionalem Vorzeichen und passendem Präfix (0b, 0o, 0x).','Integers with optional sign and matching prefix (0b, 0o, 0x).'],
mode:['Modus','Mode'],asciiEncode:['Text → ASCII-Codes','Text → ASCII codes'],asciiDecode:['ASCII-Codes → Text','ASCII codes → text'],format:['Ausgabe-/Codeformat','Output / code format'],asciiHint:['ASCII umfasst Werte 0–127. Codes durch Leerzeichen, Komma oder Semikolon trennen.','ASCII covers values 0–127. Separate codes with spaces, commas or semicolons.'],asciiError:['Nur 7-Bit-ASCII (0–127) ist erlaubt. Für Unicode verwende Base64.','Only 7-bit ASCII (0–127) is supported. For Unicode, use Base64.'],asciiReference:['ASCII-Referenz (128 Zeichen)','ASCII reference (128 characters)'],filter:['Tabelle filtern','Filter table'],filterHint:['z. B. A, LF, 65, 0x41','e.g. A, LF, 65, 0x41'],char:['Zeichen','Character'],noRows:['Keine passenden Einträge.','No matching entries.'],
unit:['Einheit','Unit'],sizeHint:['1 Byte = 8 Bit. SI: 1 kB = 1’000 B. IEC: 1 KiB = 1’024 B. Resultate auf bis zu 18 Nachkommastellen gerundet.','1 byte = 8 bits. SI: 1 kB = 1,000 B. IEC: 1 KiB = 1,024 B. Results rounded to up to 18 decimal places.'],sizeError:['Nichtnegative Dezimalzahl (max. 30 Ganzzahl- und 18 Nachkommastellen) eingeben.','Enter a non-negative decimal (max. 30 integer and 18 fractional digits).'],
ipLabel:['IPv4-Adresse','IPv4 address'],prefixLabel:['CIDR-Präfix (0–32)','CIDR prefix (0–32)'],ip:['Ungültige IPv4-Adresse. Vier Oktette von 0 bis 255 eingeben.','Invalid IPv4 address. Enter four octets from 0 to 255.'],prefix:['CIDR-Präfix muss eine Ganzzahl von 0 bis 32 sein.','CIDR prefix must be an integer from 0 to 32.'],cidr:['Netzwerk / CIDR','Network / CIDR'],mask:['Subnetzmaske','Subnet mask'],wildcard:['Wildcard-Maske','Wildcard mask'],broadcast:['Broadcast','Broadcast'],first:['Erste nutzbare Adresse','First usable address'],last:['Letzte nutzbare Adresse','Last usable address'],total:['Adressen gesamt','Total addresses'],usable:['Nutzbare Adressen','Usable addresses'],noBroadcast:['Nicht anwendbar','Not applicable'],netHint:['/31: Punkt-zu-Punkt (zwei Endpunkte); /32: Einzeladresse. Bei anderen Netzen sind Netzwerk und Broadcast nicht als Hosts nutzbar.','/31: point-to-point (two endpoints); /32: single address. Other networks reserve network and broadcast addresses.'],bitLegend:['Netzanteil farbig · Hostanteil neutral','Network bits highlighted · host bits neutral'],
encode:['Kodieren','Encode'],decode:['Dekodieren','Decode'],b64Hint:['Standard-Base64 oder URL-sichere Variante (ohne Padding beim Kodieren). Base64 ist keine Verschlüsselung.','Standard Base64 or URL-safe variant (unpadded when encoding). Base64 is not encryption.'],base64Error:['Ungültige Base64-Eingabe. Format und Zeichen prüfen.','Invalid Base64 input. Check the format and characters.'],utf8:['Die dekodierten Bytes sind kein gültiger UTF-8-Text.','Decoded bytes are not valid UTF-8 text.'],
text:['Text','Text'],file:['Datei','File'],algorithm:['Algorithmus','Algorithm'],expected:['Erwartete Prüfsumme (optional)','Expected checksum (optional)'],hashHint:['SHA-256 oder SHA-512 für Integritätsprüfungen verwenden. SHA-1 und CRC32 nur für Altformate / Übertragungsfehler. Eine Prüfsumme allein beweist keine Authentizität.','Use SHA-256 or SHA-512 for integrity checks. SHA-1 and CRC32 only for legacy formats / transmission errors. A checksum alone does not prove authenticity.'],fileHint:['Dateigrösse maximal 100 MiB; Inhalt wird nur im Arbeitsspeicher verarbeitet.','File size up to 100 MiB; contents are processed in memory only.'],chooseFile:['Bitte eine Datei auswählen.','Select a file.'],hugeFile:['Datei zu gross (max. 100 MiB).','File too large (max. 100 MiB).'],crypto:['SHA benötigt einen sicheren Browser-Kontext (HTTPS, localhost oder unterstützte lokale Datei).','SHA requires a secure browser context (HTTPS, localhost or a supported local file).'],hashInvalid:['Erwartete Prüfsumme muss dieselbe Länge und gültige Hex-Zeichen besitzen.','Expected checksum must have the same length and valid hex digits.'],match:['✓ Prüfsummen stimmen überein.','✓ Checksums match.'],mismatch:['✗ Prüfsummen stimmen nicht überein.','✗ Checksums do not match.'],working:['Wird berechnet …','Calculating …'],hashFail:['Datei oder Prüfsumme konnte nicht verarbeitet werden.','Unable to process file or checksum.'],empty:['Noch kein Ergebnis.','No result yet.'],edited:['Eingabe geändert. Erneut berechnen.','Input changed. Calculate again.'],light:['☀ Hell','☀ Light'],dark:['☾ Dunkel','☾ Dark']
};
let lang='de',theme='dark',active='numbers';
try{lang=localStorage.getItem('ict-language')==='en'?'en':'de';theme=localStorage.getItem('ict-theme')||'dark';}catch{}
if(!['light','dark'].includes(theme)) theme='dark';
const t=k=>dictionary[k]?.[lang==='en'?1:0]||k;
const tools=[['numbers','01'],['ascii','Aa'],['size','B'],['network','IP'],['base64','64'],['hash','#']];
const html=(key,tag='span')=>'<'+tag+' data-i18n="'+key+'">'+t(key)+'</'+tag+'>';
const label=(id,key)=>'<label for="'+id+'" data-i18n="'+key+'">'+t(key)+'</label>';
const field=(id,key,input)=>'<div class="field">'+label(id,key)+input+'</div>';
const opt=(value,key)=>'<option value="'+value+'" data-i18n="'+key+'">'+t(key)+'</option>';
const bases=(id,selected)=>'<select id="'+id+'">'+[[2,'binary'],[8,'octal'],[10,'decimal'],[16,'hex']].map(([v,k])=>opt(v,k)).join('')+'</select>';
const select=(id,opts)=>'<select id="'+id+'">'+opts.map(([v,k])=>opt(v,k)).join('')+'</select>';
const actions=(key='calculate')=>'<div class="actions"><button class="primary" type="submit" data-i18n="'+key+'">'+t(key)+'</button><button type="button" class="secondary example" data-i18n="example">'+t('example')+'</button><button type="button" class="secondary clear" data-i18n="clear">'+t('clear')+'</button></div><p class="error" role="alert"></p>';
const resultPanel=(id,content='')=>'<div class="panel">'+html('results','h2')+'<div id="'+id+'" class="results" aria-live="polite"></div>'+content+'</div>';
const textPanel=id=>'<div class="panel">'+html('results','h2')+'<pre class="output-text" aria-live="polite" id="'+id+'"></pre><div class="actions" style="margin-top:12px"><button type="button" data-copy="'+id+'" data-i18n="copy">'+t('copy')+'</button></div></div>';
const form=(key,content)=>'<form class="panel stack" id="'+key+'-form" novalidate>'+html('input','h2')+content+'</form>';
const table=(id,columns)=>'<div class="table-scroll"><table><thead><tr>'+columns.map(k=>'<th scope="col" data-i18n="'+k+'">'+t(k)+'</th>').join('')+'</tr></thead><tbody id="'+id+'"></tbody></table></div>';
const sections={
numbers:'<div class="grid">'+form('numbers',field('num-base','sourceBase',bases('num-base'))+field('num-value','value','<input id="num-value" autocomplete="off" spellcheck="false" value="42" maxlength="260">')+html('intHint','p').replace('<p','<p class="hint"')+actions('convert'))+resultPanel('num-result')+'<div class="panel wide"><div class="pair">'+html('steps','h2')+field('num-target','target',bases('num-target'))+'</div><p class="hint">'+html('readReverse')+'</p>'+table('num-steps',['dividend','quotient','remainder'])+'</div></div>',
ascii:'<div class="grid">'+form('ascii',field('ascii-mode','mode',select('ascii-mode',[['encode','asciiEncode'],['decode','asciiDecode']]))+field('ascii-base','format',bases('ascii-base'))+field('ascii-text','input','<textarea id="ascii-text" spellcheck="false" maxlength="100000">Hello ICT</textarea>')+'<p class="hint">'+html('asciiHint')+'</p>'+actions('convert'))+textPanel('ascii-result')+'<div class="panel wide">'+html('asciiReference','h2')+field('ascii-filter','filter','<input id="ascii-filter" data-placeholder="filterHint" autocomplete="off">')+'<div style="height:12px"></div>'+table('ascii-table',['decimal','hex','binary','char'])+'</div></div>',
size:'<div class="grid">'+form('size',field('size-value','value','<input id="size-value" inputmode="decimal" value="1" maxlength="49">')+field('size-unit','unit','<select id="size-unit">'+Object.keys(T.units).map(u=>'<option>'+u+'</option>').join('')+'</select>')+'<p class="hint">'+html('sizeHint')+'</p>'+actions())+resultPanel('size-result')+'</div>',
network:'<div class="grid">'+form('network',field('net-ip','ipLabel','<input id="net-ip" inputmode="decimal" value="192.168.1.42" autocomplete="off">')+field('net-prefix','prefixLabel','<input id="net-prefix" inputmode="numeric" value="24" maxlength="2">')+'<p class="hint">'+html('netHint')+'</p>'+actions())+resultPanel('net-result','<div class="bits" id="net-bits" aria-label="IPv4 binary representation"></div><p class="hint">'+html('bitLegend')+'</p>')+'</div>',
base64:'<div class="grid">'+form('base64',field('b64-mode','mode',select('b64-mode',[['encode','encode'],['decode','decode']]))+field('b64-format','format','<select id="b64-format"><option>Base64</option><option>Base64URL</option></select>')+field('b64-text','input','<textarea id="b64-text" spellcheck="false" maxlength="1000000">Grüezi ICT</textarea>')+'<p class="hint">'+html('b64Hint')+'</p>'+actions('convert'))+textPanel('b64-result')+'</div>',
hash:'<div class="grid">'+form('hash',field('hash-mode','mode',select('hash-mode',[['text','text'],['file','file']]))+field('hash-algo','algorithm','<select id="hash-algo"><option>SHA-256</option><option>SHA-512</option><option>SHA-384</option><option>SHA-1</option><option>CRC32</option></select>')+'<div id="hash-text-wrap">'+field('hash-text','text','<textarea id="hash-text" spellcheck="false" maxlength="1000000">hello</textarea>')+'</div><div id="hash-file-wrap" hidden>'+field('hash-file','file','<input type="file" id="hash-file">')+'<p class="hint">'+html('fileHint')+'</p></div>'+field('hash-expected','expected','<input id="hash-expected" spellcheck="false" autocomplete="off" maxlength="128">')+'<p class="hint">'+html('hashHint')+'</p>'+actions())+resultPanel('hash-result','<p id="hash-match" role="status"></p>')+'</div>'
};
for(const [key,icon] of tools){
 const button=document.createElement('button');button.type='button';button.className='nav-btn';button.dataset.tool=key;button.innerHTML='<span class="nav-icon" aria-hidden="true">'+icon+'</span>'+html(key);button.addEventListener('click',()=>activate(key));$('navigation').append(button);
 const section=document.createElement('section');section.id='section-'+key;section.hidden=true;section.innerHTML=sections[key];$('tool').append(section);
}
$('num-base').value='10';$('num-target').value='2';$('ascii-base').value='10';$('size-unit').value='MiB';
function translate(){
 document.documentElement.lang=lang;document.documentElement.dataset.theme=theme; $('lang').value=lang;
 document.querySelectorAll('[data-i18n]').forEach(e=>e.textContent=t(e.dataset.i18n));
 document.querySelectorAll('[data-placeholder]').forEach(e=>e.placeholder=t(e.dataset.placeholder));
 $('theme').textContent=t(theme==='dark'?'light':'dark');
 $('navigation').setAttribute('aria-label',lang==='de'?'Werkzeuge':'Tools');
 updateHeading();
}
function updateHeading(){
 $('heading').textContent=t(active);$('description').textContent=t(active+'Desc');$('hero-icon').textContent=tools.find(x=>x[0]===active)[1];$('breadcrumb').textContent='ICT Toolbox / '+t(active);
}
function activate(key){
 active=key;document.querySelectorAll('[data-tool]').forEach(e=>e.dataset.tool===key?e.setAttribute('aria-current','page'):e.removeAttribute('aria-current'));
 tools.forEach(([k])=>$('section-'+k).hidden=k!==key);updateHeading();
}
function message(key,err){const e=$ (key+'-form').querySelector('.error');e.textContent=err?t(err):'';}
function row(container,key,value,highlight=false){
 const r=document.createElement('div');r.className='result'+(highlight?' highlight':'');
 const label=document.createElement('span');label.textContent=t(key);
 const code=document.createElement('code');code.textContent=String(value);
 const button=document.createElement('button');button.type='button';button.textContent=t('copy');button.addEventListener('click',()=>copyText(code.textContent));button.setAttribute('aria-label',t('copy')+' '+label.textContent);
 r.append(label,code,button);container.append(r);
}
function tableRows(id,rows){
 $(id).replaceChildren(...rows.map(values=>{const tr=document.createElement('tr');for(const v of values){const td=document.createElement('td');td.textContent=v;tr.append(td);}return tr;}));
}
let toastTimer;
function notify(key){$('toast').textContent=t(key);$('toast').classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>$('toast').classList.remove('show'),2400);}
async function copyText(text){
 try{await navigator.clipboard.writeText(text);notify('copied');}
 catch{const ta=document.createElement('textarea');ta.value=text;ta.style.position='fixed';ta.style.opacity='0';document.body.append(ta);ta.select();try{notify(document.execCommand('copy')?'copied':'copyFail');}catch{notify('copyFail');}finally{ta.remove();}}
}
document.querySelectorAll('[data-copy]').forEach(b=>b.addEventListener('click',()=>copyText($(b.dataset.copy).textContent)));
const v=id=>$(id).value, base=id=>Number(v(id));
function clearResults(key){
 const map={numbers:'num-result',ascii:'ascii-result',size:'size-result',network:'net-result',base64:'b64-result',hash:'hash-result'};
 $(map[key]).replaceChildren();
 if(key==='numbers') $('num-steps').replaceChildren();
 if(key==='network') $('net-bits').replaceChildren();
 if(key==='hash') $('hash-match').replaceChildren();
}
const errors={ascii:'asciiError',base64:'base64Error',size:'sizeError',expected:'hashInvalid'};
const calculate={
 numbers(){
  const output=T.convert(v('num-value'),base('num-base'));
  for(const [b,k] of [[2,'binary'],[10,'decimal'],[8,'octal'],[16,'hex']])row($('num-result'),k,output[b],b===base('num-base'));
  tableRows('num-steps',T.divisionSteps(v('num-value'),base('num-base'),base('num-target')).map(s=>[s.n,s.quotient,s.remainder]));
 },
 ascii(){$('ascii-result').textContent=v('ascii-mode')==='encode'?T.asciiEncode(v('ascii-text'),base('ascii-base')):T.asciiDecode(v('ascii-text'),base('ascii-base'));},
 size(){for(const [u,result] of Object.entries(T.size(v('size-value'),v('size-unit'))))row($('size-result'),u,result+' '+u,u===v('size-unit'));},
 network(){
  const n=T.subnet(v('net-ip'),v('net-prefix'));
  for(const k of ['cidr','mask','wildcard','broadcast','first','last','total','usable'])row($('net-result'),k,n[k]??t('noBroadcast'),k==='cidr');
  for(let i=0;i<32;i++){const b=document.createElement('span');b.textContent=n.bits[i];b.className='bit'+(i<n.prefix?' network':'')+(i&&i%8===0?' octet':'');$('net-bits').append(b);}
 },
 base64(){$('b64-result').textContent=v('b64-mode')==='encode'?T.base64Encode(v('b64-text'),v('b64-format')==='Base64URL'):T.base64Decode(v('b64-text'),v('b64-format')==='Base64URL');}
};
let hashRun=0,hashActual='';
async function hash(){
 const run=++hashRun;hashActual='';clearResults('hash');message('hash');
 const b=$('hash-form').querySelector('[type=submit]');b.disabled=true;b.textContent=t('working');
 try{
  const algorithm=v('hash-algo');let bytes;
  if(v('hash-mode')==='file'){const f=$('hash-file').files[0];if(!f)throw Error('chooseFile');if(f.size>100*1024*1024)throw Error('hugeFile');bytes=new Uint8Array(await f.arrayBuffer());}
  else bytes=T.utf8(v('hash-text'));
  const result=await T.checksum(bytes,algorithm);
  if(run!==hashRun)return;
  hashActual=result;row($('hash-result'),algorithm,result,true);compare();
 }catch(e){if(run===hashRun) message('hash',errors[e.message]|| (dictionary[e.message]?e.message:'hashFail'));}
 finally{if(run===hashRun){b.disabled=false;b.textContent=t('calculate');}}
}
function compare(){
 const match=$('hash-match');match.textContent='';match.className='';if(!hashActual||!v('hash-expected').trim())return;
 try{const same=T.compareHash(hashActual,v('hash-expected'));match.textContent=t(same?'match':'mismatch');match.className=same?'match':'mismatch';}
 catch{match.textContent=t('hashInvalid');match.className='mismatch';}
}
function updateHashMode(){const file=v('hash-mode')==='file';$('hash-file-wrap').hidden=!file;$('hash-text-wrap').hidden=file;}
function run(key){
 if(key==='hash'){hash();return;}
 clearResults(key);message(key);
 try{calculate[key]();}catch(e){message(key,errors[e.message]||e.message);}
}
function invalidate(key){
 if(key==='hash'){hashRun++;hashActual='';const b=$('hash-form').querySelector('[type=submit]');b.disabled=false;b.textContent=t('calculate');updateHashMode();}
 clearResults(key);message(key,'edited');
}
const examples={numbers:{'num-base':'10','num-value':'42','num-target':'2'},ascii:{'ascii-mode':'encode','ascii-base':'10','ascii-text':'Hello ICT'},size:{'size-value':'1','size-unit':'MiB'},network:{'net-ip':'192.168.1.42','net-prefix':'24'},base64:{'b64-mode':'encode','b64-format':'Base64','b64-text':'Grüezi ICT'},hash:{'hash-mode':'text','hash-algo':'SHA-256','hash-text':'hello','hash-expected':''}};
const clearInputs={numbers:['num-value'],ascii:['ascii-text'],size:['size-value'],network:['net-ip','net-prefix'],base64:['b64-text'],hash:['hash-text','hash-file','hash-expected']};
for(const [key] of tools){
 const form=$(key+'-form');form.addEventListener('submit',e=>{e.preventDefault();run(key);});
 form.addEventListener('input',e=>{if(e.target.id==='hash-expected'){compare();return;}invalidate(key);});
 form.querySelector('.example').addEventListener('click',()=>{for(const [id,value] of Object.entries(examples[key])) $(id).value=value;if(key==='hash'){$('hash-file').value='';updateHashMode();}run(key);});
 form.querySelector('.clear').addEventListener('click',()=>{for(const id of clearInputs[key]) $(id).value='';invalidate(key);message(key);});
}
$('num-target').addEventListener('change',()=>run('numbers'));
function filterAscii(){
 const q=v('ascii-filter').trim().toLowerCase();
 const data=T.asciiTable().filter(r=>!q||[String(r.dec),r.hex,'0x'+r.hex,r.bin,r.char].some(s=>s.toLowerCase().includes(q)));
 tableRows('ascii-table',data.map(r=>[r.dec,r.hex,r.bin,r.char]));
 if(!data.length)tableRows('ascii-table',[[t('noRows'),'','','']]);
}
$('ascii-filter').addEventListener('input',filterAscii);
$('lang').addEventListener('change',()=>{lang=v('lang');try{localStorage.setItem('ict-language',lang);}catch{}translate();filterAscii();for(const [k] of tools){if(k!=='hash')run(k);else if(hashActual){clearResults('hash');row($('hash-result'),v('hash-algo'),hashActual,true);compare();}else message('hash');}});
$('theme').addEventListener('click',()=>{theme=theme==='dark'?'light':'dark';try{localStorage.setItem('ict-theme',theme);}catch{}document.documentElement.dataset.theme=theme;$('theme').textContent=t(theme==='dark'?'light':'dark');});
translate();activate('numbers');filterAscii();for(const [key] of tools)if(key!=='hash')run(key);updateHashMode();
})();
