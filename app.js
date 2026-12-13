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
const STARTER_PORTRAITS={ada:'adaeze.jpg',zara:'zara.jpg',mide:'mide.jpg',tunde:'tunde.jpg',jay:'jay.jpg',nonso:'nonso.jpg'};
const LOOK_POOL={
 girlfriend:['adaeze.jpg','zara.jpg','mide.jpg','girl-cheeky.jpg','girl-quiet.jpg'],
 boyfriend:['tunde.jpg','jay.jpg','nonso.jpg','boy-cheeky.jpg','boy-quiet.jpg']
};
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
function voiceProfile(c){return VOICE_PROFILES[c?.type]||VOICE_PROFILES['warm-playful']}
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
  const isMicrosoft=v=>(v.name||'').toLowerCase().indexOf('microsoft')===0;
  const googleGendered=pool.find(v=>isGoogle(v)&&gendered(v));
  if(googleGendered) return googleGendered;
  const localGendered=pool.find(v=>gendered(v)&&!isMicrosoft(v));
  if(localGendered) return localGendered;
  const googleUS=pool.find(v=>isGoogle(v)&&/en[-_]us/i.test(v.lang||''));
  if(googleUS) return googleUS;
  const msGendered=pool.find(v=>gendered(v)&&isMicrosoft(v));
  if(msGendered) return msGendered;
  return pool.find(v=>/en[-_](NG|GB|US)/i.test(v.lang||''))||pool[0];
 }catch(e){return null}
}
function stopVoice(){
 try{if(window.speechSynthesis) window.speechSynthesis.cancel();}catch(e){}
 speakingKey=null; updateVoiceUI();
}
function speakText(text,c,key){
 if(!('speechSynthesis' in window)||!window.SpeechSynthesisUtterance) return false;
 try{
  window.speechSynthesis.cancel();
  const prof=voiceProfile(c);
  speakingKey=key||('say-'+Date.now());
  const myKey=speakingKey;
  const attempt=(assignedVoice,retried)=>{
   const u=new SpeechSynthesisUtterance(String(text||'').trim());
   if(assignedVoice){u.voice=assignedVoice;u.lang=assignedVoice.lang;}
   u.pitch=prof.pitch; u.rate=prof.rate; u.volume=1;
   u.onend=()=>{speakingKey=null;updateVoiceUI(); if(current) renderThread(current,true);};
   u.onerror=(e)=>{ const err=(e&&e.error)||''; if(!retried&&err==='synthesis-failed'&&speakingKey===myKey){ attempt(null,true); updateVoiceUI(); return; } if(speakingKey===myKey){speakingKey=null;} updateVoiceUI(); if(current) renderThread(current,true); };
   window.speechSynthesis.speak(u);
  };
  attempt(pickVoice(c),false);
  updateVoiceUI();
  return true;
 }catch(e){speakingKey=null;return false}
}
function updateVoiceUI(){
 const t=$('#voiceToggle'), st=$('#voiceStop'), d=$('#voiceDesc');
 if(t){t.setAttribute('aria-pressed',String(autoVoice)); t.textContent=autoVoice?'🔊 Auto-voice: on':'🔊 Auto-voice: off';}
 if(st) st.hidden=!speakingKey;
 if(d&&current){const prof=voiceProfile(current); d.textContent=`${current.name} speaks in a ${prof.label} voice (${typeByKey(current.type).label})`;}
 document.querySelectorAll('[data-listen]').forEach(b=>{
   const on=b.dataset.listen===speakingKey;
   b.classList.toggle('speaking',on);
   b.textContent=on?'■ Stop':'🔊 Listen';
 });
}
if('speechSynthesis' in window){ try{window.speechSynthesis.getVoices(); window.speechSynthesis.onvoiceschanged=()=>{};}catch(e){} }

