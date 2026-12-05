(() => {
'use strict';
const card=document.getElementById('gamesCard'),row=card&&card.querySelector('.row');if(!row)return;
const css="#gcGameStage{position:fixed;inset:0;z-index:99999;background:radial-gradient(ellipse at top,#49320e,#090807 65%);color:#fff2ce;padding:12px;overflow:auto;display:flex;flex-direction:column}#gcGameStage[hidden]{display:none!important}#gcGameTop{display:flex;justify-content:space-between;align-items:center;max-width:900px;width:100%;margin:auto;border-bottom:1px solid #806323;padding:10px}#gcGameTop strong{color:#f4d477}#gcGameStage button{background:linear-gradient(#f5d477,#a76b16);color:#211506;border:1px solid #b58a38;border-radius:12px;padding:12px 17px;font-weight:900;cursor:pointer}#gcGameBody{width:100%;max-width:800px;margin:25px auto;text-align:center}#gcGameBody h2{color:#ffe39a;font-size:clamp(24px,5vw,38px)}#gcGameBody .panel{padding:22px 12px;border:1px solid #806323;border-radius:20px;background:#17130d;margin:20px auto;max-width:650px}#gcGameBody .big{font-size:clamp(38px,10vw,76px);padding:25px;min-height:110px}#gcGameBody .actions{display:flex;justify-content:center;gap:10px;flex-wrap:wrap}#gcGameBody .status{color:#ffe39a;min-height:30px;margin:15px}#gcGameBody .grid{display:grid;grid-template-columns:repeat(3,85px);justify-content:center;gap:8px;margin:18px auto}#gcGameBody .grid button{min-height:68px;font-size:25px}#gcGameBody .sub{color:#d5c49b;line-height:1.8}body.gc-playing{overflow:hidden}";
const st=document.createElement('style');st.textContent=css+"#gcGameBody .gc-round-panel{display:grid;grid-template-columns:1fr;gap:9px;max-width:390px;margin:18px auto 4px;padding:15px;border:1px solid #655027;border-radius:14px;background:#211a10;text-align:right}#gcGameBody .gc-round-panel label{color:#f2d78d;font-weight:700}#gcGameBody .gc-round-panel input,#gcGameBody .gc-round-panel select{width:100%;padding:11px;border-radius:9px;border:1px solid #806323;background:#100e0a;color:#fff;font-size:16px}#gcGameBody .gc-round-panel button{width:100%}#gcGameBody .gc-round-result{min-height:26px;color:#ffe39a;line-height:1.7;font-size:14px}@keyframes gcReelSpin{0%{transform:translateY(-10px) scale(.96);filter:blur(2px)}50%{transform:translateY(8px) scale(1.04);filter:blur(1px)}100%{transform:translateY(0) scale(1);filter:none}}#gcGameBody .big.gc-spinning{animation:gcReelSpin .22s linear infinite;color:#ffe39a;text-shadow:0 0 20px #d9a72c}#gcGameBody .gc-round-result.gc-error{color:#ffb2a8}@media(max-width:480px){#gcGameBody .grid{grid-template-columns:repeat(3,minmax(65px,85px))}#gcGameTop{gap:8px;flex-wrap:wrap}}";document.head.append(st);
const cats=[
['🎰 ألعاب السلوتس',['Lion Megaways Gold|slot_lion|🦁','Sugar Rush Carnival|slot_candy|🍬','Thunder Gods Reels|slot_olympus|⚡','Ocean Treasure Hunt|slot_fishing|🐠','Starlight Empress|slot_star|🌟','Puppy Gold Parade|slot_dogs|🐶','Golden Scroll|slot_book|📜','Fruit Blaze 7|slot_fruits|🍒','Lady Fortune Deluxe|slot_lady|👑','Dragonfire Riches|slot_dragon|🐉','Emerald Jungle Quest|slot_jungle|🌴','Moonlit Mysteries|slot_moon|🌙','Vault of Fortune|slot_vault|💰','Golden Classic Reels|slots|🎰']],
['🎡 ألعاب الطاولة',['Golden Roulette|roulette|🎡','Royal Blackjack|blackjack|🃏','Royal Poker|poker|♠️','Golden Baccarat|baccarat|🎴']],
['💎 ألعاب سريعة',['Diamond Mines|mines|💣','Lucky Dice|dice|🎲','Gem Drop Plinko|plinko|💎','Rocket Rush|crash|🚀','Tower Climb|tower|🏰','Wheel of Fortune|wheel|🎡','Coin Flip Duel|coinflip|🪙','High or Low|hilo|🂡','Golden Keno|keno|🎯','Memory Match|memory|🧠','Golden Scratch|scratch|✨']]
];
// Show only games with a defined server-side round type. Do not inflate the lobby
// with hundreds of duplicate names that merely point to the same eight mechanics.
cats[1][1]=cats[1][1].filter(item=>!/(blackjack|poker|baccarat)/.test(item));
cats[2][1]=cats[2][1].filter(item=>!/(tower|hilo|mines|plinko|crash|memory|scratch)/.test(item));
row.replaceChildren();row.classList.add('casino-categories');
cats.forEach(([title,items])=>{const sec=document.createElement('section');sec.className='game-category';const h=document.createElement('h3');h.textContent=title;const grid=document.createElement('div');grid.className='category-games';items.forEach(s=>{const [name,key,art]=s.split('|');const b=document.createElement('button');b.type='button';b.dataset.game=key;b.dataset.art=art;b.textContent=name+' · العب الآن';grid.append(b);});sec.append(h,grid);row.append(sec);});
let stage=document.getElementById('gcGameStage');if(!stage){stage=document.createElement('section');stage.id='gcGameStage';stage.hidden=true;stage.innerHTML='<div id="gcGameTop"><strong>✦ GOLDEN CASINO</strong><button id="gcExit">✕ خروج إلى الألعاب</button></div><div id="gcGameBody"></div>';document.body.append(stage);}
const body=stage.querySelector('#gcGameBody'),rnd=n=>Math.floor(Math.random()*n),pick=a=>a[rnd(a.length)];
function open(name,key){
 stage.hidden=false;document.body.classList.add('gc-playing');body.replaceChildren();
 const isSlot=key.startsWith('slot_')||key==='slots';
 const type=isSlot?'slots':key;
 const h=document.createElement('h2');h.textContent=name;
 const p=document.createElement('p');p.className='sub';p.textContent='جولة بالنقاط الافتراضية. النتيجة والمضاعف والرصيد تصدر من الخادم، ولا تعتمد على حركة بصرية منفصلة.';
 const box=document.createElement('div');box.className='panel';body.append(h,p,box);
 const big=document.createElement('div');big.className='big';big.textContent=isSlot?'🎰 🎰 🎰':({roulette:'🎡',dice:'🎲',coinflip:'🪙',wheel:'🎡',keno:'🎯'}[type]||'🎮');box.append(big);
 const round=document.createElement('div');round.className='gc-round-panel';
 const betLabel=document.createElement('label');betLabel.textContent='الرهان بالنقاط الافتراضية';
 const bet=document.createElement('input');bet.type='number';bet.min='1';bet.max='1000000';bet.step='1';bet.value='10';bet.setAttribute('aria-label','عدد النقاط');
 const choice=document.createElement('select');choice.setAttribute('aria-label','اختيار الجولة');
 const choices=type==='roulette'?[['red','أحمر'],['black','أسود'],['green','أخضر']]:type==='dice'?[['high','مرتفع 4–6'],['low','منخفض 1–3']]:type==='coinflip'?[['heads','وجه'],['tails','ظهر']]:type==='keno'?Array.from({length:10},(_,i)=>[String(i+1),'الرقم '+(i+1)]):[];
 choices.forEach(([value,label])=>{const option=document.createElement('option');option.value=value;option.textContent=label;choice.append(option);});
 choice.hidden=!choices.length;
 const play=document.createElement('button');play.type='button';play.textContent='العب الجولة';
 const result=document.createElement('div');result.className='gc-round-result';result.setAttribute('aria-live','polite');
 round.append(betLabel,bet,choice,play,result);box.append(round);
 play.addEventListener('click',async()=>{
  const amount=Number(bet.value);
  if(!Number.isSafeInteger(amount)||amount<1||amount>1000000){result.textContent='أدخل رهانا صحيحا بين 1 ومليون نقطة.';return;}
  if(typeof client==='undefined'){result.textContent='خدمة الحساب غير متاحة حاليا.';return;}
  play.disabled=true;result.classList.remove('gc-error');result.textContent='جارٍ تنفيذ الجولة على الخادم...';big.classList.add('gc-spinning');
  try{
   const {data,error}=await client.rpc('play_casino_round',{p_game:type,p_bet:amount,p_choice:choices.length?choice.value:null});
   if(error){result.classList.add('gc-error');result.textContent=error.message.includes('Insufficient points')?'رصيدك لا يكفي لهذا الرهان.':error.message;return;}
   if(!data||typeof data.balance!=='number'){result.classList.add('gc-error');result.textContent='لم تصل نتيجة صحيحة من الخادم. حدّث الصفحة وحاول مجدداً.';return;}
   big.textContent=data.outcome||'انتهت الجولة';
   result.textContent=(choices.length?'اختيارك: '+choice.options[choice.selectedIndex].text+' · ':'')+'المضاعف ×'+data.multiplier+' · العائد '+Number(data.payout).toLocaleString('en-US')+' نقطة · الرصيد '+Number(data.balance).toLocaleString('en-US')+' نقطة';
   const balance=document.getElementById('balance');if(balance)balance.textContent=Number(data.balance).toLocaleString('en-US');
   document.dispatchEvent(new CustomEvent('gc:round-complete'));
  }catch(err){result.classList.add('gc-error');result.textContent='تعذّر الاتصال بالخادم. تحقق من الإنترنت ثم حاول مجدداً.';}
  finally{big.classList.remove('gc-spinning');play.disabled=false;}
 });
}
function close(){stage.hidden=true;document.body.classList.remove('gc-playing');card.scrollIntoView({behavior:'smooth',block:'start'});}
stage.querySelector('#gcExit').addEventListener('click',close);
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!stage.hidden)close();});
row.addEventListener('click',e=>{if(e.target.closest('.gc-fav'))return;const b=e.target.closest('button[data-game]');if(b)open(b.querySelector('.gc-game-name')?.textContent||b.textContent.replace(' · العب الآن','').trim(),b.dataset.game);});
})();