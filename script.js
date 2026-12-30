const $=id=>document.getElementById(id);
function heart(){const e=document.createElement('i');e.className='f';e.textContent=['❤','💕','🎈','🌸','✨'][Math.random()*5|0];e.style.cssText=`left:${Math.random()*95}%;font-size:${16+Math.random()*26}px;animation-duration:${4+Math.random()*4}s;color:#ff8fb1`;document.body.append(e);setTimeout(()=>e.remove(),8000)}
const burst=()=>{for(let i=0;i<35;i++)setTimeout(heart,i*60)};
function title(){$('title').innerHTML='Happy birthday, my love'.split(' ').map((w,i)=>`<span style="animation-delay:${.4+i*.25}s">${w}</span>`).join(' ')}
$('open').onclick=()=>{$('cover').classList.add('off');title();burst();setInterval(heart,900)};
$('more').onclick=burst;
const io=new IntersectionObserver(a=>a.forEach(x=>x.isIntersecting&&x.target.classList.add('in')),{threshold:.15});
document.querySelectorAll('figure').forEach(f=>io.observe(f));