const STARTERS = [
 {id:'ada',name:'Adaeze',role:'girlfriend',type:'warm-playful',portrait:'assets/portraits/adaeze.jpg',greet:'Hey sunshine, you made it. I was just thinking about you — how\'s your day going?'},
 {id:'zara',name:'Zara',role:'girlfriend',type:'calm-thoughtful',portrait:'assets/portraits/zara.jpg',greet:'Hi love. Come sit with me a minute — what\'s on your heart today?'},
 {id:'mide',name:'Mide',role:'girlfriend',type:'sweet-shy',portrait:'assets/portraits/mide.jpg',greet:'Hii... I waited to say hi first today. Tell me everything.'},
 {id:'tunde',name:'Tunde',role:'boyfriend',type:'funny-bold',portrait:'assets/portraits/tunde.jpg',greet:'Yo, there you are. I saved you the good jokes — how\'s my favourite person?'},
 {id:'jay',name:'Jay',role:'boyfriend',type:'steady-protective',portrait:'assets/portraits/jay.jpg',greet:'Hey. Glad you\'re here. Whatever today threw at you, tell me — I got you.'},
 {id:'nonso',name:'Nonso',role:'boyfriend',type:'romantic-poet',portrait:'assets/portraits/nonso.jpg',greet:'Hey... I wrote you a line today and then realised I\'d rather just hear your voice. How are you, really?'}
].map(s=>({...s,vibe:typeByKey(s.type).vibe,custom:false}));

