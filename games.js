(() => {
'use strict';
const card=document.getElementById('gamesCard'),row=card&&card.querySelector('.row');if(!row)return;
const css="#gcGameStage{position:fixed;inset:0;z-index:99999;background:radial-gradient(ellipse at top,#49320e,#090807 65%);color:#fff2ce;padding:12px;overflow:auto;display:flex;flex-direction:column}#gcGameStage[hidden]{display:none!important}#gcGameTop{display:flex;justify-content:space-between;align-items:center;max-width:900px;width:100%;margin:auto;border-bottom:1px solid #806323;padding:10px}#gcGameTop strong{color:#f4d477}#gcGameStage button{background:linear-gradient(#f5d477,#a76b16);color:#211506;border:1px solid #b58a38;border-radius:12px;padding:12px 17px;font-weight:900;cursor:pointer}#gcGameBody{width:100%;max-width:800px;margin:25px auto;text-align:center}#gcGameBody h2{color:#ffe39a;font-size:clamp(24px,5vw,38px)}#gcGameBody .panel{padding:22px 12px;border:1px solid #806323;border-radius:20px;background:#17130d;margin:20px auto;max-width:650px}#gcGameBody .big{font-size:clamp(38px,10vw,76px);padding:25px;min-height:110px}#gcGameBody .actions{display:flex;justify-content:center;gap:10px;flex-wrap:wrap}#gcGameBody .status{color:#ffe39a;min-height:30px;margin:15px}#gcGameBody .grid{display:grid;grid-template-columns:repeat(3,85px);justify-content:center;gap:8px;margin:18px auto}#gcGameBody .grid button{min-height:68px;font-size:25px}#gcGameBody .sub{color:#d5c49b;line-height:1.8}body.gc-playing{overflow:hidden}";
const slotCss=`
#gcGameBody .gc-slot-machine{max-width:590px;margin:8px auto 20px;padding:16px;border:2px solid #c49a43;border-radius:22px;background:radial-gradient(ellipse at 50% 0%,#614015,#21140c 58%,#100c09);box-shadow:inset 0 0 28px #000,0 14px 38px #0009;position:relative;overflow:hidden}
#gcGameBody .gc-slot-topline{display:flex;justify-content:space-between;align-items:center;color:#ffe7a0;font-size:12px;font-weight:1000;letter-spacing:2px;padding:0 4px 12px}
#gcGameBody .gc-slot-reels{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:7px;padding:10px;border-radius:14px;background:linear-gradient(#090909,#282018 48%,#080808);border:2px solid #88672d;box-shadow:inset 0 0 18px #000}
#gcGameBody .gc-slot-grid{grid-template-columns:repeat(5,minmax(0,1fr));grid-template-rows:repeat(3,clamp(56px,11vw,88px));gap:6px}
#gcGameBody .gc-slot-grid .gc-slot-reel{height:auto;min-height:0}
#gcGameBody .gc-slot-grid .gc-slot-reel span{font-size:clamp(25px,5.5vw,46px)}
#gcGameBody .gc-slot-grid .gc-cell-win{background:linear-gradient(120deg,#fff3b0,#f5ca58 50%,#fff0a0);box-shadow:inset 0 0 15px #9b5b0b,0 0 13px #ffd34e;animation:gcWinCell .7s ease-in-out 3}
#gcGameBody .gc-slot-reel.gc-reel-stopped span{animation:none!important;filter:none!important;transform:none!important}
@keyframes gcWinCell{50%{transform:scale(.94);filter:brightness(1.35)}}
#gcGameBody .gc-slot-reel{height:clamp(76px,15vw,116px);display:grid;place-items:center;border-radius:9px;background:linear-gradient(100deg,#c5b58a,#fff4d2 18%,#d8c79b 50%,#fff1c9 82%,#a9956c);box-shadow:inset 0 0 10px #6c4b1d,0 2px 5px #000;overflow:hidden}
#gcGameBody .gc-slot-reel span{font-size:clamp(34px,7vw,58px);filter:drop-shadow(0 3px 2px #5b3b18)}
#gcGameBody .gc-slot-machine.gc-spinning .gc-slot-reel span{animation:gcSymbolRoll .11s linear infinite}
#gcGameBody .gc-slot-machine.gc-spinning .gc-slot-reel:nth-child(2) span{animation-delay:.04s}
#gcGameBody .gc-slot-machine.gc-spinning .gc-slot-reel:nth-child(3) span{animation-delay:.08s}
#gcGameBody .gc-slot-machine.gc-spinning .gc-slot-reel:nth-child(4) span{animation-delay:.12s}
#gcGameBody .gc-slot-machine.gc-spinning .gc-slot-reel:nth-child(5) span{animation-delay:.16s}
@keyframes gcSymbolRoll{0%{transform:translateY(-45px);filter:blur(3px)}100%{transform:translateY(45px);filter:blur(3px)}}
#gcGameBody .gc-slot-payline{color:#f8d875;font-size:10px;font-weight:900;letter-spacing:3px;padding:8px}
#gcGameBody .gc-slot-outcome{min-height:44px;display:grid;place-items:center;color:#ffe69b;font-weight:1000;font-size:clamp(17px,4vw,25px);text-shadow:0 0 16px #f2b93f;padding:8px}
#gcGameBody .gc-slot-paytable{max-width:590px;margin:12px auto;color:#f5dfaa;text-align:right;border:1px solid #6e5529;border-radius:12px;background:#15100b;overflow:hidden}
#gcGameBody .gc-slot-paytable summary{padding:12px 14px;cursor:pointer;font-weight:900;color:#f8dc8d}
#gcGameBody .gc-paytable-wrap{overflow-x:auto;padding:0 8px 10px}
#gcGameBody .gc-slot-paytable table{width:100%;border-collapse:collapse;font-size:13px;text-align:center;white-space:nowrap}
#gcGameBody .gc-slot-paytable th,#gcGameBody .gc-slot-paytable td{padding:8px 6px;border-bottom:1px solid #49391d}
#gcGameBody .gc-slot-paytable th{color:#ffe6a0;background:#2a2012}
#gcGameBody .gc-slot-paytable td:first-child{font-size:20px}
#gcGameBody .gc-slot-machine.gc-win{box-shadow:inset 0 0 28px #000,0 0 34px #e4b74788;border-color:#ffe18a}
#gcGameBody .gc-slot-machine.gc-win .gc-slot-outcome{color:#fff4bf}
#gcGameBody .gc-slot-payline.gc-payline-hit{color:#fff4b8;text-shadow:0 0 12px #ffd34e;font-size:13px;animation:gcPaylinePulse .65s ease-in-out 3}
@keyframes gcPaylinePulse{50%{transform:scale(1.08);text-shadow:0 0 22px #ffe27a}}
`;
const st=document.createElement('style');st.textContent=css+slotCss+"\n#gcGameBody .gc-game-roulette{border:1px solid #8d7139;border-radius:50%;width:min(65vw,260px);height:min(65vw,260px);margin:18px auto;display:grid;place-items:center;background:repeating-conic-gradient(#8d2020 0 9.73deg,#171717 9.73deg 19.46deg,#176b45 19.46deg 19.8deg);box-shadow:inset 0 0 0 12px #b68b3c,0 0 30px #000;font-size:28px;white-space:pre-line;text-shadow:0 2px 5px #000}\n#gcGameBody .gc-game-dice,#gcGameBody .gc-game-coinflip,#gcGameBody .gc-game-wheel,#gcGameBody .gc-game-keno{white-space:pre-line;min-height:170px;display:grid;place-content:center;gap:8px;border-radius:18px;background:radial-gradient(circle,#493516,#17120d 72%);border:1px solid #88672d;text-shadow:0 4px 18px #000}\n#gcGameBody .gc-game-dice{font-size:54px}\n#gcGameBody .gc-game-coinflip{font-size:52px}\n#gcGameBody .gc-game-wheel{font-size:48px;background:conic-gradient(from 0deg,#7d2222,#d2a73e,#174b38,#283f79,#7d2222)}\n#gcGameBody .gc-game-keno{font-size:42px}\n#gcGameBody .gc-slot-machine[data-skin=\"slot_candy\"]{background:radial-gradient(ellipse at top,#7d285c,#21101e 68%)}\n#gcGameBody .gc-slot-machine[data-skin=\"slot_olympus\"]{background:radial-gradient(ellipse at top,#385b9b,#10182d 68%)}\n#gcGameBody .gc-slot-machine[data-skin=\"slot_dragon\"]{background:radial-gradient(ellipse at top,#852d24,#24100e 68%)}\n#gcGameBody .gc-slot-machine[data-skin=\"slot_fishing\"]{background:radial-gradient(ellipse at top,#176b7b,#0c1d27 68%)}\n#gcGameBody .gc-slot-machine[data-skin=\"slot_jungle\"]{background:radial-gradient(ellipse at top,#26704d,#10251b 68%)}\n#gcGameBody .gc-slot-machine[data-skin=\"slot_moon\"]{background:radial-gradient(ellipse at top,#465c9b,#12182d 68%)}\n#gcGameBody .gc-slot-machine[data-skin=\"slot_vault\"]{background:radial-gradient(ellipse at top,#987126,#281c0b 68%)}\n"+"@keyframes gcRouletteSpin{0%{transform:rotate(0deg)}85%{transform:rotate(1260deg)}100%{transform:rotate(1440deg)}}#gcGameBody .gc-game-roulette.gc-spinning{animation:gcRouletteSpin 1.35s cubic-bezier(.12,.65,.18,1) forwards}@keyframes gcWheelSpin{to{transform:rotate(1080deg)}}#gcGameBody .gc-game-wheel.gc-spinning{animation:gcWheelSpin 1.35s cubic-bezier(.12,.65,.18,1) forwards}@keyframes gcCoinSpin{0%{transform:rotateY(0) scale(1)}50%{transform:rotateY(900deg) scale(1.12)}100%{transform:rotateY(1800deg) scale(1)}}#gcGameBody .gc-game-coinflip.gc-spinning{animation:gcCoinSpin 1.1s ease-out forwards;transform-style:preserve-3d}@keyframes gcDiceRoll{0%,100%{transform:translateY(0) rotate(0)}25%{transform:translateY(-24px) rotate(100deg)}50%{transform:translateY(0) rotate(210deg)}75%{transform:translateY(-12px) rotate(300deg)}}#gcGameBody .gc-game-dice.gc-spinning{animation:gcDiceRoll .65s ease-in-out infinite}#gcGameBody .gc-round-panel{display:grid;grid-template-columns:1fr;gap:9px;max-width:390px;margin:18px auto 4px;padding:15px;border:1px solid #655027;border-radius:14px;background:#211a10;text-align:right}#gcGameBody .gc-round-panel label{color:#f2d78d;font-weight:700}#gcGameBody .gc-round-panel input,#gcGameBody .gc-round-panel select{width:100%;padding:11px;border-radius:9px;border:1px solid #806323;background:#100e0a;color:#fff;font-size:16px}#gcGameBody .gc-round-panel button{width:100%}#gcGameBody .gc-round-result{min-height:26px;color:#ffe39a;line-height:1.7;font-size:14px}@keyframes gcReelSpin{0%{transform:translateY(-10px) scale(.96);filter:blur(2px)}50%{transform:translateY(8px) scale(1.04);filter:blur(1px)}100%{transform:translateY(0) scale(1);filter:none}}#gcGameBody .big.gc-spinning{animation:gcReelSpin .22s linear infinite;color:#ffe39a;text-shadow:0 0 20px #d9a72c}#gcGameBody .gc-round-result.gc-error{color:#ffb2a8}@media(max-width:480px){#gcGameBody .grid{grid-template-columns:repeat(3,minmax(65px,85px))}#gcGameTop{gap:8px;flex-wrap:wrap}}";document.head.append(st);
const slotThemes={
 slots:{cherry:'🍒',lemon:'🍋',bell:'🔔',grape:'🍇',seven:'7️⃣',diamond:'💎',crown:'👑',dragon:'🐉'},
 slot_lion:{cherry:'🦁',lemon:'🌿',bell:'🔔',grape:'🍇',seven:'7️⃣',diamond:'💎',crown:'👑',dragon:'🐉'},
 slot_candy:{cherry:'🍬',lemon:'🍭',bell:'🍩',grape:'🍫',seven:'7️⃣',diamond:'💎',crown:'🧁',dragon:'🍡'},
 slot_olympus:{cherry:'⚡',lemon:'🌩️',bell:'🔱',grape:'🏛️',seven:'7️⃣',diamond:'💎',crown:'👑',dragon:'🦅'},
 slot_fishing:{cherry:'🐟',lemon:'🐠',bell:'🐬',grape:'🦀',seven:'7️⃣',diamond:'💎',crown:'🐙',dragon:'🦈'},
 slot_star:{cherry:'🌟',lemon:'🌙',bell:'☄️',grape:'🪐',seven:'7️⃣',diamond:'💎',crown:'👑',dragon:'✨'},
 slot_dogs:{cherry:'🐶',lemon:'🐾',bell:'🦴',grape:'🍖',seven:'7️⃣',diamond:'💎',crown:'👑',dragon:'🐕'},
 slot_book:{cherry:'📜',lemon:'📖',bell:'🗝️',grape:'🏺',seven:'7️⃣',diamond:'💎',crown:'👑',dragon:'🐉'},
 slot_fruits:{cherry:'🍒',lemon:'🍋',bell:'🍉',grape:'🍇',seven:'7️⃣',diamond:'💎',crown:'👑',dragon:'🍍'},
 slot_lady:{cherry:'👸',lemon:'💍',bell:'💐',grape:'🪞',seven:'7️⃣',diamond:'💎',crown:'👑',dragon:'🦢'},
 slot_dragon:{cherry:'🐲',lemon:'🔥',bell:'🏮',grape:'🧧',seven:'7️⃣',diamond:'💎',crown:'👑',dragon:'🐉'},
 slot_jungle:{cherry:'🐒',lemon:'🍌',bell:'🌴',grape:'🐍',seven:'7️⃣',diamond:'💎',crown:'👑',dragon:'🦜'},
 slot_moon:{cherry:'🌙',lemon:'⭐',bell:'🌌',grape:'🪄',seven:'7️⃣',diamond:'💎',crown:'👑',dragon:'🦉'},
 slot_vault:{cherry:'💰',lemon:'🪙',bell:'🧰',grape:'🏦',seven:'7️⃣',diamond:'💎',crown:'👑',dragon:'🔑'}
};
const cats=[
['🎰 ألعاب السلوتس',['Golden Lion Reels|slot_lion|🦁','Sugar Rush Carnival|slot_candy|🍬','Thunder Gods Reels|slot_olympus|⚡','Ocean Treasure Hunt|slot_fishing|🐠','Starlight Empress|slot_star|🌟','Puppy Gold Parade|slot_dogs|🐶','Golden Scroll|slot_book|📜','Fruit Blaze 7|slot_fruits|🍒','Lady Fortune Deluxe|slot_lady|👑','Dragonfire Riches|slot_dragon|🐉','Emerald Jungle Quest|slot_jungle|🌴','Moonlit Mysteries|slot_moon|🌙','Vault of Fortune|slot_vault|💰','Golden Classic Reels|slots|🎰']],
['🎡 ألعاب الطاولة',['Golden Roulette|roulette|🎡','Royal Blackjack|blackjack|🃏','Royal Poker|poker|♠️','Golden Baccarat|baccarat|🎴']],
['💎 ألعاب سريعة',['Lucky Dice|dice|🎲','Wheel of Fortune|wheel|🎡','Coin Flip Duel|coinflip|🪙','Golden Keno|keno|🎯','Diamond Mines|mines|💣','Memory Match|memory|🧠','Gem Drop Plinko|plinko|💎','Rocket Rush|crash|🚀','Golden Scratch|scratch|✨']]
];
// Roulette supports red/black/green and even/odd; all round settlement stays server-side.
// Only expose games that have an implemented round handler. Table games use
// server-calculated demo rounds; advanced variants are deliberately not advertised.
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
 let big;let slotIcons=slotThemes.slots;
 if(isSlot){
  slotIcons=slotThemes[key]||slotThemes.slots;
  const machine=document.createElement('div');machine.className='gc-slot-machine';machine.dataset.skin=key;
  const top=document.createElement('div');top.className='gc-slot-topline';top.innerHTML='<span>GOLDEN JACKPOT</span><span>★ ★ ★</span>';
  const reels=document.createElement('div');reels.className='gc-slot-reels gc-slot-grid';
  const symbolSet=['🍒','🍋','🔔','🍇','7️⃣','💎','👑','🐉'];
  for(let r=0;r<3;r++){for(let col=0;col<5;col++){const reel=document.createElement('div');reel.className='gc-slot-reel';reel.dataset.row=String(r);reel.dataset.col=String(col);const glyph=document.createElement('span');glyph.textContent=symbolSet[(r*3+col)%symbolSet.length];reel.append(glyph);reels.append(reel);}}
  const payline=document.createElement('div');payline.className='gc-slot-payline';payline.textContent='10 خطوط ربح · 3 صفوف';
  const outcome=document.createElement('div');outcome.className='gc-slot-outcome';outcome.textContent='اختر قيمة الرهان واضغط للعب';
  machine.append(top,reels,payline,outcome);box.append(machine);
  const paytable=document.createElement('details');paytable.className='gc-slot-paytable';
  const paySummary=document.createElement('summary');paySummary.textContent='جدول الجوائز · اضغط للعرض';
  const payWrap=document.createElement('div');payWrap.className='gc-paytable-wrap';
  const payTable=document.createElement('table');payTable.innerHTML='<thead><tr><th>الرمز</th><th>3 متطابقة</th><th>4 متطابقة</th><th>5 متطابقة</th></tr></thead>';
  const payBody=document.createElement('tbody');
  [ [slotIcons.cherry,'×2','×5','×10'],[slotIcons.lemon,'×3','×8','×20'],[slotIcons.bell,'×4','×12','×40'],[slotIcons.grape,'×5','×20','×75'],[slotIcons.seven,'×8','×40','×150'],[slotIcons.diamond,'×12','×80','×300'],[slotIcons.crown,'×20','×150','×500'],[slotIcons.dragon,'×30','×250','×1000'] ].forEach(values=>{const tr=document.createElement('tr');values.forEach(value=>{const td=document.createElement('td');td.textContent=value;tr.append(td);});payBody.append(tr);});
  payTable.append(payBody);payWrap.append(payTable);paytable.append(paySummary,payWrap);box.append(paytable);big=outcome;
 }else{big=document.createElement('div');big.className='big gc-game-'+type;big.textContent=({roulette:'🎡\nROULETTE',blackjack:'🃏\nBLACKJACK',poker:'♠️\nPOKER · HIGH CARD',baccarat:'🎴\nBACCARAT',dice:'🎲\nDICE',coinflip:'🪙\nCOIN FLIP',wheel:'🎡\nLUCKY WHEEL',keno:'🎯\nKENO'}[type]||'🎮');box.append(big);}
 const round=document.createElement('div');round.className='gc-round-panel';
 const betLabel=document.createElement('label');betLabel.textContent='الرهان بالنقاط الافتراضية';
 const bet=document.createElement('input');bet.type='number';bet.min='1';bet.max='1000000';bet.step='1';bet.value='10';bet.setAttribute('aria-label','عدد النقاط');
 const choice=document.createElement('select');choice.setAttribute('aria-label','اختيار الجولة');
 const choices=type==='roulette'?[['red','أحمر'],['black','أسود'],['green','أخضر'],['even','زوجي'],['odd','فردي']]:type==='baccarat'?[['player','اللاعب'],['banker','الموزّع'],['tie','تعادل']]:type==='poker'?[['player','يد اللاعب'],['dealer','يد الموزّع'],['tie','تعادل']]:type==='dice'?[['high','مرتفع 4–6'],['low','منخفض 1–3']]:type==='coinflip'?[['heads','وجه'],['tails','ظهر']]:type==='keno'?Array.from({length:10},(_,i)=>[String(i+1),'الرقم '+(i+1)]):type==='mines'?Array.from({length:9},(_,i)=>[String(i+1),'الخانة '+(i+1)]):type==='crash'?[['1.2','1.2x'],['1.5','1.5x'],['2','2x'],['3','3x'],['5','5x'],['10','10x']]:[];
 choices.forEach(([value,label])=>{const option=document.createElement('option');option.value=value;option.textContent=label;choice.append(option);});
 choice.hidden=!choices.length;
 const play=document.createElement('button');play.type='button';play.textContent='العب الجولة';
 const result=document.createElement('div');result.className='gc-round-result';result.setAttribute('aria-live','polite');
 round.append(betLabel,bet,choice,play,result);box.append(round);
 play.addEventListener('click',async()=>{
  const amount=Number(bet.value);
  if(!Number.isSafeInteger(amount)||amount<1||amount>1000000){result.textContent='أدخل رهانا صحيحا بين 1 ومليون نقطة.';return;}
  if(typeof client==='undefined'){result.textContent='خدمة الحساب غير متاحة حاليا.';return;}
  play.disabled=true;result.classList.remove('gc-error');result.textContent='جارٍ تنفيذ الجولة على الخادم...';if(isSlot){const machine=box.querySelector('.gc-slot-machine');machine?.classList.remove('gc-win');machine?.querySelectorAll('.gc-reel-stopped,.gc-cell-win').forEach(cell=>cell.classList.remove('gc-reel-stopped','gc-cell-win'));machine?.classList.add('gc-spinning');box.querySelector('.gc-slot-outcome').textContent='البكرات تدور...';}else big.classList.add('gc-spinning');
  try{
   const {data,error}=await client.rpc('play_casino_round',{p_game:type,p_bet:amount,p_choice:choices.length?choice.value:null});
   if(error){result.classList.add('gc-error');result.textContent=error.message.includes('Insufficient points')?'رصيدك لا يكفي لهذا الرهان.':error.message;return;}
   if(!data||typeof data.balance!=='number'){result.classList.add('gc-error');result.textContent='لم تصل نتيجة صحيحة من الخادم. حدّث الصفحة وحاول مجدداً.';return;}
   let slotNeedsUpgrade=false;if(isSlot){const machine=box.querySelector('.gc-slot-machine');machine.classList.toggle('gc-win',Number(data.payout)>amount);const symbols=slotIcons;const validSymbols=new Set(['cherry','lemon','bell','grape','seven','diamond','crown','dragon']);const grid=Array.isArray(data.grid)&&data.grid.length===3&&data.grid.every(line=>Array.isArray(line)&&line.length===5&&line.every(symbol=>validSymbols.has(symbol)))?data.grid:null;const wins=Array.isArray(data.winning_lines)?data.winning_lines.map(Number).filter(n=>Number.isInteger(n)&&n>=1&&n<=10):[];const cells=[...machine.querySelectorAll('.gc-slot-reel')];if(!grid){slotNeedsUpgrade=true;machine.classList.remove('gc-spinning');cells.forEach(cell=>{cell.querySelector('span').textContent='⚠️';cell.classList.remove('gc-cell-win');cell.classList.add('gc-reel-stopped');});const payline=box.querySelector('.gc-slot-payline');payline.classList.remove('gc-payline-hit');payline.textContent='تحديث قاعدة البيانات مطلوب';box.querySelector('.gc-slot-outcome').textContent=(data.outcome||'انتهت الجولة')+' · يلزم تفعيل محرك 5×3';}else{for(let col=0;col<5;col++){cells.filter(cell=>Number(cell.dataset.col)===col).forEach(cell=>{const r=Number(cell.dataset.row),symbolKey=grid[r][col];cell.classList.toggle('gc-cell-win',wins.some(n=>{const lineRows=[[0,0,0,0,0],[1,1,1,1,1],[2,2,2,2,2],[0,1,2,1,0],[2,1,0,1,2],[0,0,1,2,2],[2,2,1,0,0],[1,0,0,0,1],[1,2,2,2,1],[0,1,1,1,0]][n-1];return lineRows&&lineRows[col]===r;}));cell.querySelector('span').textContent=symbols[symbolKey]||'❔';cell.classList.add('gc-reel-stopped');});await new Promise(resolve=>setTimeout(resolve,115));}machine.classList.remove('gc-spinning');const payline=box.querySelector('.gc-slot-payline');payline.classList.toggle('gc-payline-hit',wins.length>0);payline.textContent=wins.length?'★ خطوط رابحة: '+wins.join(' · ')+' ★':'10 خطوط ربح · لا يوجد تطابق';box.querySelector('.gc-slot-outcome').textContent=data.outcome||'انتهت الجولة';}}else{const outcome=data.outcome||'انتهت الجولة';if(type==='dice'){const m=outcome.match(/([1-6])/);big.textContent=m?'🎲\n'+['⚀','⚁','⚂','⚃','⚄','⚅'][Number(m[1])-1]+'\n'+outcome:outcome;}else if(type==='coinflip'){big.textContent=(outcome.includes('وجه')?'🪙\nوجه':'🪙\nظهر');}else big.textContent=outcome;}
   result.textContent=(choices.length?'اختيارك: '+choice.options[choice.selectedIndex].text+' · ':'')+'المضاعف ×'+data.multiplier+' · العائد '+Number(data.payout).toLocaleString('en-US')+' نقطة · الرصيد '+Number(data.balance).toLocaleString('en-US')+' نقطة'+(slotNeedsUpgrade?' · فعّل تحديث محرك السلوت في Supabase.':'');
   const balance=document.getElementById('balance');if(balance)balance.textContent=Number(data.balance).toLocaleString('en-US');
   document.dispatchEvent(new CustomEvent('gc:round-complete'));
  }catch(err){result.classList.add('gc-error');result.textContent='تعذّر الاتصال بالخادم. تحقق من الإنترنت ثم حاول مجدداً.';}
  finally{if(isSlot)box.querySelector('.gc-slot-machine')?.classList.remove('gc-spinning');else big.classList.remove('gc-spinning');play.disabled=false;}
 });
}
function close(){stage.hidden=true;document.body.classList.remove('gc-playing');card.scrollIntoView({behavior:'smooth',block:'start'});}
stage.querySelector('#gcExit').addEventListener('click',close);
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!stage.hidden)close();});
row.addEventListener('click',e=>{if(e.target.closest('.gc-fav'))return;const b=e.target.closest('button[data-game]');if(b)open(b.querySelector('.gc-game-name')?.textContent||b.textContent.replace(' · العب الآن','').trim(),b.dataset.game);});
})();