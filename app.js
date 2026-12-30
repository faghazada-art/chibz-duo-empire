import { createClient } from 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm';

// این دو مقدار را در کامپیوتر خودت با Project URL و Publishable key جایگزین کن.
// هرگز Secret key یا service_role را اینجا نگذار.
const SUPABASE_URL = 'sb_publishable_3HCqRLpzOwgpZ0-WqY81Pw_0jj766e9';
const SUPABASE_PUBLISHABLE_KEY = 'sb_publishable_3HCqRLpzOwgpZ0-WqY81Pw_0jj766e9';
const authBox=document.getElementById('auth'), appBox=document.getElementById('app'), msg=document.getElementById('authMessage');
if(SUPABASE_URL.includes('PASTE_')||SUPABASE_PUBLISHABLE_KEY.includes('PASTE_')){
 msg.textContent='ابتدا Project URL و Publishable key را در app.js وارد کن.';
 document.getElementById('signIn').disabled=true;document.getElementById('signUp').disabled=true;
}else{
 const sb=createClient(SUPABASE_URL,SUPABASE_PUBLISHABLE_KEY);let user=null,started=null,tick=null,seconds=0;
 const pad=n=>String(n).padStart(2,'0');
 function render(){document.getElementById('clock').textContent=`${pad(Math.floor(seconds/3600))}:${pad(Math.floor(seconds%3600/60))}:${pad(seconds%60)}`;}
 async function load(){const box=document.getElementById('sessions');const {data,error}=await sb.from('study_sessions').select('subject,duration_seconds,created_at').order('created_at',{ascending:false}).limit(12);if(error){box.textContent='خطا: '+error.message;return;}box.replaceChildren();if(!data.length){box.textContent='هنوز جلسه‌ای ثبت نشده است.';return;}for(const r of data){const d=document.createElement('div');d.className='session';const a=document.createElement('span'),b=document.createElement('span');a.textContent=r.subject+' · '+Math.round(r.duration_seconds/60)+' دقیقه';b.textContent=new Date(r.created_at).toLocaleDateString('fa-IR');d.append(a,b);box.append(d);}}
 async function enter(u){user=u;authBox.hidden=true;appBox.hidden=false;document.getElementById('who').textContent=u.user_metadata?.display_name||'COMMANDER';document.getElementById('emailLabel').textContent=u.email||'';await load();}
 document.getElementById('signUp').onclick=async()=>{const email=document.getElementById('email').value.trim(),password=document.getElementById('password').value,name=document.getElementById('displayName').value;if(!email||password.length<8){msg.textContent='ایمیل را وارد کن؛ رمز باید حداقل ۸ کاراکتر باشد.';return;}msg.textContent='در حال ساخت حساب...';const {data,error}=await sb.auth.signUp({email,password,options:{data:{display_name:name}}});if(error){msg.textContent=error.message;return;}if(data.session)await enter(data.user);else msg.textContent='حساب ساخته شد. ایمیلت را برای تأیید بررسی کن و سپس وارد شو.';};
 document.getElementById('signIn').onclick=async()=>{msg.textContent='در حال ورود...';const {data,error}=await sb.auth.signInWithPassword({email:document.getElementById('email').value.trim(),password:document.getElementById('password').value});if(error){msg.textContent=error.message;return;}await enter(data.user);};
 document.getElementById('signOut').onclick=async()=>{await sb.auth.signOut();location.reload();};
 document.getElementById('start').onclick=()=>{started=Date.now();document.getElementById('start').disabled=true;document.getElementById('finish').disabled=false;document.getElementById('timerMessage').textContent='زمان‌سنج فعال است.';tick=setInterval(()=>{seconds=Math.floor((Date.now()-started)/1000);render();},1000);};
 document.getElementById('finish').onclick=async()=>{clearInterval(tick);seconds=Math.floor((Date.now()-started)/1000);started=null;const m=document.getElementById('timerMessage');if(seconds<60)m.textContent='جلسه کمتر از یک دقیقه بود و ذخیره نشد.';else{const {error}=await sb.from('study_sessions').insert({user_id:user.id,subject:document.getElementById('subject').value,duration_seconds:seconds});m.textContent=error?'ذخیره ناموفق: '+error.message:'جلسه با موفقیت ذخیره شد.';if(!error)await load();}document.getElementById('start').disabled=false;document.getElementById('finish').disabled=true;};
 sb.auth.getSession().then(({data})=>{if(data.session)enter(data.session.user);});
}