const $=s=>document.querySelector(s);
let role=null, chosenType=null, roleFilter='all', typeFilter='all', current=null;
const saved = JSON.parse(localStorage.getItem('sweethearts-v2')||'{}');
let companions=[...STARTERS,...(saved.companions||[])];
let threads=saved.threads||{};
STARTERS.forEach(s=>{ if(!threads[s.id]) threads[s.id]=[{from:'them',text:s.greet,at:Date.now()}] });
function persist(){ try{localStorage.setItem('sweethearts-v2',JSON.stringify({companions:companions.filter(c=>c.custom),threads}))}catch(e){} }
function esc(s){const d=document.createElement('div');d.textContent=s;return d.innerHTML}
function hearts(n){const f=Math.min(5,1+Math.floor(Math.max(0,n-1)/6));return '♥'.repeat(f)+'♡'.repeat(5-f)}
function initial(c){return (c.name||'?').trim().charAt(0).toUpperCase()||'?'}
function renderLooks(){
 const grid=$('#lookGrid'); if(!grid) return;
 if(!role){grid.innerHTML=''; chosenPortrait=null; const lh=$('#lookHint'); if(lh) lh.textContent='Pick girlfriend or boyfriend first — we will suggest a look that matches their type, and you can choose any face.'; return;}
 const pool=LOOK_POOL[role]||LOOK_POOL.girlfriend;
 const sugg=suggestedLook(role,chosenType,$('#nameInput').value.trim());
 if(!chosenPortrait||!pool.some(f=>chosenPortrait.endsWith(f))) chosenPortrait=sugg;
 grid.innerHTML=pool.map(f=>{const src=PORTRAIT_DIR+f; const label=f.replace('.jpg','').replace(/-/g,' ');
  return `<button type="button" class="lookBtn" role="radio" aria-checked="${chosenPortrait===src}" data-look="${src}" aria-label="Look: ${esc(label)}"><img src="${src}" alt="" loading="lazy"><span>${esc(label)}</span></button>`}).join('');
 grid.querySelectorAll('[data-look]').forEach(b=>b.addEventListener('click',()=>{chosenPortrait=b.dataset.look;renderLooks();summary();}));
 const lh=$('#lookHint'); if(lh) lh.textContent=chosenType?`Suggested look matches the ${typeByKey(chosenType).label} type — tap any face to pick a different one.`:'Tap a face to choose their look.';
}
function summary(){
 const el=$('#summary');
 if(role&&chosenType){const t=typeByKey(chosenType);const prof=VOICE_PROFILES[chosenType];el.textContent=`Your companion: a ${role} — ${t.label} type (${t.desc}) · voice: ${prof?prof.label:'warm'}${$('#vibeInput').value.trim()?' · '+$('#vibeInput').value.trim():''}`;}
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
 const roles=[['all','Everyone'],['girlfriend','Girlfriends'],['boyfriend','Boyfriends']];
 $('#roleFilters').innerHTML=roles.map(([v,l])=>`<button type="button" class="chip" role="tab" aria-selected="${roleFilter===v}" data-rolef="${v}">${l}</button>`).join('');
 $('#typeFilters').innerHTML=`<button type="button" class="chip" role="tab" aria-selected="${typeFilter==='all'}" data-typef="all">All types</button>`+TYPES.map(t=>`<button type="button" class="chip" role="tab" aria-selected="${typeFilter===t.key}" data-typef="${t.key}">${t.label}</button>`).join('');
 document.querySelectorAll('[data-rolef]').forEach(b=>b.addEventListener('click',()=>{roleFilter=b.dataset.rolef;renderFilters();renderCast();}));
 document.querySelectorAll('[data-typef]').forEach(b=>b.addEventListener('click',()=>{typeFilter=b.dataset.typef;renderFilters();renderCast();}));
}
function renderHeroCast(){
 const el=$('#heroCast'); if(!el) return;
 el.innerHTML=STARTERS.map(s=>`<figure><img src="${portraitFor(s)}" alt="${esc(s.name)}, AI ${s.role}, ${typeByKey(s.type).label}" loading="lazy"><figcaption>${esc(s.name)}</figcaption></figure>`).join('');
}
function avatarHTML(c,cls){
 const src=portraitFor(c);
 return src?`<img src="${src}" alt="" loading="lazy" onerror="this.remove()">`:`<span>${initial(c)}</span>`;
}
function renderCast(){
 const list=companions.filter(c=>(roleFilter==='all'||c.role===roleFilter)&&(typeFilter==='all'||c.type===typeFilter));
 $('#castGrid').innerHTML=list.length?list.map(c=>{
  const msgs=threads[c.id]||[];const last=msgs[msgs.length-1];
  const src=portraitFor(c);
  return `<button type="button" class="card" data-open="${c.id}" aria-label="Chat with ${esc(c.name)}, ${c.role}, ${typeByKey(c.type).label}">
   ${src?`<img class="cardPhoto" src="${src}" alt="${esc(c.name)} portrait" loading="lazy">`:`<span class="cardFace ${c.role==='girlfriend'?'girl':'boy'}">${initial(c)}</span>`}
   <span class="cardBody"><strong>${esc(c.name)} ${hearts(msgs.length)}</strong>
   <span>${c.role==='girlfriend'?'Girlfriend':'Boyfriend'} · ${typeByKey(c.type).label}</span>
   <span>${esc(c.vibe)}</span><span>🔊 ${esc(voiceProfile(c).label)} voice</span>${last?`<em>${esc(last.text)}</em>`:''}</span></button>`}).join('')
  :'<p class="hint">No companions of that type yet — create your own above.</p>';
 document.querySelectorAll('[data-open]').forEach(b=>b.addEventListener('click',()=>openChat(b.dataset.open)));
}
function replyFor(c,text){
 const t=typeByKey(c.type);const low=text.toLowerCase();
 if(/joke|funny|make me laugh/.test(low)) return t.joke;
 if(/sad|tired|bad day|stressed|down|cry|lonely|hurt|angry/.test(low)) return t.comfort;
 if(/love|miss you|sweet|beautiful|handsome|cute/.test(low)){
   const sweet={'warm-playful':'You saying that just lit me up. I love hearing that from you.', 'cheeky-flirty':'Careful, talk like that and I will never let you leave this chat.','romantic-poet':'If I kept every sweet thing you say, my notebook would only have your name in it.','sweet-shy':'You... you really think that? Okay. I am smiling so much right now.','calm-thoughtful':'I appreciate you saying that. It matters more than you know.','funny-bold':'Smooth. Very smooth. I am smiling and I will not admit it.','steady-protective':'I feel the same way. Always in your corner, remember?','quiet-listener':'Thank you for trusting me with that. I feel it too.'};return sweet[t.key]||t.lines[0];}
 const idx=(threads[c.id]?.filter(m=>m.from==='them').length||1)%t.lines.length;
 return t.lines[idx];
}
function renderThread(c,keepScroll){
 const msgs=threads[c.id]||[];
 const box=$('#messages'); const prevTop=box?box.scrollTop:0;
 box.innerHTML=msgs.map((m,i)=>`<div class="row ${m.from==='me'?'user':''}">${m.from==='them'?`<span class="miniAv ${c.role==='girlfriend'?'girl':'boy'}">${avatarHTML(c)}</span>`:''}<div class="bubble ${m.from==='me'?'user':''}"><span class="bubbleText">${esc(m.text)}</span>${m.from==='them'?`<button type="button" class="listenBtn" data-listen="${c.id}:${i}" aria-label="Listen to ${esc(c.name)}">🔊 Listen</button>`:''}</div></div>`).join('');
 box.querySelectorAll('[data-listen]').forEach(b=>b.addEventListener('click',()=>{
   const key=b.dataset.listen;
   if(speakingKey===key){stopVoice(); renderThread(c,true); return;}
   const idx=Number(key.split(':').pop()); const msg=(threads[c.id]||[])[idx];
   if(msg) speakText(msg.text,c,key);
 }));
 if(keepScroll) box.scrollTop=prevTop; else box.scrollTop=box.scrollHeight;
 $('#chatHearts').textContent=hearts(msgs.length);
 const notes=(c.notes||[]);$('#memoryStrip').hidden=!notes.length;$('#memoryText').textContent=notes.join(' · ');
 $('#quickRow').hidden=msgs.filter(m=>m.from==='me').length>0;
 updateVoiceUI();
}
function openChat(id){
 current=companions.find(c=>c.id===id)||companions[0];if(!current)return;
 if(!threads[current.id]) threads[current.id]=[{from:'them',text:current.greet||typeByKey(current.type).greet(current.name),at:Date.now()}];
 $('#homeView').hidden=true;$('#chatView').hidden=false;
 $('#chatName').textContent=current.name;
 $('#chatMeta').textContent=`AI ${current.role} · ${typeByKey(current.type).label} · ${current.vibe}`;
 stopVoice();
 const av=$('#chatAvatar');av.className='avatarWrap '+(current.role==='girlfriend'?'girl':'boy');av.innerHTML=avatarHTML(current);
 renderThread(current);updateVoiceUI();$('#composerInput').focus();
}
function send(text){
 if(!current||!text.trim())return;
 threads[current.id].push({from:'me',text:text.trim(),at:Date.now()});renderThread(current);persist();
 const c=current;const reply=replyFor(c,text);
 const bubble=document.createElement('div');bubble.className='row';
 bubble.innerHTML=`<span class="miniAv ${c.role==='girlfriend'?'girl':'boy'}">${avatarHTML(c)}</span><div class="bubble typing">${esc(c.name)} is typing…</div>`;
 $('#messages').appendChild(bubble);$('#messages').scrollTop=$('#messages').scrollHeight;
 setTimeout(()=>{threads[c.id].push({from:'them',text:reply,at:Date.now()});renderThread(c);persist();
   if(autoVoice && current && current.id===c.id){const idx=(threads[c.id].length-1); speakText(reply,c,`${c.id}:${idx}`);}
 },700+Math.random()*500);
}
document.querySelectorAll('.roleCard').forEach(b=>b.addEventListener('click',()=>{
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
 const c={id:'custom-'+Date.now(),name,role,type:chosenType,portrait:chosenPortrait||suggestedLook(role,chosenType,name),vibe:$('#vibeInput').value.trim()||t.vibe,custom:true,notes:[],
   greet:$('#firstInput').value.trim()||t.greet(name)};
 companions.push(c);threads[c.id]=[{from:'them',text:c.greet,at:Date.now()}];persist();
 openChat(c.id);renderCast();
});
$('#backBtn').addEventListener('click',()=>{stopVoice();$('#chatView').hidden=true;$('#homeView').hidden=false;renderCast();window.scrollTo({top:0});});
$('#voiceToggle')?.addEventListener('click',()=>{autoVoice=!autoVoice; updateVoiceUI(); if(!autoVoice) stopVoice();});
$('#voiceStop')?.addEventListener('click',()=>{stopVoice(); if(current) renderThread(current,true);});
$('#composer').addEventListener('submit',e=>{e.preventDefault();const v=$('#composerInput').value;$('#composerInput').value='';send(v);});
document.querySelectorAll('.quick').forEach(b=>b.addEventListener('click',()=>send(b.textContent)));
$('#memToggle').addEventListener('click',()=>{$('#memoryForm').hidden=!$('#memoryForm').hidden;if(!$('#memoryForm').hidden)$('#memoryInput').focus();});
$('#memoryForm').addEventListener('submit',e=>{e.preventDefault();const v=$('#memoryInput').value.trim();if(!v||!current)return;
 current.notes=[...(current.notes||[]),v].slice(-20);const savedC=companions.find(x=>x.id===current.id);if(savedC)savedC.notes=current.notes;
 $('#memoryInput').value='';$('#memoryForm').hidden=true;renderThread(current);persist();});
renderTypes();renderFilters();renderHeroCast();renderCast();summary();persist();
