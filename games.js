(() => {
'use strict';
const card=document.getElementById('gamesCard'),row=card&&card.querySelector('.row');if(!row)return;
/* Build the actual lobby cards before attaching artwork and click handlers. */
if(!row.querySelector('button[data-game]')){
 const catalog=[
  {title:'SLOTS',items:[['slot_lion','Golden Lion Reels'],['slot_candy','Sugar Rush Carnival'],['slot_olympus','Thunder Gods Reels'],['slot_fishing','Ocean Treasure Hunt'],['slot_star','Starlight Empress'],['slot_dogs','Puppy Gold Parade'],['slot_book','Ra’s Golden Scroll'],['slot_fruits','Fruit Blaze 7'],['slot_lady','Lady Fortune Deluxe'],['slot_dragon','Dragonfire Riches'],['slot_jungle','Emerald Jungle Quest'],['slot_moon','Moonlit Mysteries'],['slot_vault','Vault of Fortune'],['slots','Golden Classic Reels']]},
  {title:'TABLE GAMES',items:[['roulette','Golden Roulette'],['blackjack','Royal Blackjack'],['poker','Royal Poker'],['baccarat','Golden Baccarat']]},
  {title:'QUICK GAMES',items:[['dice','Lucky Dice'],['wheel','Wheel of Fortune'],['coinflip','Coin Flip Duel'],['keno','Golden Keno']]}
 ];
 row.innerHTML=catalog.map(group=>'<section class="game-category"><h3>'+group.title+'</h3><div class="category-games">'+group.items.map(([id,name])=>'<button type="button" data-game="'+id+'"><img class="gc-game-art" src="./assets/games/'+id+'.svg'+'?v=golden-art-v10-20261207" alt="" loading="lazy" decoding="async"><span class="gc-game-name">'+name+'</span><span class="gc-game-meta">FREE PLAY · GC</span></button>').join('')+'</div></section>').join('');
}
if(!row.querySelector('button[data-game="luelon_demo"]')){
 const demo=document.createElement('section');demo.className='game-category';
 demo.innerHTML='<h3>DEMO GAMES · ألعاب تجريبية خارجية</h3><div class="category-games"><button type="button" data-game="luelon_demo"><span class="gc-game-art" aria-hidden="true" style="display:grid;place-items:center;font-size:64px;min-height:112px">🎮</span><span class="gc-game-name">Luelon Play · مكتبة الألعاب</span><span class="gc-game-meta">2,500 VIRTUAL CREDITS · FREE DEMO</span></button></div>';
 row.append(demo);
}
const css="#gcGameBody .gc-slot-emoji{width:100%;height:100%;display:grid;place-items:center;font-family:system-ui,sans-serif;font-size:clamp(30px,6vw,58px);line-height:1;filter:drop-shadow(0 5px 5px #51300c)}#gcGameBody .gc-slot-machine[data-skin=slot_candy]{--skin1:#9a326d;--skin2:#35152f}#gcGameBody .gc-slot-machine[data-skin=slot_olympus]{--skin1:#315b9b;--skin2:#101a38}#gcGameBody .gc-slot-machine[data-skin=slot_fishing]{--skin1:#14677a;--skin2:#10243c}#gcGameBody .gc-slot-machine[data-skin=slot_jungle]{--skin1:#26704d;--skin2:#10271e}#gcGameBody .gc-slot-machine[data-skin=slot_moon]{--skin1:#405b8e;--skin2:#141b36}#gcGameBody .gc-slot-machine[data-skin=slot_dragon]{--skin1:#8c251d;--skin2:#1c101a}#gcGameBody .gc-slot-machine[data-skin=slot_vault]{--skin1:#9b7725;--skin2:#33230c}#gcGameBody .gc-slot-machine[data-skin=slot_star]{--skin1:#594c9d;--skin2:#191634}#gcGameBody .gc-slot-machine[data-skin=slot_lion]{--skin1:#8d4a13;--skin2:#28130e}#gcGameBody .gc-slot-machine[data-skin=slot_dogs]{--skin1:#986326;--skin2:#32200d}#gcGameBody .gc-slot-machine[data-skin=slot_book]{--skin1:#98732c;--skin2:#32200d}#gcGameBody .gc-slot-machine[data-skin=slot_fruits]{--skin1:#a33235;--skin2:#30151d}#gcGameBody .gc-slot-machine[data-skin=slot_lady]{--skin1:#75529c;--skin2:#24152f}#gcGameBody .gc-slot-machine{background-image:radial-gradient(ellipse at 50% 8%,color-mix(in srgb,var(--skin1,#8b642b) 38%,transparent),transparent 48%),repeating-linear-gradient(115deg,#ffffff05 0 2px,transparent 2px 9px),linear-gradient(145deg,var(--skin2,#21140c),#100c09)}#gcGameStage{position:fixed;inset:0;z-index:99999;background:radial-gradient(ellipse at top,#49320e,#090807 65%);color:#fff2ce;padding:12px;overflow:auto;display:flex;flex-direction:column}#gcGameStage[hidden]{display:none!important}#gcGameTop{display:flex;justify-content:space-between;align-items:center;max-width:900px;width:100%;margin:auto;border-bottom:1px solid #806323;padding:10px}#gcGameTop strong{color:#f4d477}#gcGameStage button{background:linear-gradient(#f5d477,#a76b16);color:#211506;border:1px solid #b58a38;border-radius:12px;padding:12px 17px;font-weight:900;cursor:pointer}#gcGameBody{width:100%;max-width:800px;margin:25px auto;text-align:center}#gcGameBody h2{color:#ffe39a;font-size:clamp(24px,5vw,38px)}#gcGameBody .panel{padding:22px 12px;border:1px solid #806323;border-radius:20px;background:#17130d;margin:20px auto;max-width:650px}#gcGameBody .big{font-size:clamp(38px,10vw,76px);padding:25px;min-height:110px}#gcGameBody .actions{display:flex;justify-content:center;gap:10px;flex-wrap:wrap}#gcGameBody .status{color:#ffe39a;min-height:30px;margin:15px}#gcGameBody .grid{display:grid;grid-template-columns:repeat(3,85px);justify-content:center;gap:8px;margin:18px auto}#gcGameBody .grid button{min-height:68px;font-size:25px}#gcGameBody .sub{color:#d5c49b;line-height:1.8}body.gc-playing{overflow:hidden}";
const slotCss=`
#gcGameBody .gc-slot-machine{max-width:590px;margin:8px auto 20px;padding:16px;border:2px solid #c49a43;border-radius:22px;background:radial-gradient(ellipse at 50% 0%,#614015,#21140c 58%,#100c09);box-shadow:inset 0 0 28px #000,0 14px 38px #0009;position:relative;overflow:hidden}
#gcGameBody .gc-slot-topline{display:flex;justify-content:space-between;align-items:center;color:#ffe7a0;font-size:12px;font-weight:1000;letter-spacing:2px;padding:0 4px 12px}\n#gcGameBody .gc-slot-bonus-hud{display:inline-flex;align-items:center;justify-content:center;min-height:27px;padding:4px 9px;border:1px solid #f4d477;border-radius:6px;background:linear-gradient(180deg,#7c1b0d,#2a0806);color:#ffe68c;font-size:11px;letter-spacing:.5px;white-space:nowrap;box-shadow:0 0 12px #f5b83266}\n#gcGameBody .gc-slot-bonus-hud[hidden]{display:none!important}\n#gcGameBody .gc-slot-machine.gc-bonus-active{background-image:radial-gradient(ellipse at 50% 8%,#9c1d1855,transparent 48%),repeating-linear-gradient(115deg,#ffffff05 0 2px,transparent 2px 9px),linear-gradient(145deg,#4b1010,#160707 65%,#090606)!important;border-color:#d34b2c!important}\n#gcGameBody .gc-bonus-final .gc-bonus-continue{display:block;width:min(90%,260px);margin:14px auto 0;min-height:42px;border:2px solid #ffe69a;border-radius:8px;background:linear-gradient(#fff1a6,#d78a16 55%,#7e3008);color:#321405;font-weight:1000;pointer-events:auto;cursor:pointer}
#gcGameBody .gc-slot-reels{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:7px;padding:10px;border-radius:14px;background:linear-gradient(#090909,#282018 48%,#080808);border:2px solid #88672d;box-shadow:inset 0 0 18px #000}
#gcGameBody .gc-slot-grid{grid-template-columns:repeat(5,minmax(0,1fr));grid-template-rows:repeat(3,clamp(56px,11vw,88px));gap:6px}
#gcGameBody .gc-slot-grid .gc-slot-reel{height:auto;min-height:0}
#gcGameBody .gc-slot-grid .gc-slot-reel span{font-size:clamp(25px,5.5vw,46px)}
#gcGameBody .gc-slot-grid .gc-cell-win{background:linear-gradient(120deg,#fff3b0,#f5ca58 50%,#fff0a0);box-shadow:inset 0 0 15px #9b5b0b,0 0 13px #ffd34e;animation:gcWinCell .7s ease-in-out 3}
#gcGameBody .gc-slot-reel.gc-reel-stopped span{animation:none!important;filter:none!important;transform:none!important}
@keyframes gcWinCell{50%{transform:scale(.94);filter:brightness(1.35)}}
#gcGameBody .gc-slot-reel{height:clamp(76px,15vw,116px);display:grid;place-items:center;border-radius:9px;background:linear-gradient(100deg,#c5b58a,#fff4d2 18%,#d8c79b 50%,#fff1c9 82%,#a9956c);box-shadow:inset 0 0 10px #6c4b1d,0 2px 5px #000;overflow:hidden}
#gcGameBody .gc-slot-reel span{display:grid;place-items:center;width:100%;height:100%;filter:drop-shadow(0 5px 5px #5b3b18)}
#gcGameBody .gc-slot-symbol{width:min(82%,82px);height:min(82%,82px);overflow:visible;filter:drop-shadow(0 4px 5px #51300c)}
#gcGameBody .gc-slot-machine{background-image:radial-gradient(ellipse at 50% 8%,#8b642b55,transparent 48%),repeating-linear-gradient(115deg,#ffffff05 0 2px,transparent 2px 9px)}
#gcGameBody .gc-slot-machine:before{content:"";position:absolute;inset:5px;border:1px solid #f8d98255;border-radius:16px;pointer-events:none}
#gcGameBody .gc-slot-reel{position:relative;isolation:isolate;background:linear-gradient(105deg,#8d7a50,#fff7d8 18%,#e8d7a8 48%,#fff4d1 82%,#78623b);box-shadow:inset 0 0 15px #5e431d,0 3px 8px #000b}
#gcGameBody .gc-slot-reel:after{content:"";position:absolute;inset:0;background:linear-gradient(125deg,#fff9 0%,transparent 18%,transparent 76%,#4d321b33 100%);pointer-events:none;z-index:-1}
#gcGameBody .gc-slot-machine.gc-spinning .gc-slot-symbol{animation:gcSymbolRoll .16s linear infinite}
#gcGameBody .gc-slot-machine.gc-win .gc-slot-symbol{filter:drop-shadow(0 0 12px #ffe58a) drop-shadow(0 5px 5px #51300c)}
#gcGameBody .gc-slot-machine.gc-spinning .gc-slot-reel span{animation:gcSymbolRoll .16s linear infinite}
#gcGameBody .gc-slot-machine.gc-spinning .gc-slot-reel:nth-child(5n+2) span{animation-delay:.07s}
#gcGameBody .gc-slot-machine.gc-spinning .gc-slot-reel:nth-child(5n+3) span{animation-delay:.14s}
#gcGameBody .gc-slot-machine.gc-spinning .gc-slot-reel:nth-child(5n+4) span{animation-delay:.21s}
#gcGameBody .gc-slot-machine.gc-spinning .gc-slot-reel:nth-child(5n) span{animation-delay:.28s}
#gcGameBody .gc-slot-machine.gc-spinning .gc-slot-reel:nth-child(5n+1) span{animation-delay:0s}
@keyframes gcSymbolRoll{0%{transform:translateY(-125%);opacity:.45}100%{transform:translateY(125%);opacity:.7}}\n#gcGameBody .gc-slot-reel.gc-reel-stopping{overflow:hidden;box-shadow:inset 0 0 24px #f6d77a88,0 0 12px #f5cf7655}\n#gcGameBody .gc-slot-reel.gc-reel-stopped{filter:none!important}\n#gcGameBody .gc-slot-reel.gc-reel-stopping span{will-change:transform,opacity}\n@media(prefers-reduced-motion:reduce){#gcGameBody .gc-slot-machine.gc-spinning .gc-slot-reel span{animation:none!important}}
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
#gcGameBody .gc-win-celebration{position:absolute;inset:0;z-index:8;display:grid;place-items:center;overflow:hidden;pointer-events:none;background:radial-gradient(ellipse at center,#16090055 0%,#080400b8 72%);animation:gcWinFade 3.8s ease forwards}
#gcGameBody .gc-win-banner{position:relative;z-index:2;width:min(92%,420px);padding:17px 12px;border:3px double #ffe28b;border-radius:14px;background:linear-gradient(180deg,#7b160d,#260806 58%,#110503);box-shadow:0 0 0 5px #6c3b13,0 0 34px #ffcf45;text-align:center;transform:scale(.55);animation:gcWinPop .55s cubic-bezier(.15,.85,.2,1.2) forwards}
#gcGameBody .gc-win-banner strong{display:block;color:#fff0a0;font:1000 clamp(25px,7vw,42px)/1 Georgia,serif;text-shadow:0 3px #9b1b0c,0 0 18px #ffcb35}
#gcGameBody .gc-win-banner span{display:block;margin-top:9px;color:#fff;font-size:clamp(23px,6vw,36px);font-weight:1000;text-shadow:0 0 12px #ffb900}
#gcGameBody .gc-win-coin{position:absolute;top:-12%;left:var(--x);font-size:clamp(23px,5vw,38px);filter:drop-shadow(0 3px 4px #000);animation:gcCoinRain var(--duration) linear var(--delay) forwards}
@keyframes gcWinPop{to{transform:scale(1)}}
@keyframes gcWinFade{0%,78%{opacity:1}100%{opacity:0}}
@keyframes gcCoinRain{0%{transform:translate3d(0,-15vh,0) rotateY(0) rotate(0);opacity:0}10%{opacity:1}100%{transform:translate3d(var(--drift),115vh,0) rotateY(720deg) rotate(420deg);opacity:.9}}
@media(prefers-reduced-motion:reduce){#gcGameBody .gc-win-celebration,#gcGameBody .gc-win-banner,#gcGameBody .gc-win-coin{animation:none!important}.gc-win-celebration{opacity:1}}
`;
/* GOLDEN_GAME_ARTWORK_V1 */

const controlsCss=`
#gcGameBody .gc-round-panel{max-width:590px;margin:14px auto 26px;padding:12px;display:grid;grid-template-columns:1fr 1fr;gap:10px;align-items:center;border:2px solid #9d7028;border-radius:15px;background:linear-gradient(145deg,#190d12,#08090f 58%,#24120a);box-shadow:inset 0 0 0 2px #f5d47722,0 8px 24px #000b}
#gcGameBody .gc-round-panel label{grid-column:1/-1;color:#ffe4a0;font-weight:1000;font-size:12px;letter-spacing:1px;text-align:center}
#gcGameBody .gc-round-panel input,#gcGameBody .gc-round-panel select{width:100%;min-width:0;min-height:48px;border:2px solid #b98935;border-radius:9px;background:linear-gradient(#2a1a0c,#100b08);color:#fff0bf;text-align:center;font-size:18px;font-weight:1000;box-shadow:inset 0 2px 8px #000b}
#gcGameBody .gc-round-panel select{font-size:15px}
#gcGameBody .gc-round-panel .gc-bet-stepper{display:flex;gap:5px;align-items:stretch}
#gcGameBody .gc-round-panel .gc-bet-stepper button{flex:0 0 43px;min-width:43px;padding:4px;border:2px solid #f3d17c;border-radius:9px;background:linear-gradient(180deg,#fff0a5 0%,#d69b2f 48%,#75400c 100%);color:#281505;font-size:25px;font-weight:1000;box-shadow:inset 0 1px 2px #fff9,0 3px 7px #000a}
#gcGameBody .gc-round-panel #gcPlayRound{grid-column:1/-1;min-height:66px;border:3px double #fff0a0;border-radius:13px;background:linear-gradient(180deg,#fff0a2 0%,#e3ad38 32%,#a85b0b 75%,#5b2606 100%);color:#2b1504;font:1000 22px/1 system-ui;letter-spacing:2px;text-shadow:0 1px #fff8;box-shadow:inset 0 2px 4px #fff9,0 0 0 3px #55320f,0 7px 16px #000b;cursor:pointer}
#gcGameBody .gc-round-panel #gcPlayRound:active{transform:translateY(2px);filter:brightness(1.12)}
#gcGameBody .gc-round-panel #gcPlayRound:disabled{opacity:.58;filter:saturate(.55);cursor:wait}
#gcGameBody .gc-round-result{grid-column:1/-1;color:#ffe8a4;font-weight:800;line-height:1.7;overflow-wrap:anywhere}
#gcGameBody .gc-round-result.gc-error{color:#ff9d8e}
#gcGameBody .gc-slot-machine.gc-spinning .gc-slot-reel span{animation-duration:.075s;filter:none}
#gcGameBody .gc-slot-machine.gc-spinning .gc-slot-symbol{animation-duration:.075s}
#gcGameBody .gc-slot-reel.gc-reel-stopping span{will-change:transform}
@media(max-width:420px){#gcGameBody .gc-round-panel{padding:9px;gap:8px}#gcGameBody .gc-round-panel .gc-bet-stepper button{flex-basis:37px;min-width:37px}#gcGameBody .gc-round-panel #gcPlayRound{min-height:60px}}
`;
const artworkCss="#gamesCard button[data-game=\"slot_lion\"]{background-image:linear-gradient(180deg,#0000 15%,#050608 100%),url(\"./assets/games/slot_lion.jpg?v=golden-art-v11-20261207\")!important;background-size:cover!important;background-position:center!important;border-color:#b28a40!important}#gamesCard button[data-game=\"slot_lion\"]:before{content:none!important}\n#gamesCard button[data-game=\"slot_candy\"]{background-image:linear-gradient(180deg,#0000 15%,#050608 100%),url(\"./assets/games/slot_candy.svg?v=golden-art-v7-20261207\")!important;background-size:cover!important;background-position:center!important;border-color:#b28a40!important}#gamesCard button[data-game=\"slot_candy\"]:before{content:none!important}\n#gamesCard button[data-game=\"slot_olympus\"]{background-image:linear-gradient(180deg,#0000 15%,#050608 100%),url(\"./assets/games/slot_olympus.svg?v=golden-art-v7-20261207\")!important;background-size:cover!important;background-position:center!important;border-color:#b28a40!important}#gamesCard button[data-game=\"slot_olympus\"]:before{content:none!important}\n#gamesCard button[data-game=\"slot_fishing\"]{background-image:linear-gradient(180deg,#0000 15%,#050608 100%),url(\"./assets/games/slot_fishing.svg?v=golden-art-v7-20261207\")!important;background-size:cover!important;background-position:center!important;border-color:#b28a40!important}#gamesCard button[data-game=\"slot_fishing\"]:before{content:none!important}\n#gamesCard button[data-game=\"slot_star\"]{background-image:linear-gradient(180deg,#0000 15%,#050608 100%),url(\"./assets/games/slot_star.svg?v=golden-art-v7-20261207\")!important;background-size:cover!important;background-position:center!important;border-color:#b28a40!important}#gamesCard button[data-game=\"slot_star\"]:before{content:none!important}\n#gamesCard button[data-game=\"slot_dogs\"]{background-image:linear-gradient(180deg,#0000 15%,#050608 100%),url(\"./assets/games/slot_dogs.svg?v=golden-art-v7-20261207\")!important;background-size:cover!important;background-position:center!important;border-color:#b28a40!important}#gamesCard button[data-game=\"slot_dogs\"]:before{content:none!important}\n#gamesCard button[data-game=\"slot_book\"]{background-image:linear-gradient(180deg,#0000 15%,#050608 100%),url(\"./assets/games/slot_book.svg?v=golden-art-v7-20261207\")!important;background-size:cover!important;background-position:center!important;border-color:#b28a40!important}#gamesCard button[data-game=\"slot_book\"]:before{content:none!important}\n#gamesCard button[data-game=\"slot_fruits\"]{background-image:linear-gradient(180deg,#0000 15%,#050608 100%),url(\"./assets/games/slot_fruits.svg?v=golden-art-v7-20261207\")!important;background-size:cover!important;background-position:center!important;border-color:#b28a40!important}#gamesCard button[data-game=\"slot_fruits\"]:before{content:none!important}\n#gamesCard button[data-game=\"slot_lady\"]{background-image:linear-gradient(180deg,#0000 15%,#050608 100%),url(\"./assets/games/slot_lady.svg?v=golden-art-v7-20261207\")!important;background-size:cover!important;background-position:center!important;border-color:#b28a40!important}#gamesCard button[data-game=\"slot_lady\"]:before{content:none!important}\n#gamesCard button[data-game=\"slot_dragon\"]{background-image:linear-gradient(180deg,#0000 15%,#050608 100%),url(\"./assets/games/slot_dragon.svg?v=golden-art-v7-20261207\")!important;background-size:cover!important;background-position:center!important;border-color:#b28a40!important}#gamesCard button[data-game=\"slot_dragon\"]:before{content:none!important}\n#gamesCard button[data-game=\"slot_jungle\"]{background-image:linear-gradient(180deg,#0000 15%,#050608 100%),url(\"./assets/games/slot_jungle.svg?v=golden-art-v7-20261207\")!important;background-size:cover!important;background-position:center!important;border-color:#b28a40!important}#gamesCard button[data-game=\"slot_jungle\"]:before{content:none!important}\n#gamesCard button[data-game=\"slot_moon\"]{background-image:linear-gradient(180deg,#0000 15%,#050608 100%),url(\"./assets/games/slot_moon.svg?v=golden-art-v7-20261207\")!important;background-size:cover!important;background-position:center!important;border-color:#b28a40!important}#gamesCard button[data-game=\"slot_moon\"]:before{content:none!important}\n#gamesCard button[data-game=\"slot_vault\"]{background-image:linear-gradient(180deg,#0000 15%,#050608 100%),url(\"./assets/games/slot_vault.svg?v=golden-art-v7-20261207\")!important;background-size:cover!important;background-position:center!important;border-color:#b28a40!important}#gamesCard button[data-game=\"slot_vault\"]:before{content:none!important}\n#gamesCard button[data-game=\"slots\"]{background-image:linear-gradient(180deg,#0000 15%,#050608 100%),url(\"./assets/games/slots.svg?v=golden-art-v7-20261207\")!important;background-size:cover!important;background-position:center!important;border-color:#b28a40!important}#gamesCard button[data-game=\"slots\"]:before{content:none!important}\n#gamesCard button[data-game=\"roulette\"]{background-image:linear-gradient(180deg,#0000 15%,#050608 100%),url(\"./assets/games/roulette.svg?v=golden-art-v7-20261207\")!important;background-size:cover!important;background-position:center!important;border-color:#b28a40!important}#gamesCard button[data-game=\"roulette\"]:before{content:none!important}\n#gamesCard button[data-game=\"blackjack\"]{background-image:linear-gradient(180deg,#0000 15%,#050608 100%),url(\"./assets/games/blackjack.svg?v=golden-art-v7-20261207\")!important;background-size:cover!important;background-position:center!important;border-color:#b28a40!important}#gamesCard button[data-game=\"blackjack\"]:before{content:none!important}\n#gamesCard button[data-game=\"poker\"]{background-image:linear-gradient(180deg,#0000 15%,#050608 100%),url(\"./assets/games/poker.svg?v=golden-art-v7-20261207\")!important;background-size:cover!important;background-position:center!important;border-color:#b28a40!important}#gamesCard button[data-game=\"poker\"]:before{content:none!important}\n#gamesCard button[data-game=\"baccarat\"]{background-image:linear-gradient(180deg,#0000 15%,#050608 100%),url(\"./assets/games/baccarat.svg?v=golden-art-v7-20261207\")!important;background-size:cover!important;background-position:center!important;border-color:#b28a40!important}#gamesCard button[data-game=\"baccarat\"]:before{content:none!important}\n#gamesCard button[data-game=\"dice\"]{background-image:linear-gradient(180deg,#0000 15%,#050608 100%),url(\"./assets/games/dice.svg?v=golden-art-v7-20261207\")!important;background-size:cover!important;background-position:center!important;border-color:#b28a40!important}#gamesCard button[data-game=\"dice\"]:before{content:none!important}\n#gamesCard button[data-game=\"wheel\"]{background-image:linear-gradient(180deg,#0000 15%,#050608 100%),url(\"./assets/games/wheel.svg?v=golden-art-v7-20261207\")!important;background-size:cover!important;background-position:center!important;border-color:#b28a40!important}#gamesCard button[data-game=\"wheel\"]:before{content:none!important}\n#gamesCard button[data-game=\"coinflip\"]{background-image:linear-gradient(180deg,#0000 15%,#050608 100%),url(\"./assets/games/coinflip.svg?v=golden-art-v7-20261207\")!important;background-size:cover!important;background-position:center!important;border-color:#b28a40!important}#gamesCard button[data-game=\"coinflip\"]:before{content:none!important}\n#gamesCard button[data-game=\"keno\"]{background-image:linear-gradient(180deg,#0000 15%,#050608 100%),url(\"./assets/games/keno.svg?v=golden-art-v7-20261207\")!important;background-size:cover!important;background-position:center!important;border-color:#b28a40!important}#gamesCard button[data-game=\"keno\"]:before{content:none!important}";
const premiumGameCss=`
#gcGameBody .panel{background:radial-gradient(ellipse at 50% 0%,#2b2113,#100e0b 72%);border:1px solid #80602c;box-shadow:0 20px 55px #000b,inset 0 1px #f5d47722}
#gcGameBody .gc-scene{position:relative;min-height:280px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:18px;border-radius:16px;overflow:hidden;background:radial-gradient(ellipse at 50% 45%,#3b2b15,#11100d 75%);border:1px solid #b48b3e;box-shadow:inset 0 0 35px #000b}
#gcGameBody .gc-scene:before{content:"";position:absolute;inset:0;background:repeating-linear-gradient(125deg,#fff0 0 22px,#fff05 23px,#fff0 24px 48px);pointer-events:none}
#gcGameBody .gc-scene-caption{position:relative;color:#ffe6a0;font-size:clamp(15px,3vw,21px);font-weight:1000;letter-spacing:3px;text-shadow:0 2px 8px #000;text-align:center}
#gcGameBody .gc-scene-caption small{display:block;margin-top:7px;color:#c6a86b;font-size:9px;letter-spacing:2px}
#gcGameBody .gc-wheel-rim{position:relative;width:min(57vw,235px);aspect-ratio:1;border-radius:50%;padding:10px;background:conic-gradient(#fff0b1,#7e5019,#ffe7a0,#80551c,#fff0b1);box-shadow:0 0 0 5px #37220e,0 0 28px #d7a63e88}
#gcGameBody .gc-wheel-disc{position:relative;width:100%;height:100%;border-radius:50%;border:5px solid #e2c16c;background:repeating-conic-gradient(#a31e2b 0deg 9.73deg,#161616 9.73deg 19.46deg,#176b45 19.46deg 19.8deg);box-shadow:inset 0 0 0 8px #28180b,inset 0 0 20px #000;transition:transform 1.4s cubic-bezier(.12,.65,.18,1);display:grid;place-items:center}
#gcGameBody .gc-wheel-disc span{position:absolute;top:5%;left:calc(50% - 10px);height:44%;transform-origin:50% 100%;color:#ffe9b1;font-size:11px;font-weight:900;text-shadow:0 1px 3px #000}
#gcGameBody .gc-wheel-disc span:nth-child(2){transform:rotate(39deg)}#gcGameBody .gc-wheel-disc span:nth-child(3){transform:rotate(78deg)}#gcGameBody .gc-wheel-disc span:nth-child(4){transform:rotate(117deg)}#gcGameBody .gc-wheel-disc span:nth-child(5){transform:rotate(156deg)}#gcGameBody .gc-wheel-disc span:nth-child(6){transform:rotate(195deg)}#gcGameBody .gc-wheel-disc span:nth-child(7){transform:rotate(234deg)}#gcGameBody .gc-wheel-disc span:nth-child(8){transform:rotate(273deg)}#gcGameBody .gc-wheel-disc span:nth-child(9){transform:rotate(312deg)}#gcGameBody .gc-wheel-disc span:nth-child(10){transform:rotate(351deg)}#gcGameBody .gc-wheel-disc span:nth-child(11){transform:rotate(390deg)}#gcGameBody .gc-wheel-hub{position:absolute;inset:40%;display:grid;place-items:center;border-radius:50%;background:radial-gradient(circle at 35% 30%,#fff2b2,#b17a21 55%,#3d250c);border:3px solid #ffe5a0;color:#291b0a;font-size:20px;font-weight:1000;box-shadow:0 0 12px #000}
#gcGameBody .gc-game-roulette.gc-spinning .gc-wheel-disc{animation:gcRouletteSpin 1.35s cubic-bezier(.12,.65,.18,1) forwards}
#gcGameBody .gc-scene-felt{background:radial-gradient(ellipse at center,#12613f,#063522 68%,#031c15);border-color:#a77d36;box-shadow:inset 0 0 45px #000b,0 12px 28px #0008}
#gcGameBody .gc-card-row{display:flex;justify-content:center;gap:12px;perspective:700px}
#gcGameBody .gc-playing-card{width:clamp(62px,15vw,94px);height:clamp(92px,22vw,136px);display:flex;flex-direction:column;align-items:center;justify-content:center;border-radius:9px;background:linear-gradient(145deg,#fffdf2,#d8cfb9);border:3px solid #f6e9c9;color:#16120c;font-size:clamp(28px,6vw,46px);font-weight:1000;font-style:normal;box-shadow:0 8px 18px #0009;transform:rotate(-4deg)}
#gcGameBody .gc-playing-card:nth-child(2){transform:translateY(-7px) rotate(3deg)}#gcGameBody .gc-playing-card:nth-child(3){transform:rotate(7deg)}
#gcGameBody .gc-playing-card span{font-size:25px;line-height:1}#gcGameBody .gc-playing-card.red{color:#c32736}
#gcGameBody .gc-playing-card.gc-card-back{background:repeating-linear-gradient(45deg,#19365c 0 5px,#315f8c 5px 8px);border:4px solid #f5dfa1;color:#f8d77b;text-shadow:0 2px 8px #000}
#gcGameBody .gc-table-labels{display:flex;justify-content:space-around;width:min(100%,420px);color:#e9d59a;font-size:10px;letter-spacing:2px}
#gcGameBody .gc-scene-dice{background:radial-gradient(ellipse,#544022,#17100a 75%)}
#gcGameBody .gc-dice-cube{width:112px;height:112px;display:grid;place-items:center;border-radius:22px;background:linear-gradient(145deg,#fff,#c8bda8);border:5px solid #f3dfad;color:#a3232b;font-size:72px;box-shadow:inset -10px -10px 20px #665a48,0 15px 25px #000a;transform:rotate(-12deg)}
#gcGameBody .gc-game-dice.gc-spinning .gc-dice-cube{animation:gcDiceRoll .65s ease-in-out infinite}
#gcGameBody .gc-gold-coin{width:130px;height:130px;border-radius:50%;display:grid;place-items:center;background:radial-gradient(circle at 35% 28%,#fff4a9,#e0aa36 40%,#8a4c0d 75%,#f5d978);border:8px double #fff0a1;color:#70420e;font-size:38px;font-weight:1000;box-shadow:0 0 0 5px #59380f,0 15px 28px #000a}
#gcGameBody .gc-game-coinflip.gc-spinning .gc-gold-coin{animation:gcCoinSpin 1.1s ease-out forwards}
#gcGameBody .gc-prize-wheel{width:150px;height:150px;border-radius:50%;display:grid;place-items:center;background:repeating-conic-gradient(#9b2424 0 45deg,#d6a83e 45deg 90deg,#15563a 90deg 135deg,#284a7a 135deg 180deg);border:8px solid #e7c56d;box-shadow:inset 0 0 0 6px #4a2d0e,0 0 24px #d7a63e77;color:#fff1ba;font-size:30px}
#gcGameBody .gc-prize-wheel span{font-size:10px;letter-spacing:2px}
#gcGameBody .gc-game-wheel.gc-spinning .gc-prize-wheel{animation:gcWheelSpin 1.35s cubic-bezier(.12,.65,.18,1) forwards}
#gcGameBody .gc-keno-balls{display:flex;flex-wrap:wrap;justify-content:center;gap:8px}
#gcGameBody .gc-keno-balls i{width:52px;height:52px;border-radius:50%;display:grid;place-items:center;background:radial-gradient(circle at 35% 28%,#fff9d7,#dca83b 58%,#75440e);border:2px solid #fff0a6;color:#35220a;font-size:16px;font-weight:1000;font-style:normal;box-shadow:0 8px 12px #0008}
#gcGameBody .gc-game-roulette.gc-spinning,#gcGameBody .gc-game-wheel.gc-spinning,#gcGameBody .gc-game-coinflip.gc-spinning,#gcGameBody .gc-game-dice.gc-spinning{animation:none!important}
@media(max-width:520px){#gcGameBody .gc-scene{min-height:245px;padding:12px 6px}#gcGameBody .gc-wheel-rim{width:min(64vw,210px)}}

/* Original premium presentation layer: richer depth, lighting and responsive motion. */
#gcGameStage{background:radial-gradient(ellipse at 50% -12%,#76501b 0%,#24170d 36%,#070707 78%);background-attachment:fixed}
#gcGameStage:before{content:"";position:fixed;inset:0;pointer-events:none;opacity:.22;background:repeating-linear-gradient(115deg,transparent 0 54px,#f4d27a0b 55px,#f4d27a0b 56px,transparent 57px 110px),radial-gradient(ellipse at 50% 45%,#d9a43b20,transparent 60%)}
#gcGameTop{position:sticky;top:0;z-index:4;background:linear-gradient(90deg,#100c08ee,#2b1c0cee,#100c08ee);border:1px solid #a77d37;border-radius:14px;box-shadow:0 8px 30px #0009;backdrop-filter:blur(12px)}
#gcGameBody{position:relative;z-index:1;max-width:900px}
#gcGameBody h2{font-size:clamp(25px,5vw,42px);letter-spacing:.04em;text-shadow:0 3px 0 #4c2d0d,0 0 22px #e3ae4d66}
#gcGameBody .sub{max-width:660px;margin:0 auto 18px;color:#d7c49b;font-size:13px}
#gcGameBody .panel{border-radius:24px;padding:clamp(12px,3vw,24px);background:linear-gradient(145deg,#251a0f,#100e0c 58%,#21170d);box-shadow:0 24px 70px #000c,inset 0 1px #ffe7a033,inset 0 -1px #000}
#gcGameBody .gc-slot-machine{max-width:650px;padding:clamp(12px,2.5vw,22px);border-width:3px;border-radius:26px;background:radial-gradient(ellipse at 50% 0%,#a77732 0%,#42270f 34%,#1a1009 75%);box-shadow:inset 0 0 0 2px #f6d98233,inset 0 0 38px #000,0 18px 48px #000d,0 0 28px #d39a3940}
#gcGameBody .gc-slot-topline{min-height:38px;margin-bottom:8px;padding:5px 12px;border:1px solid #d6b45d66;border-radius:9px;background:linear-gradient(90deg,#160d07,#56340e,#160d07);color:#ffe9a8;text-shadow:0 0 12px #ffc84c;letter-spacing:clamp(1px,.4vw,3px)}
#gcGameBody .gc-slot-reels{padding:clamp(6px,1.5vw,12px);gap:clamp(4px,1vw,8px);border:3px solid #d0a34d;background:linear-gradient(180deg,#080604,#302012 48%,#080604);box-shadow:inset 0 0 22px #000,0 0 0 2px #3d260d,0 8px 18px #000b}
#gcGameBody .gc-slot-grid{grid-template-rows:repeat(3,clamp(62px,12vw,104px))}
#gcGameBody .gc-slot-reel{border:1px solid #fff2c5;border-radius:10px;background:linear-gradient(105deg,#8f7440 0%,#fff4d2 17%,#f3e3b8 50%,#fff8e3 82%,#907447 100%);box-shadow:inset 0 0 18px #65451d,0 4px 8px #000b}
#gcGameBody .gc-slot-symbol{width:min(88%,90px);height:min(88%,90px);filter:drop-shadow(0 5px 3px #4a2a0b)}
#gcGameBody .gc-slot-machine.gc-spinning .gc-slot-reel{filter:brightness(1.1);box-shadow:inset 0 0 18px #65451d,0 0 14px #f5cf7655}
#gcGameBody .gc-slot-machine.gc-win{animation:gcJackpotPulse .7s ease-in-out 3}
@keyframes gcJackpotPulse{50%{box-shadow:inset 0 0 34px #f5ca5b55,0 0 34px #ffd45c,0 18px 48px #000d}}
#gcGameBody .gc-slot-payline{margin-top:10px;border-radius:8px;background:linear-gradient(90deg,transparent,#d6a43b20,transparent);font-size:clamp(9px,2vw,11px)}
#gcGameBody .gc-slot-outcome{min-height:52px}
#gcGameBody .gc-scene{min-height:clamp(270px,48vw,390px);border-radius:22px;border-width:2px;background-image:radial-gradient(ellipse at 50% 45%,#8b642b26,transparent 55%),linear-gradient(145deg,#ffffff08,transparent 50%);box-shadow:inset 0 0 55px #000c,0 18px 40px #0009,0 0 24px #c18b3430}
#gcGameBody .gc-scene:after{content:"";position:absolute;inset:10px;border:1px solid #f4d27a38;border-radius:14px;pointer-events:none}
#gcGameBody .gc-scene-caption{z-index:1;text-shadow:0 2px 3px #000,0 0 18px #e7b94f88}
#gcGameBody .gc-wheel-rim,#gcGameBody .gc-prize-wheel{filter:drop-shadow(0 14px 15px #000b)}
#gcGameBody .gc-playing-card{box-shadow:0 12px 22px #000b,inset 0 0 0 1px #b69b6a}
#gcGameBody .gc-round-panel{max-width:650px;margin:16px auto;padding:16px;border:1px solid #8e6b31;border-radius:18px;background:linear-gradient(145deg,#1e160d,#0c0b09);box-shadow:0 12px 30px #0008}
#gcGameBody .status{padding:10px 12px;border-radius:10px;background:#080705aa;border:1px solid #9c773744}
#gcGameBody button:focus-visible,#gcGameBody input:focus-visible,#gcGameBody select:focus-visible{outline:3px solid #ffe08b;outline-offset:3px}
@media(max-width:520px){#gcGameBody{margin:14px auto}#gcGameBody .panel{padding:10px 7px}#gcGameBody .gc-slot-machine{padding:9px;border-radius:17px}#gcGameBody .gc-slot-grid{grid-template-rows:repeat(3,clamp(54px,17vw,76px))}#gcGameBody .gc-slot-reels{gap:4px;padding:5px}#gcGameBody .gc-slot-reel{border-radius:6px}#gcGameBody .gc-scene{min-height:250px}}
@media(prefers-reduced-motion:reduce){#gcGameStage *,#gcGameStage *:before,#gcGameStage *:after{animation-duration:.01ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}

`;const st=document.createElement('style');st.textContent=css+slotCss+controlsCss+premiumGameCss+artworkCss+"#gcGameBody .gc-slot-reels{gap:0!important;padding:0!important;border:0!important;border-radius:0!important;background:transparent!important;box-shadow:none!important}#gcGameBody .gc-slot-grid{gap:0!important;grid-template-rows:repeat(3,clamp(66px,15vw,112px))!important}#gcGameBody .gc-slot-reel{border:0!important;border-radius:0!important;background:transparent!important;box-shadow:none!important;outline:0!important}#gcGameBody .gc-slot-reel:after{display:none!important}#gcGameBody .gc-slot-reel span{width:100%!important;height:100%!important;filter:none!important}#gcGameBody .gc-themed-symbol{width:100%!important;height:100%!important;border:0!important;border-radius:0!important;clip-path:none!important;background:transparent!important;box-shadow:none!important;font-size:clamp(36px,8vw,72px)!important;text-shadow:0 3px 5px #000b!important;filter:drop-shadow(0 3px 4px #000b)!important}#gcGameBody .gc-slot-grid .gc-cell-win{outline:2px solid #ffe27a!important;outline-offset:-2px!important;border-radius:0!important}#gcGameBody .gc-slot-machine{padding:8px!important}#gcGameBody .gc-slot-machine:before{display:none!important}#gcGameBody .gc-slot-machine[data-skin=slot_lion] .gc-themed-symbol,#gcGameBody .gc-slot-machine[data-skin=slot_candy] .gc-themed-symbol,#gcGameBody .gc-slot-machine[data-skin=slot_olympus] .gc-themed-symbol{border-radius:0!important;clip-path:none!important}"+"#gcGameBody .gc-themed-symbol{width:84%;height:84%;display:grid;place-items:center;border-radius:22%;font-family:system-ui,sans-serif;font-size:clamp(30px,6.8vw,62px);line-height:1;background:radial-gradient(circle at 32% 22%,var(--sym-hi),var(--sym-mid) 48%,var(--sym-low) 100%);border:2px solid color-mix(in srgb,var(--sym-hi) 75%,white);box-shadow:inset 0 3px 8px #fff9,inset 0 -9px 14px #0008,0 5px 10px #0009;filter:drop-shadow(0 3px 4px #39220b);text-shadow:0 2px 3px #0008;transform:translateZ(0)}#gcGameBody .gc-slot-machine[data-skin=slot_lion] .gc-themed-symbol{border-radius:50% 50% 42% 42%}#gcGameBody .gc-slot-machine[data-skin=slot_candy] .gc-themed-symbol{border-radius:38%}#gcGameBody .gc-slot-machine[data-skin=slot_olympus] .gc-themed-symbol{clip-path:polygon(50% 0,92% 25%,82% 82%,50% 100%,18% 82%,8% 25%)}#gcGameBody .gc-slot-machine[data-skin=slot_dragon] .gc-themed-symbol{border-radius:50% 50% 35% 35%}"+"#gamesCard button[data-game]{position:relative;isolation:isolate;overflow:hidden}#gamesCard button[data-game] .gc-game-art{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;z-index:0;display:block;pointer-events:none}#gamesCard button[data-game]:after{content:'';position:absolute;inset:0;z-index:1;background:linear-gradient(180deg,#0000 20%,#050608 88%);pointer-events:none}#gamesCard button[data-game] .gc-game-name,#gamesCard button[data-game] .gc-game-meta{position:relative;z-index:2}#gamesCard button[data-game]:before{content:none!important}"+"\n#gcGameBody .gc-game-roulette{border:1px solid #8d7139;border-radius:50%;width:min(65vw,260px);height:min(65vw,260px);margin:18px auto;display:grid;place-items:center;background:repeating-conic-gradient(#8d2020 0 9.73deg,#171717 9.73deg 19.46deg,#176b45 19.46deg 19.8deg);box-shadow:inset 0 0 0 12px #b68b3c,0 0 30px #000;font-size:28px;white-space:pre-line;text-shadow:0 2px 5px #000}\n#gcGameBody .gc-game-dice,#gcGameBody .gc-game-coinflip,#gcGameBody .gc-game-wheel,#gcGameBody .gc-game-keno{white-space:pre-line;min-height:170px;display:grid;place-content:center;gap:8px;border-radius:18px;background:radial-gradient(circle,#493516,#17120d 72%);border:1px solid #88672d;text-shadow:0 4px 18px #000}\n#gcGameBody .gc-game-dice{font-size:54px}\n#gcGameBody .gc-game-coinflip{font-size:52px}\n#gcGameBody .gc-game-wheel{font-size:48px;background:conic-gradient(from 0deg,#7d2222,#d2a73e,#174b38,#283f79,#7d2222)}\n#gcGameBody .gc-game-keno{font-size:42px}\n#gcGameBody .gc-slot-machine[data-skin=\"slot_candy\"]{background:radial-gradient(ellipse at top,#7d285c,#21101e 68%)}\n#gcGameBody .gc-slot-machine[data-skin=\"slot_olympus\"]{background:radial-gradient(ellipse at top,#385b9b,#10182d 68%)}\n#gcGameBody .gc-slot-machine[data-skin=\"slot_dragon\"]{background:radial-gradient(ellipse at top,#852d24,#24100e 68%)}\n#gcGameBody .gc-slot-machine[data-skin=\"slot_fishing\"]{background:radial-gradient(ellipse at top,#176b7b,#0c1d27 68%)}\n#gcGameBody .gc-slot-machine[data-skin=\"slot_jungle\"]{background:radial-gradient(ellipse at top,#26704d,#10251b 68%)}\n#gcGameBody .gc-slot-machine[data-skin=\"slot_moon\"]{background:radial-gradient(ellipse at top,#465c9b,#12182d 68%)}\n#gcGameBody .gc-slot-machine[data-skin=\"slot_vault\"]{background:radial-gradient(ellipse at top,#987126,#281c0b 68%)}\n"+"@keyframes gcRouletteSpin{0%{transform:rotate(0deg)}85%{transform:rotate(1260deg)}100%{transform:rotate(1440deg)}}#gcGameBody .gc-game-roulette.gc-spinning{animation:gcRouletteSpin 1.35s cubic-bezier(.12,.65,.18,1) forwards}@keyframes gcWheelSpin{to{transform:rotate(1080deg)}}#gcGameBody .gc-game-wheel.gc-spinning{animation:gcWheelSpin 1.35s cubic-bezier(.12,.65,.18,1) forwards}@keyframes gcCoinSpin{0%{transform:rotateY(0) scale(1)}50%{transform:rotateY(900deg) scale(1.12)}100%{transform:rotateY(1800deg) scale(1)}}#gcGameBody .gc-game-coinflip.gc-spinning{animation:gcCoinSpin 1.1s ease-out forwards;transform-style:preserve-3d}@keyframes gcDiceRoll{0%,100%{transform:translateY(0) rotate(0)}25%{transform:translateY(-24px) rotate(100deg)}50%{transform:translateY(0) rotate(210deg)}75%{transform:translateY(-12px) rotate(300deg)}}#gcGameBody .gc-game-dice.gc-spinning{animation:gcDiceRoll .65s ease-in-out infinite}#gcGameBody .gc-round-panel{display:grid;grid-template-columns:1fr;gap:9px;max-width:390px;margin:18px auto 4px;padding:15px;border:1px solid #655027;border-radius:14px;background:#211a10;text-align:right}#gcGameBody .gc-round-panel label{color:#f2d78d;font-weight:700}#gcGameBody .gc-round-panel input,#gcGameBody .gc-round-panel select{width:100%;padding:11px;border-radius:9px;border:1px solid #806323;background:#100e0a;color:#fff;font-size:16px}#gcGameBody .gc-round-panel button{width:100%}#gcGameBody .gc-round-result{min-height:26px;color:#ffe39a;line-height:1.7;font-size:14px}@keyframes gcReelSpin{0%{transform:translateY(-10px) scale(.96);filter:blur(2px)}50%{transform:translateY(8px) scale(1.04);filter:blur(1px)}100%{transform:translateY(0) scale(1);filter:none}}#gcGameBody .big.gc-spinning{animation:gcReelSpin .22s linear infinite;color:#ffe39a;text-shadow:0 0 20px #d9a72c}#gcGameBody .gc-round-result.gc-error{color:#ffb2a8}@media(max-width:480px){#gcGameBody .grid{grid-template-columns:repeat(3,minmax(65px,85px))}#gcGameTop{gap:8px;flex-wrap:wrap}}";st.textContent+=`
/* True edge-to-edge mobile game viewport */
@media(max-width:700px){
 #gcGameStage{padding:0!important;width:100vw!important;max-width:100vw!important;left:0!important;right:0!important;box-sizing:border-box!important}
 #gcGameTop{width:100%!important;max-width:none!important;margin:0!important;padding:10px 12px!important;border-radius:0 0 14px 14px!important;box-sizing:border-box!important}
 #gcGameBody{width:100%!important;max-width:none!important;margin:8px 0 0!important;padding:0!important;box-sizing:border-box!important}
 #gcGameBody .gc-slot-machine,#gcGameBody .gc-round-panel,#gcGameBody .gc-control-dock,#gcGameBody .gc-bonus-panel,#gcGameBody .panel{width:100%!important;max-width:none!important;margin-left:0!important;margin-right:0!important;box-sizing:border-box!important}
 #gcGameBody .gc-slot-machine{padding:clamp(7px,2vw,12px)!important}
 #gcGameBody .gc-round-panel{padding:8px!important}
 #gcGameBody .gc-control-dock{padding:8px 5px!important}
}
html,body{max-width:100%;overflow-x:hidden}
`;
document.head.append(st);
st.textContent+=`
#gcGameBody .gc-control-dock{grid-column:1/-1;display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:7px;align-items:center;margin:6px -2px 0;padding:8px 5px;border:1px solid #8b703f;border-radius:18px;background:linear-gradient(180deg,#17191cdd,#050609f5);box-shadow:inset 0 1px #fff2,0 8px 20px #000b}
#gcGameBody .gc-control-dock button{min-width:0;min-height:52px;border:1px solid #8e7549;border-radius:13px;background:linear-gradient(155deg,#292d33,#090b10 75%);color:#fff1c8;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:0;font-size:23px;font-weight:1000;box-shadow:inset 0 1px #fff2,0 3px 7px #000b}
#gcGameBody .gc-control-dock button small{font-size:9px;line-height:1.2;color:#d8c18c;font-weight:800}
#gcGameBody .gc-control-dock button.active{border-color:#ffe18a;background:linear-gradient(#94651d,#3c230c);color:#fff0a0;box-shadow:0 0 13px #e6a82e88}
#gcGameBody .gc-control-dock .gc-dock-spin{grid-column:span 2;min-height:62px;border:2px solid #ffe08b;border-radius:15px;background:radial-gradient(ellipse at 50% 0%,#fff2a6,#d99624 48%,#613008 100%);color:#341904;font-size:25px;box-shadow:inset 0 2px 5px #fff9,0 0 0 2px #674315,0 5px 12px #000b}
#gcGameBody .gc-control-dock .gc-dock-spin small{color:#4b2607}
#gcGameBody .gc-round-panel #gcPlayRound{position:absolute!important;width:1px!important;height:1px!important;min-height:1px!important;opacity:0!important;pointer-events:none!important;padding:0!important;margin:0!important;overflow:hidden!important}
#gcGameBody .gc-control-dock .gc-dock-center{display:flex!important;flex-direction:row!important;align-items:center!important;justify-content:center!important;gap:12px!important;min-height:108px!important}
#gcGameBody .gc-control-dock .gc-dock-spin{flex:0 0 94px!important;width:94px!important;height:94px!important;min-height:94px!important;border-radius:50%!important;display:flex!important;align-items:center!important;justify-content:center!important;flex-direction:column!important;gap:2px!important;grid-column:auto!important;font-size:30px!important}
#gcGameBody .gc-control-dock .gc-bonus-buy{flex:0 0 88px!important;width:88px!important;height:88px!important;min-height:88px!important;padding:7px 4px!important;border-radius:50%!important;display:flex!important;flex-direction:column!important;align-items:center!important;justify-content:center!important;gap:3px!important;border:2px solid #ffe18a!important;background:radial-gradient(circle at 35% 25%,#fff0a2,#d99723 48%,#652008 100%)!important;color:#321704!important;box-shadow:inset 0 2px 5px #fff9,0 0 0 2px #674315,0 5px 12px #000b!important;font-size:10px!important;line-height:1.15!important;white-space:normal!important}
#gcGameBody .gc-control-dock .gc-bonus-buy strong{font-size:11px!important;font-variant-numeric:tabular-nums;white-space:nowrap!important}
#gcGameBody .gc-control-dock .gc-bonus-buy:disabled{opacity:.55!important}
@media(max-width:480px){#gcGameBody .gc-control-dock .gc-dock-center{gap:10px!important;min-height:94px!important}#gcGameBody .gc-control-dock .gc-dock-spin{flex-basis:80px!important;width:80px!important;height:80px!important;min-height:80px!important}#gcGameBody .gc-control-dock .gc-bonus-buy{flex-basis:76px!important;width:76px!important;height:76px!important;min-height:76px!important;font-size:9px!important}#gcGameBody .gc-control-dock .gc-bonus-buy strong{font-size:10px!important}}
#gcGameBody .gc-round-panel .gc-round-result{grid-column:1/-1}
body.gc-turbo-on #gcGameBody .gc-slot-machine.gc-spinning .gc-slot-reel span,body.gc-turbo-on #gcGameBody .gc-slot-machine.gc-spinning .gc-slot-symbol{animation-duration:.035s!important}
@media(max-width:480px){#gcGameBody .gc-control-dock{gap:5px;padding:6px 4px}#gcGameBody .gc-control-dock button{min-height:47px;border-radius:10px;font-size:20px}#gcGameBody .gc-control-dock .gc-dock-spin{min-height:56px}}
#gcGameBody .gc-themed-symbol[data-symbol="scatter"]{border-radius:50%!important;background:radial-gradient(circle at 35% 25%,#fff9c8 0 8%,#ffe35a 20%,#e78c11 55%,#713006 100%)!important;box-shadow:inset 0 0 10px #fff8,0 0 18px #ffcf35!important;color:#fff8cb!important;text-shadow:0 2px 5px #8b3e00!important;animation:gcScatterPulse 1s ease-in-out infinite alternate}
#gcGameBody .gc-themed-symbol[data-symbol="wild"]{border-radius:14px!important;background:linear-gradient(145deg,#e9b5ff,#7735b4 48%,#210b46)!important;border:2px solid #f2d1ff!important;box-shadow:inset 0 0 12px #fff7,0 0 14px #c36bff!important;color:#fff!important;text-shadow:0 2px 5px #31004c!important}
#gcGameBody .gc-bonus-scatter-cell{z-index:2;filter:drop-shadow(0 0 13px #ffcb39)!important}
#gcGameBody .gc-bonus-wild-cell{z-index:2;filter:drop-shadow(0 0 12px #bf6aff)!important}
@keyframes gcScatterPulse{to{transform:scale(1.08);filter:brightness(1.35)}}
#gcGameBody .gc-bonus-panel{border-width:2px!important;background:radial-gradient(ellipse at 50% 0%,#b77919,#551b0c 52%,#100609)!important}

#gcGameBody .gc-themed-symbol[data-symbol="scatter"]{display:grid!important;place-items:center!important;width:100%!important;height:100%!important;background:transparent!important;border:0!important;box-shadow:none!important;overflow:visible!important;animation:none!important;color:transparent!important}\n#gcGameBody .gc-scatter-orb{position:relative;display:grid;place-items:center;width:clamp(42px,8vw,70px);height:clamp(42px,8vw,70px);border-radius:50%;background:radial-gradient(circle at 28% 20%,#fff 0 3%,#fff8c9 7%,#ffe77a 13%,#ffbd22 28%,#d87908 55%,#713000 78%,#2a1004 100%);border:2px solid #fff0a1;box-shadow:inset -7px -9px 13px #4d1b00aa,inset 5px 5px 12px #fff9,0 0 9px #ffbf38,0 0 22px #ff9c19;animation:gcOrbFloat 1.25s ease-in-out infinite alternate;transform:translateZ(0)}\n#gcGameBody .gc-scatter-orb:before{content:"";position:absolute;inset:7%;border:1px solid #fff9;border-radius:50%;box-shadow:inset 0 0 8px #fff8}\n#gcGameBody .gc-scatter-orb b{position:relative;color:#6d2600;font:bold 8px/1 system-ui;letter-spacing:.6px;text-shadow:0 1px #fff9}\n#gcGameBody .gc-scatter-orb em{position:absolute;top:17%;right:22%;font-style:normal;font-size:clamp(12px,2.4vw,19px);color:#fffbd2;text-shadow:0 0 7px #fff}\n@keyframes gcOrbFloat{to{transform:translateY(-3px) scale(1.06);filter:brightness(1.12)}}
#gcGameBody .gc-themed-symbol[data-symbol="wild"]{font-size:clamp(25px,5vw,42px)!important;border-radius:14px!important;background:linear-gradient(145deg,#f2d5ff,#9a4fd1 48%,#300c5a)!important;border:2px solid #f2d1ff!important;box-shadow:inset 0 0 12px #fff7,0 0 14px #c36bff!important;color:#fff!important;text-shadow:0 2px 5px #31004c!important;font-weight:1000}
#gcGameBody .gc-slot-machine{isolation:isolate}#gcGameBody .gc-live-paylines{position:absolute;inset:0;width:100%;height:100%;z-index:9;pointer-events:none;overflow:visible}#gcGameBody .gc-live-paylines .gc-payline-path{stroke-dasharray:900;stroke-dashoffset:900;animation:gcPaylineReveal .55s ease-out forwards,gcPaylineGlow .9s ease-in-out .55s 2 alternate}@keyframes gcPaylineReveal{to{stroke-dashoffset:0}}@keyframes gcPaylineGlow{to{filter:drop-shadow(0 0 10px #ffe27a);stroke-width:7}}#gcGameBody .gc-slot-machine.gc-win .gc-slot-outcome{font-size:clamp(19px,4.8vw,28px);color:#fff5bd;text-shadow:0 0 8px #ffb92e,0 0 20px #ff8c00}
#gcGameBody .gc-bonus-lines{position:absolute;inset:0;width:100%;height:100%;z-index:8;pointer-events:none;overflow:visible}\n#gcGameBody .gc-bonus-final{position:relative;z-index:10;margin:12px auto;padding:18px 12px;border:3px double #ffe38c;border-radius:16px;background:radial-gradient(ellipse at 50% 0%,#a66b16,#321106 65%,#120704);box-shadow:0 0 28px #ffc34299,inset 0 0 18px #ffda6b44;text-align:center;animation:gcBonusFinalPop .55s cubic-bezier(.15,.85,.2,1.2)}\n#gcGameBody .gc-bonus-final-kicker{color:#ffe6a0;font-size:10px;letter-spacing:2px;font-weight:1000}\n#gcGameBody .gc-bonus-final-title{margin:8px 0;color:#fff2c2;font-size:clamp(17px,4.5vw,24px);font-weight:1000}\n#gcGameBody .gc-bonus-final strong{display:block;color:#fff5a8;font-size:clamp(32px,8vw,48px);font-weight:1000;text-shadow:0 0 18px #ffbd32}\n#gcGameBody .gc-bonus-final small{display:block;margin-top:6px;color:#ffedc3;font-size:12px}\n#gcGameBody .gc-bonus-final-win{color:#fff4a9!important}
@keyframes gcBonusFinalPop{from{transform:scale(.86);opacity:0}to{transform:scale(1);opacity:1}}
#gcGameBody .gc-slot-machine{position:relative!important}\n#gcGameBody .gc-slot-machine>.gc-bonus-final{position:absolute!important;left:5%!important;right:5%!important;top:50%!important;transform:translateY(-50%)!important;margin:0 auto!important;max-width:520px!important;pointer-events:auto!important;z-index:30!important}\n@keyframes gcBonusFinalPop{from{transform:translateY(-50%) scale(.86);opacity:0}to{transform:translateY(-50%) scale(1);opacity:1}}
#gcGameBody .gc-bonus-start{width:100%;min-height:42px;border:1px solid #fff0a3!important;border-radius:8px!important;background:linear-gradient(#fff19a,#f2a51d 45%,#9b3708)!important;color:#351004!important;font-weight:1000!important;font-size:12px!important;box-shadow:0 3px 0 #642006,0 0 14px #ffbf37!important}

`;

st.textContent+=`
/* Bring slot action buttons directly under the reels and tighten mobile spacing. */
#gcGameBody .gc-control-dock{width:min(100%,650px);margin:5px auto 8px!important;grid-column:auto!important;gap:6px!important;padding:7px 5px!important}
#gcGameBody .gc-slot-machine{margin:6px auto 3px!important}
#gcGameBody .gc-slot-outcome{padding:4px 6px!important;min-height:34px!important}
#gcGameBody .gc-slot-paytable{margin:5px auto!important}
#gcGameBody .gc-round-panel{margin:5px auto 0!important;padding:8px!important;gap:7px!important}
@media(max-width:480px){
 #gcGameBody .gc-control-dock{margin:4px auto 6px!important;padding:5px 4px!important;gap:4px!important;border-radius:13px!important}
 #gcGameBody .gc-control-dock button{min-height:43px!important}
 #gcGameBody .gc-control-dock .gc-dock-spin{min-height:51px!important}
 #gcGameBody .gc-round-panel{margin:4px auto 0!important;padding:6px!important;gap:6px!important}
 #gcGameBody .gc-bonus-panel{padding:7px 5px!important}
}
/* Keep the bonus purchase panel beside the game controls, not far below. */
#gcGameBody .gc-control-dock+.gc-bonus-panel{display:flex!important;width:min(100%,650px)!important;margin:7px auto 5px!important;grid-column:auto!important;grid-row:auto!important;min-height:0!important;padding:9px 10px!important;gap:7px!important}
#gcGameBody .gc-control-dock+.gc-bonus-panel .gc-bonus-actions{width:100%}
#gcGameBody .gc-control-dock+.gc-bonus-panel .gc-bonus-buy{max-width:360px;margin:auto;min-height:48px!important;font-size:13px!important}
#gcGameBody .gc-control-dock+.gc-bonus-panel .gc-bonus-start{max-width:360px;margin:auto}
@media(max-width:480px){#gcGameBody .gc-control-dock+.gc-bonus-panel{margin:5px auto 4px!important;padding:8px 7px!important}#gcGameBody .gc-control-dock+.gc-bonus-panel .gc-bonus-buy{min-height:45px!important}}
/* Bonus panel spans the full game width; keep its spin counter integrated, never in a narrow side column. */
#gcGameBody .gc-round-panel>.gc-bonus-panel{grid-column:1/-1!important;grid-row:auto!important;align-self:stretch!important;width:100%!important;max-width:none!important;min-width:0!important;display:flex!important;flex-direction:column!important;align-items:stretch!important;justify-content:center!important;gap:9px!important;box-sizing:border-box!important;overflow:visible!important}
#gcGameBody .gc-round-panel>.gc-bonus-panel .gc-bonus-heading,
#gcGameBody .gc-round-panel>.gc-bonus-panel .gc-bonus-copy,
#gcGameBody .gc-round-panel>.gc-bonus-panel .gc-bonus-spin-counter,
#gcGameBody .gc-round-panel>.gc-bonus-panel .gc-bonus-win,
#gcGameBody .gc-round-panel>.gc-bonus-panel .gc-bonus-actions,
#gcGameBody .gc-round-panel>.gc-bonus-panel .gc-bonus-status,
#gcGameBody .gc-round-panel>.gc-bonus-panel .gc-bonus-progress{width:100%!important;max-width:none!important;min-width:0!important;box-sizing:border-box!important}
#gcGameBody .gc-round-panel>.gc-bonus-panel .gc-bonus-spin-counter{margin:4px 0!important;padding:10px 12px!important;font-size:clamp(14px,3.8vw,18px)!important;line-height:1.5!important;white-space:normal!important}
#gcGameBody .gc-round-panel>.gc-bonus-panel .gc-bonus-win{margin:4px 0!important}
#gcGameBody .gc-round-panel>.gc-bonus-panel .gc-bonus-actions{display:flex!important;justify-content:center!important}
#gcGameBody .gc-round-panel>.gc-bonus-panel .gc-bonus-buy,
#gcGameBody .gc-round-panel>.gc-bonus-panel .gc-bonus-start{width:min(100%,340px)!important;max-width:340px!important;margin:0 auto!important}
@media(max-width:480px){#gcGameBody .gc-round-panel>.gc-bonus-panel{grid-column:1/-1!important;padding:10px!important}#gcGameBody .gc-round-panel>.gc-bonus-panel .gc-bonus-spin-counter{font-size:14px!important}}
/* Pragmatic-inspired compact bottom control console */
#gcGameBody .gc-control-dock{display:flex!important;flex-direction:column!important;align-items:stretch!important;gap:9px!important;width:100%!important;max-width:650px!important;margin:7px auto 4px!important;padding:9px 7px 7px!important;border:1px solid #526070!important;border-radius:23px!important;background:linear-gradient(180deg,#20232a 0%,#080a0e 75%)!important;box-shadow:inset 0 2px 5px #fff2,0 9px 20px #000b!important}
#gcGameBody .gc-dock-center{display:flex;align-items:center;justify-content:center;gap:10px;min-height:116px;position:relative}
#gcGameBody .gc-dock-center:before{content:"";position:absolute;width:166px;height:106px;border-radius:50%;background:radial-gradient(ellipse,#1766ad88 0%,#102f59aa 54%,transparent 72%);filter:blur(5px)}
#gcGameBody .gc-control-dock .gc-dock-spin{position:relative;z-index:1;display:flex;flex:0 0 112px;width:112px;height:112px;min-height:112px;grid-column:auto!important;align-items:center;justify-content:center;gap:0;border:3px solid #9bd8ff;border-radius:50%!important;background:radial-gradient(circle at 35% 25%,#b6f0ff 0%,#1688d8 23%,#07508e 60%,#031d42 100%)!important;color:#fff!important;font-size:48px!important;box-shadow:inset 0 0 0 5px #092c57,inset 0 0 18px #fff9,0 0 0 5px #172f4a,0 0 25px #28a9ff99!important}
#gcGameBody .gc-control-dock .gc-dock-spin small{color:#fff!important;font-size:11px!important;letter-spacing:1.5px}
#gcGameBody .gc-control-dock .gc-dock-spin #gcPlayRound{position:absolute!important;inset:0!important;width:100%!important;height:100%!important;min-height:100%!important;opacity:0!important;cursor:pointer!important}
#gcGameBody .gc-dock-plus{position:relative;z-index:2;width:54px;height:54px;min-height:54px!important;border:2px solid #6d829b!important;border-radius:50%!important;background:linear-gradient(145deg,#182a43,#050b17)!important;color:white!important;font-size:35px!important;box-shadow:0 0 12px #39aaff66!important}
#gcGameBody .gc-dock-row{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:6px;align-items:stretch}
#gcGameBody .gc-control-dock .gc-dock-row .gc-dock-btn{min-width:0;min-height:64px!important;border:1px solid #56677d!important;border-radius:25px!important;background:linear-gradient(145deg,#18212e,#05080d 75%)!important;color:#f7f0dc!important;font-size:24px!important;box-shadow:inset 0 1px #fff3,0 3px 8px #000b!important}
#gcGameBody .gc-control-dock .gc-dock-row .gc-dock-btn small{font-size:9px!important;color:#e4d7b8!important}
#gcGameBody .gc-control-dock .gc-dock-row .gc-dock-btn.active{border-color:#f8d56d!important;background:linear-gradient(#71501d,#21160b)!important;color:#ffe69a!important}
@media(max-width:480px){
 #gcGameBody .gc-control-dock{gap:6px!important;padding:7px 5px 6px!important;border-radius:20px!important}
 #gcGameBody .gc-dock-center{min-height:105px!important}
 #gcGameBody .gc-control-dock .gc-dock-spin{flex-basis:98px!important;width:98px!important;height:98px!important;min-height:98px!important;font-size:42px!important}
 #gcGameBody .gc-dock-plus{width:48px!important;height:48px!important;min-height:48px!important;font-size:31px!important}
 #gcGameBody .gc-control-dock .gc-dock-row{gap:4px!important}
 #gcGameBody .gc-control-dock .gc-dock-row .gc-dock-btn{min-height:55px!important;border-radius:19px!important;font-size:21px!important}
 #gcGameBody .gc-control-dock .gc-dock-row .gc-dock-btn small{font-size:8px!important}
}
#gcGameBody .gc-round-panel{display:grid!important;grid-template-columns:minmax(0,1fr) minmax(0,1fr)!important;align-items:stretch!important;gap:9px!important;margin:8px auto 0!important;max-width:590px!important;padding:9px!important}
#gcGameBody .gc-round-panel label,#gcGameBody .gc-round-panel .gc-bet-stepper,#gcGameBody .gc-round-panel select,#gcGameBody .gc-round-panel #gcPlayRound{grid-column:2}
#gcGameBody .gc-round-panel .gc-bonus-panel{grid-column:1;grid-row:1/5;align-self:stretch;display:flex;flex-direction:column;justify-content:center;gap:8px;padding:12px 9px;border:2px solid #f5c75a;border-radius:13px;background:radial-gradient(ellipse at 50% 0%,#9b571d,#3a120d 58%,#100609);box-shadow:inset 0 0 18px #ffdb6c55,0 0 18px #d99b2a55;text-align:center;position:relative;overflow:hidden}
#gcGameBody .gc-bonus-panel:before{content:"";position:absolute;inset:4px;border:1px solid #f9df8a88;border-radius:9px;pointer-events:none}
#gcGameBody .gc-bonus-heading{font-size:clamp(15px,3.8vw,22px);font-weight:1000;color:#ffe58b;text-shadow:0 2px 5px #f70,0 0 12px #ffc400;letter-spacing:1px}
#gcGameBody .gc-bonus-copy{font-size:11px;line-height:1.5;color:#fff0c0}
#gcGameBody .gc-bonus-actions{display:flex;justify-content:center}
#gcGameBody .gc-bonus-buy{width:100%;min-height:44px;border:1px solid #fff0a3!important;border-radius:8px!important;background:linear-gradient(#fff19a,#f2a51d 45%,#9b3708)!important;color:#351004!important;font-weight:1000!important;font-size:12px!important;box-shadow:0 3px 0 #642006,0 0 14px #ffbf37!important}
#gcGameBody .gc-bonus-status{font-size:10px;line-height:1.45;color:#fff4d4;min-height:28px;position:relative;z-index:1}
#gcGameBody .gc-bonus-progress{height:5px;background:#170907;border-radius:9px;overflow:hidden}
#gcGameBody .gc-bonus-progress span{display:block;width:0;height:100%;background:linear-gradient(90deg,#ffe99a,#ff9d18);transition:width .3s}
#gcGameBody .gc-slot-machine.gc-bonus-active{box-shadow:inset 0 0 28px #000,0 0 30px #ffcf42aa;border-color:#ffe27c}\n#gcGameBody .gc-scatter-tease{position:absolute;z-index:13;left:5%;right:5%;top:34%;padding:18px 8px;border:2px solid #fff1a3;border-radius:16px;background:radial-gradient(ellipse,#8e4b0b,#291006 75%);box-shadow:0 0 0 4px #8a531c,0 0 35px #ffb72b;text-align:center;color:#fff2b0;animation:gcTensionPulse .55s ease-in-out infinite alternate}\n#gcGameBody .gc-scatter-tease span{display:block;font-size:30px;letter-spacing:12px;color:#fff2a1;text-shadow:0 0 14px #ffb52c}\n#gcGameBody .gc-scatter-tease strong{display:block;margin:7px 0;font-size:clamp(19px,5vw,27px)}\n#gcGameBody .gc-scatter-tease small{font-size:12px;color:#ffe6ae}\n#gcGameBody .gc-scatter-tension{box-shadow:inset 0 0 30px #000,0 0 35px #ffb72b!important;border-color:#fff0a1!important}\n@keyframes gcTensionPulse{to{transform:scale(1.025);filter:brightness(1.2)}}\n#gcGameBody .gc-scatter-award{position:absolute;z-index:12;left:4%;right:4%;top:38%;padding:15px 8px;border:2px solid #fff0a3;border-radius:14px;background:linear-gradient(130deg,#3c1608,#a65b0b,#3c1608);color:#fff1a8;font-size:clamp(17px,4.5vw,25px);font-weight:1000;text-shadow:0 0 12px #ffb42e;box-shadow:0 0 24px #ffbd38;animation:gcWinPop .45s ease-out}
@media(max-width:480px){#gcGameBody .gc-round-panel{grid-template-columns:minmax(0,1fr) minmax(0,1fr)!important;gap:7px!important;padding:7px!important}#gcGameBody .gc-bonus-panel{padding:9px 6px}#gcGameBody .gc-bonus-buy{font-size:10px!important;min-height:40px}}
`;

const slotThemes={
 slots:{cherry:'🍒',lemon:'🍋',bell:'🔔',grape:'🍇',seven:'7️⃣',diamond:'💎',crown:'👑',dragon:'🐉'},
 slot_lion:{cherry:'🦁',lemon:'🌅',bell:'🏜️',grape:'🛡️',seven:'🐾',diamond:'🏆',crown:'👑',dragon:'🔥'},
 slot_candy:{cherry:'🍬',lemon:'🍭',bell:'🍩',grape:'🍫',seven:'🍡',diamond:'🧁',crown:'🍦',dragon:'🍪'},
 slot_olympus:{cherry:'⚡',lemon:'🌩️',bell:'🔱',grape:'🏛️',seven:'🦅',diamond:'☀️',crown:'🪽',dragon:'🌋'},
 slot_fishing:{cherry:'🐟',lemon:'🐠',bell:'🐬',grape:'🦀',seven:'🐙',diamond:'🦈',crown:'🪸',dragon:'🪼'},
 slot_star:{cherry:'🌟',lemon:'🌙',bell:'☄️',grape:'🪐',seven:'✨',diamond:'🌌',crown:'🛸',dragon:'🌠'},
 slot_dogs:{cherry:'🐶',lemon:'🐕',bell:'🐾',grape:'🦴',seven:'🐩',diamond:'🦮',crown:'🎾',dragon:'🏅'},
 slot_book:{cherry:'📜',lemon:'📖',bell:'🗝️',grape:'🏺',seven:'🏛️',diamond:'🪶',crown:'🔮',dragon:'🧿'},
 slot_fruits:{cherry:'🍒',lemon:'🍋',bell:'🍉',grape:'🍇',seven:'🍍',diamond:'🍓',crown:'🥝',dragon:'🍊'},
 slot_lady:{cherry:'👸',lemon:'💍',bell:'💐',grape:'🪞',seven:'🦢',diamond:'👠',crown:'🎀',dragon:'💎'},
 slot_dragon:{cherry:'🐲',lemon:'🔥',bell:'🏮',grape:'🧧',seven:'🐉',diamond:'🀄',crown:'🗻',dragon:'🥮'},
 slot_jungle:{cherry:'🐒',lemon:'🍌',bell:'🌴',grape:'🐍',seven:'🦜',diamond:'🦚',crown:'🦎',dragon:'🌺'},
 slot_moon:{cherry:'🌙',lemon:'⭐',bell:'🌌',grape:'🪄',seven:'🦉',diamond:'🦇',crown:'🔭',dragon:'🌑'},
 slot_vault:{cherry:'💰',lemon:'🪙',bell:'🧰',grape:'🏦',seven:'🔑',diamond:'🗝️',crown:'📦',dragon:'💼'}
};
const cats=[
['🎰 ألعاب السلوتس',['Golden Lion Reels|slot_lion|🦁','Sugar Rush Carnival|slot_candy|🍬','Thunder Gods Reels|slot_olympus|⚡','Ocean Treasure Hunt|slot_fishing|🐠','Starlight Empress|slot_star|🌟','Puppy Gold Parade|slot_dogs|🐶','Golden Scroll|slot_book|📜','Fruit Blaze 7|slot_fruits|🍒','Lady Fortune Deluxe|slot_lady|👑','Dragonfire Riches|slot_dragon|🐉','Emerald Jungle Quest|slot_jungle|🌴','Moonlit Mysteries|slot_moon|🌙','Vault of Fortune|slot_vault|💰','Golden Classic Reels|slots|🎰']],
['🎡 ألعاب الطاولة',['Golden Roulette|roulette|🎡','Royal Blackjack|blackjack|🃏','Royal Poker|poker|♠️','Golden Baccarat|baccarat|🎴']],
['💎 ألعاب سريعة',['Lucky Dice|dice|🎲','Wheel of Fortune|wheel|🎡','Coin Flip Duel|coinflip|🪙','Golden Keno|keno|🎯']]
];
// Roulette supports red/black/green and even/odd; all round settlement stays server-side.
// Only expose games that have an implemented round handler. Table games use
// server-calculated demo rounds; advanced variants are deliberately not advertised.
row.replaceChildren();row.classList.add('casino-categories');
cats.forEach(([title,items])=>{const sec=document.createElement('section');sec.className='game-category';const h=document.createElement('h3');h.textContent=title;const grid=document.createElement('div');grid.className='category-games';items.forEach(s=>{const [name,key,art]=s.split('|');const b=document.createElement('button');b.type='button';b.dataset.game=key;b.dataset.art=art;const img=document.createElement('img');img.className='gc-game-art';img.src='./assets/games/'+(key==='slot_lion'?'slot_lion.jpg':key+'.svg')+'?v=golden-art-v10-20261207';img.alt='';img.loading='lazy';img.decoding='async';img.fetchPriority='low';const play=document.createElement('span');play.className='gc-play';play.textContent='العب الآن';const title=document.createElement('span');title.className='gc-game-name';title.textContent=name;const meta=document.createElement('span');meta.className='gc-game-meta';meta.textContent='FREE PLAY · GC';b.append(img,play,title,meta);grid.append(b);});sec.append(h,grid);row.append(sec);});
let stage=document.getElementById('gcGameStage');if(!stage){stage=document.createElement('section');stage.id='gcGameStage';stage.hidden=true;stage.innerHTML='<div id="gcGameTop"><strong>✦ GOLDEN CASINO</strong><button id="gcExit">✕ خروج إلى الألعاب</button></div><div id="gcGameBody"></div>';document.body.append(stage);}
const body=stage.querySelector('#gcGameBody'),rnd=n=>Math.floor(Math.random()*n),pick=a=>a[rnd(a.length)];
const fmtGC=value=>{const n=Number(value);return (Number.isFinite(n)?n:0).toLocaleString('en-US',{minimumFractionDigits:3,maximumFractionDigits:3});};

function slotSymbolMarkup(key,theme){
 const icons=slotThemes[theme]||slotThemes.slots;
 const glyph=key==='scatter'?'<i class="gc-scatter-orb"><b>SCATTER</b><em>✦</em></i>':key==='wild'?'W':(icons[key]||icons.diamond);
 const palettes={slot_lion:['#ffe6a0','#b66a16','#35150a'],slot_candy:['#ffd4f1','#e54b9d','#51143e'],slot_olympus:['#e4f5ff','#58a5ee','#152b5a'],slot_fishing:['#c9fbff','#27a9c4','#07364b'],slot_star:['#f6e6ff','#9875df','#25164f'],slot_dogs:['#fff0c9','#d69a45','#4a260e'],slot_book:['#fff0bd','#c69b42','#3d260e'],slot_fruits:['#fff0a1','#e94c3d','#4d1017'],slot_lady:['#ffe1f5','#ce78b6','#46143d'],slot_dragon:['#ffe4a1','#df4928','#4b0d12'],slot_jungle:['#e2ffc9','#62b76a','#103b26'],slot_moon:['#e1eaff','#718edb','#18234b'],slot_vault:['#fff2b5','#d4a52d','#4b310b'],slots:['#fff3b5','#d9a83c','#39240b']};
 const c=palettes[theme]||palettes.slots;
 return '<span class="gc-themed-symbol" data-symbol="'+key+'" style="--sym-hi:'+c[0]+';--sym-mid:'+c[1]+';--sym-low:'+c[2]+'" aria-label="'+key+'">'+glyph+'</span>';
}

async function gcScatterSuspense(machine,grid,revealedCol,state,waitFn){
 if(state.shown)return;
 let visible=0,hidden=0;
 for(let r=0;r<3;r++)for(let c=0;c<5;c++)if(grid[r][c]==='scatter'){if(c<=revealedCol)visible++;else hidden++;}
 if(visible>=2&&hidden>0){
  state.shown=true;
  const tease=document.createElement('div');tease.className='gc-scatter-tease';tease.innerHTML='<span>✦ ✦</span><small>لحظة التشويق...</small>';
  machine.append(tease);machine.classList.add('gc-scatter-tension');
  await waitFn(1450);
  tease.remove();machine.classList.remove('gc-scatter-tension');
 }
}

function showPurchaseScatterReveal(machine,scatterCount,spinCount){
 if(!machine)return null;
 machine.querySelectorAll('.gc-purchase-scatter-reveal').forEach(node=>node.remove());
 const layer=document.createElement('div');
 layer.className='gc-purchase-scatter-reveal';
 layer.style.cssText='position:absolute;z-index:18;inset:8% 4%;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:15px;padding:14px 8px;border:3px double #ffe69a;border-radius:16px;background:radial-gradient(ellipse at 50% 35%,#8c3d0c,#260905 72%);box-shadow:0 0 30px #ffc83f;pointer-events:none;animation:gcWinPop .5s ease-out';
 const title=document.createElement('strong');
 title.textContent='SCATTER BONUS';
 title.style.cssText='color:#fff0a3;font:1000 clamp(20px,5vw,30px) Georgia,serif;text-shadow:0 0 14px #ffb72b;letter-spacing:2px';
 const balls=document.createElement('div');
 balls.style.cssText='display:flex;align-items:center;justify-content:center;gap:clamp(8px,3vw,18px);flex-wrap:wrap';
 for(let i=0;i<scatterCount;i++){
  const ball=document.createElement('span');
  ball.textContent='SCATTER';
  ball.style.cssText='display:grid;place-items:center;width:clamp(54px,15vw,82px);height:clamp(54px,15vw,82px);border:3px solid #fff0a8;border-radius:50%;background:radial-gradient(circle at 32% 22%,#fffbd0 0 7%,#ffe45c 18%,#e58b12 52%,#702806 100%);box-shadow:inset 0 0 12px #fff9,0 0 20px #ffbf32;color:#fff9c9;font-size:clamp(8px,2vw,11px);font-weight:1000;text-shadow:0 2px 5px #713000;animation:gcScatterPulse .8s ease-in-out infinite alternate';
  balls.append(ball);
 }
 const award=document.createElement('strong');
 award.textContent=scatterCount+' SCATTER  →  '+spinCount+' جولات مجانية';
 award.style.cssText='color:#fff2b2;font-size:clamp(15px,4vw,22px);font-weight:1000;text-align:center;text-shadow:0 0 12px #ffbd38;opacity:0;transition:opacity .5s ease';
 setTimeout(()=>{award.style.opacity='1';},1800);
 layer.append(title,balls,award);
 machine.append(layer);
 setTimeout(()=>layer.remove(),5500);
 return layer;
}

function celebrateSlot(machine,payout,betAmount){
 const old=machine.querySelector('.gc-win-celebration');if(old)old.remove();
 const layer=document.createElement('div');layer.className='gc-win-celebration';layer.setAttribute('aria-label','ربح مؤكد: '+Number(payout).toLocaleString('en-US')+' GC');
 const banner=document.createElement('div');banner.className='gc-win-banner';
 const title=document.createElement('strong');const amount=document.createElement('span');
 const ratio=Number(betAmount)>0?Number(payout)/Number(betAmount):0;
 title.textContent=ratio>=50?'SENSATIONAL':ratio>=20?'BIG WIN':ratio>=3?'SENSATIONAL':'WIN';
 amount.textContent=fmtGC(Number(payout))+' GC';
 const caption=document.createElement('small');caption.textContent=ratio>=50||ratio>=3?'ربح استثنائي!':ratio>=20?'فوز كبير!':'الربح الجملي لهذه الجولة';
 caption.style.cssText='display:block;margin-top:8px;color:#ffe8a7;font-size:12px;font-weight:800';
 banner.append(title,amount,caption);layer.append(banner);
 machine.append(layer);setTimeout(()=>layer.remove(),4100);return layer;
}
function open(name,key){
 stage.hidden=false;document.body.classList.add('gc-playing');body.replaceChildren();
 const isSlot=key.startsWith('slot_')||key==='slots';
 const type=isSlot?'slots':key;
 const h=document.createElement('h2');h.textContent=name;
 const p=document.createElement('p');p.className='sub';p.textContent='جولة بعملة GC الافتراضية. النتيجة والمضاعف والرصيد تصدر من الخادم، ولا تعتمد على حركة بصرية منفصلة.';
 const box=document.createElement('div');box.className='panel';body.append(h,p,box);
 let big;let slotIcons=slotThemes.slots;
 if(isSlot){
  slotIcons=slotThemes[key]||slotThemes.slots;
  const machine=document.createElement('div');machine.className='gc-slot-machine';machine.dataset.skin=key;
  const top=document.createElement('div');top.className='gc-slot-topline';top.innerHTML='<span>GOLDEN JACKPOT</span><span>★ ★ ★</span>';const bonusHud=document.createElement('span');bonusHud.className='gc-slot-bonus-hud';bonusHud.hidden=true;bonusHud.textContent='الجولات المتبقية: 0';bonusHud.style.cssText='order:-1;flex:0 0 100%;width:fit-content;max-width:100%;margin:0 auto 6px;padding:8px 14px;border:2px solid #ffe18a;border-radius:12px;background:linear-gradient(180deg,#7c1b0d,#260806);color:#fff0a0;font-size:clamp(13px,3.2vw,17px);font-weight:1000;letter-spacing:0;white-space:nowrap;box-shadow:0 0 16px #f5b83277;text-align:center';top.prepend(bonusHud);
  const reels=document.createElement('div');reels.className='gc-slot-reels gc-slot-grid';
  const symbolSet=['cherry','lemon','bell','grape','seven','diamond','crown','dragon'];
  for(let r=0;r<3;r++){for(let col=0;col<5;col++){const reel=document.createElement('div');reel.className='gc-slot-reel';reel.dataset.row=String(r);reel.dataset.col=String(col);const glyph=document.createElement('span');glyph.className='gc-slot-symbol gc-slot-emoji';glyph.innerHTML=slotSymbolMarkup(symbolSet[(r*3+col)%symbolSet.length],key);reel.append(glyph);reels.append(reel);}}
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
 }else{
  big=document.createElement('div');big.className='big gc-game-'+type;
  const scenes={
   roulette:'<div class="gc-scene gc-scene-roulette"><div class="gc-wheel-rim"><div class="gc-wheel-disc"><span>0</span><span>32</span><span>15</span><span>19</span><span>4</span><span>21</span><span>2</span><span>25</span><span>17</span><span>34</span><span>6</span><span>27</span></div><div class="gc-wheel-hub">GC</div></div><div class="gc-scene-caption">EUROPEAN ROULETTE <small>37 POCKETS · SINGLE ZERO</small></div></div>',
   blackjack:'<div class="gc-scene gc-scene-felt"><div class="gc-scene-caption">ROYAL BLACKJACK <small>DEALER · PLAYER</small></div><div class="gc-card-row"><i class="gc-playing-card gc-card-back">✦</i><i class="gc-playing-card gc-card-back">✦</i><i class="gc-playing-card gc-card-front">A<span>♠</span></i></div><div class="gc-table-labels"><span>DEALER</span><span>PLAYER</span></div></div>',
   poker:'<div class="gc-scene gc-scene-felt"><div class="gc-scene-caption">ROYAL POKER <small>HIGH CARD SHOWDOWN</small></div><div class="gc-card-row"><i class="gc-playing-card gc-card-front">A<span>♠</span></i><i class="gc-playing-card gc-card-front red">K<span>♥</span></i><i class="gc-playing-card gc-card-back">✦</i></div><div class="gc-table-labels"><span>PLAYER HAND</span><span>DEALER HAND</span></div></div>',
   baccarat:'<div class="gc-scene gc-scene-felt"><div class="gc-scene-caption">GOLDEN BACCARAT <small>BANKER · PLAYER · TIE</small></div><div class="gc-card-row"><i class="gc-playing-card gc-card-back">✦</i><i class="gc-playing-card gc-card-back">✦</i><i class="gc-playing-card gc-card-back">✦</i></div><div class="gc-table-labels"><span>PLAYER</span><span>BANKER</span></div></div>',
   dice:'<div class="gc-scene gc-scene-dice"><div class="gc-dice-cube">⚄</div><div class="gc-scene-caption">LUCKY DICE <small>HIGH · LOW</small></div></div>',
   coinflip:'<div class="gc-scene gc-scene-coin"><div class="gc-gold-coin">GC</div><div class="gc-scene-caption">COIN FLIP DUEL <small>HEADS · TAILS</small></div></div>',
   wheel:'<div class="gc-scene gc-scene-wheel"><div class="gc-prize-wheel">✦<span>GOLDEN</span>✦</div><div class="gc-scene-caption">WHEEL OF FORTUNE <small>SPIN TO PLAY</small></div></div>',
   keno:'<div class="gc-scene gc-scene-keno"><div class="gc-keno-balls"><i>07</i><i>12</i><i>23</i><i>31</i><i>44</i></div><div class="gc-scene-caption">GOLDEN KENO <small>PICK YOUR LUCKY NUMBER</small></div></div>'
  };
  big.innerHTML=scenes[type]||'<div class="gc-scene-caption">GOLDEN CASINO</div>';box.append(big);
}
 const syncGameBalance=value=>{const n=Number(value);if(!Number.isFinite(n))return;const shown=n.toLocaleString('en-US',{minimumFractionDigits:3,maximumFractionDigits:3})+' GC';const source=document.getElementById('myPoints');if(source)source.textContent=shown;const dockValue=document.getElementById('gcDockBalanceValue');if(dockValue)dockValue.textContent=shown;};
 const round=document.createElement('div');round.className='gc-round-panel';
 const betLabel=document.createElement('label');betLabel.textContent='قيمة الرهان';
 const minBet=isSlot?0.2:1,betStep=isSlot?0.2:1;const bet=document.createElement('input');bet.type='number';bet.min=String(minBet);bet.max='1000000';bet.step=String(betStep);bet.value=minBet.toFixed(3);bet.setAttribute('aria-label','قيمة الرهان بـ GC');
 const choice=document.createElement('select');choice.setAttribute('aria-label','اختيار الجولة');
 const choices=type==='roulette'?[['red','أحمر'],['black','أسود'],['green','أخضر'],['even','زوجي'],['odd','فردي']]:type==='baccarat'?[['player','اللاعب'],['banker','الموزّع'],['tie','تعادل']]:type==='poker'?[['player','يد اللاعب'],['dealer','يد الموزّع'],['tie','تعادل']]:type==='dice'?[['high','مرتفع 4–6'],['low','منخفض 1–3']]:type==='coinflip'?[['heads','وجه'],['tails','ظهر']]:type==='keno'?Array.from({length:10},(_,i)=>[String(i+1),'الرقم '+(i+1)]):[];
 choices.forEach(([value,label])=>{const option=document.createElement('option');option.value=value;option.textContent=label;choice.append(option);});
 choice.hidden=!choices.length;
 const stepper=document.createElement('div');stepper.className='gc-bet-stepper';const down=document.createElement('button');down.type='button';down.textContent='−';down.setAttribute('aria-label','تقليل الرهان');const up=document.createElement('button');up.type='button';up.textContent='+';up.setAttribute('aria-label','زيادة الرهان');down.addEventListener('click',()=>{bet.value=(Math.max(minBet,Math.round((Number(bet.value||minBet)-betStep)*1000)/1000)).toFixed(3);});up.addEventListener('click',()=>{bet.value=(Math.min(1000000,Math.round((Number(bet.value||minBet)+betStep)*1000)/1000)).toFixed(3);});stepper.append(down,bet,up);const play=document.createElement('button');play.id='gcPlayRound';play.type='button';play.textContent='✦  SPIN  ✦';
 const result=document.createElement('div');result.className='gc-round-result';result.setAttribute('aria-live','polite');
 round.append(betLabel,stepper,choice,play,result);
 let remainingSpins=0,bonusBusy=false,bonusBet=null,bonusStateLoaded=false,bonusAwaitingStart=false;
 let playBonusSequence=async()=>{};
 let showBonusCounter=()=>{};
 box.append(round);

 if(isSlot){
  const bonus=document.createElement('div');bonus.className='gc-bonus-panel';
  bonus.innerHTML='<div class="gc-bonus-heading">✦ GOLDEN BONUS ✦</div><div class="gc-bonus-copy">رموز SCATTER و WILD · 10 جولات مجانية · الحد الأدنى لرصيد الشراء 20 GC</div><div class="gc-bonus-spin-counter" aria-live="polite" style="display:none;margin:9px auto;padding:7px 12px;max-width:290px;border:1px solid #e8bd55;border-radius:9px;background:#171006;color:#ffe9a6;font-size:14px;font-weight:900;text-align:center">＋0 جولات مضافة · المتبقي 0</div><div class="gc-bonus-win" aria-live="polite" style="display:none">ربح البونيس: 0 GC</div><div class="gc-bonus-actions"><button type="button" class="gc-bonus-buy">🎁 شراء 10 جولات بونيس</button><button type="button" class="gc-bonus-start" hidden>🌟 ابدأ الجولات المجانية</button></div><div class="gc-bonus-status" aria-live="polite">اجمع 3 كرات SCATTER أو اشترِ البونيس</div><div class="gc-bonus-progress"><span></span></div>';
  round.append(bonus);
  const buyBonus=bonus.querySelector('.gc-bonus-buy'),startBonus=bonus.querySelector('.gc-bonus-start'),bonusStatus=bonus.querySelector('.gc-bonus-status'),bonusWin=bonus.querySelector('.gc-bonus-win'),bonusCounter=bonus.querySelector('.gc-bonus-spin-counter'),progress=bonus.querySelector('.gc-bonus-progress span');
  showBonusCounter=(added,left)=>{bonusCounter.style.display='block';bonusCounter.textContent='＋'+added+' جولات مضافة · المتبقي '+left+' جولة';const hud=box.querySelector('.gc-slot-bonus-hud');if(hud){hud.hidden=left<=0;hud.textContent='الجولات المتبقية: '+left;}};
  bonusWin.style.cssText='margin:12px auto;padding:14px 10px;border:2px solid #e8bd55;border-radius:12px;background:linear-gradient(120deg,#241504,#5a3510,#241504);color:#ffe9a6;font-size:clamp(22px,5vw,34px);font-weight:1000;text-shadow:0 0 12px #ffbd38;box-shadow:inset 0 0 14px #0008;';
  const wait=ms=>new Promise(resolve=>setTimeout(resolve,ms));
  const loadBonusStatus=async()=>{
   if(bonusStateLoaded)return;
   if(!window.client)throw new Error('خدمة الحساب غير متاحة.');
   const {data,error}=await window.client.rpc('slot_bonus_status');
   if(error)throw error;
   if(!data||typeof data.balance!=='number')throw new Error('تعذّر قراءة حالة البونيس.');
   bonusStateLoaded=true;
   remainingSpins=Math.max(0,Number(data.free_spins)||0);
   bonusBet=remainingSpins>0?(Number(data.spin_bet)||minBet):null;
   if(remainingSpins>0){
    showBonusCounter(0,remainingSpins);
    bonusStatus.textContent='لديك '+remainingSpins+' جولات بونيس محفوظة · رهانها '+fmtGC(bonusBet)+' GC · اضغط للمواصلة دون شراء جديد.';
    buyBonus.textContent='▶ مواصلة البونيس';
    startBonus.hidden=false;
    startBonus.textContent='🌟 مواصلة '+remainingSpins+' جولات';
   }
  };
  loadBonusStatus().catch(err=>{bonusStatus.textContent='تعذّرت قراءة حالة البونيس: '+String(err.message||'');});
  const drawBonusLines=(machine,cells,winning,lineRows)=>{
   machine.querySelectorAll('.gc-bonus-lines').forEach(node=>node.remove());
   if(!winning.length)return;
   const rect=machine.getBoundingClientRect(),svg=document.createElementNS('http://www.w3.org/2000/svg','svg');
   svg.setAttribute('class','gc-bonus-lines');svg.setAttribute('viewBox','0 0 '+machine.clientWidth+' '+machine.clientHeight);
   svg.setAttribute('preserveAspectRatio','none');
   winning.forEach(n=>{
    const points=[];
    for(let col=0;col<5;col++){
     const row=lineRows[n-1]?.[col],cell=cells.find(x=>Number(x.dataset.col)===col&&Number(x.dataset.row)===row);
     if(!cell)continue;
     const r=cell.getBoundingClientRect();points.push((r.left-rect.left+r.width/2)+','+(r.top-rect.top+r.height/2));
    }
    if(points.length===5){const path=document.createElementNS('http://www.w3.org/2000/svg','polyline');path.setAttribute('points',points.join(' '));path.setAttribute('fill','none');path.setAttribute('stroke','#fff18b');path.setAttribute('stroke-width','4');path.setAttribute('stroke-linecap','round');path.setAttribute('stroke-linejoin','round');path.setAttribute('filter','drop-shadow(0 0 5px #ffb300)');svg.append(path);}
   });
   machine.append(svg);setTimeout(()=>svg.remove(),1800);
  };
  playBonusSequence=async()=>{
   if(bonusBusy)return;
   bonus.querySelector('.gc-bonus-final')?.remove();
   bonusBusy=true;bonusAwaitingStart=false;buyBonus.disabled=true;startBonus.disabled=true;progress.style.width='0%';
   const balance=document.getElementById('balance')||document.getElementById('myPoints');
   const machine=box.querySelector('.gc-slot-machine');
   let spinNumber=0,lastData=null,previousRemaining=remainingSpins;
   try{
    while(spinNumber<200){
     const {data,error}=await window.client.rpc('slot_bonus_action',{p_action:'spin',p_bet:Number(bonusBet||bet.value)||minBet});
     if(error)throw error;
     if(!data||typeof data.balance!=='number'||!Array.isArray(data.grid))throw new Error('نتيجة البونيس غير مكتملة');
     lastData=data;spinNumber++;
     if(balance)syncGameBalance(data.balance);
     const valid=new Set(['cherry','lemon','bell','grape','seven','diamond','crown','dragon','scatter','wild']);
     const grid=data.grid.length===3&&data.grid.every(row=>Array.isArray(row)&&row.length===5&&row.every(x=>valid.has(x)))?data.grid:null;
     if(!grid)throw new Error('شبكة البونيس غير صالحة');
     if(machine){
      machine.classList.add('gc-bonus-active','gc-spinning');
      const cells=[...machine.querySelectorAll('.gc-slot-reel')];
      const lineRows=[[0,0,0,0,0],[1,1,1,1,1],[2,2,2,2,2],[0,1,2,1,0],[2,1,0,1,2],[0,0,1,2,2],[2,2,1,0,0],[1,0,0,0,1],[1,2,2,2,1],[0,1,1,1,0]];
      const winning=Array.isArray(data.winning_lines)?data.winning_lines.map(Number):[];
      const suspenseState={shown:false};
      for(let col=0;col<5;col++){
       const priorScatterCount=grid.reduce((sum,line)=>sum+line.slice(0,col).filter(x=>x==='scatter').length,0);
       const thirdScatterColumn=priorScatterCount>=2&&grid.some(line=>line[col]==='scatter');
       const stopDuration=thirdScatterColumn?1900:820+col*150;
       const column=cells.filter(cell=>Number(cell.dataset.col)===col);
       const motions=[];
       column.forEach(cell=>{
        const row=Number(cell.dataset.row),symbol=grid[row][col],face=cell.querySelector('span');
        face.innerHTML=slotSymbolMarkup(symbol,key);
        cell.classList.toggle('gc-cell-win',winning.some(n=>lineRows[n-1]?.[col]===row));
        cell.classList.toggle('gc-bonus-scatter-cell',symbol==='scatter');
        cell.classList.toggle('gc-bonus-wild-cell',symbol==='wild');
        cell.classList.remove('gc-reel-stopped');
        cell.classList.add('gc-reel-stopping');
        if(typeof cell.animate==='function'){
         const motion=cell.animate([{transform:'translateY(-150%) scaleY(.85)',filter:'blur(5px)',opacity:.35},{transform:'translateY(7%) scaleY(1.04)',filter:'blur(1px)',opacity:1,offset:.78},{transform:'translateY(0) scaleY(1)',filter:'blur(0)',opacity:1}],{duration:stopDuration,delay:col*180,easing:'cubic-bezier(.12,.72,.18,1)',fill:'both'});
         motions.push(new Promise(resolve=>{motion.onfinish=resolve;motion.oncancel=resolve;}));
        }
       });
       if(motions.length)await Promise.all(motions);else await wait(stopDuration+col*180);
       column.forEach(cell=>{cell.classList.remove('gc-reel-stopping');cell.classList.add('gc-reel-stopped');});
       await gcScatterSuspense(machine,grid,col,suspenseState,wait);
      }
      machine.classList.remove('gc-spinning');
      drawBonusLines(machine,cells,winning,lineRows);
     }
     const left=Number(data.free_spins)||0,total=Number(data.bonus_total)||0,payout=Number(data.payout)||0;
     const added=Math.max(0,left-Math.max(0,previousRemaining-1));
     remainingSpins=left;previousRemaining=left;showBonusCounter(added,left);
     if(added>0&&machine){const extra=document.createElement('div');extra.className='gc-scatter-award';extra.textContent='🌟 +'+added+' جولات إضافية! 🌟';machine.append(extra);await wait(1900);extra.remove();}
     progress.style.width=(Math.min(100,spinNumber/(spinNumber+left)*100))+'%';
     bonusStatus.textContent=(payout>0?'💰 ربح الجولة: +'+fmtGC(payout)+' GC':'ربح الجولة: 0 GC')+' · مجموع البونيس: '+fmtGC(total)+' GC · المتبقي: '+left+(added>0?' · 🌟 +'+added+' جولات إضافية':'');
     bonusWin.textContent='ربح هذه الجولة: +'+fmtGC(payout)+' GC  |  إجمالي ربح البونيس: '+fmtGC(total)+' GC';const bonusOutcome=machine?.querySelector('.gc-slot-outcome');if(bonusOutcome)bonusOutcome.textContent='GAINS '+fmtGC(payout)+' GC  ·  TOTAL '+fmtGC(total)+' GC';
     let resultHold=250;
     if(payout>0&&machine){
      machine.classList.add('gc-win');
      const winLayer=celebrateSlot(machine,payout,bonusBet||bet.value);
      resultHold=4100;
      if(winLayer)await wait(resultHold);
     }
     document.dispatchEvent(new CustomEvent('gc:round-complete'));
     if(resultHold===250)await wait(resultHold);
     if(machine)machine.classList.remove('gc-win');
     if(left<=0)break;
    }
    bonusStatus.textContent=(Number(lastData?.free_spins||0)>0?'⏸️ توقّف التشغيل التلقائي عند حد الأمان · متبقّي ':'🏆 انتهى البونيس · مجموع الأرباح: ')+(Number(lastData?.free_spins||0)>0?Number(lastData.free_spins)+' جولات · مجموع الأرباح: ':'')+Number(lastData?.bonus_total||0).toLocaleString('en-US')+' GC · الرصيد: '+(balance?balance.textContent:'')+' GC';
    if(Number(lastData?.free_spins||0)>0){
     remainingSpins=Number(lastData.free_spins);
     startBonus.hidden=false;startBonus.textContent='🌟 مواصلة '+remainingSpins+' جولات بونيس متبقية';
     buyBonus.textContent='▶ مواصلة البونيس';
    }else{
     remainingSpins=0;bonusBet=null;
     startBonus.hidden=true;
     buyBonus.textContent='🎁 شراء 10 جولات بونيس';
    }
    if(Number(lastData?.free_spins||0)<=0){
     const finalTotal=Number(lastData?.bonus_total||0);
     bonusStatus.textContent='🏆 اكتملت جولات البونيس';
     const finalPanel=document.createElement('div');finalPanel.className='gc-bonus-final';finalPanel.innerHTML='<div class="gc-bonus-final-kicker">GOLDEN BONUS COMPLETE</div><div class="gc-bonus-final-title">مبروك! انتهت جولات البونيس</div><strong>'+fmtGC(finalTotal)+' GC</strong><small>إجمالي الأرباح المحققة في هذه الجولة</small><button type="button" class="gc-bonus-continue">متابعة</button>';finalPanel.querySelector('.gc-bonus-continue').addEventListener('click',()=>{finalPanel.remove();bonusStatus.textContent='يمكنك مواصلة اللعب أو شراء بونيس جديد.';bonusWin.style.display='none';});
     (machine||bonus).append(finalPanel);
    }
   }catch(err){bonusStatus.textContent='توقفت جولات البونيس: '+String(err.message||'خطأ غير معروف');}
   finally{bonusBusy=false;buyBonus.disabled=false;startBonus.disabled=false;machine?.classList.remove('gc-spinning','gc-bonus-active');}
  };
  buyBonus.addEventListener('click',async()=>{
   try{await loadBonusStatus();}catch(err){bonusStatus.textContent=String(err.message||'تعذّرت قراءة البونيس');return;}
   if(remainingSpins>0){await playBonusSequence();return;}
   const amount=Number(bet.value);
   if(!Number.isFinite(amount)||amount<0.2||amount>1000000||Math.round(amount*1000)!==amount*1000){bonusStatus.textContent='أقل رهان للبونيس 0.200 GC.';return;}
   const walletText=String(document.getElementById('myPoints')?.textContent||'0').replace(/,/g,'').replace(/[^0-9.-]/g,'');
   const walletBalance=Number(walletText);
   const purchaseCost=amount*100;if(!Number.isFinite(walletBalance)||walletBalance<purchaseCost){bonusStatus.textContent='يلزم رصيد لا يقل عن '+fmtGC(purchaseCost)+' GC لشراء البونيس بهذا الرهان.';return;}
   if(!window.client){bonusStatus.textContent='خدمة الحساب غير متاحة.';return;}
   if(!window.confirm('تأكيد شراء البونيس مقابل '+fmtGC(purchaseCost)+' GC؟ ستظهر كرات SCATTER وعدد الجولات، ولن يبدأ اللعب إلا بعد تأكيدك مرة أخرى.'))return;
   buyBonus.disabled=true;bonusStatus.textContent='جارٍ شراء البونيس...';
   try{
    const {data,error}=await window.client.rpc('slot_bonus_action',{p_action:'purchase',p_bet:amount});
    if(error)throw error;
    if(!data||typeof data.balance!=='number')throw new Error('تعذّر تأكيد الشراء');
    remainingSpins=Math.max(0,Number(data.free_spins)||10);
    const purchasedScatters=Math.max(3,Math.min(4,Number(data.scatter_count)||3));
    bonusBet=Number(data.spin_bet)||amount;
    bonusStateLoaded=true;
    const balance=document.getElementById('balance')||document.getElementById('myPoints');
    if(balance)syncGameBalance(data.balance);
    bonusAwaitingStart=true;
    bonusWin.style.display='none';
    startBonus.hidden=true;
    buyBonus.disabled=true;
    bonusStatus.textContent='تم الشراء. شاهد كرات SCATTER؛ سيظهر عدد الجولات بعد اكتمال الكشف.';
    showPurchaseScatterReveal(box.querySelector('.gc-slot-machine'),purchasedScatters,remainingSpins);
    await wait(2050);
    showBonusCounter(0,remainingSpins);
    bonusWin.style.display='block';
    bonusWin.textContent='🎁 '+purchasedScatters+' SCATTER · '+remainingSpins+' جولات مجانية';
    startBonus.hidden=false;
    startBonus.disabled=false;
    startBonus.textContent='تأكيد وابدأ '+remainingSpins+' جولات';
    bonusStatus.textContent='ربحت '+remainingSpins+' جولات مجانية. اضغط «تأكيد» لبدء البونيس.';
   }catch(err){const msg=String(err.message||'تعذّر شراء البونيس');if(msg.includes('Use your current bonus spins first')){bonusStateLoaded=false;await loadBonusStatus();bonusStatus.textContent='وجدنا جولات بونيس متبقية؛ جارٍ استكمالها دون خصم رصيد جديد...';await playBonusSequence();return;}bonusStatus.textContent=msg.includes('Insufficient points')?'رصيدك لا يكفي لشراء البونيس بالسعر المعروض.':msg;}
   finally{if(!bonusAwaitingStart)buyBonus.disabled=false;}
  });
  startBonus.addEventListener('click',()=>{if(remainingSpins>0){bonusAwaitingStart=false;box.querySelector('.gc-purchase-scatter-reveal')?.remove();playBonusSequence();}});
 }

 if(isSlot){
  const dock=document.createElement('div');dock.className='gc-control-dock';
  dock.innerHTML='<div class="gc-dock-wallet"><span id="gcDockWalletLabel">رصيدك</span><strong id="gcDockBalanceValue">— GC</strong></div><div class="gc-dock-center"><button type="button" class="gc-dock-spin" aria-label="دور">⟳<small>SPIN</small></button></div><div class="gc-dock-row"><button type="button" class="gc-dock-btn gc-info" aria-label="معلومات">ℹ<small>معلومات</small></button><button type="button" class="gc-dock-btn gc-auto" aria-label="لعب تلقائي">⟳<small>تلقائي</small></button><button type="button" class="gc-dock-btn gc-turbo" aria-label="توربو">»»<small>توربو</small></button><button type="button" class="gc-dock-btn gc-coins" aria-label="قيمة الرهان">▤<small>الرهان</small></button><button type="button" class="gc-dock-btn gc-menu" aria-label="القائمة">☰<small>القائمة</small></button></div>';
  st.textContent+=`
#gcGameBody .gc-control-dock{position:relative!important;z-index:30!important;isolation:isolate!important;overflow:visible!important}
#gcGameBody .gc-dock-center{position:relative!important;z-index:2!important;isolation:isolate!important}
#gcGameBody .gc-dock-center:before{z-index:0!important;pointer-events:none!important}
#gcGameBody .gc-dock-bet{position:relative!important;z-index:10!important;isolation:isolate!important;pointer-events:auto!important}
#gcGameBody .gc-dock-bet .gc-bet-stepper{position:relative!important;z-index:11!important;pointer-events:auto!important}
#gcGameBody .gc-dock-bet .gc-bet-stepper button{position:relative!important;z-index:12!important;pointer-events:auto!important;touch-action:manipulation!important}
#gcGameBody .gc-dock-bet .gc-bet-stepper input{position:relative!important;z-index:12!important;pointer-events:auto!important}
`;
st.textContent+=`
#gcGameBody .gc-dock-center:before{pointer-events:none!important}
#gcGameBody .gc-dock-bet{position:relative!important;z-index:4!important;pointer-events:auto!important}
#gcGameBody .gc-dock-bet button,#gcGameBody .gc-dock-bet input{position:relative!important;z-index:5!important;pointer-events:auto!important;touch-action:manipulation}
#gcGameBody .gc-dock-wallet{position:relative;z-index:3;display:flex;align-items:center;justify-content:space-between;gap:8px;width:100%;padding:8px 12px;border:1px solid #9b7a3e;border-radius:12px;background:linear-gradient(110deg,#33230e,#111318 65%,#252a32);color:#ffe7a4;box-shadow:inset 0 1px #fff3,0 3px 10px #0008;font-size:12px}
#gcGameBody .gc-dock-wallet strong{color:#fff3ca;font-size:17px;letter-spacing:.3px;font-variant-numeric:tabular-nums}
#gcGameBody .gc-dock-bet{position:relative!important;z-index:4!important}
@media(max-width:480px){#gcGameBody .gc-dock-wallet{padding:7px 10px;font-size:11px}#gcGameBody .gc-dock-wallet strong{font-size:15px}}
`;
st.textContent+=`
#gcGameBody .gc-dock-center{display:flex!important;flex-direction:row!important;gap:12px!important;justify-content:center!important;align-items:center!important;min-height:116px!important}
#gcGameBody .gc-dock-bet{display:flex;flex-direction:column;gap:5px;align-items:center;justify-content:center;min-width:0;width:min(48%,230px)}
#gcGameBody .gc-dock-bet label{display:block;color:#ffe4a0;font-size:11px;font-weight:900;text-align:center}
#gcGameBody .gc-dock-bet .gc-bet-stepper{display:flex;align-items:center;gap:4px;width:100%}
#gcGameBody .gc-dock-bet .gc-bet-stepper button{flex:0 0 36px;width:36px;min-width:36px;min-height:43px;padding:0;border:2px solid #f3d17c;border-radius:9px;background:linear-gradient(180deg,#fff0a5,#d69b2f 48%,#75400c);color:#281505;font-size:23px;font-weight:1000}
#gcGameBody .gc-dock-bet .gc-bet-stepper input{width:100%;min-width:0;min-height:43px;padding:4px;border:2px solid #b98935;border-radius:9px;background:linear-gradient(#2a1a0c,#100b08);color:#fff0bf;text-align:center;font-size:18px;font-weight:1000}
@media(max-width:480px){#gcGameBody .gc-dock-center{gap:8px!important;min-height:105px!important}#gcGameBody .gc-dock-bet{width:min(50%,190px)}#gcGameBody .gc-dock-bet .gc-bet-stepper button{flex-basis:31px;width:31px;min-width:31px;min-height:39px}#gcGameBody .gc-dock-bet .gc-bet-stepper input{min-height:39px;font-size:16px}}
`;
const slotBoard=box.querySelector('.gc-slot-machine');if(slotBoard)slotBoard.after(dock);else round.append(dock);const dockCenter=dock.querySelector('.gc-dock-center');const walletSource=document.getElementById('myPoints');const walletLabel=document.getElementById('walletLabel');dock.querySelector('#gcDockWalletLabel').textContent=walletLabel?.textContent||'رصيدك';if(walletSource)dock.querySelector('#gcDockBalanceValue').textContent=walletSource.textContent;const dockBet=document.createElement('div');dockBet.className='gc-dock-bet';dockBet.append(betLabel,stepper);dockCenter.append(dockBet);
  const liveStepper=dockBet.querySelector('.gc-bet-stepper');
  if(liveStepper){
   const oldButtons=[...liveStepper.querySelectorAll('button')];
   const minus=document.createElement('button');minus.type='button';minus.textContent='−';minus.setAttribute('aria-label','تقليل الرهان');
   const plus=document.createElement('button');plus.type='button';plus.textContent='+';plus.setAttribute('aria-label','زيادة الرهان');
   if(oldButtons[0])oldButtons[0].replaceWith(minus);
   if(oldButtons[1])oldButtons[1].replaceWith(plus);
   const adjustBet=delta=>{const current=Number(bet.value)||minBet;const next=Math.max(minBet,Math.min(1000000,Math.round((current*1000+delta*betStep*1000))/1000));bet.value=next.toFixed(3);bet.dispatchEvent(new Event('input',{bubbles:true}));bet.dispatchEvent(new Event('change',{bubbles:true}));};
   minus.addEventListener('click',e=>{e.preventDefault();e.stopPropagation();adjustBet(-1);});
   plus.addEventListener('click',e=>{e.preventDefault();e.stopPropagation();adjustBet(1);});
   for(const b of [minus,plus]){b.style.position='relative';b.style.zIndex='20';b.style.pointerEvents='auto';b.style.touchAction='manipulation';}
  }
  const bonusPanel=round.querySelector('.gc-bonus-panel');if(bonusPanel){
   const heading=bonusPanel.querySelector('.gc-bonus-heading'),copy=bonusPanel.querySelector('.gc-bonus-copy'),counter=bonusPanel.querySelector('.gc-bonus-spin-counter'),win=bonusPanel.querySelector('.gc-bonus-win'),actions=bonusPanel.querySelector('.gc-bonus-actions'),status=bonusPanel.querySelector('.gc-bonus-status'),progress=bonusPanel.querySelector('.gc-bonus-progress');
   const mini=document.createElement('div');mini.className='gc-bonus-mini-grid';mini.setAttribute('aria-label','معلومات البونيس');
   const info=document.createElement('div');info.className='gc-bonus-mini-card gc-bonus-mini-info';if(heading)info.append(heading);if(copy)info.append(copy);
   const totals=document.createElement('div');totals.className='gc-bonus-mini-card gc-bonus-mini-totals';if(counter)totals.append(counter);if(win)totals.append(win);
   const details=document.createElement('div');details.className='gc-bonus-mini-card gc-bonus-mini-details';if(status)details.append(status);if(progress)details.append(progress);
   mini.append(info,totals,details);dock.append(mini);
   const buyBonusButton=bonusPanel.querySelector('.gc-bonus-buy'),startBonusButton=bonusPanel.querySelector('.gc-bonus-start');
   if(startBonusButton)details.append(startBonusButton);
   if(buyBonusButton){const updateBonusPrice=()=>{if(remainingSpins>0){buyBonusButton.innerHTML='<span>مواصلة البونيس</span><strong>'+fmtGC(Number(bonusBet)||0)+' GC</strong>';}else{buyBonusButton.innerHTML='<span>شراء البونيس</span><strong>'+fmtGC((Number(bet.value)||0.2)*100)+' GC</strong>';}};updateBonusPrice();bet.addEventListener('input',updateBonusPrice);bet.addEventListener('change',updateBonusPrice);dockCenter.append(buyBonusButton);}
   bonusPanel.remove();
  }
  st.textContent+=`
#gcGameBody .gc-bonus-mini-grid{position:relative;z-index:3;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px;width:100%;max-width:100%;margin:2px 0 8px;box-sizing:border-box}
#gcGameBody .gc-bonus-mini-card{display:flex;flex-direction:column;justify-content:center;align-items:center;gap:5px;min-width:0;min-height:66px;padding:7px 5px;border:1px solid #b58b42;border-radius:10px;background:linear-gradient(150deg,#42240f,#171014 72%);box-shadow:inset 0 1px 3px #fff2,0 3px 8px #0008;text-align:center;overflow:hidden}
#gcGameBody .gc-bonus-mini-card .gc-bonus-heading{font-size:clamp(10px,2.8vw,14px);line-height:1.2;letter-spacing:.3px}
#gcGameBody .gc-bonus-mini-card .gc-bonus-copy{font-size:9px;line-height:1.35;color:#ffe7b1}
#gcGameBody .gc-bonus-mini-card .gc-bonus-spin-counter{display:block!important;margin:0!important;padding:4px 3px!important;max-width:100%!important;font-size:10px!important;line-height:1.35!important}
#gcGameBody .gc-bonus-mini-card .gc-bonus-win{margin:0!important;padding:5px 3px!important;border-width:1px!important;font-size:12px!important;line-height:1.25!important;box-shadow:none!important}
#gcGameBody .gc-bonus-mini-card .gc-bonus-status{min-height:0!important;font-size:9px!important;line-height:1.35!important}
#gcGameBody .gc-bonus-mini-card .gc-bonus-progress{width:100%;height:4px}
#gcGameBody .gc-bonus-mini-card .gc-bonus-start{width:100%;min-height:28px;padding:4px 3px;font-size:9px}
#gcGameBody .gc-control-dock .gc-dock-center .gc-bonus-buy{flex:0 0 78px!important;width:78px!important;height:78px!important;min-height:78px!important}
@media(max-width:480px){#gcGameBody .gc-bonus-mini-grid{gap:4px;margin:0 0 6px}#gcGameBody .gc-bonus-mini-card{min-height:62px;padding:5px 3px;border-radius:8px}#gcGameBody .gc-bonus-mini-card .gc-bonus-heading{font-size:10px}#gcGameBody .gc-bonus-mini-card .gc-bonus-copy{font-size:8px}#gcGameBody .gc-bonus-mini-card .gc-bonus-win{font-size:10px!important}#gcGameBody .gc-bonus-mini-card .gc-bonus-spin-counter{font-size:9px!important}#gcGameBody .gc-control-dock .gc-dock-center .gc-bonus-buy{flex-basis:70px!important;width:70px!important;height:70px!important;min-height:70px!important}}
`;
  st.textContent+=`
#gcGameBody .gc-slot-machine.gc-spinning .gc-slot-reel span,#gcGameBody .gc-slot-machine.gc-spinning .gc-slot-symbol{animation-duration:.22s!important}
#gcGameBody .gc-slot-machine.gc-spinning .gc-slot-reel:nth-child(5n+2) span{animation-delay:.12s!important}
#gcGameBody .gc-slot-machine.gc-spinning .gc-slot-reel:nth-child(5n+3) span{animation-delay:.24s!important}
#gcGameBody .gc-slot-machine.gc-spinning .gc-slot-reel:nth-child(5n+4) span{animation-delay:.36s!important}
#gcGameBody .gc-slot-machine.gc-spinning .gc-slot-reel:nth-child(5n) span{animation-delay:.48s!important}
`;
  dock.querySelector('.gc-dock-spin').addEventListener('click',e=>{e.preventDefault();play.click();});
  let autoRunning=false;
  const pause=ms=>new Promise(resolve=>setTimeout(resolve,ms));
  const autoBtn=dock.querySelector('.gc-auto');
  autoBtn.addEventListener('click',async()=>{
   if(autoRunning){autoRunning=false;autoBtn.classList.remove('active');autoBtn.querySelector('small').textContent='تلقائي';return;}
   autoRunning=true;autoBtn.classList.add('active');autoBtn.querySelector('small').textContent='إيقاف';
   for(let n=0;n<10&&autoRunning;n++){
    if(play.disabled){await pause(250);n--;continue;}
    play.click();
    let waited=0;while(play.disabled&&waited<30000){await pause(150);waited+=150;}
    if(waited>=30000)break;
    await pause(document.body.classList.contains('gc-turbo-on')?250:700);
   }
   autoRunning=false;autoBtn.classList.remove('active');autoBtn.querySelector('small').textContent='تلقائي';
  });
  dock.querySelector('.gc-turbo').addEventListener('click',e=>{document.body.classList.toggle('gc-turbo-on');e.currentTarget.classList.toggle('active');});
  dock.querySelector('.gc-info').addEventListener('click',()=>{result.textContent='Golden Casino · اللعب بعملة GC الافتراضية. اختر قيمة الرهان ثم اضغط SPIN. زر تلقائي ينفذ حتى 10 جولات ويمكن إيقافه.';result.classList.remove('gc-error');});
  dock.querySelector('.gc-coins').addEventListener('click',()=>{bet.focus();bet.scrollIntoView({behavior:'smooth',block:'center'});});
  dock.querySelector('.gc-menu').addEventListener('click',()=>{const bonusPanel=round.querySelector('.gc-bonus-panel');if(!bonusPanel)return;const hidden=bonusPanel.hidden;bonusPanel.hidden=!hidden;result.textContent=hidden?'تم إظهار خيارات البونيس.':'تم إخفاء خيارات البونيس.';});
  /* SPIN is handled by the visible dock button above. */
 }

 play.addEventListener('click',async()=>{
  const amount=Number(bet.value);
  if(!Number.isFinite(amount)||amount<(isSlot?0.2:1)||amount>1000000||Math.round(amount*1000)!==amount*1000){result.textContent=isSlot?'أقل رهان للسلوت 0.200 GC.':'أدخل رهانا صحيحا بين 1 ومليون GC.';return;}
  if(isSlot&&box.querySelector('.gc-win-celebration')){result.textContent='انتظر حتى يختفي إعلان الربح قبل الجولة التالية.';return;}
  if(!window.client){result.textContent='خدمة الحساب غير متاحة حاليا.';return;}
  play.disabled=true;result.classList.remove('gc-error');result.textContent='جارٍ تنفيذ الجولة على الخادم...';if(isSlot){const machine=box.querySelector('.gc-slot-machine');machine?.classList.remove('gc-win');machine?.querySelectorAll('.gc-reel-stopped,.gc-cell-win').forEach(cell=>cell.classList.remove('gc-reel-stopped','gc-cell-win'));machine?.classList.add('gc-spinning');box.querySelector('.gc-slot-outcome').textContent='البكرات تدور...';}else big.classList.add('gc-spinning');
  let reelTicker=null;
  try{
   if(isSlot){const machine=box.querySelector('.gc-slot-machine');const visualSymbols=['cherry','lemon','bell','grape','seven','diamond','crown','dragon'];reelTicker=setInterval(()=>{machine?.querySelectorAll('.gc-slot-reel span').forEach(cell=>{const symbol=visualSymbols[Math.floor(Math.random()*visualSymbols.length)];cell.innerHTML=slotSymbolMarkup(symbol,key);});},180);}
   const {data,error}=await window.client.rpc('play_casino_round',{p_game:type,p_bet:amount,p_choice:choices.length?choice.value:null});
   if(reelTicker){clearInterval(reelTicker);reelTicker=null;}
   if(error){result.classList.add('gc-error');result.textContent=error.message.includes('Insufficient points')?'رصيد GC لا يكفي لهذا الرهان.':error.message;return;}
   if(!data||typeof data.balance!=='number'){result.classList.add('gc-error');result.textContent='لم تصل نتيجة صحيحة من الخادم. حدّث الصفحة وحاول مجدداً.';return;}
   let slotNeedsUpgrade=false;if(isSlot){const machine=box.querySelector('.gc-slot-machine');machine.classList.toggle('gc-win',Number(data.payout)>amount);const symbols=slotIcons;const validSymbols=new Set(['cherry','lemon','bell','grape','seven','diamond','crown','dragon','scatter']);const grid=Array.isArray(data.grid)&&data.grid.length===3&&data.grid.every(line=>Array.isArray(line)&&line.length===5&&line.every(symbol=>validSymbols.has(symbol)))?data.grid:null;const wins=Array.isArray(data.winning_lines)?data.winning_lines.map(Number).filter(n=>Number.isInteger(n)&&n>=1&&n<=10):[];const cells=[...machine.querySelectorAll('.gc-slot-reel')];if(!grid){slotNeedsUpgrade=true;machine.classList.remove('gc-spinning');cells.forEach(cell=>{cell.querySelector('span').textContent='⚠️';cell.classList.remove('gc-cell-win');cell.classList.add('gc-reel-stopped');});const payline=box.querySelector('.gc-slot-payline');payline.classList.remove('gc-payline-hit');payline.textContent='تحديث قاعدة البيانات مطلوب';box.querySelector('.gc-slot-outcome').textContent=(data.outcome||'انتهت الجولة')+' · يلزم تفعيل محرك 5×3';}else{machine.classList.remove('gc-spinning');const suspenseState={shown:false};for(let col=0;col<5;col++){const priorScatterCount=grid.reduce((sum,line)=>sum+line.slice(0,col).filter(x=>x==='scatter').length,0);const thirdScatterColumn=priorScatterCount>=2&&grid.some(line=>line[col]==='scatter');const stopDuration=thirdScatterColumn?1900:820+col*150;const columnCells=cells.filter(cell=>Number(cell.dataset.col)===col);columnCells.forEach(cell=>{const r=Number(cell.dataset.row),symbolKey=grid[r][col];cell.classList.toggle('gc-cell-win',wins.some(n=>{const lineRows=[[0,0,0,0,0],[1,1,1,1,1],[2,2,2,2,2],[0,1,2,1,0],[2,1,0,1,2],[0,0,1,2,2],[2,2,1,0,0],[1,0,0,0,1],[1,2,2,2,1],[0,1,1,1,0]][n-1];if(!lineRows||lineRows[col]!==r)return false;const first=grid[lineRows[0]][0];if(first==='scatter')return false;let matched=0;for(let k=0;k<5;k++){if(grid[lineRows[k]][k]!==first)break;matched++;}return col<matched;}));cell.querySelector('span').innerHTML=slotSymbolMarkup(symbolKey,key);cell.classList.remove('gc-reel-stopped');cell.classList.add('gc-reel-stopping');});await Promise.all(columnCells.map(cell=>new Promise(resolve=>{if(typeof cell.animate!=='function'){setTimeout(resolve,stopDuration+col*180);return;}const motion=cell.animate([{transform:'translateY(-165%) scaleY(.92)',filter:'blur(7px)',opacity:.35},{transform:'translateY(9%) scaleY(1.035)',filter:'blur(1px)',opacity:1,offset:.72},{transform:'translateY(-4%) scaleY(.99)',filter:'blur(0)',opacity:1,offset:.88},{transform:'translateY(0) scaleY(1)',filter:'blur(0)',opacity:1}],{duration:stopDuration,delay:col*180,easing:'cubic-bezier(.12,.72,.18,1)',fill:'both'});motion.onfinish=()=>resolve();motion.oncancel=()=>resolve();})));columnCells.forEach(cell=>{cell.classList.remove('gc-reel-stopping');cell.classList.add('gc-reel-stopped');});await gcScatterSuspense(machine,grid,col,suspenseState,ms=>new Promise(resolve=>setTimeout(resolve,ms)));} const payline=box.querySelector('.gc-slot-payline');
 machine.querySelectorAll('.gc-live-paylines').forEach(node=>node.remove());
 if(wins.length){
  const bounds=machine.getBoundingClientRect(),svg=document.createElementNS('http://www.w3.org/2000/svg','svg');
  svg.setAttribute('class','gc-live-paylines');svg.setAttribute('viewBox','0 0 '+machine.clientWidth+' '+machine.clientHeight);svg.setAttribute('preserveAspectRatio','none');
  const lineRows=[[0,0,0,0,0],[1,1,1,1,1],[2,2,2,2,2],[0,1,2,1,0],[2,1,0,1,2],[0,0,1,2,2],[2,2,1,0,0],[1,0,0,0,1],[1,2,2,2,1],[0,1,1,1,0]];
  wins.forEach((n,index)=>{
   const rows=lineRows[n-1];if(!rows)return;
   const first=grid[rows[0]][0];if(!first||first==='scatter')return;
   let matched=0;for(let col=0;col<5;col++){if(grid[rows[col]][col]!==first)break;matched++;}
   if(matched<3)return;
   const pts=[];
   for(let col=0;col<matched;col++){
    const cell=cells.find(x=>Number(x.dataset.col)===col&&Number(x.dataset.row)===rows[col]);
    if(cell){const rect=cell.getBoundingClientRect();pts.push((rect.left-bounds.left+rect.width/2)+','+(rect.top-bounds.top+rect.height/2));}
   }
   if(pts.length>=3){const path=document.createElementNS('http://www.w3.org/2000/svg','polyline');path.setAttribute('class','gc-payline-path');path.setAttribute('data-line',String(n));path.setAttribute('points',pts.join(' '));path.setAttribute('fill','none');path.setAttribute('stroke',index%2?'#fff1a6':'#ffb52e');path.setAttribute('stroke-width','5');path.setAttribute('stroke-linecap','round');path.setAttribute('stroke-linejoin','round');path.setAttribute('filter','drop-shadow(0 0 6px #ffb52e)');svg.append(path);}
  });
  machine.append(svg);window.setTimeout(()=>svg.remove(),2600);
 }
 payline.classList.toggle('gc-payline-hit',wins.length>0);payline.textContent=wins.length?'★ خطوط رابحة: '+wins.join(' · ')+' ★':'10 خطوط ربح · لا يوجد تطابق';
 const outcome=box.querySelector('.gc-slot-outcome');outcome.textContent=data.outcome||'انتهت الجولة';
 if(Number(data.payout)>0){outcome.textContent+=' · ربحت '+Number(data.payout).toLocaleString('en-US')+' GC';}
}}else{const outcome=data.outcome||'انتهت الجولة';result.dataset.roundOutcome=outcome;}
   result.textContent=(choices.length?'اختيارك: '+choice.options[choice.selectedIndex].text+' · ':'')+(!isSlot?(result.dataset.roundOutcome||'')+' · ':'')+'المضاعف ×'+data.multiplier+' · العائد '+Number(data.payout).toLocaleString('en-US')+' GC · الرصيد '+Number(data.balance).toLocaleString('en-US')+' 🪙 GC'+(slotNeedsUpgrade?' · فعّل تحديث محرك السلوت في Supabase.':'');
   if(isSlot&&Number(data.scatter_count)>=3){const bonusStart=round.querySelector('.gc-bonus-start');const awarded=Math.max(0,Number(data.free_spins_awarded)||0);remainingSpins=Math.max(0,Number(data.free_spins)||awarded);bonusBet=amount;bonusStateLoaded=true;buyBonus.textContent='▶ مواصلة البونيس';if(bonusStart){bonusStart.hidden=false;bonusStart.textContent='🌟 '+remainingSpins+' جولات بونيس متبقية';}if(remainingSpins>0){showBonusCounter(awarded||remainingSpins,remainingSpins);result.textContent+=' · 🌟 ظهرت '+data.scatter_count+' كرات SCATTER! ربحت '+(awarded||remainingSpins)+' جولات بونيس. المتبقي '+remainingSpins+'. يبدأ اللعب تلقائياً.';}else{result.textContent+=' · ⚠️ ظهرت 3 رموز SCATTER لكن الخادم لم يُرجع عدّاد البونيس؛ أعد المحاولة بعد تحديث الصفحة.';}const scatterCallout=document.createElement('div');scatterCallout.className='gc-scatter-award';scatterCallout.textContent='+'+(awarded||remainingSpins);box.querySelector('.gc-slot-machine')?.append(scatterCallout);setTimeout(()=>scatterCallout.remove(),4200);if(remainingSpins>0){setTimeout(async()=>{const winLayer=box.querySelector('.gc-win-celebration');if(winLayer)await new Promise(resolve=>setTimeout(resolve,4100));if(!bonusBusy)playBonusSequence();},650);}}
   if(isSlot&&Number(data.payout)>0){const winningMachine=box.querySelector('.gc-slot-machine');if(winningMachine)celebrateSlot(winningMachine,data.payout,amount);}
   const balance=document.getElementById('balance')||document.getElementById('myPoints');if(balance)syncGameBalance(data.balance);
   document.dispatchEvent(new CustomEvent('gc:round-complete'));
  }catch(err){result.classList.add('gc-error');result.textContent='تعذّر الاتصال بالخادم. تحقق من الإنترنت ثم حاول مجدداً.';}
  finally{if(reelTicker)clearInterval(reelTicker);if(isSlot)box.querySelector('.gc-slot-machine')?.classList.remove('gc-spinning');else big.classList.remove('gc-spinning');play.disabled=false;}
 });
}
function close(){stage.hidden=true;document.body.classList.remove('gc-playing');card.scrollIntoView({behavior:'smooth',block:'start'});}
stage.querySelector('#gcExit').addEventListener('click',close);
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!stage.hidden)close();});
row.addEventListener('click',e=>{if(e.target.closest('.gc-fav'))return;const b=e.target.closest('button[data-game]');if(!b)return;const key=b.dataset.game,name=b.querySelector('.gc-game-name')?.textContent||b.textContent.trim();if(key==='luelon_demo'){stage.hidden=false;document.body.classList.add('gc-playing');body.replaceChildren();const h=document.createElement('h2');h.textContent='Luelon Play · ألعاب ديمو مجانية';const p=document.createElement('p');p.className='sub';p.textContent='رصيد تجريبي مستقل 2,500 نقطة افتراضية من مزوّد اللعبة. لا يرتبط برصيد DNT في Golden Casino.';const frame=document.createElement('iframe');frame.src='https://luelonplay.com/embed/library/?lang=en';frame.title='Luelon Play demo games';frame.allow='autoplay; fullscreen';frame.allowFullscreen=true;frame.loading='eager';frame.referrerPolicy='strict-origin-when-cross-origin';frame.style.cssText='display:block;width:100%;height:78vh;min-height:620px;border:1px solid #806323;border-radius:14px;background:#090909';body.append(h,p,frame);return;}open(name,key);});
})();