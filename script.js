let rolls=0,best=null,history=[];
function roll(){const n=Math.min(10,Math.max(1,+document.getElementById('count').value||1)),s=+document.getElementById('sides').value,mod=+document.getElementById('mod').value||0;
const vals=Array.from({length:n},()=>1+Math.floor(Math.random()*s));const total=vals.reduce((a,b)=>a+b,0)+mod;
rolls++;best=best===null?total:Math.max(best,total);
document.getElementById('dice').innerHTML=vals.map(v=>'<div class="die">'+v+'</div>').join('');
document.getElementById('total').textContent=total;document.getElementById('rolls').textContent=rolls;document.getElementById('best').textContent=best;
document.getElementById('msg').textContent=n+'d'+s+(mod?(mod>0?' +'+mod:' '+mod):'')+' = '+total;
history.unshift(document.getElementById('msg').textContent+'  ('+vals.join(', ')+')');
document.getElementById('history').innerHTML=history.slice(0,8).map(h=>'<div class="item">'+h+'</div>').join('')}
document.getElementById('roll').onclick=roll;
document.getElementById('coin').onclick=()=>{const r=Math.random()<0.5?'Heads':'Tails';
document.getElementById('dice').innerHTML='<div class="die" style="font-size:22px">'+r+'</div>';
document.getElementById('msg').textContent='Coin flip: '+r};
document.getElementById('clear').onclick=()=>{history=[];rolls=0;best=null;document.getElementById('history').innerHTML='';
document.getElementById('rolls').textContent=0;document.getElementById('best').textContent='—';document.getElementById('msg').textContent='History cleared.'};roll();
