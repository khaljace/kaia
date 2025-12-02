const screens={1:document.getElementById('screen-1'),2:document.getElementById('screen-2'),3:document.getElementById('screen-3')};
const startBtn=document.getElementById('start-btn');
const moreBtn=document.getElementById('more-btn');
const resetBtn=document.getElementById('reset-btn');
const audio=document.getElementById('bg-music');


try{audio.play().catch(()=>{});}catch(e){}
function showScreen(n){Object.values(screens).forEach(s=>s.classList.remove('active'));screens[n].classList.add('active')}
startBtn.addEventListener('click',()=>{audio.play().catch(()=>{});transitionTo(2)});
moreBtn.addEventListener('click',()=>transitionTo(3));
resetBtn.addEventListener('click',()=>transitionTo(1));
function transitionTo(n){Object.values(screens).forEach(s=>s.classList.remove('exit'));const active=document.querySelector('.screen.active');if(active)active.classList.add('exit');setTimeout(()=>showScreen(n),120)}


(function typewriter(){
const el=document.getElementById('intro-text');
const text=el.textContent;
el.textContent='';
let i=0;
function step(){
if(i<=text.length){
el.textContent=text.slice(0,i);
i++;
setTimeout(step,18);
}
}
step();
})();


(function heartsFactory(){
const container=document.getElementById('hearts');
const colors=['#ff4d6d','#ff80a2','#ffb3c6'];
function makeHeart(){
const h=document.createElement('div');
h.className='heart';
const size=Math.random()*22+10;
h.style.width=size+'px';
h.style.height=size+'px';
h.style.left=Math.random()*100+'%';
h.style.bottom='-40px';
h.style.opacity=(Math.random()*0.6+0.4);
const c=colors[Math.floor(Math.random()*colors.length)];
h.style.backgroundColor=c;
h.style.boxShadow=`0 0 15px ${c}`;
h.style.animationDuration=(4+Math.random()*5)+'s';
container.appendChild(h);
setTimeout(()=>{container.removeChild(h)},12000);
}
setInterval(makeHeart,350);
})();


document.addEventListener('keydown',e=>{if((e.key==='Enter'||e.key===' ')&&document.activeElement===startBtn)startBtn.click()});
document.addEventListener('click',function one(){audio.play().catch(()=>{});document.removeEventListener('click',one)});