(() => {
'use strict';
const card=document.getElementById('gamesCard'),row=card&&card.querySelector('.row');if(!row)return;
const css="#gcGameStage{position:fixed;inset:0;z-index:99999;background:radial-gradient(ellipse at top,#49320e,#090807 65%);color:#fff2ce;padding:12px;overflow:auto;display:flex;flex-direction:column}#gcGameStage[hidden]{display:none!important}#gcGameTop{display:flex;justify-content:space-between;align-items:center;max-width:900px;width:100%;margin:auto;border-bottom:1px solid #806323;padding:10px}#gcGameTop strong{color:#f4d477}#gcGameStage button{background:linear-gradient(#f5d477,#a76b16);color:#211506;border:1px solid #b58a38;border-radius:12px;padding:12px 17px;font-weight:900;cursor:pointer}#gcGameBody{width:100%;max-width:800px;margin:25px auto;text-align:center}#gcGameBody h2{color:#ffe39a;font-size:clamp(24px,5vw,38px)}#gcGameBody .panel{padding:22px 12px;border:1px solid #806323;border-radius:20px;background:#17130d;margin:20px auto;max-width:650px}#gcGameBody .big{font-size:clamp(38px,10vw,76px);padding:25px;min-height:110px}#gcGameBody .actions{display:flex;justify-content:center;gap:10px;flex-wrap:wrap}#gcGameBody .status{color:#ffe39a;min-height:30px;margin:15px}#gcGameBody .grid{display:grid;grid-template-columns:repeat(3,85px);justify-content:center;gap:8px;margin:18px auto}#gcGameBody .grid button{min-height:68px;font-size:25px}#gcGameBody .sub{color:#d5c49b;line-height:1.8}body.gc-playing{overflow:hidden}";
const st=document.createElement('style');st.textContent=css+"#gcGameBody .gc-round-panel{display:grid;grid-template-columns:1fr;gap:9px;max-width:390px;margin:18px auto 4px;padding:15px;border:1px solid #655027;border-radius:14px;background:#211a10;text-align:right}#gcGameBody .gc-round-panel label{color:#f2d78d;font-weight:700}#gcGameBody .gc-round-panel input,#gcGameBody .gc-round-panel select{width:100%;padding:11px;border-radius:9px;border:1px solid #806323;background:#100e0a;color:#fff;font-size:16px}#gcGameBody .gc-round-panel button{width:100%}#gcGameBody .gc-round-result{min-height:26px;color:#ffe39a;line-height:1.7;font-size:14px}@media(max-width:480px){#gcGameBody .grid{grid-template-columns:repeat(3,minmax(65px,85px))}#gcGameTop{gap:8px;flex-wrap:wrap}}";document.head.append(st);
const cats=[
['🎰 ألعاب السلوتس',['Lion Megaways Gold|slot_lion|🦁','Sugar Rush Carnival|slot_candy|🍬','Thunder Gods Reels|slot_olympus|⚡','Ocean Treasure Hunt|slot_fishing|🐠','Starlight Empress|slot_star|🌟','Puppy Gold Parade|slot_dogs|🐶','Golden Scroll|slot_book|📜','Fruit Blaze 7|slot_fruits|🍒','Lady Fortune Deluxe|slot_lady|👑','Dragonfire Riches|slot_dragon|🐉','Emerald Jungle Quest|slot_jungle|🌴','Moonlit Mysteries|slot_moon|🌙','Vault of Fortune|slot_vault|💰','Golden Classic Reels|slots|🎰']],
['🎡 ألعاب الطاولة',['Golden Roulette|roulette|🎡','Royal Blackjack|blackjack|🃏','Royal Poker|poker|♠️','Golden Baccarat|baccarat|🎴']],
['💎 ألعاب سريعة',['Diamond Mines|mines|💣','Lucky Dice|dice|🎲','Gem Drop Plinko|plinko|💎','Rocket Rush|crash|🚀','Tower Climb|tower|🏰','Wheel of Fortune|wheel|🎡','Coin Flip Duel|coinflip|🪙','High or Low|hilo|🂡','Golden Keno|keno|🎯','Memory Match|memory|🧠','Golden Scratch|scratch|✨']]
];
const adj=['Golden','Mystic','Royal','Neon','Dragon','Crystal','Lucky','Ancient','Cosmic','Emerald','Phoenix','Diamond','Velvet','Thunder','Sapphire','Wild','Secret','Imperial','Sunset','Midnight','Ocean','Solar','Jade','Ruby','Silver','Turbo','Magic','Legend','Jungle','Arctic','Desert','Galaxy','Fortune','Shadow','Electric','Celestial','Treasure','Inferno','Glacier','Majestic'];
const nouns=['Reels','Fortune','Temple','Treasures','Legends','Quest','Jackpot','Kingdom','Riches','Adventure','Empire','Vault','Wonders','Rush','Odyssey','Crown','Islands','Mystery','Festival','Dreams','Dynasty','Sands','Gems','Safari','Palace'];
for(let i=0;i<Math.min(971,adj.length*nouns.length);i++){const types=['slots','wheel','dice','mines','keno','memory','coinflip','roulette'];cats[i%3===0?0:i%3===1?1:2][1].push(adj[Math.floor(i/nouns.length)]+' '+nouns[i%nouns.length]+'|variant_'+i+'|'+['🎰','🎡','🎲','💣','🎯','🧠','🪙','🎡'][i%8]);}
row.replaceChildren();row.classList.add('casino-categories');
cats.forEach(([title,items])=>{const sec=document.createElement('section');sec.className='game-category';const h=document.createElement('h3');h.textContent=title;const grid=document.createElement('div');grid.className='category-games';items.forEach(s=>{const [name,key,art]=s.split('|');const b=document.createElement('button');b.type='button';b.dataset.game=key;b.dataset.art=art;b.textContent=name+' · العب الآن';grid.append(b);});sec.append(h,grid);row.append(sec);});
let stage=document.getElementById('gcGameStage');if(!stage){stage=document.createElement('section');stage.id='gcGameStage';stage.hidden=true;stage.innerHTML='<div id="gcGameTop"><strong>✦ GOLDEN CASINO</strong><button id="gcExit">✕ خروج إلى الألعاب</button></div><div id="gcGameBody"></div>';document.body.append(stage);}
const body=stage.querySelector('#gcGameBody'),rnd=n=>Math.floor(Math.random()*n),pick=a=>a[rnd(a.length)];
function open(name,key){stage.hidden=false;document.body.classList.add('gc-playing');body.replaceChildren();const v=key.startsWith('variant_')?Number(key.slice(8))%8:-1,type=v>=0?['slots','wheel','dice','mines','keno','memory','coinflip','roulette'][v]:key;
const h=document.createElement('h2');h.textContent=name;const p=document.createElement('p');p.className='sub';p.textContent='محاكاة ترفيهية بالنقاط الافتراضية. نتيجة النقاط يحسمها الخادم، والحركات المرئية للتسلية وليست ألعاب مزوّدين مرخّصة.';const box=document.createElement('div');box.className='panel';body.append(h,p,box);
const big=document.createElement('div');big.className='big';box.append(big);const actions=document.createElement('div');actions.className='actions';box.append(actions);const msg=document.createElement('div');msg.className='status';box.append(msg);
let pendingAction=null;const act=(label,fn,prepare)=>{const b=document.createElement('button');b.textContent=label;b.onclick=()=>{if(play.disabled)return;if(prepare)prepare();pendingAction=fn;play.click();};actions.append(b);};
const round=document.createElement('div');round.className='gc-round-panel';
const betLabel=document.createElement('label');betLabel.textContent='رهان افتراضي بالنقاط';
const bet=document.createElement('input');bet.type='number';bet.min='1';bet.max='1000000';bet.step='1';bet.value='10';bet.setAttribute('aria-label','عدد النقاط');
const choice=document.createElement('select');choice.setAttribute('aria-label','اختيار الجولة');
const choices=type==='roulette'?[['red','أحمر'],['black','أسود'],['green','أخضر']]:type==='dice'?[['high','مرتفع 4–6'],['low','منخفض 1–3']]:type==='coinflip'?[['heads','وجه'],['tails','ظهر']]:[];
choices.forEach(([value,label])=>{const o=document.createElement('option');o.value=value;o.textContent=label;choice.append(o);});
choice.hidden=!choices.length;
const play=document.createElement('button');play.type='button';play.textContent='العب بالنقاط';
let paid=false;const playOnce=()=>{if(!paid&&!play.disabled)play.click();};
const roundResult=document.createElement('div');roundResult.className='gc-round-result';roundResult.setAttribute('aria-live','polite');
round.append(betLabel,bet,choice,play,roundResult);box.append(round);
play.addEventListener('click',async()=>{
 const amount=Number(bet.value);
 if(!Number.isInteger(amount)||amount<1||amount>1000000){roundResult.textContent='اكتب رهاناً صحيحاً بين 1 ومليون نقطة.';return;}
 if(typeof client==='undefined'){roundResult.textContent='خدمة الحساب غير متاحة حالياً.';return;}
 play.disabled=true;roundResult.textContent='جارٍ تنفيذ الجولة...';
 const rpcGame=(key.startsWith('slot_')?'slots':({tower:'mines',hilo:'keno',blackjack:'scratch',poker:'scratch',baccarat:'scratch'}[type]||type));
 const {data,error}=await client.rpc('play_casino_round',{p_game:rpcGame,p_bet:amount,p_choice:choices.length?choice.value:null});
 play.disabled=false;
 if(error){roundResult.textContent=error.message.includes('Insufficient points')?'رصيدك لا يكفي لهذا الرهان.':error.message;return;}
 paid=true;
 if(pendingAction){const action=pendingAction;pendingAction=null;action();paid=false;}
 roundResult.textContent=data.outcome+' · ×'+data.multiplier+' · العائد: '+Number(data.payout).toLocaleString('en-US')+' نقطة · الرصيد: '+Number(data.balance).toLocaleString('en-US');
 // The server response is the authoritative result for every paid virtual-points round.
 const won=Number(data.payout)>Number(data.bet);
 const icon=type==='roulette'?'🎡':type==='slots'||key.startsWith('slot_')?'🎰':type==='blackjack'?'🃏':type==='poker'?'♠️':type==='mines'?'💎':type==='plinko'?'💠':type==='crash'?'🚀':type==='dice'?'🎲':'✨';
 big.textContent=(won?'🎉 ':'')+icon+' ×'+data.multiplier;
 msg.textContent=data.outcome+(won?' — أحسنت!':' — جرّب جولة أخرى');
 const balance=document.getElementById('balance');if(balance)balance.textContent=Number(data.balance).toLocaleString('en-US');
});
if(type==='slots'||key.startsWith('slot_')){big.textContent='🎰　🎰　🎰';act('تدوير البكرات',()=>{const a=Array.from({length:5},()=>pick(['🍒','⭐','🔔','💎','7️⃣','🍀','👑','🦁','🐉']));big.textContent=a.join('　');msg.textContent=a.every(x=>x===a[0])?'تطابق كامل!':'جولة جديدة — جرّب مرة أخرى';});}
else if(type==='roulette'){big.textContent='🎡';['أحمر','أسود','أخضر'].forEach(c=>act('اختيار '+c,()=>{big.textContent='🎡';msg.textContent='تم تسجيل اختيارك.';},()=>{choice.value=c==='أحمر'?'red':c==='أسود'?'black':'green';}));}
else if(type==='blackjack'||type==='poker'||type==='baccarat'||type==='hilo'){big.textContent='🂠';act('اسحب ورقة',()=>{const c=pick(['A','2','3','4','5','6','7','8','9','10','J','Q','K'])+pick(['♠','♥','♦','♣']);big.textContent=c;msg.textContent='ورقتك الجديدة: '+c;});}
else if(type==='mines'||type==='tower'){const bombs=new Set();while(bombs.size<3)bombs.add(rnd(9));let ended=false;const grid=document.createElement('div');grid.className='grid';for(let i=0;i<9;i++){const b=document.createElement('button');b.textContent='?';const reveal=()=>{if(ended||b.disabled)return;b.disabled=true;if(bombs.has(i)){b.textContent='💣';ended=true;paid=false;grid.querySelectorAll('button').forEach(x=>x.disabled=true);msg.textContent='انتهت الجولة!';}else{b.textContent='💎';paid=false;msg.textContent='خانة آمنة! اكشف خانة أخرى برهان جديد.';}};b.onclick=()=>{if(ended||b.disabled||play.disabled)return;if(!paid){pendingAction=reveal;playOnce();msg.textContent='جارٍ اعتماد الرهان قبل كشف الخانة.';return;}reveal();};grid.append(b);}box.insertBefore(grid,actions);}
else if(type==='dice'){big.textContent='🎲';act('توقّع مرتفع 4–6',()=>{big.textContent='🎲';msg.textContent='اختيارك: مرتفع (4–6).';},()=>{choice.value='high';});act('توقّع منخفض 1–3',()=>{big.textContent='🎲';msg.textContent='اختيارك: منخفض (1–3).';},()=>{choice.value='low';});}
else if(type==='coinflip'){big.textContent='🪙';['وجه','ظهر'].forEach(c=>act(c,()=>{big.textContent='🪙';msg.textContent='تم تسجيل اختيارك.';},()=>{choice.value=c==='وجه'?'heads':'tails';}));}
else if(type==='wheel'){big.textContent='🎡';act('أدر العجلة',()=>{big.textContent=pick(['💎 ألماس','👑 تاج','🍀 حظ','⭐ نجمة','🎁 هدية','7️⃣ سبعة']);msg.textContent='توقفت العجلة!';});}
else if(type==='keno'){big.textContent='🎯';act('اسحب الأرقام',()=>{big.textContent=Array.from({length:5},()=>1+rnd(40)).sort((a,b)=>a-b).join(' · ');msg.textContent='أرقام الجولة الجديدة';});}
else if(type==='memory'){const vals=['🍒','💎','⭐','👑','🍒','💎','⭐','👑'];for(let i=7;i>0;i--){const j=rnd(i+1);[vals[i],vals[j]]=[vals[j],vals[i]];}const grid=document.createElement('div');grid.className='grid';let opened=[],found=0;vals.forEach(v=>{const b=document.createElement('button');b.textContent='❔';const reveal=()=>{if(b.disabled||opened.length===2)return;b.textContent=v;paid=false;opened.push({b,v});if(opened.length===2){if(opened[0].v===opened[1].v){opened.forEach(x=>x.b.disabled=true);found+=2;opened=[];msg.textContent=found===8?'أكملت جميع الأزواج!':'زوج صحيح';}else{const pair=opened;setTimeout(()=>{pair.forEach(x=>x.b.textContent='❔');opened=[];},650);msg.textContent='حاول مجدداً';}}};b.onclick=()=>{if(b.disabled||opened.length===2||play.disabled)return;if(!paid){pendingAction=reveal;playOnce();msg.textContent='جارٍ اعتماد الرهان قبل كشف البطاقة.';return;}reveal();};grid.append(b);});box.insertBefore(grid,actions);}
else if(type==='scratch'){big.textContent='✨ اكشف الخانات';for(let i=0;i<3;i++){const b=document.createElement('button');b.textContent='اكشف';const reveal=()=>{if(b.disabled)return;b.textContent=pick(['💎','🍀','👑','⭐','7️⃣']);b.disabled=true;paid=false;msg.textContent='تم الكشف. اكشف خانة أخرى برهان جديد.';};b.onclick=()=>{if(b.disabled||play.disabled)return;if(!paid){pendingAction=reveal;playOnce();msg.textContent='جارٍ اعتماد الرهان قبل كشف الخانة.';return;}reveal();};actions.append(b);}}
else if(type==='crash'){big.textContent='🚀 ×1.00';act('ابدأ الجولة',()=>{const n=(1+Math.random()*8).toFixed(2);big.textContent='🚀 ×'+n;msg.textContent='انتهت الجولة الافتراضية عند ×'+n;});}
else if(type==='plinko'){big.textContent='💎';act('أسقط الكرة',()=>{big.textContent=pick(['💎','🟡','🔵','🟣','⭐','💰']);msg.textContent='وصلت الكرة إلى خانة عشوائية';});}
else{big.textContent='🎲';act('العب جولة',()=>{big.textContent='🎉';msg.textContent='جولة جديدة!';});}
}
function close(){stage.hidden=true;document.body.classList.remove('gc-playing');card.scrollIntoView({behavior:'smooth',block:'start'});}
stage.querySelector('#gcExit').addEventListener('click',close);
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!stage.hidden)close();});
row.addEventListener('click',e=>{const b=e.target.closest('button[data-game]');if(b)open(b.querySelector('.gc-game-name')?.textContent||b.textContent.replace(' · العب الآن','').trim(),b.dataset.game);});
})();