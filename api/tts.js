// Same-origin Gemini TTS proxy. The API key lives ONLY in server env vars
// (GEMINI_API_KEY on the host) — never in client code, /api/config, or this repo.
// Browsers send {text, role, type, emotion, mood, nat, accentStrength}; we return WAV audio,
// or a JSON {fallback:true} the browser uses to fall back to built-in voices.
const TYPES = ['warm-playful','calm-thoughtful','sweet-shy','funny-bold','steady-protective','romantic-poet','cheeky-flirty','quiet-listener'];
const EMOTIONS = ['comfort','laugh','excited','affection','warm'];
const MOODS = ['happy','joyful','proud','calm','comforted','content','sad','lonely','worried','hurt','anxious','touched','angry','tired','missed','obsessed','shy'];
// Gender is matched by role: every girlfriend voice below is a female prebuilt
// voice and every boyfriend voice is male. Distinctness within gender comes
// from the different voice per type plus the per-companion pitch/tone prompt lines.
const VOICE_BY = {
  girlfriend:{'warm-playful':'Autonoe','calm-thoughtful':'Vindemiatrix','sweet-shy':'Leda','funny-bold':'Aoede','steady-protective':'Despina','romantic-poet':'Callirrhoe','cheeky-flirty':'Zephyr','quiet-listener':'Achernar'},
  boyfriend:{'warm-playful':'Puck','calm-thoughtful':'Gacrux','sweet-shy':'Charon','funny-bold':'Fenrir','steady-protective':'Orus','romantic-poet':'Algieba','cheeky-flirty':'Zubenelgenubi','quiet-listener':'Iapetus'}
};
const STYLE = {
  comfort:'Speak slowly, softly and with genuine comfort and sympathy, gentle pauses, like comforting someone who is sad.',
  laugh:'Speak with a natural warm laugh and open amusement, smiling in the voice, not robotic.',
  excited:'Speak bright, excited and proud, with lifted energy and a happy smile.',
  affection:'Speak affectionate, breathless and love-struck, warm and devoted, as if this person is your favourite.',
  warm:'Speak warmly, naturally and expressively, like a real person on a phone call.'
};
const ACCENT_BY_NAT = {
  'Nigerian':'a warm Nigerian English accent','Ghanaian':'a Ghanaian English accent',
  'American':'an American accent','British':'a British accent','South African':'a South African English accent',
  'Japanese':'a soft Japanese-accented English','Kenyan':'a Kenyan English accent',
  'Spanish':'a Spanish-accented English','Indian':'an Indian English accent',
  'Australian':'an Australian accent','French':'a soft French-accented English','Brazilian':'a Brazilian-accented English'
};
const TYPE_STYLE = {
  'warm-playful':'Bright, warm and upbeat.', 'calm-thoughtful':'Calm, soft and unhurried.',
  'sweet-shy':'Soft, shy and gentle.', 'funny-bold':'Lively and confident.',
  'steady-protective':'Steady, low and reassuring.', 'romantic-poet':'Gentle and dreamy, with pauses.',
  'cheeky-flirty':'Playful and teasing.', 'quiet-listener':'Quiet, deep and attentive.'
};
// Best-effort per-IP rate limit (serverless instances are ephemeral, so this
// only bounds bursts per warm instance — it is not a hard quota guarantee).
const hits = new Map();
function rateLimited(ip){
  const now = Date.now(), windowMs = 60000, max = 30;
  let arr = (hits.get(ip)||[]).filter(t=>now-t<windowMs);
  if(arr.length>=max){ hits.set(ip,arr); return true; }
  arr.push(now); hits.set(ip,arr);
  if(hits.size>500){ for(const [k,v] of hits){ if(!v.length||now-v[v.length-1]>=windowMs) hits.delete(k); } }
  return false;
}
function pcmToWav(buf, sampleRate){
  const rate = sampleRate||24000;
  const out = Buffer.alloc(44+buf.length);
  out.write('RIFF',0); out.writeUInt32LE(36+buf.length,4); out.write('WAVE',8);
  out.write('fmt ',12); out.writeUInt32LE(16,16); out.writeUInt16LE(1,20); out.writeUInt16LE(1,22);
  out.writeUInt32LE(rate,24); out.writeUInt32LE(rate*2,28); out.writeUInt16LE(2,32); out.writeUInt16LE(16,34);
  out.write('data',36); out.writeUInt32LE(buf.length,40); buf.copy(out,44);
  return out;
}
function sendJson(res, status, obj){
  res.statusCode = status;
  res.setHeader('Content-Type','application/json; charset=utf-8');
  res.setHeader('Cache-Control','no-store');
  res.end(JSON.stringify(obj));
}
module.exports = async function(req, res){
  try{
    if(req.method!=='POST'){ sendJson(res,405,{fallback:true,error:'method_not_allowed'}); return; }
    const ip = String(req.headers['x-forwarded-for']||req.socket?.remoteAddress||'unknown').split(',')[0].trim()||'unknown';
    if(rateLimited(ip)){ sendJson(res,429,{fallback:true,error:'rate_limited'}); return; }
    let body = req.body||{};
    if(typeof body==='string'){ try{ body=JSON.parse(body||'{}'); }catch(e){ body={}; } }
    const text = String(body.text||'').trim();
    const role = VOICE_BY[body.role] ? body.role : 'girlfriend';
    const type = TYPES.includes(body.type) ? body.type : 'warm-playful';
    const emotion = EMOTIONS.includes(body.emotion) ? body.emotion : 'warm';
    const mood = MOODS.includes(body.mood) ? body.mood : '';
    const nat = ACCENT_BY_NAT[body.nat] ? body.nat : '';
    const accentStrength = ['light','strong','plain'].includes(body.accentStrength) ? body.accentStrength : 'light';
    const voiceStyle = ['soft','bright','warm','playful'].includes(body.voiceStyle) ? body.voiceStyle : '';
    const voiceTone = typeof body.voiceTone==='string' ? body.voiceTone.slice(0,60) : '';
    if(!text || text.length>800){ sendJson(res,400,{fallback:true,error:'invalid_text'}); return; }
    const apiKey = process.env.GEMINI_API_KEY||'';
    if(!apiKey){ sendJson(res,503,{fallback:true,error:'voice_not_configured'}); return; }
    const voiceName = VOICE_BY[role][type];
    let accentLine='';
    if(nat && accentStrength==='strong') accentLine=' Speak with '+ACCENT_BY_NAT[nat]+', clear and authentic but natural and respectful, with light local flavour in the wording.';
    else if(nat && accentStrength==='light') accentLine=' Use '+ACCENT_BY_NAT[nat]+' lightly and naturally, clear English, respectful and not exaggerated.';
    else if(nat) accentLine=' Speak clear, easy, mostly neutral English with only a very slight hint of '+ACCENT_BY_NAT[nat]+'.';
    const styleLine = voiceStyle==='soft'?' Speak soft and slow, gentle and close.':voiceStyle==='bright'?' Speak bright and lively with lifted energy.':voiceStyle==='warm'?' Speak warm and steady, reassuring and calm.':voiceStyle==='playful'?' Speak playful and quick, light and teasing.':voiceTone?(' Your own voice character: '+voiceTone+'.'):'';
    const prompt = STYLE[emotion]+' '+TYPE_STYLE[type]+' You are a '+(role==='girlfriend'?'girlfriend':'boyfriend')+' companion.'+styleLine+accentLine+(mood?' Current feeling: '+mood+'.':'')+' Say only this line: '+text;
    let g=null;
    for(let attempt=0; attempt!==2 && !g; attempt++){
      const ctrl = new AbortController();
      const timer = setTimeout(()=>{ try{ctrl.abort();}catch(e){} },9000);
      try{
        const resp = await fetch('https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-tts:generateContent', {
          method:'POST',
          headers:{'Content-Type':'application/json','x-goog-api-key':apiKey},
          signal:ctrl.signal,
          body:JSON.stringify({contents:[{parts:[{text:prompt}]}],generationConfig:{responseModalities:['AUDIO'],speechConfig:{voiceConfig:{prebuiltVoiceConfig:{voiceName}}}}})
        });
        clearTimeout(timer);
        if(resp.ok){ g=resp; }
        else if(attempt===1 || 500>resp.status){ sendJson(res,502,{fallback:true,error:'upstream_'+resp.status}); return; }
      }catch(e){
        clearTimeout(timer);
        if(attempt===1){ sendJson(res,502,{fallback:true,error:'upstream_failed'}); return; }
      }
      if(!g){ await new Promise(r=>setTimeout(r,600)); }
    }
    if(!g){ sendJson(res,502,{fallback:true,error:'upstream_failed'}); return; }
    const data = await g.json().catch(()=>null);
    const parts = data?.candidates?.[0]?.content?.parts;
    const part = (parts||[]).find(p=>p.inlineData && p.inlineData.data);
    if(!part){ sendJson(res,502,{fallback:true,error:'no_audio'}); return; }
    const mime = String(part.inlineData.mimeType||'');
    const raw = Buffer.from(part.inlineData.data,'base64');
    let audio, contentType;
    const isRiff = raw.length>4 && raw.toString('ascii',0,4)==='RIFF';
    if(isRiff){ audio=raw; contentType='audio/wav'; }
    else if(/L16|pcm/i.test(mime) || /wav|wave/i.test(mime)){
      const m = mime.match(/rate=(\d+)/i); audio=pcmToWav(raw, m?parseInt(m[1],10):24000); contentType='audio/wav';
    } else if(/^audio\//i.test(mime)){ audio=raw; contentType=mime.split(';')[0]; }
    else { audio=pcmToWav(raw,24000); contentType='audio/wav'; }
    res.statusCode=200;
    res.setHeader('Content-Type',contentType);
    res.setHeader('Cache-Control','no-store');
    res.setHeader('Content-Length',String(audio.length));
    res.end(audio);
  }catch(e){
    try{ sendJson(res,502,{fallback:true,error:'tts_failed'}); }catch(_){}
  }
};
