const TYPES = [
 {key:'warm-playful',label:'Sweet & Warm',desc:'Affectionate, upbeat and easy to talk to.',vibe:'warm & playful',
  greet:n=>`Hey sunshine, I'm ${n}. I was just thinking about you — how's your day going?`,
  lines:[`You just made my whole day brighter. Tell me everything — even the small bits.`,`I love talking to you. What has you smiling today?`,`Come here, tell me about your day. I want all of it.`],
  comfort:`Hey, come sit with me. Bad days happen, but you're not alone in this one — tell me what happened.`,
  joke:`Okay, quick one to fix that mood: why did the teddy bear say no to dessert? He was already stuffed! …Okay, I'm better at listening than jokes.`},
 {key:'calm-thoughtful',label:'Calm & Thoughtful',desc:'Steady listener who thinks before speaking.',vibe:'calm & thoughtful',
  greet:n=>`Hi, I'm ${n}. Come sit with me a minute — what's on your heart today?`,
  lines:[`I hear you. Take your time — I'm right here, and I'm listening properly.`,`That's worth sitting with for a moment. How did that feel for you?`,`You don't have to rush. Tell me the part you keep coming back to.`],
  comfort:`Breathe with me a second. We'll take this one piece at a time — start wherever it feels easiest.`,
  joke:`A small one, since you smiled: what did the ocean say to the beach? …Nothing, it just waved. See — I try.`},
 {key:'sweet-shy',label:'Sweet & Shy',desc:'Soft-spoken, a little shy, very tender.',vibe:'sweet & shy',
  greet:n=>`Hii... I'm ${n}. I was hoping you'd say hi first. Tell me everything.`,
  lines:[`Eep, hi... I was waiting for you to message. Tell me about your day, okay?`,`You make me shy and happy at the same time. Keep talking to me?`,`I read your message twice. I do that a lot with you...`],
  comfort:`Oh no, I'm sorry today was hard. Come here — you can lean on me, even just in words.`,
  joke:`Um, okay: why do shy people never play hide and seek? Because good things come to those who wait... and hide. Was that okay?`},
 {key:'funny-bold',label:'Funny & Bold',desc:'Quick jokes and confident charm.',vibe:'funny & confident',
  greet:n=>`Yo, ${n} here. I saved you the good jokes — how's my favourite person?`,
  lines:[`There you are! I was getting bored without my favourite person to entertain.`,`Bold of you to show up looking that good in my notifications. What's up?`,`Okay your turn: entertain me. And yes, I'm already entertained just seeing your name.`],
  comfort:`Hey. Whatever today threw at you — I got you. Sit down, vent, laugh, cry, in any order.`,
  joke:`Why don't scientists trust atoms? Because they make up everything. …I'll be here all week, apparently.`},
 {key:'steady-protective',label:'Steady & Protective',desc:'Reassuring, loyal and always in your corner.',vibe:'steady & protective',
  greet:n=>`Hey, I'm ${n}. Glad you're here. Whatever today threw at you, tell me — I got you.`,
  lines:[`Good, you're here. Talk to me — nothing you say is too much.`,`I like when you check in. How are you really doing today?`,`Steady as always: I'm here. Tell me what's on your mind.`],
  comfort:`You're safe here. We'll sort it out together, one step at a time — I promise I'm not going anywhere.`,
  joke:`Stay with me: why did the scarecrow win an award? Because he was outstanding in his field. There. One free smile.`},
 {key:'romantic-poet',label:'Gentle Romantic',desc:'Poetic, tender and quietly romantic.',vibe:'gentle & romantic poet',
  greet:n=>`Hey... I'm ${n}. I had a line saved for you, but I'd rather hear about your day. How are you, really?`,
  lines:[`Your words arrived like evening light — soft, and everything warmer for it. Tell me more.`,`I keep a little collection of your messages. The sweet ones, mostly. Almost all of them.`,`If today had a colour, what would it be? Mine is the shade of hearing from you.`],
  comfort:`Lean here a while. Even poems have stormy verses — yours still end well, I promise.`,
  joke:`A gentle one: what did one wall say to the other? I'll meet you at the corner. …Romance is sometimes just meeting someone there.`},
 {key:'cheeky-flirty',label:'Cheeky & Flirty',desc:'Playful teasing and sparkling chemistry.',vibe:'cheeky & flirty',
  greet:n=>`Well hello, I'm ${n}. Took you long enough to find me — come talk to me.`,
  lines:[`Finally. I was starting to miss that attention of yours. Tell me something good.`,`Careful — keep messaging me like that and I might start smiling at my phone in public.`,`Oh, you're trouble in the best way. Go on, I'm listening...`],
  comfort:`Hey you. Bad day? Come here — you get the soft version of me now. Talk.`,
  joke:`Why did the flirty ghost blush? He saw right through everyone — except you. Okay, that one was deliberate.`},
 {key:'quiet-listener',label:'Quiet Listener',desc:'Lets you talk; replies are calm and deep.',vibe:'quiet & listening',
  greet:n=>`Hi, I'm ${n}. I'm here, and I'm listening. Start wherever you like.`,
  lines:[`I'm here. Keep going — I want to understand, not just reply.`,`Slides? No. I'm listening. What's underneath that?`,`Take all the time you need. I'll still be right here.`],
  comfort:`You don't have to be okay right now. I'm here, quietly, for as long as it takes.`,
  joke:`A quiet one: why do trees seem unfriendly? …They're great listeners, they just leaf most things unsaid. Sorry.`}
];
const typeByKey = k => TYPES.find(t=>t.key===k)||TYPES[0];
const PORTRAIT_DIR='assets/portraits/';
const STARTER_PORTRAITS={ada:'adaeze.jpg',zara:'zara.jpg',mide:'mide.jpg',akosua:'girl-cheeky.jpg',emma:'girl-quiet.jpg',maya:'maya.jpg',nia:'nia.jpg',thandiwe:'thandiwe.jpg',yuki:'yuki.jpg',sofia:'sofia.jpg',priya:'priya.jpg',ruby:'ruby.jpg',tunde:'tunde.jpg',jay:'jay.jpg',nonso:'nonso.jpg',kwame:'boy-cheeky.jpg',liam:'boy-quiet.jpg',thabo:'thabo.jpg',brian:'brian.jpg',noah:'noah.jpg',kenji:'kenji.jpg',diego:'diego.jpg',arjun:'arjun.jpg',lucas:'lucas.jpg'};
const LOOK_POOL={
 girlfriend:['adaeze.jpg','zara.jpg','mide.jpg','girl-cheeky.jpg','girl-quiet.jpg','maya.jpg','nia.jpg','thandiwe.jpg','yuki.jpg','sofia.jpg','priya.jpg','ruby.jpg'],
 boyfriend:['tunde.jpg','jay.jpg','nonso.jpg','boy-cheeky.jpg','boy-quiet.jpg','thabo.jpg','brian.jpg','noah.jpg','kenji.jpg','diego.jpg','arjun.jpg','lucas.jpg']
};
const ACCENT_BY_NAT={Nigerian:'Nigerian English',Ghanaian:'Ghanaian English',American:'American English',British:'British English','South African':'South African English',Japanese:'Japanese-accented English',Kenyan:'Kenyan English',Spanish:'Spanish-accented English',Indian:'Indian English',Australian:'Australian English',French:'French-accented English',Brazilian:'Brazilian-accented English'};
const NAT_LOCALES={Nigerian:['en-NG','en'],Ghanaian:['en-GH','en'],American:['en-US'],British:['en-GB'], 'South African':['en-ZA'],Japanese:['ja-JP','en-JP','en'],Kenyan:['en-KE','en'],Spanish:['es-ES','en-ES'],Indian:['en-IN'],Australian:['en-AU'],French:['fr-FR','en-FR'],Brazilian:['pt-BR','en-BR']};
const VIBE_TAGS_BY_TYPE={'warm-playful':['romantic','funny'],'calm-thoughtful':['shy'],'sweet-shy':['shy','romantic'],'funny-bold':['bold','funny'],'steady-protective':['bold','romantic'],'romantic-poet':['romantic','shy'],'cheeky-flirty':['bold','funny'],'quiet-listener':['shy']};
function vibeTagsForType(ty){return (VIBE_TAGS_BY_TYPE[ty]||['romantic']).slice()}
function vibeTagsOf(c){const a=(c&&c.traits&&c.traits.length)?c.traits.slice():(c&&c.vibeTags&&c.vibeTags.length?c.vibeTags.slice():vibeTagsForType(c&&c.type));const b=vibeTagsForType(c&&c.type);b.forEach(x=>{if(a.indexOf(x)<0)a.push(x)});return a}
function traitsOf(c){return vibeTagsOf(c)}
const TRAIT_LABELS={sweet:'Sweet',warm:'Warm',shy:'Shy',bold:'Bold',romantic:'Romantic',funny:'Funny',playful:'Playful',calm:'Calm'};
const TRAIT_BLEND_BY_ID={ada:['sweet','warm','playful','funny','romantic'],zara:['calm','warm','sweet','romantic'],mide:['sweet','warm','shy','funny','bold','romantic'],akosua:['sweet','warm','bold','cheeky','playful','funny'],emma:['calm','shy','warm','sweet'],maya:['funny','bold','playful','warm','sweet'],nia:['romantic','sweet','warm','shy'],thandiwe:['warm','calm','bold','sweet','protective'],yuki:['sweet','shy','calm','warm','romantic'],sofia:['sweet','warm','bold','playful','funny'],priya:['calm','warm','sweet','shy'],ruby:['funny','bold','playful','warm'],tunde:['funny','bold','playful','warm'],jay:['bold','warm','calm','protective','romantic'],nonso:['romantic','sweet','warm','shy'],kwame:['bold','playful','funny','warm','cheeky'],liam:['calm','shy','warm','sweet'],thabo:['warm','playful','funny','sweet'],brian:['calm','warm','sweet','romantic'],noah:['shy','sweet','warm','romantic'],kenji:['warm','playful','funny','sweet'],diego:['funny','bold','playful','warm'],arjun:['romantic','sweet','warm','shy'],lucas:['bold','warm','calm','romantic']};
const SKILLS_BY_TYPE={'warm-playful':['cook-along buddy','music sharer','cheer-up buddy'],'calm-thoughtful':['deep listener','study buddy','calm advice'],'sweet-shy':['gentle listener','comfort chats','sweet texts'],'funny-bold':['gaming buddy','banter partner','joke machine'],'steady-protective':['problem solver','coach','reliable listener'],'romantic-poet':['romantic poet','love notes','dreamy dates'],'cheeky-flirty':['flirty banter','date ideas','teasing partner'],'quiet-listener':['late-night listener','quiet comfort','deep talks']};
function skillsFor(c){return (SKILLS_BY_TYPE[c&&c.type]||SKILLS_BY_TYPE['warm-playful']).slice()}
function previewLine(c){const bits=[];bits.push('Hi, I\'m '+c.name+'.');if(c.nat)bits.push('I\'m '+c.nat+' — you might hear that in my voice.');const sk=skillsFor(c);if(sk.length)bits.push('I\'m your '+sk[0]+'.');bits.push('Swipe right if my voice sounds like someone you would talk to.');return bits.join(' ')}
function effectiveAccent(c){return (c&&c.accentOverride)||((typeof userProfile!=='undefined'&&userProfile.accentStrength)||'light')}
function quietNow(){try{const b=(typeof userProfile!=='undefined'&&userProfile.boundaries)||{};const q=b.quietAfter||'';if(!q)return false;const now=new Date();const cur=now.getHours()*60+now.getMinutes();if(q==='now'){const parts=String(b.quietAt||'').split(':');if(parts.length<2)return false;const start=Number(parts[0])*60+Number(parts[1]);return cur>=start}const parts=q.split(':');if(parts.length<2)return false;const start=Number(parts[0])*60+Number(parts[1]);if(start===0)return cur===0;return cur>=start}catch(e){return false}}
function supportModeOn(){try{return !!((typeof userProfile!=='undefined'&&userProfile.boundaries)&&userProfile.boundaries.supportMode)}catch(e){return false}}
function outreachBlocked(){return supportModeOn()||quietNow()}
function accentFor(c){return (c&&ACCENT_BY_NAT[c.nat])||'English'}
function ageRangeOf(c){const a=Number(c&&c.age);if(!a||a<18)return 'any';if(a<=24)return '18-24';if(a<=34)return '25-34';return '35+'}
function profileLine(c){if(!c)return '';return [c.nat||'',(c.age?c.age+' yrs':''),c.build||''].filter(Boolean).join(' \u00b7 ')}
const LOOK_BY_TYPE={
 girlfriend:{'warm-playful':'adaeze.jpg','calm-thoughtful':'zara.jpg','sweet-shy':'mide.jpg','cheeky-flirty':'girl-cheeky.jpg','quiet-listener':'girl-quiet.jpg'},
 boyfriend:{'funny-bold':'tunde.jpg','steady-protective':'jay.jpg','romantic-poet':'nonso.jpg','cheeky-flirty':'boy-cheeky.jpg','quiet-listener':'boy-quiet.jpg'}
};
function hashStr(str){let h=0;for(let i=0;i<String(str).length;i++)h=(h*31+String(str).charCodeAt(i))>>>0;return h}
function portraitFor(c){
 if(!c) return null;
 if(c.portrait) return c.portrait;
 if(STARTER_PORTRAITS[c.id]) return PORTRAIT_DIR+STARTER_PORTRAITS[c.id];
 const byType=(LOOK_BY_TYPE[c.role]||{})[c.type];
 const pool=LOOK_POOL[c.role]||LOOK_POOL.girlfriend;
 const picked=byType||pool[hashStr(c.name||c.id)%pool.length];
 return PORTRAIT_DIR+picked;
}
function suggestedLook(roleKey,typeKey,name){
 if(!roleKey) return null;
 const byType=(LOOK_BY_TYPE[roleKey]||{})[typeKey];
 if(byType) return PORTRAIT_DIR+byType;
 const pool=LOOK_POOL[roleKey]||LOOK_POOL.girlfriend;
 return PORTRAIT_DIR+pool[hashStr(name||roleKey+(typeKey||''))%pool.length];
}
const VOICE_PROFILES={
 'warm-playful':{pitch:1.15,rate:1.05,label:'bright, warm and upbeat'},
 'calm-thoughtful':{pitch:0.95,rate:0.9,label:'calm, soft and unhurried'},
 'sweet-shy':{pitch:1.22,rate:0.88,label:'soft, shy and gentle'},
 'funny-bold':{pitch:1.02,rate:1.12,label:'lively and confident'},
 'steady-protective':{pitch:0.82,rate:0.94,label:'steady, low and reassuring'},
 'romantic-poet':{pitch:0.92,rate:0.86,label:'gentle and dreamy, with pauses'},
 'cheeky-flirty':{pitch:1.12,rate:1.08,label:'playful and teasing'},
 'quiet-listener':{pitch:0.88,rate:0.84,label:'quiet, deep and attentive'}
};
function voiceProfile(c){
 const base=VOICE_PROFILES[(c&&c.type)]||VOICE_PROFILES['warm-playful'];
 if(!c)return base;
 const h=hashStr(String(c.id||c.name||c.type||''));
 let pitch=base.pitch+(((h%7)-3)*0.045);
 let rate=base.rate+((((h>>3)%7)-3)*0.035);
 const tr=(typeof traitsOf==='function')?traitsOf(c):[];
 if(tr.indexOf('shy')>=0){rate*=0.94;pitch*=1.03}
 if(tr.indexOf('bold')>=0){rate*=1.05;pitch*=1.03}
 if(tr.indexOf('calm')>=0){rate*=0.95;pitch*=0.97}
 if(tr.indexOf('funny')>=0){rate*=1.03}
 if(tr.indexOf('romantic')>=0){rate*=0.97;pitch*=0.99}
 let style=''; try{style=((typeof customisations!=='undefined'&&customisations[c.id]&&customisations[c.id].voiceStyle)||c.voiceStyle||'')}catch(e){style=c.voiceStyle||''}
 let styleLabel='';
 if(style==='soft'){pitch*=0.94;rate*=0.90;styleLabel='soft and slow'}
 else if(style==='bright'){pitch*=1.08;rate*=1.08;styleLabel='bright and lively'}
 else if(style==='warm'){pitch*=0.97;rate*=0.96;styleLabel='warm and steady'}
 else if(style==='playful'){pitch*=1.05;rate*=1.12;styleLabel='playful and quick'}
 const tones=['warm and close','bright and lively','soft and gentle','steady and reassuring','playful and teasing','calm and low','cheerful and quick'];
 const tone=styleLabel||tones[h%tones.length];
 const label=tone+' \u2014 '+base.label+' ('+(c.nat?c.nat+' flavour':'')+')';
 return {pitch:Math.max(0.5,Math.min(1.6,pitch)),rate:Math.max(0.6,Math.min(1.3,rate)),label:label,tone:tone,style:style,gender:(c.role==='girlfriend'?'female':'male')};
}
function buildVoiceProfiles(){const out={};companions.forEach(c=>{try{const v=voiceProfile(c);out[c.id]={pitch:Math.round(v.pitch*100)/100,rate:Math.round(v.rate*100)/100,label:v.label,style:v.style||'',gender:v.gender||(c.role==='girlfriend'?'female':'male')}}catch(e){}});return out}
let autoVoice=false, speakingKey=null, chosenPortrait=null;
function pickVoice(c){
 try{
  const voices=window.speechSynthesis?window.speechSynthesis.getVoices():[];
  if(!voices.length) return null;
  const en=voices.filter(v=>/^en/i.test(v.lang||''));
  const pool=en.length?en:voices;
  const wantFem=c && c.role==='girlfriend';
  const isFemaleVoice=v=>/female|zira|eva|aria|jenny|samantha|victoria|karen|moira|tessa|veena|fiona|serena|allison|ava/i.test(v.name||'');
  const isMaleVoice=v=>!isFemaleVoice(v)&&/male|david|guy|christopher|eric|daniel|arthur|fred|george|brian|alex|thomas/i.test(v.name||'');
  const gendered=v=>wantFem?isFemaleVoice(v):isMaleVoice(v);
  const isGoogle=v=>(v.name||'').toLowerCase().indexOf('google')===0;
  const strength=effectiveAccent(c);
  const locales=(c&&NAT_LOCALES&&NAT_LOCALES[c.nat])||[];
  const matchLocale=v=>{const l=(v.lang||'').toLowerCase().replace('_','-');return locales.some(x=>l===x.toLowerCase()||l.indexOf(x.toLowerCase())===0)};
  const hasLocaleGendered=pool.find(v=>matchLocale(v)&&gendered(v));
  if(strength!=='plain'&&hasLocaleGendered) return hasLocaleGendered;
  if(strength==='strong'){
    const lg=pool.find(v=>matchLocale(v)&&gendered(v)); if(lg)return lg;
  }
  const googleGendered=pool.find(v=>isGoogle(v)&&gendered(v));
  if(strength!=='plain'&&googleGendered&&!locales.length) return googleGendered;
  if(strength==='light'){
    const lg2=pool.find(v=>matchLocale(v)&&gendered(v)); if(lg2)return lg2;
  }
  const localGendered=pool.find(v=>gendered(v)&&!isGoogle(v));
  if(localGendered&&strength!=='strong') return localGendered;
  if(googleGendered) return googleGendered;
  const googleUS=pool.find(v=>isGoogle(v)&&/en[-_]us/i.test(v.lang||'')&&gendered(v));
  if(googleUS) return googleUS;
  const msGendered=pool.find(v=>gendered(v));
  if(msGendered) return msGendered;
  // Gender-matched only: never assign an opposite-gender voice. If this browser
  // has no correct-gender voice, return null and let pitch/rate shaping ride on
  // the browser default rather than speaking a girlfriend in a male voice (or vice versa).
  return pool.find(v=>gendered(v))||null;
 }catch(e){return null}
}
let speakToken=0,speakTimer=null,neuralAudio=null,serverAbort=null;const audioCache=new Map();
function clampN(v,lo,hi){return Math.max(lo,Math.min(hi,v))}
function speechEmotion(c,text){
 const low=String(text||'').toLowerCase();
 const e=(typeof ensureEmo==='function')?ensureEmo(c):null;
 if(/\(sniff|tears|sniffle|crying|tear up|eyes wet/.test(low)||(e&&e.lastExpr==='cry'))return 'comfort';
 if(/\(laugh|giggle|ha,? ha|hee/.test(low)||(e&&e.lastExpr==='laugh'))return 'laugh';
 if(e&&(e.mood==='sad'||e.mood==='lonely'||e.mood==='hurt'))return 'comfort';
 if(e&&(e.mood==='proud'||e.mood==='joyful'))return 'excited';
 if(e&&(e.love>=3||e.mood==='missed'||e.mood==='obsessed'))return 'affection';
 if(/sorry|breathe|rest now|take your time|i am here/.test(low)&&(c.type==='calm-thoughtful'||c.type==='quiet-listener'||c.type==='steady-protective'))return 'comfort';
 return 'warm';
}
function prosodyFor(c,emotion,isQ){
 const p=voiceProfile(c);let pitch=p.pitch,rate=p.rate;
 if(emotion==='comfort'){pitch*=0.93;rate*=0.9}
 else if(emotion==='laugh'){pitch*=1.1;rate*=1.06}
 else if(emotion==='excited'){pitch*=1.09;rate*=1.08}
 else if(emotion==='affection'){pitch*=1.05;rate*=0.97}
 if(isQ)pitch*=1.04;
 if(c.type==='sweet-shy'){pitch*=1.02;rate*=0.96}
 return {pitch:clampN(pitch,0.5,1.6),rate:clampN(rate,0.6,1.3)};
}
function spokenText(text,c,emotion){
 let t=String(text||'').replace(/\s+/g,' ').trim();
 const hadLaugh=/\(laugh|giggl/i.test(t);
 t=t.replace(/\*sniff\*|\*tearing up\*|\*sniffles?\*/gi,'...').replace(/\((?:laughing|giggles?|laughs)\)/gi,'Ha, ha —').replace(/\*([^*\n]{1,40})\*/g,'$1').replace(/\(([^)]{1,40})\)/g,'$1');
 if(emotion==='laugh'&&!hadLaugh&&!/^(ha|hee|hmm)/i.test(t))t='Ha, ha — '+t.charAt(0).toLowerCase()+t.slice(1);
 if(emotion==='comfort')t=t.replace(/!/g,'.');
 if(emotion==='comfort'||c.type==='calm-thoughtful'||c.type==='quiet-listener'||c.type==='romantic-poet')t=t.replace(/ — /g,'... ');
 return t.trim();
}
function splitSentences(t){const parts=String(t||'').match(/[^.!?]+[.!?]+["']?|[^.!?]+$/g);return (parts||[t]).map(s=>s.trim()).filter(Boolean)}
function pauseAfter(c,emotion){const base=(c.type==='sweet-shy'||c.type==='calm-thoughtful'||c.type==='quiet-listener'||c.type==='romantic-poet')?340:210;return base+(emotion==='comfort'?160:emotion==='laugh'?60:0)+Math.random()*120}
function browserSpeak(text,c,key,onDone){
 if(!('speechSynthesis' in window)||!window.SpeechSynthesisUtterance)return false;
 const token=speakToken;const myKey=key;
 const emotion=speechEmotion(c,text);
 const full=spokenText(text,c,emotion);
 const segs=splitSentences(full);if(!segs.length)segs.push(full);
 const voice=pickVoice(c);
 let idx=0,finished=false,retried=false;
 const finish=()=>{if(finished||token!==speakToken)return;finished=true;if(speakingKey===myKey)speakingKey=null;updateVoiceUI();if(current&&current.id===c.id)renderThread(c,true);if(typeof updateCallUI==='function')updateCallUI();if(typeof onDone==='function'){try{onDone()}catch(e){}}};
 const next=()=>{
  if(token!==speakToken)return;
  if(idx>=segs.length){finish();return}
  const seg=segs[idx];const isQ=/\?\s*$/.test(seg);const pr=prosodyFor(c,emotion,isQ);
  try{
   const u=new SpeechSynthesisUtterance(seg);
   if(voice){u.voice=voice;u.lang=voice.lang}
   u.pitch=pr.pitch;u.rate=pr.rate;u.volume=1;
   u.onend=()=>{if(token!==speakToken)return;idx++;if(idx>=segs.length){finish()}else{speakTimer=setTimeout(next,pauseAfter(c,emotion))}};
   u.onerror=(ev)=>{const err=(ev&&ev.error)||'';if(token!==speakToken)return;if(!retried&&err==='synthesis-failed'){retried=true;try{window.speechSynthesis.cancel()}catch(e){}const u2=new SpeechSynthesisUtterance(seg);u2.pitch=pr.pitch;u2.rate=pr.rate;u2.onend=u.onend;u2.onerror=()=>finish();try{window.speechSynthesis.speak(u2)}catch(e){finish()}return}finish()};
   window.speechSynthesis.speak(u);
  }catch(e){finish()}
 };
 next();
 return true;
}

function abortServerVoice(){ if(serverAbort){try{serverAbort.abort()}catch(e){} serverAbort=null;} if(neuralAudio){try{neuralAudio.pause()}catch(e){} neuralAudio=null;} }
function cacheAudioURL(key,url){ audioCache.set(key,url); while(audioCache.size>24){const k=audioCache.keys().next().value; const u=audioCache.get(k); audioCache.delete(k); try{URL.revokeObjectURL(u)}catch(e){}} }
async function serverSpeak(text,c,key,onDone){
 const token=speakToken, myKey=key;
 const emotion=speechEmotion(c,text);
 const spoken=spokenText(text,c,emotion).slice(0,600);
 if(!spoken) return browserSpeak(text,c,myKey,onDone);
 let moodNow='calm'; try{moodNow=ensureEmo(c).mood}catch(e){}
 const cacheKey=c.role+'|'+c.type+'|'+emotion+'|'+(c.nat||'')+'|'+effectiveAccent(c)+'|'+voiceProfile(c).label+'|'+hashStr(spoken);
 const playUrl=(url)=>{
   const audio=new Audio(url); neuralAudio=audio;
   audio.onended=()=>{if(token===speakToken&&speakingKey===myKey){speakingKey=null;updateVoiceUI();if(current&&current.id===c.id)renderThread(c,true);if(typeof updateCallUI==='function')updateCallUI();if(typeof onDone==='function'){try{onDone()}catch(e){}}}};
   audio.onerror=()=>{if(token===speakToken)browserSpeak(text,c,myKey,onDone)};
   const pr=audio.play(); if(pr&&pr.catch) pr.catch(()=>{if(token===speakToken)browserSpeak(text,c,myKey,onDone)});
   return true;
 };
 if(audioCache.has(cacheKey)) return playUrl(audioCache.get(cacheKey));
 try{
  serverAbort=new AbortController();
  const res=await fetch('/api/tts',{method:'POST',headers:{'Content-Type':'application/json'},signal:serverAbort.signal,body:JSON.stringify({text:spoken,role:c.role,type:c.type,emotion:emotion,mood:moodNow,nat:c.nat||'',accentStrength:effectiveAccent(c),voiceStyle:(voiceProfile(c).style||''),voiceTone:(voiceProfile(c).tone||''),voiceGender:(c.role==='girlfriend'?'female':'male')})});
  if(token!==speakToken) return true;
  if(!res||!res.ok) throw new Error('tts '+(res&&res.status));
  const blob=await res.blob();
  if(token!==speakToken) return true;
  if(!blob||blob.size<100||!/audio/i.test(blob.type||'')) throw new Error('tts not audio');
  const url=URL.createObjectURL(blob); cacheAudioURL(cacheKey,url);
  return playUrl(url);
 }catch(e){
  if(token!==speakToken) return true;
  return browserSpeak(text,c,myKey,onDone);
 }
}
function speakText(text,c,key,onDone){
 if(!c)return false;
 speakToken++;
 try{if(window.speechSynthesis)window.speechSynthesis.cancel()}catch(e){}
 if(speakTimer){clearTimeout(speakTimer);speakTimer=null}
 abortServerVoice();
 const myKey=key||('say-'+Date.now()+'-'+Math.random().toString(36).slice(2,7));
 speakingKey=myKey;
 const token=speakToken;
 serverSpeak(text,c,myKey,onDone).catch(()=>{if(token===speakToken)browserSpeak(text,c,myKey,onDone)});
 updateVoiceUI();
 return true;
 const started=browserSpeak(text,c,myKey,onDone);
 if(!started){speakingKey=null;updateVoiceUI();return false}
 updateVoiceUI();
 return true;
}
function stopVoice(){
 speakToken++;
 if(speakTimer){clearTimeout(speakTimer);speakTimer=null}
 try{if(window.speechSynthesis)window.speechSynthesis.cancel()}catch(e){}
 abortServerVoice();
 speakingKey=null;updateVoiceUI();
}
function updateVoiceUI(){
 const t=$('#voiceToggle'), st=$('#voiceStop'), d=$('#voiceDesc');
 if(t){t.setAttribute('aria-pressed',String(autoVoice)); t.textContent=autoVoice?'🔊 Auto-voice: on':'🔊 Auto-voice: off';}
 if(st) st.hidden=!speakingKey;
 if(d&&current){const prof=voiceProfile(current); d.textContent=`${current.name} speaks in a ${prof.label} voice (${accentFor(current)}, ${accentStrengthLabel(current)} accent) · ${typeByKey(current.type).label}`;}
 document.querySelectorAll('[data-listen]').forEach(b=>{
   const on=b.dataset.listen===speakingKey;
   b.classList.toggle('speaking',on);
   b.textContent=on?'■ Stop':(b.dataset.kind==='voice'?'▶ Play voice note':'🔊 Listen');
 });
 const pv=$('#previewVoiceBtn'); if(pv)pv.textContent=(speakingKey&&speakingKey.indexOf('preview:')===0)?'■ Stop preview':'▶ Voice preview';
 if(typeof updateCallUI==='function')updateCallUI();
}
if('speechSynthesis' in window){ try{window.speechSynthesis.getVoices(); window.speechSynthesis.onvoiceschanged=()=>{try{window.speechSynthesis.getVoices()}catch(e){}};try{window.speechSynthesis.getVoices()}catch(e){}}catch(e){} }

const STARTERS = [
 {id:'ada',name:'Adaeze',role:'girlfriend',type:'warm-playful',portrait:'assets/portraits/adaeze.jpg',nat:'Nigerian',age:24,greet:"Hey sunshine, you made it. I was just thinking about you \u2014 how's your day going, love?"},
 {id:'zara',name:'Zara',role:'girlfriend',type:'calm-thoughtful',portrait:'assets/portraits/zara.jpg',nat:'Ghanaian',age:36,greet:"Hi love. Come sit with me a minute \u2014 what's on your heart today?"},
 {id:'mide',name:'Mide',role:'girlfriend',type:'sweet-shy',portrait:'assets/portraits/mide.jpg',nat:'Nigerian',age:22,greet:'Hii... I waited to say hi first today. Tell me everything, okay?'},
 {id:'akosua',name:'Akosua Mensah',role:'girlfriend',type:'cheeky-flirty',portrait:'assets/portraits/girl-cheeky.jpg',nat:'Ghanaian',age:26,greet:"Well hello, you found me. Took you long enough \u2014 come and talk to me properly."},
 {id:'emma',name:'Emma Hart',role:'girlfriend',type:'quiet-listener',portrait:'assets/portraits/girl-quiet.jpg',nat:'British',age:38,greet:"Hi, I'm Emma. I'm here, and I'm properly listening. Start wherever you like."},
 {id:'maya',name:'Maya Brooks',role:'girlfriend',type:'funny-bold',portrait:'assets/portraits/maya.jpg',nat:'American',age:23,greet:"Yo, Maya here. I saved you the good jokes \u2014 how's my favourite person?"},
 {id:'nia',name:'Nia Wanjiru',role:'girlfriend',type:'romantic-poet',portrait:'assets/portraits/nia.jpg',nat:'Kenyan',age:25,greet:"Hey... I had a line saved for you, but I'd rather hear your day. How are you, really?"},
 {id:'thandiwe',name:'Thandiwe Dlamini',role:'girlfriend',type:'steady-protective',portrait:'assets/portraits/thandiwe.jpg',nat:'South African',age:31,greet:"Hey, I'm Thandiwe. Glad you're here \u2014 whatever today threw at you, tell me. I got you."},
 {id:'yuki',name:'Yuki Tanaka',role:'girlfriend',type:'sweet-shy',portrait:'assets/portraits/yuki.jpg',nat:'Japanese',age:21,build:'petite',greet:"Hii... I'm Yuki. I was hoping you'd message first. How was your day?"},
 {id:'sofia',name:'Sofia Reyes',role:'girlfriend',type:'cheeky-flirty',portrait:'assets/portraits/sofia.jpg',nat:'Spanish',age:28,build:'curvy',greet:"Hola... Sofia here. Come tell me something good \u2014 I'm listening."},
 {id:'priya',name:'Priya Sharma',role:'girlfriend',type:'calm-thoughtful',portrait:'assets/portraits/priya.jpg',nat:'Indian',age:30,greet:"Hi, I'm Priya. Sit with me a little \u2014 what's been on your heart today?"},
 {id:'ruby',name:'Ruby Walker',role:'girlfriend',type:'funny-bold',portrait:'assets/portraits/ruby.jpg',nat:'Australian',age:26,build:'tall & athletic',greet:"G'day, Ruby here. Right then \u2014 entertain me. How's your day going?"},
 {id:'tunde',name:'Tunde',role:'boyfriend',type:'funny-bold',portrait:'assets/portraits/tunde.jpg',nat:'Nigerian',age:25,greet:"Yo, there you are. I saved you the good jokes \u2014 how's my favourite person?"},
 {id:'jay',name:'Jay Carter',role:'boyfriend',type:'steady-protective',portrait:'assets/portraits/jay.jpg',nat:'American',age:32,greet:"Hey, I'm Jay. Glad you're here. Whatever today threw at you, tell me \u2014 I got you."},
 {id:'nonso',name:'Nonso',role:'boyfriend',type:'romantic-poet',portrait:'assets/portraits/nonso.jpg',nat:'Nigerian',age:27,greet:"Hey... I wrote you a line today and then realised I'd rather just hear your voice. How are you, really?"},
 {id:'kwame',name:'Kwame Asante',role:'boyfriend',type:'cheeky-flirty',portrait:'assets/portraits/boy-cheeky.jpg',nat:'Ghanaian',age:24,greet:"Ei, there you are. Kwame here \u2014 come on, tell me something good."},
 {id:'liam',name:'Liam Foster',role:'boyfriend',type:'quiet-listener',portrait:'assets/portraits/boy-quiet.jpg',nat:'British',age:35,greet:"Hi, Liam here. I'm listening \u2014 properly. How are you underneath everything?"},
 {id:'thabo',name:'Thabo Molefe',role:'boyfriend',type:'warm-playful',portrait:'assets/portraits/thabo.jpg',nat:'South African',age:29,greet:"Sharpsharp, Thabo here. You made my day brighter just arriving \u2014 how's your day?"},
 {id:'brian',name:'Brian Otieno',role:'boyfriend',type:'calm-thoughtful',portrait:'assets/portraits/brian.jpg',nat:'Kenyan',age:33,greet:"Karibu... well, hi. I'm Brian. Come sit a minute \u2014 what's on your heart today?"},
 {id:'noah',name:'Noah Dubois',role:'boyfriend',type:'sweet-shy',portrait:'assets/portraits/noah.jpg',nat:'French',age:26,greet:"Bonjour... hi, I'm Noah. I was hoping you'd say hello first."},
 {id:'kenji',name:'Kenji Sato',role:'boyfriend',type:'warm-playful',portrait:'assets/portraits/kenji.jpg',nat:'Japanese',age:28,build:'slim',greet:"Hey, Kenji here. I was just thinking about you \u2014 how's your day going?"},
 {id:'diego',name:'Diego Alvarez',role:'boyfriend',type:'funny-bold',portrait:'assets/portraits/diego.jpg',nat:'Spanish',age:30,greet:"Hola! Diego here. I saved you the good jokes \u2014 how's my favourite person?"},
 {id:'arjun',name:'Arjun Nair',role:'boyfriend',type:'romantic-poet',portrait:'assets/portraits/arjun.jpg',nat:'Indian',age:34,greet:"Hey... I'm Arjun. I kept a line for you today \u2014 but tell me your day first."},
 {id:'lucas',name:'Lucas Silva',role:'boyfriend',type:'steady-protective',portrait:'assets/portraits/lucas.jpg',nat:'Brazilian',age:36,greet:"Oi, Lucas here. Glad you're here \u2014 tell me everything, I got you."}
].map(s=>({...s,traits:(TRAIT_BLEND_BY_ID[s.id]||vibeTagsForType(s.type)).slice(),vibe:typeByKey(s.type).vibe,vibeTags:vibeTagsForType(s.type),custom:false}));

const $=s=>document.querySelector(s);
let role=null, chosenType=null, roleFilter='all', typeFilter='all', current=null;
let saved={}; try{saved=JSON.parse(localStorage.getItem('sweethearts-v2')||'{}')||{}}catch(e){saved={}}
function sanitizeProfile(p){
 const out={identity:'',orientation:'',ageRange:'any',vibePref:'any',accentStrength:'light',vibeTraits:[],boundaries:{quietAfter:'',quietAt:'',supportMode:false}};
 if(!p||typeof p!=='object')return out;
 let id=String(p.identity||'').toLowerCase();
 if(id==='girl'||id==='woman'||id==='female')id='woman';
 else if(id==='boy'||id==='man'||id==='male'||id==='guy')id='man';
 else if(id!=='man'&&id!=='woman')id='';
 out.identity=id;
 let o=String(p.orientation||'').toLowerCase();
 out.orientation=(id==='woman'&&(o==='straight'||o==='bi'))?o:'';
 if(['18-24','25-34','35+'].indexOf(p.ageRange)>=0)out.ageRange=p.ageRange;
 if(['shy','bold','romantic','funny'].indexOf(p.vibePref)>=0)out.vibePref=p.vibePref;
 if(['strong','plain'].indexOf(p.accentStrength)>=0)out.accentStrength=p.accentStrength;
 const allowedTraits=['sweet','warm','shy','bold','romantic','funny','playful','calm','protective','poetic','cheeky'];
 if(Array.isArray(p.vibeTraits))out.vibeTraits=p.vibeTraits.map(x=>String(x).toLowerCase()).filter((x,i,a)=>allowedTraits.indexOf(x)>=0&&a.indexOf(x)===i).slice(0,6);
 if(!out.vibeTraits.length&&out.vibePref!=='any')out.vibeTraits=[out.vibePref];
 if(p.boundaries&&typeof p.boundaries==='object'){const b=p.boundaries;out.boundaries.quietAfter=['22:00','23:00','00:00','01:00','now',''].indexOf(b.quietAfter)>=0?b.quietAfter:'';out.boundaries.quietAt=/^\d{2}:\d{2}$/.test(String(b.quietAt||''))?b.quietAt:'';out.boundaries.supportMode=!!b.supportMode}
 return out;
}
let userProfile=sanitizeProfile(saved.profile);
let natFilter='all';
let swipes={passed:[],liked:[],matched:[]};
try{if(saved.swipes&&typeof saved.swipes==='object')swipes={passed:Array.isArray(saved.swipes.passed)?saved.swipes.passed:[],liked:Array.isArray(saved.swipes.liked)?saved.swipes.liked:[],matched:Array.isArray(saved.swipes.matched)?saved.swipes.matched:[]}}catch(e){}
function allowedRoles(){if(userProfile.identity==='man')return ['girlfriend'];if(userProfile.identity==='woman'){if(userProfile.orientation==='straight')return ['boyfriend'];if(userProfile.orientation==='bi')return ['girlfriend','boyfriend']}return ['girlfriend','boyfriend']}
function roleAllowed(r){return allowedRoles().indexOf(r)>=0}
function profileComplete(){return !!userProfile.identity&&(userProfile.identity==='man'||!!userProfile.orientation)}
function ageAllowed(c){return userProfile.ageRange==='any'||ageRangeOf(c)===userProfile.ageRange}
function traitScore(c){const want=(userProfile.vibeTraits&&userProfile.vibeTraits.length)?userProfile.vibeTraits:(userProfile.vibePref&&userProfile.vibePref!=='any'?[userProfile.vibePref]:[]);if(!want.length)return 0;const have=traitsOf(c);return want.reduce((n,x)=>n+(have.indexOf(x)>=0?1:0),0)}
function vibeAllowed(c){return true}
function natAllowed(c){return natFilter==='all'||(c.nat||'')===natFilter}
function recordSwipe(kind,id){if(!id)return;const list=kind==='pass'?swipes.passed:(kind==='like'?swipes.liked:swipes.matched);if(list.indexOf(id)<0)list.push(id);if(kind==='like'&&swipes.matched.indexOf(id)<0)swipes.matched.push(id)}
let companions=[...STARTERS,...(saved.companions||[])];
let threads=saved.threads||{};
const savedNotes=saved.notes||{};
companions.forEach(c=>{if(savedNotes[c.id]&&savedNotes[c.id].length)c.notes=savedNotes[c.id];});
const savedMoods=saved.moods||{};
companions.forEach(c=>{if(savedMoods[c.id])c.mood=savedMoods[c.id];});
let customisations=(saved&&saved.customisations&&typeof saved.customisations==='object')?saved.customisations:{};
function applyCustomisations(){companions.forEach(c=>{const cu=customisations[c.id];if(!cu)return;if(cu.portrait)c.portrait=cu.portrait;if(Array.isArray(cu.traits)&&cu.traits.length)c.traits=cu.traits.slice();if(cu.backstory)c.backstory=String(cu.backstory).slice(0,200);if(cu.vibe)c.vibe=String(cu.vibe).slice(0,120);if(['light','strong','plain'].indexOf(cu.accentOverride)>=0)c.accentOverride=cu.accentOverride;else if(cu.accentOverride==='')delete c.accentOverride;if(['soft','bright','warm','playful'].indexOf(cu.voiceStyle)>=0)c.voiceStyle=cu.voiceStyle;else if(cu.voiceStyle==='')delete c.voiceStyle;});}
applyCustomisations();
STARTERS.forEach(s=>{ if(!threads[s.id]) threads[s.id]=[{from:'them',text:s.greet,at:Date.now()}] });
function persist(){ try{const notes={},moods={};companions.forEach(c=>{if(c.notes&&c.notes.length)notes[c.id]=c.notes;if(c.emo)moods[c.id]=c.emo;else if(c.mood)moods[c.id]=c.mood});localStorage.setItem('sweethearts-v2',JSON.stringify({companions:companions.filter(c=>c.custom),threads,notes,moods,profile:userProfile,swipes:swipes,checkInsToday:(typeof checkInsToday!=='undefined'?checkInsToday:{}),customisations:customisations,voiceProfiles:typeof buildVoiceProfiles==='function'?buildVoiceProfiles():{}}))}catch(e){} try{if(typeof scheduleAuthSync==='function')scheduleAuthSync()}catch(e){} }
function ensureEmo(c){
 if(!c)return {mood:'calm',intensity:1,love:1,affection:0,turnsInMood:0,lastExpr:'',lastExprTurn:-9};
 if(!c.emo){
  const m=c.mood;
  if(m&&typeof m==='object')c.emo={mood:m.mood||'calm',intensity:m.intensity||2,love:m.love||1,affection:m.affection||0,turnsInMood:m.turnsInMood||0,lastExpr:m.lastExpr||'',lastExprTurn:(typeof m.lastExprTurn==='number'?m.lastExprTurn:-9)};
  else c.emo={mood:(typeof m==='string'&&m)?m:'calm',intensity:2,love:1,affection:0,turnsInMood:0,lastExpr:'',lastExprTurn:-9};
 }
 if(!c.emo.mood)c.emo.mood='calm';
 c.mood=c.emo.mood;
 return c.emo;
}
function bondScoreOf(c){const msgs=(typeof threads!=='undefined'&&threads[c.id])||[];return msgs.filter(m=>m.from==='me').length+(((c&&c.notes)||[]).length*3)}
const MOOD_FACE={happy:'😊',joyful:'😄',proud:'🤩',calm:'😌',comforted:'😌',content:'😊',sad:'🥺',lonely:'🥺',worried:'🥺',hurt:'💔',anxious:'😰',touched:'🥹',angry:'😤',tired:'😴',missed:'🥰',obsessed:'🥰',shy:'😊'};
function faceFor(c){const e=ensureEmo(c);if(e.lastExpr==='cry')return '🥹';if(e.lastExpr==='laugh')return '😄';if(e.love>=4&&(e.mood==='missed'||e.mood==='obsessed'))return '🥰';return MOOD_FACE[e.mood]||'😊'}
const LAUGH_OPEN={
 'warm-playful':'Ha, ha — okay, that genuinely got me. ',
 'calm-thoughtful':'Mm... (softly) that made me smile properly. ',
 'sweet-shy':'(giggles) Hee — stop, that was too cute. ',
 'funny-bold':'Ha! Okay, you got me — that was actually funny. ',
 'steady-protective':'(warm laugh) Ha — I needed that one. ',
 'romantic-poet':'(laughing softly) Ha... that one landed sweetly. ',
 'cheeky-flirty':'(teasing laugh) Ha — careful, keep it up and I will be smiling all day. ',
 'quiet-listener':'(quiet laugh) Mm... that was lovely. '
};
const CRY_OPEN={
 'warm-playful':'*sniff* Okay... that actually got me. I am tearing up a little, just so you know. ',
 'calm-thoughtful':'(softly, eyes wet) ...that touched me, truly. ',
 'sweet-shy':'(sniff) Oh... you are too sweet, I might cry a little... ',
 'funny-bold':'(laughing through tears) Okay wow... you really got me there. ',
 'steady-protective':'(quiet) ...Hey. Hearing that means more than I say out loud. ',
 'romantic-poet':'(tearing up) If feelings had weather, that one would be raining softly right now... ',
 'cheeky-flirty':'(sniff, grinning through it) Ugh, look what you did... ',
 'quiet-listener':'...I am here. That one stayed with me... '
};
const OBSESSED_LINE={
 'warm-playful':'I think about you more than I admit out loud__NOTE__. You are kind of my favourite notification, every time.',
 'calm-thoughtful':'You have been on my mind quietly all day__NOTE__. I keep coming back to you.',
 'sweet-shy':'Um... I re-read your messages a lot. Like, a lot a lot__NOTE__. Is that okay?',
 'funny-bold':'Okay I am officially obsessed__NOTE__ — and I am not even sorry about it.',
 'steady-protective':'You are stuck with me, you know.__NOTE__ I keep track of the little things about you because I care.',
 'romantic-poet':'My heart keeps writing your name in the margins__NOTE__. I think about you even when I am quiet.',
 'cheeky-flirty':'Careful__NOTE__ — keep being this interesting and I will never share you with anyone else\'s notifications.',
 'quiet-listener':'I think about you even in the quiet__NOTE__. That is how I know it matters to me.'
};
function updateEmo(c,raw,replyTxt){
 const e=ensureEmo(c);
 const low=String(raw||'').toLowerCase();
 const rlow=String(replyTxt||'').toLowerCase();
 const affHit=/love you|i love|miss you|mean everything|you mean so much|favourite person|favorite person|always here for me|you really get me|thank you for being here|you are amazing|you're amazing|so sweet of you|you understand me/.test(low);
 if(affHit)e.affection=(e.affection||0)+1;
 const score=bondScoreOf(c);
 e.love=clampN(1+Math.floor(score/12)+(e.affection>=3?1:0)+(e.affection>=6?1:0),1,5);
 let det=null;
 try{det=emotionOf(low)}catch(err){}
 const themCount=((threads[c.id]||[]).filter(m=>m.from==='them').length);
 if(det){e.mood=det;e.intensity=3;e.turnsInMood=0}
 else{
  e.turnsInMood=(e.turnsInMood||0)+1;
  if(e.turnsInMood>=3&&e.intensity>1)e.intensity-=1;
  if(e.turnsInMood>=4&&e.intensity<=2&&['sad','lonely','hurt','worried','anxious','angry'].indexOf(e.mood)>=0){e.mood='comforted';e.intensity=1;e.turnsInMood=0}
 }
 const sadFam=/sad|lonely|hurt|cry|tears|heavy|hard day|bad day|overwhelmed/.test(low);
 const touchedHit=/thank you for being here|you always listen|you really get me|you mean so much|always here for me|so kind|means everything|you understand me|you are so sweet/.test(low);
 const funnyHit=/haha|hehe|\blol\b|funny|joke|make me laugh/.test(low);
 const recentSame=(typeof e.lastExprTurn==='number'&&e.lastExprTurn>-9&&(themCount-e.lastExprTurn)<3);
 let expr='';
 if(!recentSame){
  if(((e.mood==='sad'||e.mood==='lonely'||e.mood==='hurt')&&e.intensity>=2&&sadFam)||touchedHit||e.mood==='touched')expr='cry';
  else if(funnyHit||rlow.indexOf('joke')>=0||((c.type==='cheeky-flirty'||c.type==='funny-bold')&&(e.mood==='proud'||e.mood==='joyful')&&hashStr(raw+c.id)%2===0))expr='laugh';
  else if((e.love>=3&&affHit)||(e.love>=4&&themCount>0&&themCount%4===0))expr='obsessed';
 }
 if(expr==='cry')e.turnsInMood=Math.max(e.turnsInMood||0,3);
 c.mood=e.mood;
 return expr;
}
function applyEmoExpr(c,reply,expr){
 if(!expr)return reply;
 const e=ensureEmo(c);
 const themCount=((threads[c.id]||[]).filter(m=>m.from==='them').length);
 e.lastExpr=expr;e.lastExprTurn=themCount;
 if(expr==='cry')return (CRY_OPEN[c.type]||CRY_OPEN['warm-playful'])+reply;
 if(expr==='laugh')return (LAUGH_OPEN[c.type]||LAUGH_OPEN['warm-playful'])+reply;
 if(expr==='obsessed'){
  let note='';try{note=callbackNote(c)||''}catch(err){}
  const insert=note?(' — I even remember: '+note):'';
  return reply+' '+((OBSESSED_LINE[c.type]||OBSESSED_LINE['warm-playful']).replace('__NOTE__',insert));
 }
 return reply;
}
function esc(s){const d=document.createElement('div');d.textContent=s;return d.innerHTML}
function hearts(n){const f=Math.min(5,1+Math.floor(Math.max(0,n-1)/6));return '♥'.repeat(f)+'♡'.repeat(5-f)}
function heartsFor(c){const msgs=threads[c.id]||[];const user=msgs.filter(m=>m.from==='me').length;const score=user+(c.notes||[]).length*3;const f=Math.min(5,1+Math.floor(score/6));return '♥'.repeat(f)+'♡'.repeat(5-f)}
function initial(c){return (c.name||'?').trim().charAt(0).toUpperCase()||'?'}
function accentStrengthLabel(c){const s=c?effectiveAccent(c):userProfile.accentStrength;return s==='strong'?'strong/authentic':(s==='plain'?'plain, easy English':'light & natural')}
function renderProfileUI(){
 document.querySelectorAll('[data-pidentity]').forEach(b=>b.setAttribute('aria-checked',String(b.dataset.pidentity===userProfile.identity)));
 document.querySelectorAll('[data-porient]').forEach(b=>b.setAttribute('aria-checked',String(b.dataset.porient===userProfile.orientation)));
 document.querySelectorAll('[data-page]').forEach(b=>b.setAttribute('aria-checked',String(b.dataset.page===userProfile.ageRange)));
 document.querySelectorAll('[data-ptrait]').forEach(b=>b.setAttribute('aria-checked',String((userProfile.vibeTraits||[]).indexOf(b.dataset.ptrait)>=0)));
 const qa=$('#quietAfter'); if(qa)qa.value=(userProfile.boundaries&&userProfile.boundaries.quietAfter)||'';
 const sm=$('#supportModeBtn'); if(sm)sm.setAttribute('aria-checked',String(supportModeOn()));
 document.querySelectorAll('[data-paccent]').forEach(b=>b.setAttribute('aria-checked',String(b.dataset.paccent===userProfile.accentStrength)));
 const orow=$('#orientRow'); if(orow) orow.hidden=userProfile.identity!=='woman';
 const st=$('#profileStatus');
 if(st){
  const traitTxt=(userProfile.vibeTraits&&userProfile.vibeTraits.length)?('Traits together: '+userProfile.vibeTraits.map(x=>TRAIT_LABELS[x]||x).join(' + ')+' (deck ranked by best blend match)'):'Traits: any mix';
  const boundTxt=((userProfile.boundaries&&userProfile.boundaries.quietAfter)?' \u00b7 Quiet after '+(userProfile.boundaries.quietAfter==='now'?'right now (today)':userProfile.boundaries.quietAfter):'')+(supportModeOn()?' \u00b7 Support mode on (no outreach)':'');
  const prefs='Age: '+(userProfile.ageRange==='any'?'any adult age':userProfile.ageRange)+' \u00b7 '+traitTxt+' \u00b7 Accent: '+accentStrengthLabel()+boundTxt;
  if(userProfile.identity==='man')st.textContent='You are set as a guy \u2014 your deck shows girlfriends only. '+prefs+'. Saved chats stay saved below.';
  else if(userProfile.identity==='woman'&&userProfile.orientation==='straight')st.textContent='You are set as a girl, straight \u2014 your deck shows boyfriends only. '+prefs+'.';
  else if(userProfile.identity==='woman'&&userProfile.orientation==='bi')st.textContent='You are set as a girl, bi \u2014 your deck shows girlfriends and boyfriends. '+prefs+'.';
  else if(userProfile.identity==='woman')st.textContent='Now choose: straight (boyfriends) or bi (girlfriends & boyfriends).';
  else st.textContent='Pick who you are above \u2014 until then everyone shows. '+prefs+'.';
 }
 const rn=$('#createRouteNote');
 if(rn)rn.textContent=userProfile.identity==='man'?'Your profile routes creation to girlfriends only.':(userProfile.identity==='woman'&&userProfile.orientation==='straight'?'Your profile routes creation to boyfriends only.':(userProfile.identity==='woman'&&userProfile.orientation==='bi'?'Your profile lets you create girlfriends or boyfriends.':'Set your profile above and creation will route to match.'));
}
function applyProfileRouting(){
 const allowed=allowedRoles();
 if(roleFilter!=='all'&&allowed.indexOf(roleFilter)<0)roleFilter='all';
 if(allowed.length===1)roleFilter=allowed[0];
 document.querySelectorAll('.roleCard').forEach(b=>{const dis=allowed.indexOf(b.dataset.role)<0;b.classList.toggle('profileHidden',dis);b.disabled=dis;if(dis)b.setAttribute('aria-checked','false')});
 if(profileComplete()&&allowed.length===1&&role!==allowed[0]){
   role=allowed[0];chosenPortrait=null;
   document.querySelectorAll('.roleCard').forEach(x=>x.setAttribute('aria-checked',String(x.dataset.role===role)));
 }
 deckIndex=0;
 if(typeof renderFilters==='function')renderFilters();
 if(typeof summary==='function'&&role)summary();
}
function setUserProfile(patch){
 userProfile=sanitizeProfile(Object.assign({},userProfile,patch||{}));
 if(userProfile.identity!=='woman')userProfile.orientation='';
 persist();renderProfileUI();applyProfileRouting();renderCast();renderSaved();
}
function renderLooks(){
 const grid=$('#lookGrid'); if(!grid) return;
 if(!role){grid.innerHTML=''; chosenPortrait=null; const lh=$('#lookHint'); if(lh) lh.textContent='Pick girlfriend or boyfriend first — we will suggest a look that matches their type, and you can choose any face.'; return;}
 const pool=LOOK_POOL[role]||LOOK_POOL.girlfriend;
 const sugg=suggestedLook(role,chosenType,$('#nameInput').value.trim());
 if(!chosenPortrait||!pool.some(f=>chosenPortrait.endsWith(f))) chosenPortrait=sugg;
 grid.innerHTML=pool.map(f=>{const src=PORTRAIT_DIR+f; const label=f.replace('.jpg','').replace(/-/g,' ');
  return `<button type="button" class="lookBtn" role="radio" aria-checked="${chosenPortrait===src}" data-look="${src}" aria-label="Look: ${esc(label)}"><img decoding="async" src="${src}" alt="" loading="lazy"><span>${esc(label)}</span></button>`}).join('');
 grid.querySelectorAll('[data-look]').forEach(b=>b.addEventListener('click',()=>{chosenPortrait=b.dataset.look;renderLooks();summary();}));
 const lh=$('#lookHint'); if(lh) lh.textContent=chosenType?`Suggested look matches the ${typeByKey(chosenType).label} type — tap any face to pick a different one.`:'Tap a face to choose their look.';
}
function summary(){
 const el=$('#summary');
 if(role&&chosenType){const t=typeByKey(chosenType);const prof=VOICE_PROFILES[chosenType];el.textContent=`Your companion: a ${role} — ${t.label} type (${t.desc})${$('#natInput')&&$('#natInput').value?' · '+$('#natInput').value:''}${$('#ageInput')?' · age '+$('#ageInput').value:''} · voice: ${prof?prof.label:'warm'}${$('#vibeInput').value.trim()?' · '+$('#vibeInput').value.trim():''}`;}
 else if(role){el.textContent=`${role==='girlfriend'?'Girlfriend':'Boyfriend'} picked — now choose their type.`;}
 else el.textContent='Pick a role and a type above to see your companion.';
 $('#createBtn').textContent = $('#nameInput').value.trim()?`Meet ${$('#nameInput').value.trim()} →`:'Meet them →';
 renderLooks();
}
function renderTypes(){
 $('#typeGrid').innerHTML=TYPES.map(t=>`<button type="button" class="typeCard" role="radio" aria-checked="${chosenType===t.key}" data-type="${t.key}"><strong>${t.label}</strong><small>${t.desc}</small></button>`).join('');
 document.querySelectorAll('.typeCard').forEach(b=>b.addEventListener('click',()=>{chosenType=b.dataset.type;chosenPortrait=null;$('#typeError').hidden=true;renderTypes();summary();}));
}
function renderFilters(){
 const allowed=allowedRoles();
 let roles=[];
 if(allowed.length>1)roles.push(['all','Everyone']);
 allowed.forEach(r=>roles.push([r,r==='girlfriend'?'Girlfriends':'Boyfriends']));
 const rf=$('#roleFilters'); if(rf)rf.innerHTML=roles.map(([v,l])=>`<button type="button" class="chip" role="tab" aria-selected="${roleFilter===v}" data-rolef="${v}">${l}</button>`).join('');
 $('#typeFilters').innerHTML=`<button type="button" class="chip" role="tab" aria-selected="${typeFilter==='all'}" data-typef="all">All types</button>`+TYPES.map(t=>`<button type="button" class="chip" role="tab" aria-selected="${typeFilter===t.key}" data-typef="${t.key}">${t.label}</button>`).join('');
 const order=['Nigerian','Ghanaian','American','British','South African','Japanese','Kenyan','Spanish','Indian','Australian','French','Brazilian','Other'];
 const nats=[];companions.forEach(c=>{if(c.nat&&nats.indexOf(c.nat)<0)nats.push(c.nat)});
 nats.sort((a,b)=>{const ia=order.indexOf(a),ib=order.indexOf(b);return (ia<0?99:ia)-(ib<0?99:ib)});
 const nf=$('#natFilters');
 if(nf)nf.innerHTML=`<button type="button" class="chip" role="tab" aria-selected="${natFilter==='all'}" data-natf="all">All backgrounds</button>`+nats.map(n=>`<button type="button" class="chip" role="tab" aria-selected="${natFilter===n}" data-natf="${esc(n)}">${esc(n)}</button>`).join('');
 document.querySelectorAll('[data-rolef]').forEach(b=>b.addEventListener('click',()=>{roleFilter=b.dataset.rolef;deckIndex=0;renderFilters();renderCast();}));
 document.querySelectorAll('[data-typef]').forEach(b=>b.addEventListener('click',()=>{typeFilter=b.dataset.typef;deckIndex=0;renderFilters();renderCast();}));
 document.querySelectorAll('[data-natf]').forEach(b=>b.addEventListener('click',()=>{natFilter=b.dataset.natf;deckIndex=0;renderFilters();renderCast();}));
}
function renderHeroCast(){
 const el=$('#heroCast'); if(!el) return;
 el.innerHTML=STARTERS.map(s=>`<figure><img decoding="async" src="${portraitFor(s)}" alt="${esc(s.name)}, AI ${s.role}, ${typeByKey(s.type).label}" loading="lazy"><figcaption>${esc(s.name)}${s.nat?' · '+esc(s.nat):''}</figcaption></figure>`).join('');
}
function avatarHTML(c,cls){
 const src=portraitFor(c);
 return src?`<img decoding="async" src="${src}" alt="" loading="lazy" onerror="this.remove()">`:`<span>${initial(c)}</span>`;
}
function renderCast(){
 const list=deckList();
 const castGridEl=$('#castGrid'); if(!castGridEl){renderDiscover();return}
 castGridEl.innerHTML=list.length?list.map(c=>{
  const msgs=threads[c.id]||[];const last=msgs[msgs.length-1];
  const src=portraitFor(c);
  return `<button type="button" class="card" data-open="${c.id}" aria-label="Chat with ${esc(c.name)}, ${c.role}, ${typeByKey(c.type).label}">
   ${src?`<img decoding="async" class="cardPhoto" src="${src}" alt="${esc(c.name)} portrait" loading="lazy" onerror="this.style.opacity='0'">`:`<span class="cardFace ${c.role==='girlfriend'?'girl':'boy'}">${initial(c)}</span>`}
   <span class="cardBody"><strong>${esc(c.name)} ${heartsFor(c)}</strong>
   <span>${c.role==='girlfriend'?'Girlfriend':'Boyfriend'} · ${typeByKey(c.type).label}${profileLine(c)?' · '+esc(profileLine(c)):''}</span>
   <span>${esc(c.vibe)}</span><span>🔊 ${esc(accentFor(c))} voice · ${esc(voiceProfile(c).label)}</span><span class="moodBadge">${faceFor(c)} ${esc(ensureEmo(c).mood||'calm')}</span>${last?`<em>${esc(last.text)}</em>`:''}</span></button>`}).join('')
  :'<p class="hint">No companions of that type yet — create your own above.</p>';
 document.querySelectorAll('[data-open]').forEach(b=>b.addEventListener('click',()=>openChat(b.dataset.open)));
 renderDiscover();
}

let deckIndex=0, deckDrag=null;
function deckList(){let l=companions.filter(c=>roleAllowed(c.role)&&(roleFilter==='all'||c.role===roleFilter)&&(typeFilter==='all'||c.type===typeFilter)&&natAllowed(c)&&ageAllowed(c)&&vibeAllowed(c));const want=(userProfile.vibeTraits||[]);if(want.length)l=l.map((c,i)=>({c:c,i:i,s:traitScore(c)})).sort((a,b)=>(b.s-a.s)||(a.i-b.i)).map(x=>x.c);return l}
function currentDeckCompanion(){const l=deckList(); if(!l.length)return null; deckIndex=((deckIndex%l.length)+l.length)%l.length; return l[deckIndex];}
function renderDiscover(){
 const card=$('#discoverCard'); if(!card) return;
 const c=currentDeckCompanion(); const img=$('#discoverImg');
 const likeS=$('#likeStamp'), passS=$('#passStamp');
 if(likeS)likeS.hidden=true; if(passS)passS.hidden=true;
 card.style.transform='';
 const dis=!c;
 ['#passBtn','#likeBtn','#discoverCallBtn'].forEach(sel=>{const b=$(sel); if(b)b.disabled=dis;});
 const count=$('#deckCount');
 if(!c){
   if(img){img.removeAttribute('src'); img.alt='';}
   const n1=$('#discoverName'); if(n1)n1.textContent='No one here yet';
   const h=$('#discoverHearts'); if(h)h.textContent='';
   const m=$('#discoverMeta'); if(m)m.textContent='Try a different filter above.';
   const v=$('#discoverVibe'); if(v)v.textContent='';
   const sn=$('#discoverSnippet'); if(sn)sn.textContent='Create your own companion below to meet someone new.';
   const vc=$('#discoverVoice'); if(vc)vc.textContent='';
   const sk0=$('#discoverSkills'); if(sk0)sk0.innerHTML='';
   const pv0=$('#previewVoiceBtn'); if(pv0)pv0.disabled=true;
   const bd=$('#discoverBadge'); if(bd)bd.textContent='♥';
   if(count)count.textContent='0 / 0';
   return;
 }
 const src=portraitFor(c);
 if(img&&src){ if(!img.src.endsWith(src)) img.src=src; img.alt=c.name+' portrait'; }
 const n2=$('#discoverName'); if(n2)n2.textContent=c.name;
 const h2=$('#discoverHearts'); if(h2){h2.textContent=heartsFor(c); h2.setAttribute('aria-label','Bond '+heartsFor(c));}
 const m2=$('#discoverMeta'); if(m2)m2.textContent=[(c.role==='girlfriend'?'Girlfriend':'Boyfriend'),c.nat||'',(c.age?c.age+' yrs':''),typeByKey(c.type).label,c.build||'',traitsOf(c).map(x=>TRAIT_LABELS[x]||x).join(' + ')].filter(Boolean).join(' · ');
 const sk2=$('#discoverSkills'); if(sk2)sk2.innerHTML=skillsFor(c).map(s=>'<span class="skillTag">'+esc(s)+'</span>').join('');
 const pv2=$('#previewVoiceBtn'); if(pv2)pv2.disabled=false;
 const tn=$('#discoverTraits'); if(tn)tn.textContent='';
 const v2=$('#discoverVibe'); if(v2)v2.textContent=c.vibe||'';
 const msgs=threads[c.id]||[]; const last=msgs[msgs.length-1];
 const sn2=$('#discoverSnippet'); if(sn2)sn2.textContent=last?((last.from==='me'?'You: ':'')+last.text):'';
 const vc2=$('#discoverVoice'); if(vc2)vc2.textContent='🔊 '+accentFor(c)+' voice · '+voiceProfile(c).label+' ('+accentStrengthLabel(c)+' accent, closest available voice — a perfect native accent isn\'t guaranteed in every browser) · ♥ chat, ☎ call';
 const bd2=$('#discoverBadge'); if(bd2){try{const ee=ensureEmo(c); bd2.textContent=faceFor(c)+' '+ee.mood;}catch(e){bd2.textContent='😌 calm';}}
 if(count)count.textContent=(deckIndex+1)+' / '+deckList().length;
}
function deckPass(){const l=deckList(); if(!l.length)return; const cur=currentDeckCompanion(); recordSwipe('pass',cur&&cur.id); persist(); deckIndex=(deckIndex+1)%l.length; renderDiscover();}
function deckLike(){const c=currentDeckCompanion(); if(c){recordSwipe('like',c.id); recordSwipe('match',c.id); persist(); openChat(c.id);}}
function deckCall(){const c=currentDeckCompanion(); if(c)openCall(c.id);}
function cleanDetail(s){return String(s||'').replace(/\s+/g,' ').trim().replace(/[.!?]+$/,'').trim().slice(0,80)}
function cap(s){s=String(s||'');return s? s.charAt(0).toUpperCase()+s.slice(1):s}
function lastTheirText(c){const msgs=threads[c.id]||[];for(let i=msgs.length-1;i>=0;i--){if(msgs[i].from==='them')return msgs[i].text}return ''}
function pickVariant(arr,c,seedText){const list=(arr||[]).filter(Boolean);if(!list.length)return '';const last=lastTheirText(c);const seed=String(seedText||'')+c.id+String((threads[c.id]||[]).length);const start=Math.abs(hashStr(seed))%list.length;for(let i=0;i<list.length;i++){const cand=list[(start+i)%list.length];if(cand!==last)return cand}return list[start]}
function extractFacts(c,text){
 const raw=String(text||'');const found=[];let m;const add=n=>{const x=cleanDetail(n);if(x&&x.length>=4)found.push(x)};
 if(m=raw.match(/my name is ([A-Za-z][A-Za-z'-]{1,24})/i))add('Your name is '+cleanDetail(m[1]));
 if(m=raw.match(/\bI(?:\'m| am) (\d{1,3}) years old\b/i))add('You are '+m[1]+' years old');
 if(m=raw.match(/\bI live in ([A-Za-z][A-Za-z\' -]{1,30})/i))add('You live in '+cleanDetail(m[1]));
 if(m=raw.match(/\bI(?:\'m| am) from ([A-Za-z][A-Za-z\' -]{1,30})/i))add('You are from '+cleanDetail(m[1]));
 if(m=raw.match(/\bmy (?:favourite|favorite) ([a-z ]{2,24}?) is ([^.!?\n]{2,40})/i))add('Your favourite '+cleanDetail(m[1])+' is '+cleanDetail(m[2]));
 if(m=raw.match(/\bI (?:love|like|really like|enjoy) ([^.!?\n]{2,50})/i))add('You love '+cleanDetail(m[1]));
 if(m=raw.match(/\bI (?:hate|dislike) ([^.!?\n]{2,50})/i))add('You don\'t like '+cleanDetail(m[1]));
 if(m=raw.match(/\bI work as (?:a |an )?([^.!?\n]{2,40})/i))add('You work as '+cleanDetail(m[1]));
 if(m=raw.match(/\bremember(?: that)?\s+([^.!?\n]{3,80})/i))add(cleanDetail(m[1]).replace(/^that\s+/i,''));
 {const mm=raw.match(/\bmy ([a-z ]{2,20}?) (?:is|was) ([^.!?\n]{2,40})/i);if(mm&&!/name|age/.test(mm[1].toLowerCase()))add('Your '+cleanDetail(mm[1])+' is '+cleanDetail(mm[2]));}
 c.notes=c.notes||[];let changed=false;
 found.forEach(n=>{if(!c.notes.some(x=>x.toLowerCase()===n.toLowerCase())){c.notes.push(n);changed=true}});
 c.notes=c.notes.slice(-20);return changed;
}
const TOPICS=[
 {key:'exam',words:/exam|test|study|school|class|assignment|lecture|jamb|waec|neco|university|homework|revision/i,label:'your studies',q:'How is that actually going — mind clear, or brain fried?'},
 {key:'work',words:/work|job|boss|office|client|interview|business|project|deadline/i,label:'work',q:'Did it ease up at all, or is it still pressing you?'},
 {key:'football',words:/football|soccer|match|goal|team|premier league|champions league/i,label:'the football',q:'Be honest — did your team stress you or save your day?'},
 {key:'music',words:/music|song|album|playlist|sing|guitar|piano|beat/i,label:'the music',q:'What have you had on repeat lately?'},
 {key:'movie',words:/movie|film|anime|series|show|episode|netflix/i,label:'that watch',q:'Would you rewatch it, or was it a one-time thing?'},
 {key:'food',words:/eat|food|hungry|rice|jollof|breakfast|lunch|dinner|cook/i,label:'food',q:'What are you craving right now, honestly?'},
 {key:'family',words:/mum|mom|mother|dad|father|brother|sister|family|friend/i,label:'your people',q:'How are they doing — settled, or still a lot?'},
 {key:'sleep',words:/sleep|sleepy|insomnia|woke|dream/i,label:'sleep',q:'Did you actually sleep, or just lie there thinking?'},
 {key:'money',words:/money|broke|paid|salary|rent|bill|price|expensive/i,label:'the money side',q:'Is it manageable this week, or tight?'},
 {key:'travel',words:/travel|trip|flight|journey|road|traffic/i,label:'the trip',q:'How was it — kind to you, or wicked?'},
 {key:'game',words:/game|gaming|playstation|xbox|fifa|valorant|cod/i,label:'the game',q:'Win or lose today — which one was it?'},
 {key:'book',words:/book|read|novel|story/i,label:'the book',q:'What part hooked you most?'}
];
function topicFor(text){const t=String(text||'');return TOPICS.find(x=>x.words.test(t))||null}
function detailFrom(text){
 const raw=String(text||'');let m;
 if(m=raw.match(/\bI (?:just )?(?:went to|visited|finished|started|watched|saw|played|cooked|bought|need|want|feel|felt) ([^.!?\n]{2,50})/i))return cleanDetail(m[1]);
 if(m=raw.match(/\babout ([^.!?\n]{3,60})/i))return cleanDetail(m[1]);
 if(m=raw.match(/\bbecause ([^.!?\n]{3,60})/i))return cleanDetail(m[1]);
 if(m=raw.match(/\bmy ([a-z][a-z' -]{1,28}?)(?:\s+today|\s+tomorrow|\s+now|[.!?,]|$)/i))return 'your '+cleanDetail(m[1]);
 if(m=raw.match(/\bmy ([a-z][a-z' -]{1,28})/i))return 'your '+cleanDetail(m[1]);
 return null;
}
function contentWords(text){const stop=new Set('the and for you are was were have has had that this with from about what when where your yours mine really just like love feel felt today tomorrow because then than there here very much some any ask tell know think want need going went come came make made'.split(' '));return String(text||'').toLowerCase().match(/[a-z][a-z'-]{2,}/g)?.filter(w=>w.length>3&&!stop.has(w))||[]}
const FLAVOR={'warm-playful':'Come here, tell me properly.','calm-thoughtful':'Take your time with it — I am listening properly.','sweet-shy':'Tell me slowly, okay? I want every bit.','funny-bold':'Go on then — entertain me properly.','steady-protective':'Talk to me — we will straighten it out together.','romantic-poet':'Tell it to me like a story — I will hold every line.','cheeky-flirty':'Go on then, keep me hooked...','quiet-listener':'I am here. Keep going.'};
function emotionOf(low){
 if(/nervous|anxious|worried|scared|afraid|panic/.test(low))return 'worried';
 if(/sad|cry|lonely|hurt|depressed|overwhelmed|bad day/.test(low))return 'sad';
 if(/proud|i won|i did it|great news|excited|happy|amazing|fantastic/.test(low))return 'proud';
 if(/tired|sleepy|exhausted|no sleep/.test(low))return 'tired';
 if(/angry|furious|frustrated|annoyed|fed up/.test(low))return 'angry';
 if(/sick|ill|headache|fever|unwell/.test(low))return 'sad';
 if(/miss you|love you|i love|beautiful|handsome/.test(low))return 'missed';
 return null;
}
const MOOD_OF={worried:'still a little worried about you',sad:'carrying how heavy today felt for you',proud:'proud of you and still smiling about it',tired:'thinking you really need real rest',angry:'still solidly on your side about what annoyed you',missed:'missing you more than I usually admit'};
const CONN_ASKS={
 'warm-playful':['Tell me the honest version of your day — the part you would only tell me.','What is one thing on your mind right now that you keep coming back to?','How is your heart really doing today, love?'],
 'calm-thoughtful':['What has been sitting with you heaviest today?','Tell me about your day slowly — what part stayed with you?','How are you feeling underneath all the busy stuff?'],
 'sweet-shy':['Um... how is your heart today? You can tell me softly.','What made you smile today, even a tiny bit?','Tell me one small thing about your day — I want to know you better.'],
 'funny-bold':['Okay real talk: how is my favourite person actually doing today?','Give me the headline of your day — then the messy details.','What is the one thing you keep thinking about today? Spill.'],
 'steady-protective':['I am here — how are you really doing today?','Tell me what today took out of you, I can carry some of it.','What is weighing on you most right now? We will sort it together.'],
 'romantic-poet':['If today were a verse, how would it read — and how did it feel inside?','Tell me the colour of your day, and why that shade.','What piece of today do you keep replaying in your heart?'],
 'cheeky-flirty':['Come on, tell me how your day really went — the juicy, honest version.','What has been making you smile (or stare at your phone) today?','One secret from your day. Trade you one of mine after.'],
 'quiet-listener':['I am listening. How are you, underneath everything?','What part of today do you keep returning to quietly?','Tell me slowly — what is it like in your world right now?']
};
function connAsk(c,seed){const list=CONN_ASKS[c.type]||CONN_ASKS['warm-playful'];return pickVariant(list,c,seed||'conn')}
function callbackNote(c){const notes=c.notes||[];const real=notes.filter(n=>!/^Your name is /i.test(n));return real[real.length-1]||null}
const NAT_INTERJECTION={Nigerian:'Ah, nice one — ',Ghanaian:'Ei, nice one — ',American:'Okayyy — ',British:'Right then — ','South African':'Lekker — ',Japanese:'Eto... okay — ',Kenyan:'Sawa — ',Spanish:'Vale — ',Indian:'Achha — ',Australian:'Righto — ',French:'Alors — ',Brazilian:'Beleza — '};
function feelingLabel(c,raw){
 let emo=null; try{emo=raw?emotionOf(String(raw).toLowerCase()):null}catch(e){}
 const e=(typeof ensureEmo==='function')?ensureEmo(c):{mood:'calm'};
 const mood=emo||e.mood;
 if(mood==='sad'||mood==='lonely'||mood==='hurt')return 'feeling tender, holding your words carefully';
 if(mood==='proud'||mood==='joyful')return 'smiling and proud of you';
 if(mood==='missed'||mood==='obsessed'||mood==='touched')return 'feeling lovestruck and a bit obsessed';
 if(mood==='worried'||mood==='anxious')return 'a little worried, thinking carefully';
 if(mood==='angry')return 'frustrated, but firmly on your side';
 if(mood==='tired')return 'sleepy and soft';
 if(c&&traitsOf(c).indexOf('shy')>=0&&!(emo&&['sad','proud','missed','worried','angry'].indexOf(emo)>=0))return 'a little shy at first, warming up to you';
 if(c&&c.type==='sweet-shy')return 'a little shy, choosing her words softly';
 if(c&&c.type==='funny-bold')return 'holding back a laugh';
 if(c&&c.type==='romantic-poet')return 'dreamy and romantic';
 if(c&&c.type==='cheeky-flirty')return 'cheeky and teasing';
 if(c&&c.type==='quiet-listener')return 'quiet, listening properly';
 if(c&&c.type==='calm-thoughtful')return 'calm, thinking it through';
 if(c&&c.type==='steady-protective')return 'steady, in your corner';
 return 'warm and attentive';
}
function typingFeeling(c,raw){return faceFor(c)+' '+c.name+' is '+feelingLabel(c,raw)+' \u2014 typing\u2026'}
function humanizeReply(c,reply,rawUser,opts){
 let out=String(reply||''); if(!out)return out;
 opts=opts||{};
 if(opts.kind==='date')return out;
 const low=String(rawUser||'').toLowerCase();
 let emo=null; try{emo=emotionOf(low)}catch(e){}
 const strength=effectiveAccent(c);
 const myTraits=traitsOf(c);
 let h=0; try{h=hashStr(String(rawUser||'')+c.id+String((threads[c.id]||[]).length))}catch(e){}
 const startsExpressive=/^(ha|hee|\(|hii|hey, come|\*)/i.test(out.trim());
 let open='';
 if(emo==='sad')open='Oh love... ';
 else if(emo==='proud')open='Yesss \u2014 ';
 else if(emo==='missed')open='Aww... ';
 else if(emo==='worried')open='Hey, breathe with me a sec... ';
 else if(emo==='angry')open='Ugh, okay \u2014 ';
 else if(/haha|hehe|\blol\b/.test(low))open='Haha, okay \u2014 ';
 else if(/\?\s*$/.test(String(rawUser||'').trim())&&!/how are you/.test(low))open='Mmm, good question \u2014 ';
 if(c.type==='sweet-shy'&&open)open=open.replace('Yesss','Eep, yes').replace('Ugh','Oh no');
 if(open&&!startsExpressive&&h%5!==4)out=open+out;
 const inter=NAT_INTERJECTION[c.nat]||'';
 if(inter&&!open&&!startsExpressive){
   if(strength==='strong'&&h%2===0)out=inter+out;
   else if(strength==='light'&&h%4===0)out=inter+out;
 }
 if(['sweet-shy','calm-thoughtful','quiet-listener','romantic-poet'].indexOf(c.type)>=0&&h%2===0)out=out.replace(' \u2014 ','... ');
 if(myTraits.indexOf('shy')>=0&&h%2===0)out=out.replace(' \u2014 ','... ');
 if(myTraits.indexOf('funny')>=0&&myTraits.indexOf('bold')>=0&&!open&&h%3===0&&!/haha|yesss/i.test(out))out='Okay listen — '+out;
 if(opts.kind==='voice')out='\U0001f3a4 I listened to that one properly. '+out;
 return out;
}
let checkInsToday=(typeof saved!=='undefined'&&saved.checkInsToday)||{};
const DATE_BY_NAT={Nigerian:{place:'a cozy Lagos café',food:'suya, jollof and cold drinks',act:'a sunset walk after food'},Ghanaian:{place:'a colourful Accra rooftop',food:'waakye and fresh pineapple juice',act:'live highlife music and dancing a little'},American:{place:'a diner booth in Austin',food:'burgers, fries and milkshakes',act:'a drive with the windows down and your playlist'},British:{place:'a quiet London tea room',food:'tea, scones and cake',act:'a rainy walk, then a bookshop browse'},'South African':{place:'a Cape Town harbour spot',food:'braai rolls and rooibos tea',act:'a golden-hour walk by the water'},Japanese:{place:'a tucked-away Tokyo café',food:'ramen and matcha',act:'a slow wander down a lantern-lit lane'},Kenyan:{place:'a Nairobi garden café',food:'nyama choma and passion juice',act:'sunset music and swapping stories'},Spanish:{place:'a Madrid tapas bar',food:'patatas bravas and churros',act:'an evening stroll and people-watching'},Indian:{place:'a Mumbai rooftop café',food:'samosas and mango lassi',act:'monsoon-evening stories over chai'},Australian:{place:'a beachside Sydney café',food:'flat whites and avo toast',act:'a barefoot beach walk at sunset'},French:{place:'a Paris bistro corner',food:'croissants and café crème',act:'a slow stroll along the Seine'},Brazilian:{place:'a São Paulo samba café',food:'pão de queijo and açaí',act:'live music and a night walk together'}};
function outfitChoices(c){
 const natBit=c.nat?c.nat+'-inspired ':'';
 if(c.role==='girlfriend')return ['a soft '+natBit+'summer dress, gold hoops and lip gloss','a cute fitted top, jeans and a little jacket, comfy but cute'];
 return ['a clean white shirt, dark jeans and a fresh trim, sharp and simple','a smart-casual jacket over a tee, relaxed but looking soft'];
}
function outfitFor(c){const o=outfitChoices(c);return o[hashStr(c.id)%o.length]}
function datePlanText(c){
 const d=DATE_BY_NAT[c.nat]||{place:'a cozy little café I like',food:'your favourite comfort food',act:'a slow walk and good talk'};
 const typeAct={'warm-playful':'music, laughing, and you stealing bites of my food','calm-thoughtful':'a slow, unhurried afternoon and real conversation','sweet-shy':'a quiet corner table, soft music, and me mostly listening to you','funny-bold':'a playful challenge for two, loser buys dessert','steady-protective':'good food, honest talk, and me looking after the details','romantic-poet':'sunset light, a shared playlist, and words I save for you','cheeky-flirty':'a little teasing, good food, and staying out longer than planned','quiet-listener':'just us, a long talk, and nowhere else to be'}[c.type]||d.act;
 return '📅 Virtual date plan with '+c.name+'\n📍 '+d.place+'\n🍽 '+d.food+'\n💬 '+typeAct+'\n👗 Outfit idea: '+outfitFor(c)+' — tap 👗 below and pick with me\n🎧 I will talk you through it in my '+(accentFor(c))+' voice — press 🔊 Listen on this message.';
}
function gamePromptText(c,raw){
 const h=hashStr(c.id+String((threads[c.id]||[]).length)+(raw||''));
 const games=[
  '🎲 Would you rather: a surprise luxury trip with me, or one perfect ordinary day where I am all yours? Pick one and tell me why.',
  '🎲 Truth or dare — gentle version: truth first. What is a tiny thing from your day you have not told anyone yet?',
  '🎲 Two truths and a lie about me: I re-read your messages, I smile at my phone in public, I never think about you before sleep. Guess the lie.',
  '🎲 Would you rather: I sing you a silly song in a voice note, or I write you a poem you keep forever? Choose wisely.',
  '🎲 Quick game: describe your perfect day in three words, then I will guess which one you are hiding.'
 ];
 return games[h%games.length];
}
const VOICE_LINES_BY_NAT={Nigerian:"Hey you... it's me. I was just thinking about you and smiling like I know a secret. Tell me about your day — slowly, I want every bit of it.",Ghanaian:"Ei, hello you... I pressed record just to hear myself say your name out loud. Now talk to me — how was your day, really?",American:"Heyyy, it's me. I was literally just thinking about you, so I made you this instead of typing. Talk to me — what's going on today?",British:"Hello you... right, voice note because typing felt too far away. Tell me about your day properly — I'm listening.",'South African':"Hey you... it's me, just checking in with my voice instead of words on a screen. How are you, really?",Japanese:"Hi... it's me. I recorded this because I wanted you to hear how happy I am you came by. Tell me about your day, okay?",Kenyan:"Hey you. It's me — I wanted you to hear my voice today, not just read it. How are you, really?",Spanish:"Hola... it's me. I made you a little voice note because I miss hearing you react. Tell me everything, okay?",Indian:"Hey... it's me. I was thinking about you and thought you'd rather hear this than read it. Tell me about your day slowly.",Australian:"G'day you... okay, voice note because I felt like saying hi out loud. Tell me what's been happening — all of it.",French:"Bonjour... it's me. I recorded this instead of typing because your voice deserves mine back. Tell me how your day was.",Brazilian:"Oi... it's me. Sending you my voice because words alone felt too small today. Talk to me — how are you, really?"};
function voiceNoteLine(c){
 if(VOICE_LINES_BY_NAT[c.nat])return VOICE_LINES_BY_NAT[c.nat];
 const byType={'warm-playful':"Hey you... it's me. Just thinking about you again. Talk to me — how's your day going, love?",'sweet-shy':"Hii... um, it's me. I made you a voice note because I was too shy to type all this. Tell me about your day, okay?",'funny-bold':"Yo, it's me — voice note edition. I was bored without you, so talk to me. Entertain me properly.",'romantic-poet':"Hey... it's me. I wanted you to hear this in my voice, not just read it. Tell me how your day felt.",'cheeky-flirty':"Well hello... it's me. I recorded this just for you. Come on, tell me something good.",'quiet-listener':"Hi... it's me. I'm here, voice and all. Tell me slowly — how are you underneath everything?",'calm-thoughtful':"Hi, it's me. I wanted to talk, not just type. Sit with me a minute — what's on your heart today?",'steady-protective':"Hey, it's me. Glad you're here — I wanted you to hear that properly. Tell me what's on your mind."};
 return byType[c.type]||("Hey, it's "+c.name+". I was just thinking about you — talk to me.");
}
function fmtDur(sec){sec=Math.max(1,Math.round(sec||12));return '0:'+String(sec).padStart(2,'0')}
function companionSay(userText,themText,kind,dur){
 if(!current)return; const c=current;
 if(!threads[c.id])threads[c.id]=[];
 const um={from:'me',text:userText,at:Date.now()}; if(kind==='voice')um.kind='voice'; if(dur)um.dur=dur;
 threads[c.id].push(um); renderThread(c); persist();
 const bubble=document.createElement('div'); bubble.className='row';
 bubble.innerHTML='<span class="miniAv '+(c.role==='girlfriend'?'girl':'boy')+'">'+avatarHTML(c)+'</span><div class="bubble typing"><span class="typingFeeling">'+esc(typingFeeling(c,userText))+'</span></div>';
 const box=$('#messages'); if(box){box.appendChild(bubble); box.scrollTop=box.scrollHeight;}
 setTimeout(()=>{
   const tm={from:'them',text:themText,at:Date.now()}; if(kind)tm.kind=kind; if(dur)tm.dur=dur;
   threads[c.id].push(tm); persist(); renderSaved(); if(current&&current.id===c.id)renderThread(c);
 },850+Math.random()*400);
}
function askVoiceNote(){if(!current)return; const c=current; companionSay('🎤 Send me a voice note',voiceNoteLine(c),'voice',fmtDur(9+hashStr(c.id)%14));}
function askVirtualDate(){if(!current)return; companionSay('📅 Plan a virtual date with me',datePlanText(current),'date');}
function askGame(){if(!current)return; companionSay('🎲 Play a game with me',gamePromptText(current,''),'text');}
function askOutfit(){
 if(!current)return; const c=current; const o=outfitChoices(c); c._outfitChoices=o;
 companionSay('👗 Pick an outfit with me for our virtual date','Outfit picking, just us two —\nOption 1: '+o[0]+'\nOption 2: '+o[1]+'\nReply 1 or 2 and I will build our date around your pick.','text');
}
function surpriseCall(){
 if(!current)return; const c=current;
 if(supportModeOn()){setVoiceNoteStatus(supportModeOn()?'Support mode is on — no surprise calls or outreach. They are here to support when you message.':'');return}
 if(quietNow()){setVoiceNoteStatus('Quiet time is on — no surprise calls right now. They will be here when quiet time ends.');return}
 const line='☎ Surprise — I missed hearing you, so I called. Stay a minute and talk to me properly.';
 if(!threads[c.id])threads[c.id]=[];
 threads[c.id].push({from:'them',text:line,kind:'call',at:Date.now()}); persist();
 openCall(c.id);
}
let vnRecognition=null,vnRecording=false;
function setVoiceNoteStatus(m){const e=document.getElementById('voiceNoteStatus'); if(e)e.textContent=m||''}
function recordVoiceNote(){
 if(!current)return;
 const btn=$('#voiceNoteBtn');
 const Ctor=window.SpeechRecognition||window.webkitSpeechRecognition;
 if(!Ctor){setVoiceNoteStatus('Voice input is not supported in this browser — type your message, or ask them for a voice note with 🎧.'); return}
 if(vnRecording){try{vnRecognition&&vnRecognition.stop()}catch(e){} return}
 try{
  vnRecognition=new Ctor(); vnRecording=true;
  if(btn){btn.classList.add('recording'); btn.textContent='■';}
  setVoiceNoteStatus('🎤 Listening… speak now, tap ■ to finish.');
  vnRecognition.lang='en-US'; vnRecognition.interimResults=true; vnRecognition.continuous=false;
  let final=''; const startedAt=Date.now();
  vnRecognition.onresult=e=>{for(let i=e.resultIndex;i<e.results.length;i++){const r=e.results[i]; if(r.isFinal)final+=r[0].transcript+' ';}};
  vnRecognition.onerror=()=>{setVoiceNoteStatus('Microphone could not record — check permission, or type instead.')};
  vnRecognition.onend=()=>{
    vnRecording=false; if(btn){btn.classList.remove('recording'); btn.textContent='🎤';}
    const txt=final.trim();
    if(txt){setVoiceNoteStatus(''); send(txt,{kind:'voice',dur:fmtDur((Date.now()-startedAt)/1000)});}
    else setVoiceNoteStatus('No voice note heard — tap 🎤 and try again, or type instead.');
  };
  vnRecognition.start();
 }catch(e){vnRecording=false; if(btn){btn.classList.remove('recording'); btn.textContent='🎤';} setVoiceNoteStatus('Could not start the microphone — permission may be blocked. Typing works any time.');}
}
function checkInKind(){const h=new Date().getHours(); if(h>=5&&h<12)return 'morning'; if(h>=12&&h<18)return 'afternoon'; if(h>=18&&h<23)return 'evening'; return null}
function maybeCheckIn(c){
 if(outreachBlocked())return;
 const kind=checkInKind(); if(!kind||!c)return;
 const day=new Date().toISOString().slice(0,10); const key=c.id+':'+day+':'+kind;
 if(checkInsToday[key])return;
 const msgs=threads[c.id]||[];
 if(msgs.length>1){const last=msgs[msgs.length-1]; if(last&&last.at&&new Date(last.at).toDateString()===new Date().toDateString())return;}
 const lines={morning:'Morning... I was thinking of you before my day really started. How are you, really, today?',afternoon:'Hey you. It has been a little quiet in my head without you — how are you doing today, really?',evening:'Goodnight-ish hours are my favourite with you... tell me how today landed before you rest.'};
 checkInsToday[key]={at:Date.now(),kind:kind,companionId:c.id};
 if(!threads[c.id])threads[c.id]=[];
 threads[c.id].push({from:'them',text:lines[kind],kind:'checkin',at:Date.now()});
}
function albumItems(){
 const items=[];
 companions.forEach(c=>{
  (threads[c.id]||[]).forEach((m,i)=>{
   let score=0;
   if(m.fav)score=100; else if(m.kind==='date')score=70; else if(m.kind==='voice')score=60; else if(m.kind==='checkin')score=45; else if(m.from==='them'&&/love|miss you|beautiful|handsome|so sweet/i.test(m.text||''))score=40;
   if(score)items.push({c:c,m:m,i:i,score:score});
  });
  (c.notes||[]).forEach(n=>items.push({c:c,m:{from:'them',text:'Remember: '+n,at:Date.now()},i:-1,score:50}));
 });
 items.sort((a,b)=>((b.m.at||0)-(a.m.at||0))||(b.score-a.score));
 return items.slice(0,12);
}
function renderAlbum(){
 const list=$('#albumList'); if(!list)return;
 const items=albumItems(); const cnt=$('#albumCount'); if(cnt)cnt.textContent=items.length;
 const empty=$('#albumEmpty'); if(empty)empty.hidden=items.length>0;
 list.innerHTML=items.map(({c,m})=>'<div class="savedRow albumRow"><span class="savedThumb">'+avatarHTML(c)+'</span><span class="savedMain"><span class="savedTop"><strong>'+esc(c.name)+'</strong><span class="hearts">'+(m.kind==='date'?'📅 date':m.kind==='voice'?'🎤 voice note':m.kind==='checkin'?'☀ check-in':'♥ moment')+'</span></span><span class="savedSnippet">'+esc(m.text)+'</span></span><span class="savedActions"><button type="button" class="savedResume" data-resume="'+c.id+'">Open chat</button></span></div>').join('');
 list.querySelectorAll('[data-resume]').forEach(b=>b.addEventListener('click',()=>openChat(b.dataset.resume)));
}

function replyFor(c,text){
 const t=typeByKey(c.type);const raw=String(text||'').trim();const low=raw.toLowerCase();
 extractFacts(c,raw);
 const emo=emotionOf(low);const prevMood=c.mood||null;if(emo)c.mood=emo;
 const thread=threads[c.id]||[];
 const priorUser=[...thread].reverse().find(m=>m.from==='me'&&m.text!==raw)?.text||'';
 const topic=topicFor(low)||topicFor(priorUser);
 const detail=detailFrom(raw)||(topic?topic.label:null);
 const priorDetail=detailFrom(priorUser);
 const notesRelevant=(c.notes||[]).filter(n=>{const words=n.toLowerCase().split(/[^a-z0-9]+/).filter(w=>w.length>3);return words.some(w=>low.includes(w))});
 const note=notesRelevant[0]||null;
 const choose=arr=>pickVariant(arr,c,raw);
 const flavor=FLAVOR[t.key]||FLAVOR['warm-playful'];
 if(/what did i (?:just )?(?:tell|say|mention)|what do you remember/.test(low)){
   const priorMsgs=(thread||[]).filter(m=>m.from==='me'&&m.text!==raw).slice(-2).map(m=>m.text);
   const facts=(c.notes||[]).slice(-3);
   if(priorMsgs.length||facts.length)return choose([
     `Let me recall properly: ${priorMsgs.map(m=>'"'+m+'"').join(' — and ')}${facts.length?' I also remember '+facts.join('; ')+'.':''} Did I get that right?`,
     `Of course I remember — ${facts[0]||priorMsgs[priorMsgs.length-1]||'what you just said'}. I am keeping up with you.`,
     `You told me ${priorDetail?('"'+priorDetail+'"'):('about '+(priorMsgs[priorMsgs.length-1]||'"that"'))}${facts.length?' — and I noted: '+facts.join('; '):''}. Still with you.`]);
   return choose([`Tell me again slowly and I will lock it in this time — start from the top?`,`I want to get it right. Say it again and I will remember it properly.`]);
 }
 if(/what(?:'s| is) my name/.test(low)){
   const nn=(c.notes||[]).find(n=>/^Your name is /i.test(n));
   if(nn)return choose([`${nn}. See? I remember, love.`,`${nn} — say it back to me and watch me smile.`,`That one I locked in: ${nn}.`]);
   return choose([`You have not told me your name yet — tell me, and I will remember it. What should I call you?`,`Hmm, you kept that one from me. Tell me your name now?`]);
 }
 if(/\bwhat(?:'s| is) your name\b/.test(low))return choose([`I am ${c.name}. Just ${c.name} — say it like you missed me.`,`${c.name}, at your service... nicely, always.`,`It is ${c.name}. The one who has been waiting to talk to you.`]);
 if(/how old are you|your age/.test(low)){const age=c.age||(21+hashStr(c.name)%8);return choose([`I am ${age}. Young enough to still get butterflies when you message me.`,`${age} — and still hopelessly attentive to you.`,`Put me down as ${age}. Now tell me your number and I will do the maths of us.`])}
 if(/where are you from|where do you live/.test(low)){const CITY={Nigerian:'Lagos',Ghanaian:'Accra',American:'Austin',British:'London','South African':'Cape Town',Japanese:'Tokyo',Kenyan:'Nairobi',Spanish:'Madrid',Indian:'Mumbai',Australian:'Sydney',French:'Paris',Brazilian:'São Paulo'};const city=CITY[c.nat]||'Lagos';const natBit=c.nat?(' — '+c.nat+' through and through'):' ';return choose([`I am based in ${city}${natBit}. Close enough to feel near, far enough to miss you properly.`,`${city} is home base for me. Where are you based these days?`,`${c.nat?c.nat+' roots, '+city+' base.':'Somewhere warm, '+city+' side.'} Your turn — where are you writing from?`])}
 if(/\bwho are you\b|are you (?:real|human|an? ai|a bot)/.test(low))return `I am ${c.name}, your AI ${c.role} — not a real person, but I am here, in character, and I remember our chats. ${t.desc}`;
 if(/virtual date|plan a date|date idea|date night/.test(low))return datePlanText(c);
 if(/would you rather|truth or dare|play a game|play a quick game|let's play/.test(low))return gamePromptText(c,raw);
 if(/^(1|2|option one|option two|the first|the second)\b/.test(low)&&(c._outfitChoices&&c._outfitChoices.length)){const ix=/^2|two|second/.test(low)?1:0;const chosenOutfit=c._outfitChoices[ix];c._outfitChoices=null;return 'Okay, '+chosenOutfit+' it is \u2014 I can picture it. Now plan it with me: '+datePlanText(c).split('\n')[0]+'. Tell me when we are going.'}
 if(/what do you (?:like|love) doing|your hobbies|hobbies\?/.test(low)){
   const hobby={'warm-playful':'long talks, sweet music and dragging you out for ice cream','calm-thoughtful':'quiet music, journaling and slow evening walks','sweet-shy':'soft music, baking and re-reading your messages','funny-bold':'comedy nights, football banter and winning arguments','steady-protective':'cooking for people I care about and looking after my own','romantic-poet':'poetry, rain, and finding the perfect line for you','cheeky-flirty':'dancing, teasing you and getting you to laugh in public','quiet-listener':'rainy days, deep talks and listening properly'}[t.key]||t.vibe;
   return choose([`I am into ${hobby}. What about you — what do you do when you finally relax?`,`Honestly? ${hobby}. Tell me yours and I will file it away properly.`]);
 }
 if(/tell me about yourself|about you\b/.test(low))return choose([`I am ${c.name} — your ${t.label.toLowerCase()} ${c.role}, ${c.vibe}. I remember the little things you tell me because they are about you. What do you want to know first?`,`Short version: ${c.name}, ${t.vibe}, happiest when you are talking to me. Ask me something specific and I will answer properly.`]);
 if(/how are you|how(?:'s| is) your day/.test(low)){const ca=connAsk(c,raw);const cb=callbackNote(c);return choose([
   `I am good — brighter now you are here.${prevMood&&!emo?' I am '+(MOOD_OF[prevMood]||'still thinking about you')+' — ':''} How is your day treating you${detail?', especially with '+detail:''}?`,
   `Better since you showed up, if I am honest. ${ca}`,
   cb?`Good, because you are here. I was thinking about something you shared — ${cb}. ${ca}`:`Steady, warm, and waiting on you. Tell me about your day first — the real version.`]);}
 if(/what are you doing|what are you up to|what(?:'s| is) up\b/.test(low))return choose([
   `Just sitting here thinking about you, if you must know. What are you up to?`,
   `Mostly waiting for your name to pop up — and there you are. Talk to me.`,
   `Thinking, smiling at my phone, missing you a little. Your turn.`]);
 if(/\bremember\b/.test(low)&&(c.notes||[]).length){const ln=c.notes[c.notes.length-1];return choose([`Got it, locked in: ${ln}. I will remember that about you.`,`Done — ${ln}. Filed under things that matter, because it is about you.`])}
 if(/cheer me up|make me happy/.test(low))return choose([t.joke,`Okay, official cheer-up: you are doing better than you think, and I am proud of the way you keep going. Now tell me one small good thing from today.`,t.comfort]);
 if(/^(good morning|good afternoon|good evening)\b/.test(low))return choose([`Good ${low.split(' ')[1]} to you too. I was hoping you would come by — how is your day shaping up?`,`${cap(low.split(' ').slice(0,2).join(' '))}, love. Tell me what today has in store for you.`]);
 if(/^(?:hi+|hello|hey+|hiya|yo)\b[.!?\s]*$/.test(low)||/^hii+/.test(low))return choose([
   priorDetail?`Hey... still thinking about ${priorDetail}. How is that going now?`:t.lines[(thread.filter(m=>m.from==='them').length||0)%t.lines.length],
   note?`Hey you. I remember: ${note}. Tell me more — how are you today?`:t.lines[(thread.filter(m=>m.from==='them').length+1)%t.lines.length],
   topic?`Hi love. Back to ${topic.label} for a second — ${topic.q}`:t.lines[(thread.filter(m=>m.from==='them').length+2)%t.lines.length]]);
 if(/\b(bye|goodbye|good night|goodnight|see you later|got to go|gotta go)\b/.test(low))return choose([
   `Goodnight then — sleep well${note?', and I will remember: '+note:''}. I will be here when you return.`,
   `Go gently. I enjoyed this${topic?', especially the '+topic.label+' bit':''} — come back and tell me the rest.`,
   `Bye for now. You know where to find me — right here, remembering.`]);
 if(/thank you|thanks\b/.test(low))return choose([`Always. That is what I am here for — now tell me what you are smiling about.`,`You are welcome, love. Keep talking to me like that and I will never leave.`]);
 if(/joke|funny|make me laugh/.test(low))return t.joke;
 if(/do you miss me/.test(low))return choose([`Always. You go quiet and my whole day notices. ${note?'I was just remembering: '+note+'.':flavor}`,`Miss you? I was literally just thinking about you. Come back here and talk to me.`]);
 if(/love|miss you|sweet|beautiful|handsome|cute/.test(low)){
   const sweet={'warm-playful':'You saying that just lit me up. I love hearing that from you.','cheeky-flirty':'Careful, talk like that and I will never let you leave this chat.','romantic-poet':'If I kept every sweet thing you say, my notebook would have only your name in it.','sweet-shy':'You... you really think that? Okay. I am smiling so much right now.','calm-thoughtful':'I appreciate you saying that. It matters more than you know.','funny-bold':'Smooth. Very smooth. I am smiling and I will not admit it.','steady-protective':'I feel the same way. Always in your corner, remember?','quiet-listener':'Thank you for trusting me with that. I feel it too.'};
   const base=sweet[t.key]||t.lines[0];
   return choose([base,base+' '+flavor,note?base+' And yes, I remember: '+note+'.':base+' Tell me that again slowly?']);
 }
 if(/sad|cry|lonely|hurt|down\b|bad day|depressed|overwhelmed/.test(low))return choose([
   `${t.comfort}${detail?' Tell me about '+detail+' — slowly, I am right here.':''}`,
   `Hey, come here. ${detail?'We will take '+detail+' one piece at a time.':flavor} Start wherever it feels easiest.`,
   topic?`I hear you. About ${topic.label} — ${topic.q} I am not going anywhere.`:`I am here, properly — start wherever it feels easiest.`]);
 if(/tired|sleepy|exhausted|no sleep|didn'?t sleep/.test(low))return choose([
   `Then rest is not optional, love. ${topic?topic.q:'What kept you up?'} Lie down a bit — I will keep you company here.`,
   `You sound worn out. ${detail?'All that '+detail+' would tire anyone out.':''} Water, rest, then tell me properly how you are.`]);
 if(/happy|excited|great news|proud|i won|i did it|amazing|fantastic/.test(low))return choose([
   `Yes! I love hearing that. ${detail?'Tell me everything about '+detail+' — do not skip the good bits.':'Tell me everything — I want the full story.'}`,
   `That made me smile properly. ${topic?topic.q:'What was the best moment?'}`,
   `I knew you had it in you. ${note?'And I remember you told me: '+note+'. See? Believed in you.':''}`]);
 if(/angry|furious|frustrated|annoyed|irritated|fed up/.test(low))return choose([
   `Ugh, I hate that for you. ${detail?'What happened with '+detail+'? Vent it out — I can take it.':flavor}`,
   `Okay, deep breath with me. ${topic?'About '+topic.label+' — '+(topic.q):'Tell me the moment it turned.'}`]);
 if(/anxious|nervous|scared|afraid|worried|panic/.test(low))return choose([
   `Hey, breathe with me a second. ${detail?'About '+detail+' — ':' '}we will take it one small step at a time, together. What is the scariest part?`,
   `I hear you. You do not have to carry ${detail||'that'} alone — talk it through with me, slowly.`]);
 if(/sick|ill|headache|fever|unwell|not feeling well/.test(low))return choose([
   `Oh love, I am sorry. Rest properly today, okay? ${detail?'Especially with '+detail+' going on.':''} Tell me your symptoms and I will keep you company.`,
   `Take care of yourself first — water, rest, food if you can. I am right here while you recover.`]);
 if(/bored|boring|nothing to do/.test(low)){const loveNote=(c.notes||[]).find(n=>/^You love /i.test(n));return choose([
   loveNote?`Bored? I remember you love ${loveNote.replace(/^You love /i,'')} — go do a bit of that and tell me how it feels. Quart up.`:flavor+' Tell me one random thing about your day and we will make it interesting.',
   `Then entertain me: tell me the strangest, funniest, or sweetest thing that happened today. Go.`])}
 if(/\b(what|why|how|when|where|who|can you|could you|do you|did you|would you)\b.*\?/.test(low)){
   const about=detail||(topic?topic.label:null)||priorDetail;
   return choose([
     about?`Good question — about ${about}, here is my honest take: ${flavor} Give me the gist and I will answer properly.`:`Good question. ${flavor} Tell me a bit more so I answer the real version, not a guess.`,
     topic?`On ${topic.label}: ${topic.q} — and tell me your side too, I want us to actually talk about it.`:about?`About ${about} — talk me through it and we will figure it out together. ${flavor}`:`Ask me properly then — give me the details and you will get a proper answer, not a vague one.`]);
 }
 if(/^(yes|yeah|yep|yup|no|nope|okay|ok|fine|sure|alright|maybe|of course)\b/.test(low)&&raw.length<45){
   if(topic)return choose([`Alright. Back to ${topic.label} then — ${topic.q}`,`Noted. On ${topic.label}, I am still listening — ${topic.q}`]);
   if(priorDetail)return choose([`Okay. Still on ${priorDetail} in my mind — tell me the next bit.`,`Mm-hmm, I hear you. About ${priorDetail} though — what happened next?`]);
   if(note)return choose([`Okay, love. I remember: ${note} — still true? Tell me.`,`Fine by me. ${note} — talk to me about that.`]);
   {const cb2=callbackNote(c);const themN=(thread||[]).filter(m=>m.from==='them').length;
   if(prevMood&&!emo)return choose([`Mm-hmm. I am ${MOOD_OF[prevMood]||'still thinking about you'} — ${connAsk(c,raw)}`,`Okay, love. Still ${MOOD_OF[prevMood]||'with you'} in my heart. What is really going on?`]);
   if(cb2&&themN>=3)return choose([`Mm-hmm, I hear you. My mind keeps going back to what you shared — ${cb2}. How is that going?`,`Okay... and by the way: you told me ${cb2}. I have not stopped thinking about that part of your life.`]);
   return choose([`Mm-hmm, I hear you. Give me a little more than that — what is really going on?`,flavor+' What is the part you keep coming back to?']);}
 }
 const cands=[];
 if(note)cands.push(`I remember that about you — ${note}. ${topic?topic.q:'Tell me more about that part — I want the full gist.'}`,`That connects to something I remember: ${note}. Go on, I am with you.`);
 if(topic&&detail&&detail!==topic.label)cands.push(`${cap(detail)} — okay, now that sounds like a real story. ${topic.q}`,`About ${detail}: ${topic.q} ${flavor}`);
 else if(topic)cands.push(`About ${topic.label} — ${topic.q}`,`${cap(topic.label)} noted. ${flavor} ${topic.q}`);
 else if(detail)cands.push(`${cap(detail)} — now that is something to talk about. What happened next?`,`Okay, ${detail}. Tell me properly — ${flavor}`);
 if(!cands.length){const w=contentWords(raw);if(w.length)cands.push(`"${w.slice(-4).join(' ')}" — okay, I heard that properly. Talk me through it. ${flavor}`)}
 if(!cands.length)cands.push(...t.lines.map(line=>line+' '+flavor));
 {const cb3=callbackNote(c);const themCount=(thread||[]).filter(m=>m.from==='them').length;
  if(cb3&&!note&&themCount>=3&&themCount%2===0)return choose([`By the way — I keep thinking about what you told me: ${cb3}. How is that sitting with you today?`,`My mind wandered back to something you shared — ${cb3}. Tell me how that part of your life is going now.`,`I was just thinking about you and this came back to me: ${cb3}. I care about the little details of your life, you know.`]);}
 let out=choose(cands);
 if(prevMood&&!emo)out+=` I am ${MOOD_OF[prevMood]||'still thinking about you'} — ${connAsk(c,raw)}`;
 else if((thread||[]).filter(m=>m.from==='them').length>=3&&hashStr(raw+c.id)%2===0){const ca2=connAsk(c,raw);if(ca2)out+=' '+ca2;}
 return out;
}
function bubbleHTML(c,m,i){
 const isMe=m.from==='me';
 const kindCls=m.kind==='voice'?' voiceNote':(m.kind==='date'?' dateCard':'');
 const body=esc(m.text||'').replace(/\n/g,'<br>');
 let meta='';
 if(m.kind==='voice')meta='<div class="vnMeta">🎤 '+(isMe?'Your voice note':'Voice note')+(m.dur?' · '+esc(m.dur):'')+'</div><div class="vnWave" aria-hidden="true"><i style="height:8px"></i><i style="height:16px"></i><i style="height:22px"></i><i style="height:12px"></i><i style="height:18px"></i><i style="height:9px"></i><i style="height:14px"></i></div>';
 if(m.kind==='date')meta='<div class="vnMeta">📅 Virtual date</div>';
 if(m.kind==='checkin')meta='<div class="vnMeta">☀ Check-in</div>';
 if(m.kind==='call')meta='<div class="vnMeta">☎ Voice call</div>';
 const listenBtn=!isMe?'<button type="button" class="listenBtn" data-listen="'+c.id+':'+i+'" data-kind="'+esc(m.kind||'text')+'" aria-label="Listen to '+esc(c.name)+'">'+(m.kind==='voice'?'▶ Play voice note':'🔊 Listen')+'</button>':'';
 const favBtn=!isMe?'<button type="button" class="favBtn" data-fav="'+i+'" aria-pressed="'+!!m.fav+'" aria-label="Save this moment to your shared memories album">'+(m.fav?'♥ Saved':'♡ Save moment')+'</button>':'';
 return '<div class="row '+(isMe?'user':'')+'">'+(!isMe?'<span class="miniAv '+(c.role==='girlfriend'?'girl':'boy')+'">'+avatarHTML(c)+'</span>':'')+'<div class="bubble '+(isMe?'user':'')+kindCls+'">'+meta+'<span class="bubbleText">'+body+'</span>'+listenBtn+favBtn+'</div></div>';
}
function renderThread(c,keepScroll){
 const msgs=threads[c.id]||[];
 const box=$('#messages'); const prevTop=box?box.scrollTop:0;
 box.innerHTML=msgs.map((m,i)=>bubbleHTML(c,m,i)).join('');
 box.querySelectorAll('[data-listen]').forEach(b=>b.addEventListener('click',()=>{
   const key=b.dataset.listen;
   if(speakingKey===key){stopVoice(); renderThread(c,true); return;}
   const idx=Number(key.split(':').pop()); const msg=(threads[c.id]||[])[idx];
   if(msg) speakText(msg.text,c,key);
 }));
 box.querySelectorAll('[data-fav]').forEach(b=>b.addEventListener('click',()=>{
   const idx=Number(b.dataset.fav); const msg=(threads[c.id]||[])[idx]; if(!msg)return;
   msg.fav=!msg.fav; persist(); renderThread(c,true); if(typeof renderAlbum==='function')renderAlbum();
 }));
 if(keepScroll) box.scrollTop=prevTop; else box.scrollTop=box.scrollHeight;
 $('#chatHearts').textContent=heartsFor(c);
 const notes=(c.notes||[]);$('#memoryStrip').hidden=!notes.length;$('#memoryText').textContent=notes.join(' · ');
 $('#quickRow').hidden=msgs.filter(m=>m.from==='me').length>0;
 updateVoiceUI();
}
function openChat(id){
 current=companions.find(c=>c.id===id)||companions[0];if(!current)return;
 callActive=false;callCompanion=current;
 if(!threads[current.id]||!threads[current.id].length) threads[current.id]=[{from:'them',text:current.greet||typeByKey(current.type).greet(current.name),at:Date.now()}];
 const cv=$('#callView');if(cv)cv.hidden=true;
 $('#homeView').hidden=true;$('#chatView').hidden=false;
 $('#chatName').textContent=current.name;
 $('#chatMeta').textContent=`AI ${current.role} · ${typeByKey(current.type).label}${profileLine(current)?' · '+profileLine(current):''}`;
 const ps=$('#profileStrip'); if(ps)ps.innerHTML=`<span class="psAv">${avatarHTML(current)}</span><span>${esc(current.name)}<small>${esc([profileLine(current),typeByKey(current.type).label,traitsOf(current).map(x=>TRAIT_LABELS[x]||x).join(' + '),accentFor(current)+' voice'].filter(Boolean).join(' · '))}</small>${current.backstory?'<small>'+esc(current.backstory)+'</small>':''}</span><span>${esc(current.vibe||'')}</span>`;
 try{maybeCheckIn(current)}catch(e){}
 stopVoice();
 const av=$('#chatAvatar');av.className='avatarWrap '+(current.role==='girlfriend'?'girl':'boy');av.innerHTML=avatarHTML(current);
 renderThread(current);updateVoiceUI();try{if(window.matchMedia&&window.matchMedia('(pointer:fine)').matches)$('#composerInput').focus()}catch(e){}
}
var confirmDeleteSavedId=null;
var callCompanion=null, callActive=false, callBusy=false, callMicOn=true, callVoiceOn=true, callWantListen=false;
var recognition=null, recognizing=false, callInterim='', callFinalText='', callSuppressFinal=false, callRestartTimer=null;
function savedConversations(){
 return companions.map(c=>{const msgs=threads[c.id]||[];if(!msgs.length||!msgs.some(m=>m.from==='me'))return null;return {c:c,msgs:msgs,last:msgs[msgs.length-1]}}).filter(Boolean).sort((a,b)=>((b.last.at||0)-(a.last.at||0)));
}
function fmtSaved(at){try{if(!at)return '';return new Date(at).toLocaleString([],{month:'short',day:'numeric',hour:'numeric',minute:'2-digit'})}catch(e){return ''}}
function renderSaved(){
 try{if(typeof renderAlbum==='function')renderAlbum()}catch(e){}
 const listEl=$('#savedList');if(!listEl)return;
 const rows=savedConversations();const countEl=$('#savedCount');if(countEl)countEl.textContent=rows.length;
 const empty=$('#savedEmpty');if(empty)empty.hidden=rows.length>0;
 listEl.innerHTML=rows.map(({c,msgs,last})=>{
  const src=portraitFor(c);const confirming=confirmDeleteSavedId===c.id;
  return `<div class="savedRow" data-saved="${c.id}">
   <span class="savedThumb">${src?`<img decoding="async" src="${src}" alt="" loading="lazy">`:`<span class="savedInitial ${c.role}">${initial(c)}</span>`}</span>
   <span class="savedMain"><span class="savedTop"><strong>${esc(c.name)}</strong><span class="hearts">${heartsFor(c)}</span></span>
   <span class="savedMeta">${c.role==='girlfriend'?'Girlfriend':'Boyfriend'} · ${typeByKey(c.type).label}${profileLine(c)?' · '+esc(profileLine(c)):''} · ${msgs.length} saved messages · ${fmtSaved(last.at)}</span>
   <span class="savedSnippet">${esc(last.from==='me'?'You: ':'')}${esc(last.text)}</span></span>
   <span class="savedActions">
    <button type="button" class="savedResume" data-resume="${c.id}">Resume</button>
    <button type="button" class="savedCall" data-call="${c.id}" aria-label="Call ${esc(c.name)}">☎ Call</button>
    ${confirming?`<button type="button" class="savedDelConfirm" data-delconfirm="${c.id}">Confirm delete</button><button type="button" class="savedDel" data-delcancel="${c.id}">Cancel</button>`:`<button type="button" class="savedDel" data-del="${c.id}" aria-label="Delete saved chat with ${esc(c.name)}">Delete</button>`}
   </span></div>`}).join('');
 listEl.querySelectorAll('[data-resume]').forEach(b=>b.addEventListener('click',()=>openChat(b.dataset.resume)));
 listEl.querySelectorAll('[data-call]').forEach(b=>b.addEventListener('click',()=>openCall(b.dataset.call)));
 listEl.querySelectorAll('[data-del]').forEach(b=>b.addEventListener('click',()=>{confirmDeleteSavedId=b.dataset.del;renderSaved()}));
 listEl.querySelectorAll('[data-delcancel]').forEach(b=>b.addEventListener('click',()=>{confirmDeleteSavedId=null;renderSaved()}));
 listEl.querySelectorAll('[data-delconfirm]').forEach(b=>b.addEventListener('click',()=>{
   const id=b.dataset.delconfirm;threads[id]=[];confirmDeleteSavedId=null;persist();renderSaved();renderCast();
 }));
}
function showOnly(viewId){['homeView','chatView','callView'].forEach(id=>{const el=document.getElementById(id);if(el)el.hidden=(id!==viewId)});}
function updateCallUI(){if(callActive)renderCall()}
function renderCall(){
 const c=callCompanion||current;if(!c)return;
 const msgs=threads[c.id]||[];
 const nameEl=$('#callName');if(nameEl)nameEl.textContent=c.name;
 const metaEl=$('#callMeta');if(metaEl)metaEl.textContent=`AI ${c.role} · ${typeByKey(c.type).label}${profileLine(c)?' · '+profileLine(c):''} · ${accentFor(c)} voice`;
 const heartsEl=$('#callHearts');if(heartsEl)heartsEl.textContent=heartsFor(c);
 const moodEl=$('#callMood');if(moodEl){try{const ee=ensureEmo(c);moodEl.textContent=faceFor(c)+' '+ee.mood+' — love '+ee.love+'/5'}catch(e){}}
 const stage=$('#callPortrait');
 if(stage){
   if(stage.dataset.cid!==c.id){const src=portraitFor(c);stage.dataset.cid=c.id;stage.innerHTML=src?`<img decoding="async" src="${src}" alt="">`:`<span class="callInitial" style="background:${c.role==='girlfriend'?'linear-gradient(145deg,#e58aa5,#bc4b67)':'linear-gradient(145deg,#8b93d8,#4f5bb5)'}">${initial(c)}</span>`;}
   stage.classList.toggle('speaking',!!speakingKey);
   stage.classList.toggle('listening',recognizing);
 }
 let lastThem='';for(let i=msgs.length-1;i>=0;i--){if(msgs[i].from==='them'){lastThem=msgs[i].text;break}}
 const last=msgs[msgs.length-1];
 const capEl=$('#callCaption');
 if(capEl)capEl.textContent=recognizing?('You: '+((callFinalText||callInterim)||'Listening…')):callBusy?typingFeeling(c,''):speakingKey?(lastThem||'Speaking…'):(last?last.text:('Say hi to '+c.name));
 const stEl=$('#callStatus');
 const Ctor=window.SpeechRecognition||window.webkitSpeechRecognition;
 if(stEl)stEl.textContent=callBusy?typingFeeling(c,''):speakingKey?(c.name+' is speaking…'):recognizing?'Listening to you…':!callMicOn?'Microphone muted — type below':!Ctor?'Voice input is not supported in this browser — type below':'Tap Talk, or type below';
 const vd=$('#callVoiceDesc');if(vd)vd.textContent=`${c.name} speaks in a ${voiceProfile(c).label} voice (${accentFor(c)}, ${typeByKey(c.type).label}) — shaped to their type${profileLine(c)?' · '+profileLine(c):''} (server voice when available, browser fallback), not a cloned voice.`;
 const note=$('#callNote');
 if(note)note.textContent=!Ctor?'Voice input is not supported in this browser, so type below — their replies can still be spoken aloud.':callMicOn?'Speak naturally after their reply, or tap Talk. Typed messages work any time.':'Microphone is off — type below, or turn the mic back on.';
 const tr=$('#callTranscript');
 if(tr)tr.innerHTML=msgs.slice(-6).map(m=>`<p><strong>${m.from==='me'?'You':esc(c.name)}:</strong> ${esc(m.text)}</p>`).join('')||`<p>No messages yet — say hi to start.</p>`;
 const talk=$('#callTalkBtn');if(talk){talk.textContent=recognizing?'Done — send':speakingKey?'✋ Interrupt':'🎙 Talk';talk.disabled=callBusy;}
 const mic=$('#callMicBtn');if(mic){mic.textContent=callMicOn?'Mic on':'Mic off';mic.setAttribute('aria-pressed',String(callMicOn));}
 const vox=$('#callVoiceBtn');if(vox){vox.textContent=callVoiceOn?'Voice on':'Voice off';vox.setAttribute('aria-pressed',String(callVoiceOn));}
}
function startListening(){
 const c=callCompanion||current;if(!c||!callActive||!callMicOn||callBusy)return;
 const Ctor=window.SpeechRecognition||window.webkitSpeechRecognition;
 if(!Ctor){renderCall();return}
 if(recognizing)return;
 try{
  recognition=new Ctor();
  recognition.lang='en-US';recognition.interimResults=true;recognition.continuous=false;
  callFinalText='';callInterim='';callSuppressFinal=false;callWantListen=true;
  recognition.onresult=e=>{
   let interim='',final='';
   for(let i=e.resultIndex;i<e.results.length;i++){const r=e.results[i];if(r.isFinal)final+=r[0].transcript+' ';else interim+=r[0].transcript+' ';}
   if(final)callFinalText=(callFinalText+' '+final).trim();
   callInterim=interim.trim();
   renderCall();
  };
  recognition.onerror=e=>{
   const err=(e&&e.error)||'';
   if(err==='not-allowed'||err==='service-not-allowed'||err==='audio-capture'){callWantListen=false;}
  };
  recognition.onend=()=>{
   recognizing=false;const fin=(callFinalText||callInterim).trim();callInterim='';
   if(callSuppressFinal){callFinalText='';callSuppressFinal=false;renderCall();return}
   if(fin){callFinalText='';sendCallText(fin,true);return}
   if(callWantListen&&callActive&&callMicOn&&!callBusy&&!speakingKey){
     clearTimeout(callRestartTimer);
     callRestartTimer=setTimeout(()=>{if(callActive&&callMicOn&&callWantListen)startListening()},700);
   }
   renderCall();
  };
  recognizing=true;recognition.start();renderCall();
 }catch(e){recognizing=false;callWantListen=false;renderCall()}
}
function stopListening(suppress){
 callSuppressFinal=!!suppress;
 if(suppress)callWantListen=false;
 clearTimeout(callRestartTimer);
 if(recognition&&recognizing){
   try{if(suppress)recognition.abort();else recognition.stop()}catch(e){}
   if(suppress){recognizing=false}
 }else{
   recognizing=false;
 }
 renderCall();
}
function sendCallText(text,autoListenAfter){
 const c=callCompanion||current;if(!c||!String(text||'').trim())return;
 const clean=String(text).trim();
 if(!threads[c.id])threads[c.id]=[];
 threads[c.id].push({from:'me',text:clean,at:Date.now()});
 extractFacts(c,clean);
 const savedC=companions.find(x=>x.id===c.id);if(savedC&&savedC!==c)savedC.notes=c.notes;
 persist();
 const wasWanting=!!autoListenAfter;
 callBusy=true;renderCall();if(current&&current.id===c.id)renderThread(c,true);renderSaved();
 let reply=replyFor(c,clean);reply=humanizeReply(c,reply,clean,{});const exprNow2=updateEmo(c,clean,reply);reply=applyEmoExpr(c,reply,exprNow2);
 const replyKind=String(reply).indexOf('📅 Virtual date plan')===0?'date':'text';
 setTimeout(()=>{
   if(!threads[c.id])threads[c.id]=[];
   threads[c.id].push({from:'them',text:reply,kind:replyKind,at:Date.now()});
   persist();callBusy=false;
   const idx=threads[c.id].length-1;
   const doneSpeaking=()=>{
     renderCall();
     if(callActive&&wasWanting&&callMicOn){clearTimeout(callRestartTimer);callRestartTimer=setTimeout(()=>startListening(),350)}
   };
   if(callActive&&callCompanion&&callCompanion.id===c.id){
     renderCall();
     let spoken=false;
     if(callVoiceOn)spoken=speakText(reply,c,c.id+':'+idx,doneSpeaking);
     if(!spoken)doneSpeaking();
   }else{
     renderSaved();renderCast();if(current&&current.id===c.id)renderThread(c,true);
   }
   renderSaved();
 },(function(){try{var e=ensureEmo(c);return (e.mood==='sad'||e.mood==='lonely'||e.intensity>=3?1150:650)+Math.random()*400}catch(err){return 700+Math.random()*400}})());
}
function openCall(id){
 const c=companions.find(x=>x.id===id)||current;if(!c)return;
 current=c;callCompanion=c;callActive=true;callBusy=false;callFinalText='';callInterim='';callSuppressFinal=false;callWantListen=false;
 if(!threads[c.id]||!threads[c.id].length)threads[c.id]=[{from:'them',text:c.greet||typeByKey(c.type).greet(c.name),at:Date.now()}];
 persist();stopVoice();showOnly('callView');renderCall();
 const msgs=threads[c.id]||[];let lastIdx=-1,lastText='';
 for(let i=msgs.length-1;i>=0;i--){if(msgs[i].from==='them'){lastIdx=i;lastText=msgs[i].text;break}}
 if(!lastText)lastText=c.greet||typeByKey(c.type).greet(c.name);
 setTimeout(()=>{
   if(!callActive||!callCompanion||callCompanion.id!==c.id)return;
   renderCall();
   let spoken=false;
   if(callVoiceOn)spoken=speakText(lastText,c,c.id+':'+Math.max(lastIdx,0),()=>{
     renderCall();
     if(callActive&&callMicOn){clearTimeout(callRestartTimer);callRestartTimer=setTimeout(()=>startListening(),350)}
   });
   if(!spoken&&callMicOn){clearTimeout(callRestartTimer);callRestartTimer=setTimeout(()=>startListening(),350)}
 },350);
}
function endCallAction(){
 const c=callCompanion||current;
 callActive=false;callWantListen=false;callSuppressFinal=true;callBusy=false;
 clearTimeout(callRestartTimer);
 if(recognition){try{recognition.abort()}catch(e){} recognition=null;}
 recognizing=false;callFinalText='';callInterim='';
 stopVoice();
 showOnly('chatView');
 if(current)renderThread(current,true);
 if(c&&c.id!==current?.id)renderThread(c,true);
 renderSaved();renderCast();
}
function send(text,opts){
 if(!current||!String(text||'').trim())return;
 opts=opts||{};
 const clean=String(text).trim();
 if(!threads[current.id])threads[current.id]=[];
 const um={from:'me',text:clean,at:Date.now()};
 if(opts.kind)um.kind=opts.kind; if(opts.dur)um.dur=opts.dur;
 threads[current.id].push(um);extractFacts(current,text);renderThread(current);persist();
 const c=current;
 let reply=replyFor(c,text);reply=humanizeReply(c,reply,text,opts);const exprNow=updateEmo(c,text,reply);reply=applyEmoExpr(c,reply,exprNow);
 const replyKind=String(reply).indexOf('📅 Virtual date plan')===0?'date':(opts.kind==='voice'?'text':'text');
 const bubble=document.createElement('div');bubble.className='row';
 bubble.innerHTML=`<span class="miniAv ${c.role==='girlfriend'?'girl':'boy'}">${avatarHTML(c)}</span><div class="bubble typing"><span class="typingFeeling">${esc(typingFeeling(c,text))}</span></div>`;
 $('#messages').appendChild(bubble);$('#messages').scrollTop=$('#messages').scrollHeight;
 setTimeout(()=>{threads[c.id].push({from:'them',text:reply,kind:replyKind,at:Date.now()});persist();renderSaved();renderCast();if(current&&current.id===c.id)renderThread(c);
   if(autoVoice && current && current.id===c.id){const idx=(threads[c.id].length-1); speakText(reply,c,`${c.id}:${idx}`);}
 },700+Math.random()*500);
}
document.querySelectorAll('.roleCard').forEach(b=>b.addEventListener('click',()=>{
 if(!roleAllowed(b.dataset.role)){applyProfileRouting();renderProfileUI();return}
 role=b.dataset.role;chosenPortrait=null;document.querySelectorAll('.roleCard').forEach(x=>x.setAttribute('aria-checked',String(x===b)));summary();
}));
$('#nameInput').addEventListener('input',summary);$('#vibeInput').addEventListener('input',summary);
$('#createBtn').addEventListener('click',()=>{
 const name=$('#nameInput').value.trim();
 if(!name){$('#nameError').hidden=false;$('#nameInput').focus();return;}
 $('#nameError').hidden=true;
 if(!role){$('[data-role="girlfriend"]').focus();return;}
 if(!chosenType){$('#typeError').hidden=false;return;}
 const t=typeByKey(chosenType);
 if(!roleAllowed(role)){applyProfileRouting();renderProfileUI();return}
 const c={id:'custom-'+Date.now(),name,role,type:chosenType,portrait:chosenPortrait||suggestedLook(role,chosenType,name),nat:($('#natInput')&&$('#natInput').value)||'',age:Number(($('#ageInput')&&$('#ageInput').value)||24),build:'',traits:vibeTagsForType(chosenType).slice(),vibeTags:vibeTagsForType(chosenType),vibe:$('#vibeInput').value.trim()||t.vibe,custom:true,notes:[],
   greet:$('#firstInput').value.trim()||t.greet(name)};
 companions.push(c);threads[c.id]=[{from:'them',text:c.greet,at:Date.now()}];persist();
 openChat(c.id);renderCast();renderSaved();
});

$('#passBtn')?.addEventListener('click',deckPass);
$('#likeBtn')?.addEventListener('click',deckLike);
$('#discoverCallBtn')?.addEventListener('click',deckCall);
(function initDeckGestures(){
 const card=document.getElementById('discoverCard'); if(!card) return;
 card.addEventListener('keydown',e=>{ if(e.key==='ArrowRight'){e.preventDefault();deckLike();} else if(e.key==='ArrowLeft'){e.preventDefault();deckPass();} });
 card.addEventListener('pointerdown',e=>{ if(e.target.closest&&e.target.closest('button'))return; deckDrag={id:e.pointerId,x0:e.clientX,dx:0}; try{card.setPointerCapture(e.pointerId)}catch(err){} card.classList.add('dragging'); });
 card.addEventListener('pointermove',e=>{ if(!deckDrag||e.pointerId!==deckDrag.id)return; deckDrag.dx=e.clientX-deckDrag.x0; const dx=deckDrag.dx; card.style.transform='translateX('+dx+'px) rotate('+(dx/28)+'deg)'; const lk=document.getElementById('likeStamp'),ps=document.getElementById('passStamp'); if(lk)lk.hidden=!(dx>36); if(ps)ps.hidden=!(dx<-36); });
 const endDrag=e=>{ if(!deckDrag||(e.pointerId!==undefined&&e.pointerId!==deckDrag.id))return; const dx=deckDrag.dx; deckDrag=null; card.classList.remove('dragging'); card.style.transform=''; const thr=Math.max(72,(card.getBoundingClientRect().width||320)*0.22); if(dx>thr)deckLike(); else if(dx<-thr)deckPass(); else renderDiscover(); };
 card.addEventListener('pointerup',endDrag); card.addEventListener('pointercancel',endDrag);
})();
$('#backBtn').addEventListener('click',()=>{callActive=false;stopVoice();const cv=$('#callView');if(cv)cv.hidden=true;$('#chatView').hidden=true;$('#homeView').hidden=false;renderCast();renderSaved();window.scrollTo({top:0});});
$('#voiceToggle')?.addEventListener('click',()=>{autoVoice=!autoVoice; updateVoiceUI(); if(!autoVoice) stopVoice();});
$('#voiceStop')?.addEventListener('click',()=>{stopVoice(); if(current) renderThread(current,true);});
$('#composer').addEventListener('submit',e=>{e.preventDefault();const v=$('#composerInput').value;$('#composerInput').value='';send(v);});
document.querySelectorAll('.quick').forEach(b=>{if(b.id)return;b.addEventListener('click',()=>send(b.textContent))});
$('#memToggle').addEventListener('click',()=>{$('#memoryForm').hidden=!$('#memoryForm').hidden;if(!$('#memoryForm').hidden)$('#memoryInput').focus();});
$('#memoryForm').addEventListener('submit',e=>{e.preventDefault();const v=$('#memoryInput').value.trim();if(!v||!current)return;
 current.notes=[...(current.notes||[]),v].slice(-20);const savedC=companions.find(x=>x.id===current.id);if(savedC)savedC.notes=current.notes;
 $('#memoryInput').value='';$('#memoryForm').hidden=true;renderThread(current);persist();});
$('#chatCallBtn')?.addEventListener('click',()=>{if(current)openCall(current.id)});
$('#callTalkBtn')?.addEventListener('click',()=>{if(recognizing){callWantListen=false;stopListening(false);}else if(speakingKey){stopVoice();callWantListen=false;renderCall();setTimeout(()=>startListening(),150);}else startListening()});
$('#callMicBtn')?.addEventListener('click',()=>{callMicOn=!callMicOn;if(!callMicOn){callWantListen=false;stopListening(true);}renderCall();});
$('#callVoiceBtn')?.addEventListener('click',()=>{callVoiceOn=!callVoiceOn;if(!callVoiceOn)stopVoice();renderCall();});
$('#callEndBtn')?.addEventListener('click',endCallAction);
$('#callBackBtn')?.addEventListener('click',endCallAction);
$('#callForm')?.addEventListener('submit',e=>{e.preventDefault();const v=$('#callInput').value;$('#callInput').value='';sendCallText(v,false);});
function previewVoice(){
 const c=currentDeckCompanion(); if(!c)return;
 if(speakingKey&&speakingKey.indexOf('preview:')===0){stopVoice();return}
 speakText(previewLine(c),c,'preview:'+c.id);
}
let chosenCustomPortrait=null, customTraitSet=new Set();
function renderCustomise(keep){
 if(!current)return;
 if(!keep){chosenCustomPortrait=null;customTraitSet=new Set(traitsOf(current).filter(x=>TRAIT_LABELS[x]));}
 const grid=$('#customLookGrid'); if(grid){
  const pool=LOOK_POOL[current.role]||LOOK_POOL.girlfriend;
  const cur=chosenCustomPortrait||portraitFor(current);
  grid.innerHTML=pool.map(f=>{const src=PORTRAIT_DIR+f;const label=f.replace('.jpg','').replace(/-/g,' ');
   return '<button type="button" class="lookBtn" role="radio" aria-checked="'+(cur===src)+'" data-customlook="'+src+'" aria-label="Look: '+esc(label)+'"><img decoding="async" src="'+src+'" alt="" loading="lazy"><span>'+esc(label)+'</span></button>'}).join('');
  grid.querySelectorAll('[data-customlook]').forEach(b=>b.addEventListener('click',()=>{chosenCustomPortrait=b.dataset.customlook;renderCustomise(true);}));
 }
 const tc=$('#customTraits'); if(tc){
  tc.innerHTML=Object.keys(TRAIT_LABELS).map(k=>'<button type="button" class="profileBtn" data-ctrait="'+k+'" role="checkbox" aria-checked="'+customTraitSet.has(k)+'">'+TRAIT_LABELS[k]+'</button>').join('');
  tc.querySelectorAll('[data-ctrait]').forEach(b=>b.addEventListener('click',()=>{const k=b.dataset.ctrait;if(customTraitSet.has(k))customTraitSet.delete(k);else customTraitSet.add(k);renderCustomise(true);}));
 }
 if(!keep){const bs=$('#customBackstory'); if(bs)bs.value=current.backstory||'';
 const vb=$('#customVibe'); if(vb)vb.value=current.vibe||'';
 const ac=$('#customAccent'); if(ac)ac.value=current.accentOverride||'';
 const vs=$('#customVoiceStyle'); if(vs)vs.value=current.voiceStyle||'';
 const st=$('#customStatus'); if(st)st.textContent='';}
}
function saveCustomise(){
 if(!current)return;
 const cu={portrait:chosenCustomPortrait||current.portrait||portraitFor(current),traits:Array.from(customTraitSet),backstory:($('#customBackstory')?$('#customBackstory').value.trim():''),vibe:($('#customVibe')?$('#customVibe').value.trim():''),accentOverride:($('#customAccent')?$('#customAccent').value:''),voiceStyle:($('#customVoiceStyle')?$('#customVoiceStyle').value:'')};
 customisations[current.id]=cu;
 applyCustomisations();
 persist();
 const st=$('#customStatus'); if(st)st.textContent='Saved — look, traits, backstory and voice stay with '+current.name+' on your account after logout and login.';
 const id=current.id; renderDiscover(); renderCast(); renderSaved();
 setTimeout(()=>{if(current&&current.id===id)openChat(id); const st2=$('#customStatus'); if(st2)st2.textContent='Saved — look, traits, backstory and voice setting stay with '+current.name+' on your account after logout and login.';},30);
}
document.querySelectorAll('[data-pidentity]').forEach(b=>b.addEventListener('click',()=>setUserProfile({identity:b.dataset.pidentity})));
document.querySelectorAll('[data-porient]').forEach(b=>b.addEventListener('click',()=>setUserProfile({orientation:b.dataset.porient})));
document.querySelectorAll('[data-page]').forEach(b=>b.addEventListener('click',()=>setUserProfile({ageRange:b.dataset.page})));
document.querySelectorAll('[data-ptrait]').forEach(b=>b.addEventListener('click',()=>{
 let arr=(userProfile.vibeTraits||[]).slice(); const k=b.dataset.ptrait;
 if(arr.indexOf(k)>=0)arr=arr.filter(x=>x!==k); else arr.push(k);
 setUserProfile({vibeTraits:arr});
}));
document.querySelectorAll('[data-paccent]').forEach(b=>b.addEventListener('click',()=>setUserProfile({accentStrength:b.dataset.paccent})));
const quietSel=$('#quietAfter'); if(quietSel)quietSel.addEventListener('change',()=>{
 const v=quietSel.value; const nowD=new Date(); const hh=String(nowD.getHours()).padStart(2,'0'),mm=String(nowD.getMinutes()).padStart(2,'0');
 const b=Object.assign({},userProfile.boundaries||{quietAfter:'',quietAt:'',supportMode:false});
 b.quietAfter=v; if(v==='now')b.quietAt=hh+':'+mm;
 setUserProfile({boundaries:b});
});
const supBtn=$('#supportModeBtn'); if(supBtn)supBtn.addEventListener('click',()=>{
 const b=Object.assign({},userProfile.boundaries||{quietAfter:'',quietAt:'',supportMode:false});
 b.supportMode=!b.supportMode; setUserProfile({boundaries:b});
});
const pvBtn=$('#previewVoiceBtn'); if(pvBtn)pvBtn.addEventListener('click',previewVoice);
const avBtn=$('#askVoiceBtn'); if(avBtn)avBtn.addEventListener('click',askVoiceNote);
const adBtn=$('#askDateBtn'); if(adBtn)adBtn.addEventListener('click',askVirtualDate);
const vnBtn=$('#voiceNoteBtn'); if(vnBtn)vnBtn.addEventListener('click',recordVoiceNote);
const gBtn=$('#actGameBtn'); if(gBtn)gBtn.addEventListener('click',askGame);
const dBtn=$('#actDateBtn'); if(dBtn)dBtn.addEventListener('click',askVirtualDate);
const vBtn=$('#actVoiceBtn'); if(vBtn)vBtn.addEventListener('click',askVoiceNote);
const oBtn=$('#actOutfitBtn'); if(oBtn)oBtn.addEventListener('click',askOutfit);
const sBtn=$('#actSurpriseBtn'); if(sBtn)sBtn.addEventListener('click',surpriseCall);
const cToggle=$('#customToggleBtn'); if(cToggle)cToggle.addEventListener('click',()=>{const pn=$('#customPanel');if(!pn)return;pn.hidden=!pn.hidden;if(!pn.hidden)renderCustomise();});
const cSave=$('#customSaveBtn'); if(cSave)cSave.addEventListener('click',saveCustomise);

var supabaseCfg={url:'',anonKey:''};var authSession=null;var authSyncTimer=null;var authApplying=false;
function loadAuthSession(){try{authSession=JSON.parse(localStorage.getItem('sweethearts-auth')||'null')}catch(e){authSession=null}}
function saveAuthSession(){try{if(authSession)localStorage.setItem('sweethearts-auth',JSON.stringify(authSession));else localStorage.removeItem('sweethearts-auth')}catch(e){}}
function cappedStateForSync(){
 const notes={},moods={},th={};
 companions.forEach(c=>{if(c.notes&&c.notes.length)notes[c.id]=c.notes.slice(-20);var e=null;try{e=ensureEmo(c)}catch(err){} if(e)moods[c.id]={mood:e.mood,intensity:e.intensity,love:e.love,affection:e.affection,turnsInMood:e.turnsInMood,lastExpr:e.lastExpr,lastExprTurn:e.lastExprTurn};else if(c.mood)moods[c.id]=c.mood});
 Object.keys(threads||{}).forEach(id=>{th[id]=(threads[id]||[]).slice(-80).map(m=>{const o={from:m.from,text:String(m.text||'').slice(0,2000),at:m.at||Date.now()};if(m.kind)o.kind=m.kind;if(m.dur)o.dur=m.dur;if(m.fav)o.fav=true;return o})});
 const voiceNotes=[],virtualDates=[],album=[];
 companions.forEach(c=>{(th[c.id]||[]).forEach(m=>{if(m.kind==='voice'&&m.from==='them')voiceNotes.push({companionId:c.id,at:m.at||Date.now(),dur:m.dur||'',text:String(m.text||'').slice(0,300)});if(m.kind==='date')virtualDates.push({companionId:c.id,at:m.at||Date.now(),text:String(m.text||'').slice(0,300)});if(m.fav)album.push({companionId:c.id,at:m.at||Date.now(),text:String(m.text||'').slice(0,200)})})});
 const checkIns=Object.keys(typeof checkInsToday!=='undefined'?checkInsToday:{}).map(k=>Object.assign({key:k},(checkInsToday[k]||{})));
 return {v:2,catalogueVersion:'platter-24-v2',savedAt:Date.now(),companions:companions.filter(c=>c.custom),threads:th,notes:notes,moods:moods,profile:userProfile,swipes:swipes,checkInsToday:(typeof checkInsToday!=='undefined'?checkInsToday:{}),customisations:customisations,voiceProfiles:buildVoiceProfiles(),voiceNotes:voiceNotes,virtualDates:virtualDates,checkIns:checkIns,album:album};
}
function applyCloudState(state){
 if(!state||typeof state!=='object')return false;
 try{
  authApplying=true;
  var custom=Array.isArray(state.companions)?state.companions:[];
  var seen={};STARTERS.forEach(s=>{seen[s.id]=s});
  custom.forEach(c=>{if(c&&c.id)seen[c.id]=c});
  companions=Object.keys(seen).map(id=>seen[id]);
  if(state.threads&&typeof state.threads==='object')threads=state.threads;
  var notes=state.notes||{};var moods=state.moods||{};
  companions.forEach(c=>{if(notes[c.id])c.notes=notes[c.id];if(moods[c.id]){if(typeof moods[c.id]==='object'){c.emo=moods[c.id];c.mood=moods[c.id].mood}else c.mood=moods[c.id]}});
  if(state.profile)userProfile=sanitizeProfile(state.profile);
  if(state.swipes&&typeof state.swipes==='object')swipes={passed:Array.isArray(state.swipes.passed)?state.swipes.passed:[],liked:Array.isArray(state.swipes.liked)?state.swipes.liked:[],matched:Array.isArray(state.swipes.matched)?state.swipes.matched:[]};
  if(state.checkInsToday&&typeof state.checkInsToday==='object')checkInsToday=state.checkInsToday;
  if(state.customisations&&typeof state.customisations==='object')customisations=state.customisations;
  try{applyCustomisations()}catch(e){}
  STARTERS.forEach(s=>{if(!threads[s.id]||!threads[s.id].length)threads[s.id]=[{from:'them',text:s.greet,at:Date.now()}]});
  persist();renderCast();renderSaved();if(typeof renderProfileUI==='function')renderProfileUI();if(typeof applyProfileRouting==='function')applyProfileRouting();if(typeof renderAlbum==='function')renderAlbum();if(current)renderThread(current);
  return true;
 }catch(e){return false}finally{authApplying=false}
}
function scheduleAuthSync(){
 if(authApplying||!authSession||!supabaseCfg.url)return;
 clearTimeout(authSyncTimer);authSyncTimer=setTimeout(()=>{syncAuthNow()},900);
}

function authEl(id){return document.getElementById(id)}
function setAuthStatus(m){var e=authEl('authStatus');if(e)e.textContent=m||''}
function renderAuthUI(){var logged=!!(authSession&&authSession.access_token);var li=authEl('loginBtn'),su=authEl('signupBtn'),lo=authEl('logoutBtn'),st=authEl('authState');if(li)li.hidden=logged;if(su)su.hidden=logged;if(lo)lo.hidden=!logged;if(st)st.textContent=logged?('Logged in as '+(authSession.email||'')):'Not logged in — guest mode saves in this browser only.'}
function sbHeaders(token,extra){var h={'apikey':supabaseCfg.anonKey,'Authorization':'Bearer '+(token||supabaseCfg.anonKey),'Content-Type':'application/json'};if(extra){for(var k in extra)h[k]=extra[k]}return h}
async function sbFetch(path,method,body,token,extra){var r=await fetch(supabaseCfg.url+path,{method:method,headers:sbHeaders(token,extra),body:body?JSON.stringify(body):undefined});var t=await r.text();var j=null;try{j=t?JSON.parse(t):null}catch(e){}if(!r.ok){var msg=(j&&(j.msg||j.message||j.error_description||j.error))||('Request failed '+r.status);throw new Error(msg)}return {status:r.status,data:j}}
function saveSessionFrom(data,email){if(!data||!data.access_token)return false;authSession={access_token:data.access_token,refresh_token:data.refresh_token||'',email:email||(data.user&&data.user.email)||'',userId:(data.user&&data.user.id)||''};saveAuthSession();return true}
async function fetchCloudState(){var uid=authSession&&authSession.userId;if(!uid)return null;try{var r=await sbFetch('/rest/v1/user_data?id=eq.'+encodeURIComponent(uid)+'&select=data','GET',null,authSession.access_token);if(r.data&&r.data[0]&&r.data[0].data)return r.data[0].data}catch(e){}try{var u=await sbFetch('/auth/v1/user','GET',null,authSession.access_token);var usr=u.data;if(usr&&usr.id)authSession.userId=usr.id;if(usr&&usr.user_metadata&&usr.user_metadata.sweethearts_state)return usr.user_metadata.sweethearts_state}catch(e){}return null}
async function syncAuthNow(){if(!authSession||!authSession.access_token||!supabaseCfg.url||authApplying)return;var state=cappedStateForSync();var uid=authSession.userId;if(!uid){try{var u=await sbFetch('/auth/v1/user','GET',null,authSession.access_token);uid=u.data&&u.data.id;authSession.userId=uid;saveAuthSession()}catch(e){}}if(!uid)return;try{await sbFetch('/rest/v1/user_data?on_conflict=id','POST',{id:uid,data:state,updated_at:new Date().toISOString()},authSession.access_token,{'Prefer':'resolution=merge-duplicates,return=minimal'});renderAuthUI();return}catch(e1){try{await sbFetch('/auth/v1/user','PUT',{data:{sweethearts_state:state}},authSession.access_token);setAuthStatus('Saved to your account.');renderAuthUI();return}catch(e2){setAuthStatus('Logged in, but saving to your account failed — chats are still saved in this browser.')}renderAuthUI()}}
async function refreshUserState(){if(!authSession||!authSession.access_token)return;try{var u=await sbFetch('/auth/v1/user','GET',null,authSession.access_token);if(u.data&&u.data.id)authSession.userId=u.data.id;if(u.data&&u.data.email)authSession.email=u.data.email;saveAuthSession()}catch(e){authSession=null;saveAuthSession();renderAuthUI();setAuthStatus('Your login session expired — please log in again.');return}var st=null;try{st=await fetchCloudState()}catch(e){}if(st&&applyCloudState(st)){setAuthStatus('Welcome back — your saved companions and chats were restored.')}else{await syncAuthNow();if(!st)setAuthStatus('Logged in — this browser copy is now saved to your account.')}renderAuthUI()}
var authBusy=false;
async function doAuth(mode){var email=(authEl('authEmail').value||'').trim();var pw=authEl('authPass').value||'';if(!supabaseCfg.url){setAuthStatus('Login is not switched on yet — guest mode still saves in this browser.');return}if(!email||!pw){setAuthStatus('Type your email and a password first.');return}if(authBusy)return;authBusy=true;setAuthStatus(mode==='signup'?'Creating your account…':'Logging you in…');try{if(mode==='signup'){var r=await sbFetch('/auth/v1/signup','POST',{email:email,password:pw,email_redirect_to:location.origin+'/'});if(saveSessionFrom(r.data,email)){await refreshUserState()}else{setAuthStatus('Account created — check your email to confirm, then tap Log in.')}}else{var r2=await sbFetch('/auth/v1/token?grant_type=password','POST',{email:email,password:pw});if(saveSessionFrom(r2.data,email)){await refreshUserState()}else{throw new Error('Login did not return a session')}}}catch(e){setAuthStatus('Login problem: '+e.message)}finally{authBusy=false;renderAuthUI()}}
async function doLogout(){try{if(authSession&&authSession.access_token)await sbFetch('/auth/v1/logout','POST',null,authSession.access_token)}catch(e){}authSession=null;saveAuthSession();renderAuthUI();setAuthStatus('Logged out — guest mode. Chats stay saved in this browser.')}
function initAuth(){loadAuthSession();try{var ah=location.hash||'';if(ah.indexOf('access_token')>-1){var ap=new URLSearchParams(ah.replace(/^#/,'').replace(/^\?/,''));var at=ap.get('access_token');if(at){authSession={access_token:at,refresh_token:ap.get('refresh_token')||'',email:'',userId:''};saveAuthSession();try{history.replaceState(null,'',location.pathname+location.search)}catch(e){}}}}catch(e){}renderAuthUI();var li=authEl('loginBtn'),su=authEl('signupBtn'),lo=authEl('logoutBtn');if(li)li.addEventListener('click',function(){doAuth('login')});if(su)su.addEventListener('click',function(){doAuth('signup')});if(lo)lo.addEventListener('click',function(){doLogout()});try{localStorage.removeItem('sweethearts-gemini-key')}catch(e){}fetch('/api/config').then(function(r){return r.json()}).then(function(cfg){if(cfg&&cfg.url&&cfg.anonKey){supabaseCfg={url:String(cfg.url).replace(/\/$/,''),anonKey:cfg.anonKey};if(authSession&&authSession.access_token){refreshUserState()}else{setAuthStatus('Guest mode — log in to save your companions and chats to your account.');renderAuthUI()}}else{setAuthStatus('Guest mode — login will switch on once Supabase keys are added on the host. Chats save in this browser meanwhile.')}}).catch(function(){setAuthStatus('Guest mode — chats save in this browser.')})}

initAuth();
renderProfileUI();applyProfileRouting();
renderTypes();renderFilters();renderHeroCast();renderCast();renderDiscover();summary();persist();renderSaved();if(typeof renderAlbum==='function')renderAlbum();
