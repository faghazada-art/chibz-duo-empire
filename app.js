let seconds=0, running=false, interval=null, coins=0;
const clock=document.getElementById('clock');
const statusText=document.getElementById('timerStatus');
const startBtn=document.getElementById('startBtn');
function render(){const h=String(Math.floor(seconds/3600)).padStart(2,'0');const m=String(Math.floor(seconds%3600/60)).padStart(2,'0');const s=String(seconds%60).padStart(2,'0');clock.textContent=`${h}:${m}:${s}`;}
startBtn.addEventListener('click',()=>{if(!running){running=true;startBtn.textContent='توقف و ثبت جلسه';statusText.textContent='جلسه‌ی مطالعه در حال اجراست...';interval=setInterval(()=>{seconds++;render();},1000);}else{running=false;clearInterval(interval);startBtn.textContent='شروع مطالعه';statusText.textContent='جلسه متوقف شد؛ این نسخه هنوز ذخیره‌ی دائمی ندارد.';document.getElementById('log').textContent=`یک جلسه‌ی آزمایشی با مدت ${clock.textContent} انجام شد.`;}});
document.getElementById('resetBtn').addEventListener('click',()=>{running=false;clearInterval(interval);seconds=0;render();startBtn.textContent='شروع مطالعه';statusText.textContent='برای شروع یک جلسه آماده‌ای؟';});
render();
