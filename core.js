/* ICT Toolbox — dependency-free calculation engine */
(function (root, factory) {
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.Toolbox = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';
  const fail = code => { throw new Error(code); };
  const bases = [2, 8, 10, 16];
  function number(value, base) {
    if (!bases.includes(base)) fail('base');
    let s = String(value).trim(), sign = 1n;
    if (/^[+-]/.test(s)) { if (s[0] === '-') sign = -1n; s = s.slice(1); }
    const prefix = {2:'0b',8:'0o',16:'0x'}[base];
    if (prefix && s.toLowerCase().startsWith(prefix)) s = s.slice(2);
    if (!s || s.length > 256) fail('integer');
    const chars = {2:/^[01]+$/,8:/^[0-7]+$/,10:/^\d+$/,16:/^[0-9a-f]+$/i};
    if (!chars[base].test(s)) fail('integer');
    let n = 0n;
    for (const c of s) n = n * BigInt(base) + BigInt(parseInt(c, 16));
    return n * sign;
  }
  function convert(value, base) {
    const n = number(value, base);
    return Object.fromEntries(bases.map(b => [b, n.toString(b).toUpperCase()]));
  }
  function divisionSteps(value, base, target) {
    if (!bases.includes(target)) fail('base');
    const num = number(value, base);
    let n = num < 0n ? -num : num;
    const steps = [];
    do {
      const quotient = n / BigInt(target), remainder = n % BigInt(target);
      steps.push({n:n.toString(), quotient:quotient.toString(), remainder:remainder.toString(target).toUpperCase()});
      n = quotient;
    } while(n);
    return steps;
  }
  const controls = 'NUL SOH STX ETX EOT ENQ ACK BEL BS HT LF VT FF CR SO SI DLE DC1 DC2 DC3 DC4 NAK SYN ETB CAN EM SUB ESC FS GS RS US'.split(' ');
  function asciiTable() {
    return Array.from({length:128}, (_,i) => ({dec:i,hex:i.toString(16).toUpperCase().padStart(2,'0'),bin:i.toString(2).padStart(8,'0'),char:i<32?controls[i]:i===32?'SP':i===127?'DEL':String.fromCharCode(i)}));
  }
  function asciiEncode(text, base=10) {
    if (!bases.includes(base)) fail('base');
    return Array.from(String(text), c => {
      const n = c.codePointAt(0);
      if (n>127) fail('ascii');
      return n.toString(base).toUpperCase().padStart(base===2?8:base===16?2:base===8?3:1,'0');
    }).join(' ');
  }
  function asciiDecode(text, base=10) {
    if (!bases.includes(base)) fail('base');
    const s = String(text).trim();
    if (!s) return '';
    return s.split(/[\s,;]+/).map(x => {
      const n = number(x,base);
      if(n<0n||n>127n) fail('ascii');
      return String.fromCharCode(Number(n));
    }).join('');
  }
  const units = Object.freeze({bit:1,B:8,kB:8000,MB:8000000,GB:8000000000,TB:8000000000000,KiB:8192,MiB:8388608,GiB:8589934592,TiB:8796093022208});
  function size(value, from) {
    const s = String(value).trim().replace(',','.');
    if (!/^\d{1,30}(?:\.\d{1,18})?$/.test(s) || !Object.hasOwn(units,from)) fail('size');
    const [whole,frac=''] = s.split('.');
    const numerator = BigInt(whole+frac)*BigInt(units[from]), denominator = 10n**BigInt(frac.length);
    return Object.fromEntries(Object.entries(units).map(([u,m]) => {
      const d=denominator*BigInt(m);
      const integer=numerator/d, rem=numerator%d;
      if(!rem) return [u,integer.toString()];
      // 18 decimal places, round half up; preserve tiny non-zero values as a bound.
      const scale=10n**18n, rounded=(rem*scale+d/2n)/d;
      if(rounded===scale) return [u,(integer+1n).toString()];
      if(rounded===0n && integer===0n) return [u,'< 0.000000000000000001'];
      const tail=rounded.toString().padStart(18,'0').replace(/0+$/,'');
      return [u,integer.toString()+(tail?'.'+tail:'')];
    }));
  }
  function ipv4(s) {
    const p = String(s).trim().split('.');
    if(p.length!==4||p.some(v=>!/^\d{1,3}$/.test(v)||Number(v)>255)) fail('ip');
    return p.reduce((n,v)=>n*256+Number(v),0)>>>0;
  }
  function ipText(n) { return [24,16,8,0].map(s=>(n>>>s)&255).join('.'); }
  function subnet(address, prefix) {
    if(!/^\d{1,2}$/.test(String(prefix).trim())||Number(prefix)>32) fail('prefix');
    const ip=ipv4(address), p=Number(prefix), mask=p===0?0:(0xFFFFFFFF<<(32-p))>>>0;
    const network=(ip&mask)>>>0, last=(network|~mask)>>>0, total=2**(32-p);
    return {cidr:ipText(network)+'/'+p, mask:ipText(mask), wildcard:ipText(~mask>>>0),
      first:ipText(p<31?network+1:network), last:ipText(p<31?last-1:last),
      broadcast:p<31?ipText(last):null, total, usable:p<31?total-2:total,
      bits:ip.toString(2).padStart(32,'0'),prefix:p};
  }
  const utf8 = s=>new TextEncoder().encode(String(s));
  function base64Encode(text, url=false) {
    const bytes=utf8(text);
    let raw='';
    for(let i=0;i<bytes.length;i+=8192) raw+=String.fromCharCode(...bytes.subarray(i,i+8192));
    const result=btoa(raw);
    return url?result.replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,''):result;
  }
  function base64Decode(text, url=false) {
    let s=String(text).replace(/\s/g,'');
    if(url) {
      if(!/^[A-Za-z0-9_-]*={0,2}$/.test(s)) fail('base64');
      s=s.replace(/-/g,'+').replace(/_/g,'/');
    }
    if(!/^[A-Za-z0-9+/]*={0,2}$/.test(s)) fail('base64');
    if(s.length%4===1 || (s.includes('=') && s.length%4!==0)) fail('base64');
    s=s.padEnd(Math.ceil(s.length/4)*4,'=');
    let raw;
    try { raw=atob(s); if(btoa(raw)!==s) fail('base64'); }
    catch { fail('base64'); }
    try { return new TextDecoder('utf-8',{fatal:true,ignoreBOM:true}).decode(Uint8Array.from(raw,c=>c.charCodeAt(0))); }
    catch { fail('utf8'); }
  }
  const crcTable=Uint32Array.from({length:256},(_,i)=>{
    for(let j=0;j<8;j++) i=(i&1)?(0xEDB88320^(i>>>1)):(i>>>1);
    return i>>>0;
  });
  function crc32(bytes) {
    let c=0xFFFFFFFF;
    for(const b of bytes) c=crcTable[(c^b)&255]^(c>>>8);
    return ((c^0xFFFFFFFF)>>>0).toString(16).padStart(8,'0');
  }
  async function checksum(bytes,algorithm) {
    if(algorithm==='CRC32') return crc32(bytes);
    if(!['SHA-1','SHA-256','SHA-384','SHA-512'].includes(algorithm)) fail('algorithm');
    if(!globalThis.crypto?.subtle) fail('crypto');
    const hash=await globalThis.crypto.subtle.digest(algorithm,bytes);
    return Array.from(new Uint8Array(hash),b=>b.toString(16).padStart(2,'0')).join('');
  }
  function compareHash(actual, expected) {
    const e=String(expected).trim().toLowerCase();
    if(!/^[a-f0-9]+$/.test(e)||e.length!==actual.length) fail('expected');
    return actual.toLowerCase()===e;
  }
  return {number,convert,divisionSteps,asciiTable,asciiEncode,asciiDecode,units,size,ipv4,subnet,utf8,base64Encode,base64Decode,crc32,checksum,compareHash};
});
