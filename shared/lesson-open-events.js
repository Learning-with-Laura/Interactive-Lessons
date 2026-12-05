// Authenticated lesson opens and coarse lesson activity. No answers, keystroke contents,
// browsing history, or names are collected. Rules authorize student/lesson pairs.
const sessions = new Map();
const root = 'projects/live-learning-with-laura/databases/(default)/documents/';
const endpoint = 'https://firestore.googleapis.com/v1/' + root.slice(0,-1) + ':commit';
const IDLE = 10 * 60 * 1000;
const INTERVAL = 60 * 1000;
async function write(user, write) {
  try {
    const token = await user.getIdToken();
    const result = await fetch(endpoint, {method:'POST', headers:{Authorization:'Bearer '+token,'Content-Type':'application/json'},body:JSON.stringify({writes:[write]})});
    return result.ok;
  } catch (_) { return false; }
}
function begin(user, code) {
  const id = crypto.randomUUID();
  const fields = {uid:{stringValue:user.uid},lessonCode:{stringValue:code}};
  const s = {user,code,id,last:Date.now(),sent:0,timer:null,busy:false,created:false,closed:false};
  sessions.set(code,s);
  // Preserve original login/open email mechanism and permissions.
  void write(user,{update:{name:root+'lessonOpenEvents/'+id,fields},updateTransforms:[{fieldPath:'openedAt',setToServerValue:'REQUEST_TIME'}],currentDocument:{exists:false}});
  void flush(s);
  return s;
}
async function flush(s) {
  if (s.closed || s.busy || s.sent >= s.last) return;
  s.busy = true;
  const sampled = s.last;
  const name = root+'lessonActivitySessions/'+s.id;
  // Server timestamps are used for receipt, client timestamp only for coarse activity estimate.
  const activity = {timestampValue:new Date(sampled).toISOString()};
  const w = s.created ?
    {update:{name,fields:{lastActiveAt:activity}},updateMask:{fieldPaths:['lastActiveAt']},currentDocument:{exists:true}} :
    {update:{name,fields:{uid:{stringValue:s.user.uid},lessonCode:{stringValue:s.code},lastActiveAt:activity}},updateTransforms:[{fieldPath:'startedAt',setToServerValue:'REQUEST_TIME'}],currentDocument:{exists:false}};
  const ok = await write(s.user,w);
  s.busy=false;
  if(ok){s.created=true;s.sent=sampled;}
  if(!s.closed && s.last>sampled) queue(s);
}
function queue(s) {
  if(s.closed || s.timer) return;
  s.timer=setTimeout(()=>{s.timer=null;void flush(s);},INTERVAL);
}
function close(s) {
  if(s.timer) clearTimeout(s.timer);
  s.timer=null;s.closed=true;
}
export function noteLessonOpening(user, lessonCode) {
  const old=sessions.get(lessonCode);
  if(!user || user.isAnonymous){if(old)close(old);sessions.delete(lessonCode);return;}
  if(!/^[a-z][0-9]{2}$/.test(lessonCode))return;
  if(old && old.user.uid===user.uid)return;
  if(old)close(old);
  begin(user,lessonCode);
}
function activity(e) {
  if(!e.isTrusted || document.visibilityState!=='visible')return;
  for(const [code,s] of sessions) {
    const now=Date.now();
    if(now-s.last>=IDLE){void flush(s);close(s);begin(s.user,code);}
    else {s.last=now;queue(s);}
  }
}
// Only trusted user actions. Never capture the event contents.
for(const type of ['pointerdown','keydown','wheel','touchstart','input']) document.addEventListener(type,activity,{capture:true,passive:true});
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='hidden')for(const s of sessions.values())void flush(s);});
window.addEventListener('pagehide',()=>{for(const s of sessions.values())void flush(s);});
