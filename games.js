(() => {
  const style = document.createElement('style');
  style.textContent = `
    #gameArea{margin-top:18px;border:1px solid #806323;border-radius:14px;padding:16px;background:#100e09}
    #gameArea .game-title{color:#f4d477;font-size:20px;font-weight:bold;margin-bottom:12px}
    #gameArea .game-result{font-size:22px;text-align:center;padding:18px 8px;color:#f4d477;min-height:70px;line-height:1.7}
    #gameArea .game-controls{display:flex;gap:9px;flex-wrap:wrap;align-items:center}
    #gameArea .game-controls input{max-width:130px}
    #gameArea .game-controls button{flex:1;min-width:100px}
    #gameArea .game-note{font-size:12px;color:#b9b09a;line-height:1.7;margin-top:12px}
    #gameArea .cards{font-size:28px;letter-spacing:3px;text-align:center;padding:12px;line-height:1.8}
    #gameArea .mine-grid{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:7px;margin:12px 0}
    #gameArea .mine-grid button{min-width:0;padding:12px 2px;font-size:20px;aspect-ratio:1}
    #gameArea .plinko-board{display:flex;justify-content:center;gap:5px;flex-wrap:wrap;margin:16px auto;max-width:360px}
    #gameArea .plinko-board span{display:grid;place-items:center;width:25px;height:25px;border-radius:50%;background:#66501f;color:#fff}
  `;
  style.textContent += "\n    /* Casino-style lobby and animated slot cabinet */\n    #gamesCard .row{display:grid;grid-template-columns:repeat(auto-fit,minmax(145px,1fr));gap:12px}\n    #gamesCard button[data-game]{position:relative;min-height:112px;padding:18px 10px;border:1px solid #71551f;border-radius:15px;background:radial-gradient(circle at 50% 0%,#554016 0,#21190b 52%,#12100b 100%);box-shadow:inset 0 1px 0 #ffe6a044,0 7px 18px #0008;color:#ffe6a0;font-size:15px;line-height:1.6;transition:transform .18s,border-color .18s,box-shadow .18s}\n    #gamesCard button[data-game]:before{content:'✦';display:block;font-size:25px;color:#f4d477;text-shadow:0 0 14px #e5b84a;margin-bottom:5px}\n    #gamesCard button[data-game]:hover{transform:translateY(-3px);border-color:#f4d477;box-shadow:0 0 18px #d8ad4544}\n    #gameArea{overflow:hidden;background:radial-gradient(ellipse at top,#352609 0,#100e09 58%);border:1px solid #a27a2d;box-shadow:inset 0 0 35px #000b,0 12px 30px #0009}\n    #gameArea .game-title{text-align:center;font-size:22px;padding:8px 0 15px;text-shadow:0 0 12px #d6a83c66}\n    #gameArea .slot-cabinet{max-width:560px;margin:12px auto;padding:15px;border:3px ridge #c99b37;border-radius:20px;background:linear-gradient(145deg,#6b4715,#211507 35%,#090806 80%);box-shadow:0 0 24px #d4a13b44,inset 0 0 20px #000}\n    #gameArea .slot-marquee{text-align:center;color:#ffe6a0;font-size:14px;letter-spacing:3px;font-weight:900;margin:0 0 12px;text-shadow:0 0 12px #ffcf55}\n    #gameArea .slot-reels{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:6px;padding:9px;border-radius:12px;background:linear-gradient(#eee0b8,#9d7b3e 12%,#18130a 13%,#18130a 87%,#9d7b3e 88%,#eee0b8);border:2px solid #e0bd69}\n    #gameArea .slot-reel{min-height:75px;display:grid;place-items:center;border-radius:8px;background:linear-gradient(90deg,#bda56c,#fff4d0 18%,#fff 50%,#d8c28f 82%,#a98c50);color:#1a1308;font-size:clamp(25px,6vw,38px);box-shadow:inset 0 0 9px #5d421d}\n    #gameArea .slot-reel.spinning{animation:reelBlur .11s linear infinite;filter:blur(1px)}\n    @keyframes reelBlur{0%{transform:translateY(-4px);opacity:.75}50%{transform:translateY(4px);opacity:1}100%{transform:translateY(-4px);opacity:.75}}\n    #gameArea .slot-win{color:#ffe27b;text-shadow:0 0 16px #ffbf35;animation:winGlow .7s ease-in-out infinite alternate}\n    @keyframes winGlow{from{filter:brightness(1)}to{filter:brightness(1.7)}}\n    #gameArea .slot-lever{display:block;margin:14px auto 0;min-width:190px;font-size:17px}\n    @media(max-width:430px){#gamesCard .row{grid-template-columns:repeat(2,minmax(0,1fr))}#gameArea .slot-reel{min-height:61px}}\n";
  style.textContent += "\n    /* Separate casino game categories */\n    #gamesCard .casino-categories{display:block}\n    #gamesCard .game-category{margin:22px 0 26px;padding:15px;border:1px solid #59451b;border-radius:16px;background:linear-gradient(145deg,#19150d,#0e0d0a);box-shadow:inset 0 1px 0 #ffe6a022}\n    #gamesCard .category-heading{display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;margin-bottom:13px;padding-bottom:10px;border-bottom:1px solid #59451b}\n    #gamesCard .category-heading h3{margin:0;color:#f4d477;font-size:18px}\n    #gamesCard .category-heading p{margin:0;color:#b9b09a;font-size:12px}\n    #gamesCard .category-games{display:grid;grid-template-columns:repeat(auto-fit,minmax(135px,1fr));gap:11px}\n    #gamesCard .game-category button[data-game]{min-height:105px}\n    @media(max-width:430px){#gamesCard .category-games{grid-template-columns:repeat(2,minmax(0,1fr))}}\n";
  style.textContent += "\n    #gameArea .lion-stage{position:relative;max-width:680px;margin:12px auto;padding:15px;border:3px ridge #d8ad4d;border-radius:24px;background:radial-gradient(ellipse at 50% 0%,#6a3910 0,#251306 43%,#090806 100%);box-shadow:0 0 28px #f0a52b55,inset 0 0 35px #000;overflow:hidden}\n    #gameArea .lion-hero{text-align:center;padding:8px 0 14px;background:radial-gradient(ellipse,#f7c75b33,transparent 70%)}\n    #gameArea .lion-emblem{font-size:clamp(48px,12vw,82px);line-height:1.1;filter:drop-shadow(0 0 15px #ffb52e);animation:lionPulse 2s ease-in-out infinite}\n    #gameArea .lion-name{font-weight:1000;letter-spacing:2px;font-size:clamp(18px,4vw,28px);color:#ffe7a1;text-shadow:0 2px 0 #7d3c0b,0 0 18px #ffb52e}\n    #gameArea .lion-sub{font-size:11px;letter-spacing:3px;color:#e8b75a;margin-top:4px}\n    #gameArea .lion-stats{display:flex;justify-content:space-between;gap:8px;flex-wrap:wrap;margin:8px 0 12px}\n    #gameArea .lion-stat{flex:1;min-width:90px;text-align:center;padding:8px 5px;border:1px solid #a8782b;border-radius:10px;background:linear-gradient(#4a2b0e,#160d06);color:#ffdf88;font-size:12px}\n    #gameArea .lion-stat strong{display:block;font-size:20px;color:#fff0b3}\n    #gameArea .lion-reels{display:flex;align-items:stretch;justify-content:center;gap:5px;padding:9px;border:2px solid #d6a847;border-radius:14px;background:linear-gradient(90deg,#4d2b0b,#120b06 18%,#1a1008 82%,#4d2b0b);box-shadow:inset 0 0 18px #000;min-height:205px}\n    #gameArea .lion-reel{display:flex;flex:1;flex-direction:column;justify-content:center;gap:5px;min-width:0}\n    #gameArea .lion-symbol{display:grid;place-items:center;min-height:42px;border:1px solid #c99a47;border-radius:8px;background:linear-gradient(145deg,#fff0b9,#c18a35 55%,#6b3d13);font-size:clamp(20px,5vw,32px);box-shadow:inset 0 1px 5px #fff8,0 2px 5px #0009;animation:lionDrop .25s ease-out}\n    #gameArea .lion-symbol.wild{background:linear-gradient(145deg,#fff1a7,#e7a62e 55%,#8a350b);border:2px solid #fff0a1;filter:drop-shadow(0 0 7px #ffb52e)}\n    #gameArea .lion-symbol.hit{animation:lionHit .55s ease-in-out infinite alternate}\n    #gameArea .lion-spin{width:100%;max-width:290px;min-height:55px;margin:14px auto 5px;display:block;border:2px solid #ffe69a;border-radius:999px;background:linear-gradient(180deg,#ffdf70,#c77b12 48%,#6f3108);color:#321700;font-size:20px;font-weight:1000;box-shadow:0 5px 0 #512306,0 0 20px #ffb52e88;text-shadow:0 1px #fff8}\n    #gameArea .lion-spin:disabled{opacity:.7;filter:grayscale(.35)}\n    #gameArea .lion-message{text-align:center;min-height:60px;padding:13px 5px;color:#ffe9a5;font-size:18px;font-weight:800;text-shadow:0 0 12px #ffbd45}\n    #gameArea .lion-ways{text-align:center;color:#d8b875;font-size:11px;letter-spacing:1px}\n    @keyframes lionPulse{0%,100%{transform:scale(1);filter:drop-shadow(0 0 9px #ffb52e)}50%{transform:scale(1.07);filter:drop-shadow(0 0 22px #ffe18a)}}\n    @keyframes lionDrop{from{transform:translateY(-18px);opacity:.3}to{transform:translateY(0);opacity:1}}\n    @keyframes lionHit{from{box-shadow:0 0 4px #fff2}to{box-shadow:0 0 20px #fff,0 0 30px #ffba32}}\n";
  style.textContent += "\n    #gameArea .arcade-panel{max-width:620px;margin:12px auto;padding:20px;border:2px solid #bd9140;border-radius:20px;background:radial-gradient(ellipse at top,#543b16,#171007 72%);box-shadow:0 0 25px #dcae4544,inset 0 0 22px #000}\n    #gameArea .arcade-display{text-align:center;min-height:125px;display:flex;flex-direction:column;align-items:center;justify-content:center;color:#ffe5a0}\n    #gameArea .arcade-big{font-size:clamp(44px,12vw,76px);font-weight:1000;text-shadow:0 0 20px #f3b936;line-height:1.3}\n    #gameArea .arcade-sub{font-size:14px;color:#e8c779;margin-top:5px}\n    #gameArea .arcade-action{display:block;width:100%;max-width:310px;margin:15px auto 4px;padding:15px;border:2px solid #ffe5a0;border-radius:13px;background:linear-gradient(#f9d66d,#b36b13);color:#2a1704;font-size:18px;font-weight:900;box-shadow:0 5px 0 #613407,0 0 18px #f4c14b55}\n    #gameArea .arcade-action:disabled{opacity:.6}\n    #gameArea .tower-steps{display:grid;grid-template-columns:repeat(5,1fr);gap:7px;margin:15px 0}\n    #gameArea .tower-steps span{display:grid;place-items:center;min-height:48px;border:1px solid #a98239;border-radius:8px;background:#211708;color:#ffe4a0;font-size:20px}\n    #gameArea .wheel-disc{width:min(68vw,270px);aspect-ratio:1;margin:12px auto;border:9px ridge #e3b950;border-radius:50%;background:conic-gradient(#b52d25 0 30deg,#f5d16c 30deg 60deg,#176b50 60deg 90deg,#f5d16c 90deg 120deg,#b52d25 120deg 150deg,#f5d16c 150deg 180deg,#176b50 180deg 210deg,#f5d16c 210deg 240deg,#b52d25 240deg 270deg,#f5d16c 270deg 300deg,#176b50 300deg 330deg,#f5d16c 330deg);box-shadow:0 0 25px #ffc34e77,inset 0 0 15px #000;display:grid;place-items:center;transition:transform 3.5s cubic-bezier(.12,.72,.1,1)}\n    #gameArea .wheel-disc span{width:70px;height:70px;border-radius:50%;display:grid;place-items:center;background:#241506;border:3px solid #ffdf7a;font-size:27px}\n    #gameArea .rocket-track{height:180px;position:relative;margin:15px 0;border:1px solid #72551f;border-radius:14px;overflow:hidden;background:linear-gradient(#111a34,#24120c)}\n    #gameArea .rocket{position:absolute;left:10%;bottom:12px;font-size:42px;filter:drop-shadow(0 0 13px #ffb23e);transition:bottom .12s linear}\n    #gameArea .multiplier{font-size:42px;font-weight:1000;color:#ffe27b;text-shadow:0 0 20px #ffad2f}\n";\n  document.head.append(style);
  const games = document.getElementById('gamesCard');
  if (!games) return;
  games.querySelector('p').textContent = 'ألعاب متنوعة للتجربة المجانية — لا يتم خصم أو إضافة نقاط إلى رصيد الحساب.';
  const categories = [
    {title:'🎰 ألعاب السلوتس والبكرات',desc:'ماكينات بكرات بمواضيع ورموز مختلفة',games:[['🎰 Slots Classic','slots'],['🍬 Sugar Rush Carnival','slot_candy'],['⚡ Thunder Gods Reels','slot_olympus'],['🌊 Ocean Treasure Hunt','slot_fishing'],['🌟 Starlight Empress','slot_star'],['🐶 Puppy Gold Parade','slot_dogs'],['📜 Ra’s Golden Scroll','slot_book'],['🍒 Fruit Blaze 7','slot_fruits'],['👑 Lady Fortune Deluxe','slot_lady'],['🐉 Dragonfire Riches','slot_dragon'],['🦁 Lion Megaways Gold','slot_lion'],['🌴 Emerald Jungle Quest','slot_jungle'],['🌙 Moonlit Mysteries','slot_moon'],['💰 Vault of Fortune','slot_vault']]},
    {title:'🎡 ألعاب الطاولة والكازينو',desc:'روليت وورق وتحديات كلاسيكية',games:[['🎡 Roulette','roulette'],['🃏 Blackjack','blackjack'],['♠️ Poker','poker']]},
    {title:'💎 ألعاب سريعة وفورية',desc:'جولات قصيرة وتفاعلية',games:[['💣 Mines','mines'],['🎲 Dice','dice'],['💎 Plinko','plinko'],['🚀 Rocket Rush','crash'],['🏰 Tower Climb','tower'],['🎡 Wheel of Fortune','wheel'],['🪙 Coin Flip Duel','coinflip'],['⬆️ High or Low','hilo'],['🎴 Baccarat','baccarat'],['🎯 Golden Keno','keno'],['🧠 Memory Match','memory'],['✨ Golden Scratch','scratch']] }
  ];
  // Expand the lobby to exactly 1,000 distinct playable demo titles.
  const variantAdjectives=['Golden','Mystic','Royal','Neon','Dragon','Crystal','Lucky','Ancient','Cosmic','Emerald','Phoenix','Diamond','Velvet','Thunder','Sapphire','Wild','Secret','Imperial','Sunset','Midnight','Ocean','Solar','Jade','Ruby','Silver','Turbo','Magic','Legend','Jungle','Arctic','Desert','Galaxy','Fortune','Shadow','Electric','Celestial','Treasure','Inferno','Glacier','Majestic','Eternal','Violet','Scarlet','Storm','Goldenfire','Moonlit','Starlight','Hidden','Crown','Mirage'];
  const variantNouns=['Reels','Fortune','Temple','Treasures','Legends','Quest','Jackpot','Kingdom','Riches','Adventure','Empire','Vault','Wonders','Rush','Odyssey','Crown','Islands','Mystery','Festival','Dreams','Dynasty','Sands','Gems','Safari','Palace','Heist','Harbor','Arena','Expedition','Manor'];
  let variantCount=0;
  for(let a=0;a<variantAdjectives.length&&variantCount<971;a++){
    for(let n=0;n<variantNouns.length&&variantCount<971;n++){
      const id=String(++variantCount).padStart(4,'0');
      const mode=variantCount%5;
      const label='🎮 '+variantAdjectives[a]+' '+variantNouns[n]+' '+(mode===0?'Slots':mode===1?'Wheel':mode===2?'Dice':mode===3?'Treasure':'Keno');
      const category=mode===0?0:mode===1||mode===2?1:2;
      categories[category].games.push([label,'variant_'+id]);
    }
  }
  const buttonRow=games.querySelector('.row'); buttonRow.replaceChildren(); buttonRow.classList.add('casino-categories');
  categories.forEach(category=>{
    const section=document.createElement('section'); section.className='game-category';
    const heading=document.createElement('div'); heading.className='category-heading';
    const h=document.createElement('h3'); h.textContent=category.title;
    const p=document.createElement('p'); p.textContent=category.desc; heading.append(h,p);
    const grid=document.createElement('div'); grid.className='category-games';
    category.games.forEach(([label,key])=>{const b=document.createElement('button');b.textContent=label+'\\n العب الآن';b.dataset.game=key;grid.append(b);});
    section.append(heading,grid);buttonRow.append(section);
  });
  const area = document.createElement('div');
  area.id='gameArea';
  area.className='hidden';
  games.append(area);
  const show = html => { area.innerHTML=html; area.classList.remove('hidden'); };
  const title = name => '<div class="game-title">'+name+' <span class="badge">تجربة مجانية</span></div>';
  const note = '<div class="game-note">جولة تدريبية فقط — لا يتم تغيير رصيد النقاط.</div>';
  const rand = n => Math.floor(Math.random()*n);
  const symbols=['🍒','⭐','🔔','💎','7️⃣','🍀'];

  games.querySelectorAll('button[data-game]').forEach(btn => btn.addEventListener('click', () => {
    const game=btn.dataset.game;
    if(game==='slot_lion'){
      const symbols=['🐯','💎','👑','🏺','🪙','🌞','🦁','🏆'];
      const heights=[3,4,5,6,5,4];let multiplier=1,freeSpins=0,busy=false;
      const makeGrid=()=>heights.map(h=>Array.from({length:h},()=>symbols[rand(symbols.length)]));
      const draw=grid=>'<div class="lion-reels">'+grid.map((col,i)=>'<div class="lion-reel" data-reel="'+i+'">'+col.map(v=>'<div class="lion-symbol '+(v==='🦁'?'wild':'')+'">'+v+'</div>').join('')+'</div>').join('')+'</div>';
      const render=(grid,message)=>show(title('🦁 Lion Megaways Gold')+'<div class="lion-stage"><div class="lion-hero"><div class="lion-emblem">🦁</div><div class="lion-name">LIONS CROWN</div><div class="lion-sub">MEGAWAYS • GOLDEN TEMPLE</div></div><div class="lion-stats"><div class="lion-stat">عدد الطرق<strong id="lionWays">'+grid.reduce((a,c)=>a*c.length,1).toLocaleString()+'</strong></div><div class="lion-stat">المضاعف<strong id="lionMult">x'+multiplier+'</strong></div><div class="lion-stat">الجولات المجانية<strong id="lionFree">'+freeSpins+'</strong></div></div><div id="lionGrid">'+draw(grid)+'</div><button class="lion-spin" id="lionSpin">🦁 ابدأ الدوران</button><div class="lion-message" id="lionMessage">'+message+'</div><div class="lion-ways">WILD 🦁 • SCATTER 🏆 • CASCADE WINS</div></div>'+note);
      const spin=()=>{
        if(busy)return;busy=true;
        const button=document.getElementById('lionSpin');if(button){button.disabled=true;button.textContent='⚡ البكرات تدور...';}
        let ticks=0;const timer=setInterval(()=>{
          ticks++;const temp=makeGrid();const gridEl=document.getElementById('lionGrid');if(gridEl)gridEl.innerHTML=draw(temp);
          if(ticks>=15){clearInterval(timer);
            let finalGrid=makeGrid();
            const counts={};finalGrid.flat().forEach(v=>{if(v!=='🦁'&&v!=='🏆')counts[v]=(counts[v]||0)+1;});
            const best=Object.entries(counts).sort((a,b)=>b[1]-a[1])[0];
            const scatters=finalGrid.flat().filter(v=>v==='🏆').length;
            const ways=finalGrid.reduce((a,c)=>a*c.length,1);
            const won=best&&best[1]>=8;
            if(won)multiplier=Math.min(multiplier+1,10);else multiplier=1;
            if(scatters>=3)freeSpins+=8;
            if(gridEl){gridEl.innerHTML=draw(finalGrid);if(won)gridEl.querySelectorAll('.lion-symbol').forEach(el=>{if(el.textContent===best[0]||el.textContent==='🦁')el.classList.add('hit');});}
            const msg=document.getElementById('lionMessage');if(msg)msg.innerHTML=won?'🔥 فوز متسلسل! '+best[0]+' × '+best[1]+' — المضاعف x'+multiplier:scatters>=3?'🏆 مكافأة! ربحت 8 جولات مجانية!':'✨ البكرات توقفت... جرّب حظك مرة أخرى';
            const w=document.getElementById('lionWays');if(w)w.textContent=ways.toLocaleString();
            const m=document.getElementById('lionMult');if(m)m.textContent='x'+multiplier;
            const f=document.getElementById('lionFree');if(f)f.textContent=freeSpins;
            busy=false;const b=document.getElementById('lionSpin');if(b){b.disabled=false;b.textContent=freeSpins?'🎁 جولة مجانية — لفّ':'🦁 أدر البكرات من جديد';}
          }
        },95);
      };
      render(makeGrid(),'✨ ستة أعمدة متغيرة الارتفاع — اكتشف التاج الذهبي!');
      document.getElementById('lionSpin').onclick=()=>{if(freeSpins>0)freeSpins--;spin();};
    } else if(game.startsWith('slot_')){
      const themes={
        slot_candy:{name:'🍬 Sugar Rush Carnival',symbols:['🍬','🍭','🍇','🍉','⭐','💎'],bonus:'🍬'},
        slot_olympus:{name:'⚡ Thunder Gods Reels',symbols:['⚡','👑','🏛️','💎','🔱','⭐'],bonus:'⚡'},
        slot_fishing:{name:'🌊 Ocean Treasure Hunt',symbols:['🐟','🦀','🐠','🪙','⚓','💎'],bonus:'🪙'},
        slot_star:{name:'🌟 Starlight Empress',symbols:['🌟','👑','🌙','💎','✨','🔮'],bonus:'🌟'},
        slot_dogs:{name:'🐶 Puppy Gold Parade',symbols:['🐶','🦴','🏠','🐾','💎','⭐'],bonus:'🐶'},
        slot_book:{name:'📜 Ra’s Golden Scroll',symbols:['📖','𓂀','👑','🏺','💎','☀️'],bonus:'📖'},
        slot_fruits:{name:'🍒 Fruit Blaze 7',symbols:['🍒','🍋','🍉','🍇','🔔','7️⃣'],bonus:'7️⃣'},
        slot_lady:{name:'👑 Lady Fortune Deluxe',symbols:['👑','💃','🌹','💍','⭐','💎'],bonus:'👑'},
        slot_dragon:{name:'🐉 Dragonfire Riches',symbols:['🐉','🔥','💎','👑','🗝️','⭐'],bonus:'🐉'},
        slot_jungle:{name:'🌴 Emerald Jungle Quest',symbols:['🦜','🐒','🍃','💎','🗿','⭐'],bonus:'🗿'},
        slot_moon:{name:'🌙 Moonlit Mysteries',symbols:['🌙','🔮','✨','🦉','💎','⭐'],bonus:'🌙'},
        slot_vault:{name:'💰 Vault of Fortune',symbols:['💰','🪙','🔑','🏆','💎','7️⃣'],bonus:'🔑'}
      };
      const cfg=themes[game];
      let free=0,busy=false;
      const makeGrid=()=>Array.from({length:3},()=>Array.from({length:5},()=>cfg.symbols[rand(cfg.symbols.length)]));
      const drawGrid=(grid,spinning=false)=>grid.map(row=>'<div class="slot-reels">'+row.map(symbol=>'<div class="slot-reel '+(spinning?'spinning':'')+'">'+symbol+'</div>').join('')+'</div>').join('');
      const spin=()=>{
        if(busy)return;busy=true;
        const finalGrid=makeGrid();
        const line=finalGrid[1],counts={};line.forEach(symbol=>counts[symbol]=(counts[symbol]||0)+1);
        const best=Object.entries(counts).sort((a,b)=>b[1]-a[1])[0];
        const scatters=finalGrid.flat().filter(symbol=>symbol===cfg.bonus).length;
        const win=best[1]>=3;
        if(scatters>=4)free+=5;
        show(title(cfg.name)+'<div class="slot-cabinet"><div class="slot-marquee">✦ GOLDEN JACKPOT ✦</div><div id="slotGrid">'+drawGrid(makeGrid(),true)+'</div><button class="primary slot-lever" id="themeSpin" disabled>⏳ البكرات تدور...</button></div><div class="game-result" id="slotOutcome">حظاً موفقاً!</div>'+note);
        let ticks=0;
        const timer=setInterval(()=>{
          ticks++;
          const grid=ticks>=14?finalGrid:makeGrid();
          const target=document.getElementById('slotGrid');
          if(target)target.innerHTML=drawGrid(grid,ticks<14);
          if(ticks>=14){
            clearInterval(timer);busy=false;
            const reels=document.querySelectorAll('#slotGrid .slot-reel');
            if(win)reels.forEach((reel,i)=>{if(finalGrid[Math.floor(i/5)][i%5]===best[0])reel.classList.add('slot-win');});
            const outcome=document.getElementById('slotOutcome');
            if(outcome)outcome.innerHTML=(win?'🎉 تطابق '+best[0]+' × '+best[1]+' — فوز تجريبي!':'لم يكتمل التطابق على الخط الأوسط.')+'<br>'+(scatters>=4?'🎁 '+scatters+' رموز مكافأة: +5 جولات مجانية!':'رموز المكافأة: '+scatters+'/4')+'<br>الجولات المجانية المتبقية: '+free;
            const button=document.getElementById('themeSpin');
            if(button){button.disabled=false;button.textContent=free>0?'🎁 جولة مجانية — لفّ':'🎰 لفّ البكرات';button.onclick=()=>{if(free>0)free--;spin();};}
          }
        },95);
      };
      spin();
    } else if(game==='slots'){
      let spinning=false;
      const render=()=>show(title('🎰 ماكينة الحظ')+'<div class="slot-cabinet"><div class="slot-marquee">✦ GOLDEN CLASSIC ✦</div><div class="slot-reels" id="classicReels">'+Array.from({length:3},()=>'<div class="slot-reel">'+symbols[rand(symbols.length)]+'</div>').join('')+'</div><button class="primary slot-lever" id="spin">🎰 لفّ البكرات</button></div><div class="game-result" id="slotResult">اضغط لبدء الجولة</div>'+note);
      render();
      document.getElementById('spin').onclick=()=>{
        if(spinning)return;spinning=true;
        const button=document.getElementById('spin');button.disabled=true;button.textContent='⏳ تدور البكرات...';
        const timer=setInterval(()=>{
          const result=Array.from({length:3},()=>symbols[rand(symbols.length)]);
          const reels=document.getElementById('classicReels');
          if(reels)reels.innerHTML=result.map(symbol=>'<div class="slot-reel spinning">'+symbol+'</div>').join('');
          if(timer && !document.getElementById('classicReels'))clearInterval(timer);
          if(!document.getElementById('classicReels')){clearInterval(timer);spinning=false;return;}
          if((window.__classicSpinTicks=(window.__classicSpinTicks||0)+1)>=12){
            clearInterval(timer);window.__classicSpinTicks=0;spinning=false;
            if(reels)reels.innerHTML=result.map(symbol=>'<div class="slot-reel">'+symbol+'</div>').join('');
            const out=document.getElementById('slotResult');
            if(out)out.innerHTML=result.every(symbol=>symbol===result[0])?'<span class="slot-win">🎉 ثلاثة متطابقة! فوز تجريبي</span>':'حظ أوفر في الجولة القادمة';
            const b=document.getElementById('spin');if(b){b.disabled=false;b.textContent='🎰 لفّ البكرات';}
          }
        },110);
      };
    } else if(game==='roulette'){
      show(title('🎡 الروليت')+'<div class="game-result" id="rouletteResult">اختر اللون ثم أدر العجلة</div><div class="game-controls"><button data-color="أحمر">أحمر</button><button data-color="أسود">أسود</button><button data-color="أخضر">أخضر</button><button class="primary" id="roll">أدر العجلة</button></div>'+note);
      let chosen='';
      area.querySelectorAll('[data-color]').forEach(b=>b.onclick=()=>{chosen=b.dataset.color;document.getElementById('rouletteResult').textContent='اختيارك: '+chosen;});
      document.getElementById('roll').onclick=()=>{
        const n=rand(37);
        const redNumbers=[1,3,5,7,9,12,14,16,18,19,21,23,25,27,30,32,34,36];
        const color=n===0?'أخضر':redNumbers.includes(n)?'أحمر':'أسود';
        document.getElementById('rouletteResult').textContent='النتيجة: '+n+' — '+color+(chosen?' — '+(chosen===color?'اختيار صحيح ✓':'اختيار غير مطابق'):'');
      };
    } else if(game==='blackjack'){
      let player=[],dealer=[],over=false;
      const draw=()=>rand(13)+1, val=n=>n===1?11:Math.min(n,10);
      const total=a=>{let s=a.reduce((x,n)=>x+val(n),0);let aces=a.filter(n=>n===1).length;while(s>21&&aces-- >0)s-=10;return s;};
      const face=n=>n===1?'A':n===11?'J':n===12?'Q':n===13?'K':String(n);
      const render=()=>{
        area.innerHTML=title('🃏 بلاك جاك')+'<div class="cards">أوراقك: '+player.map(face).join('  ')+'<br><span style="font-size:16px">المجموع: '+total(player)+'</span></div><div class="cards" style="font-size:20px">الموزّع: '+(over?dealer.map(face).join('  '):face(dealer[0])+'  🂠')+(over?'<br><span style="font-size:16px">المجموع: '+total(dealer)+'</span>':'')+'</div><div class="game-result">'+(over?(total(player)>21?'تجاوزت 21 — خسرت':total(dealer)>21||total(player)>total(dealer)?'فزت في الجولة!':total(player)===total(dealer)?'تعادل':'الموزّع فاز'):'اسحب ورقة أو قف')+'</div><div class="game-controls">'+(!over?'<button class="primary" id="hit">اسحب ورقة</button><button id="stand">قف</button>':'<button class="primary" id="again">جولة جديدة</button>')+'</div>'+note;
        if(!over){document.getElementById('hit').onclick=()=>{player.push(draw());if(total(player)>=21)finish();else render();};document.getElementById('stand').onclick=finish;}
        else document.getElementById('again').onclick=start;
      };
      const finish=()=>{while(total(dealer)<17)dealer.push(draw());over=true;render();};
      const start=()=>{player=[draw(),draw()];dealer=[draw(),draw()];over=false;render();if(total(player)===21)finish();};
      start();
    } else if(game==='mines'){
      let bombs=[],revealed=[],ended=false,safe=0;
      const start=()=>{
        bombs=[];while(bombs.length<4){const n=rand(25);if(!bombs.includes(n))bombs.push(n);}
        revealed=[];ended=false;safe=0;render();
      };
      const render=()=>{
        show(title('💣 Mines')+'<div class="game-result" id="mineStatus">اختر مربّعاً وتجنّب الألغام الأربعة</div><div class="mine-grid" id="mineGrid">'+Array.from({length:25},(_,i)=>'<button data-cell="'+i+'">?</button>').join('')+'</div><div class="game-controls"><button id="mineReset">إعادة اللعبة</button></div>'+note);
        area.querySelectorAll('[data-cell]').forEach(b=>b.onclick=()=>{
          const n=Number(b.dataset.cell);if(ended||revealed.includes(n))return;
          revealed.push(n);
          if(bombs.includes(n)){ended=true;area.querySelectorAll('[data-cell]').forEach(x=>{const k=Number(x.dataset.cell);x.textContent=bombs.includes(k)?'💣':revealed.includes(k)?'💎':'·';});document.getElementById('mineStatus').textContent='انفجر لغم! انتهت الجولة.';}
          else{safe++;b.textContent='💎';b.disabled=true;document.getElementById('mineStatus').textContent='آمن! المربعات الآمنة: '+safe+'/21';if(safe===21){ended=true;document.getElementById('mineStatus').textContent='🎉 فزت! كشفت كل المربعات الآمنة.';}}
        });
        document.getElementById('mineReset').onclick=start;
      };
      start();
    } else if(game==='dice'){
      show(title('🎲 النرد')+'<div class="game-result" id="diceResult">اختر توقّعك: النتيجة زوجية أم فردية؟</div><div class="game-controls"><button data-guess="زوجي">زوجي</button><button data-guess="فردي">فردي</button><button class="primary" id="diceRoll">ارمِ النرد</button></div>'+note);
      let guess='';
      area.querySelectorAll('[data-guess]').forEach(b=>b.onclick=()=>{guess=b.dataset.guess;document.getElementById('diceResult').textContent='توقّعك: '+guess;});
      document.getElementById('diceRoll').onclick=()=>{const n=rand(6)+1, parity=n%2?'فردي':'زوجي';document.getElementById('diceResult').textContent='🎲 '+n+' — '+parity+(guess?' — '+(guess===parity?'توقّع صحيح ✓':'توقّع غير صحيح'):'');};
    } else if(game==='plinko'){
      show(title('💎 Plinko')+'<div class="game-result" id="plinkoResult">أسقط الكرة وشاهد أين تستقر</div><div class="plinko-board">'+Array.from({length:7},()=>'<span>•</span>').join('')+'</div><div class="game-controls"><button class="primary" id="dropBall">أسقط الكرة</button></div>'+note);
      document.getElementById('dropBall').onclick=()=>{
        let path='',slot=0;
        for(let i=0;i<6;i++){const right=rand(2);slot+=right;path+=right?'↘ ':'↙ ';}
        const multipliers=['x5','x2','x1','x0.5','x1','x2','x5'];
        document.getElementById('plinkoResult').textContent=path+' — الخانة '+(slot+1)+' — '+multipliers[slot];
      };

    } else if(game==='crash'){
      let running=false,cashed=false,crashAt=1.2,t=1,timer=null;
      show(title('🚀 Rocket Rush')+'<div class="arcade-panel"><div class="rocket-track"><div class="rocket" id="rocket">🚀</div></div><div class="arcade-display"><div class="multiplier" id="rocketMult">1.00x</div><div class="arcade-sub" id="rocketStatus">اضغط ابدأ وشاهد الصاروخ يرتفع!</div></div><button class="arcade-action" id="rocketStart">🚀 ابدأ الجولة</button><button class="arcade-action" id="rocketCash" disabled>احجز النتيجة</button></div>'+note);
      const start=()=>{if(running)return;running=true;cashed=false;t=1;crashAt=1.12+Math.random()*4.5;document.getElementById('rocketStart').disabled=true;document.getElementById('rocketCash').disabled=false;document.getElementById('rocketStatus').textContent='الصاروخ ينطلق...';timer=setInterval(()=>{t+=.025;const m=Math.exp(t*.22);const mult=document.getElementById('rocketMult'),rocket=document.getElementById('rocket');if(mult)mult.textContent=m.toFixed(2)+'x';if(rocket)rocket.style.bottom=Math.min(78,t*14)+'%';if(t>=crashAt){clearInterval(timer);running=false;const st=document.getElementById('rocketStatus');if(st)st.textContent='💥 انتهت الجولة عند '+m.toFixed(2)+'x';document.getElementById('rocketCash').disabled=true;document.getElementById('rocketStart').disabled=false;}},100);};
      document.getElementById('rocketStart').onclick=start;
      document.getElementById('rocketCash').onclick=()=>{if(!running||cashed)return;cashed=true;clearInterval(timer);running=false;document.getElementById('rocketStatus').textContent='🎉 حجزت النتيجة عند '+Math.exp(t*.22).toFixed(2)+'x';document.getElementById('rocketCash').disabled=true;document.getElementById('rocketStart').disabled=false;};
    } else if(game==='tower'){
      let floor=0,done=false;
      const draw=()=>{show(title('🏰 Tower Climb')+'<div class="arcade-panel"><div class="arcade-display"><div class="arcade-big" id="towerLevel">🏰 '+floor+'/8</div><div class="arcade-sub">اصعد طابقاً بعد طابق دون الوقوع في الفخ!</div></div><div class="tower-steps">'+Array.from({length:8},(_,i)=>'<span>'+(i<floor?'✨':i===floor?'🧍':'🔒')+'</span>').join('')+'</div><div class="game-controls"><button class="arcade-action" id="towerUp" '+(done?'disabled':'')+'>⬆️ اصعد</button><button class="arcade-action" id="towerTake">🏆 أنهِ التحدي</button></div><div class="game-result" id="towerMsg">'+(done?'انتهت الجولة':'كل طابق يحمل مفاجأة!')+'</div></div>'+note);document.getElementById('towerUp').onclick=()=>{if(done)return;if(Math.random()<.22){done=true;document.getElementById('towerMsg').textContent='💥 وقعت في الفخ عند الطابق '+(floor+1);document.getElementById('towerUp').disabled=true;}else{floor++;document.getElementById('towerLevel').textContent='🏰 '+floor+'/8';document.querySelectorAll('.tower-steps span')[floor-1].textContent='✨';if(floor===8){done=true;document.getElementById('towerMsg').textContent='👑 وصلت إلى القمة! انتصار كامل';document.getElementById('towerUp').disabled=true;}}};document.getElementById('towerTake').onclick=()=>{done=true;document.getElementById('towerMsg').textContent='🏆 أنهيت الجولة عند الطابق '+floor;document.getElementById('towerUp').disabled=true;};};
      draw();
    } else if(game==='wheel'){
      const prizes=['x2','x3','x5','x0.5','x10','x1','x4','x0'];
      show(title('🎡 Wheel of Fortune')+'<div class="arcade-panel"><div class="arcade-display"><div class="arcade-sub">العجلة الذهبية — أدرها واكتشف الجائزة</div></div><div class="wheel-disc" id="fortuneWheel"><span>★</span></div><button class="arcade-action" id="wheelSpin">🎡 أدر العجلة</button><div class="game-result" id="wheelResult">جاهز للدوران؟</div></div>'+note);
      let spinning=false;document.getElementById('wheelSpin').onclick=()=>{if(spinning)return;spinning=true;const b=document.getElementById('wheelSpin');b.disabled=true;const index=rand(prizes.length);const wheel=document.getElementById('fortuneWheel');wheel.style.transform='rotate('+(1440+index*45+Math.random()*30)+'deg)';setTimeout(()=>{const out=document.getElementById('wheelResult');if(out)out.textContent='🎉 الجائزة: '+prizes[index];const btn=document.getElementById('wheelSpin');if(btn)btn.disabled=false;spinning=false;},3600);};
    } else if(game==='coinflip'){
      show(title('🪙 Coin Flip Duel')+'<div class="arcade-panel"><div class="arcade-display"><div class="arcade-big" id="coin">🪙</div><div class="arcade-sub" id="coinStatus">اختر وجه العملة قبل رميها</div></div><div class="game-controls"><button data-side="وجه">👑 وجه</button><button data-side="كتابة">⭐ كتابة</button></div><button class="arcade-action" id="coinToss">اقذف العملة</button><div class="game-result" id="coinResult"></div></div>'+note);
      let choice='';area.querySelectorAll('[data-side]').forEach(b=>b.onclick=()=>{choice=b.dataset.side;document.getElementById('coinStatus').textContent='اختيارك: '+choice;});document.getElementById('coinToss').onclick=()=>{const c=document.getElementById('coin');c.style.transform='rotateY(1080deg) scale(1.25)';c.style.transition='transform 1s';setTimeout(()=>{const result=Math.random()<.5?'وجه':'كتابة';c.textContent=result==='وجه'?'👑':'⭐';c.style.transform='rotateY(0) scale(1)';document.getElementById('coinResult').textContent='النتيجة: '+result+(choice?' — '+(choice===result?'أحسنت!':'لم تصب هذه المرة'):'');},950);};
    } else if(game==='hilo'){
      const deck=()=>rand(13)+1;let current=deck(),locked=false,streak=0;
      const face=n=>n===1?'A':n===11?'J':n===12?'Q':n===13?'K':n;
      const draw=()=>show(title('⬆️ High or Low')+'<div class="arcade-panel"><div class="arcade-display"><div class="arcade-big" id="hiloCard">🂠 '+face(current)+'</div><div class="arcade-sub">هل الورقة القادمة أعلى أم أقل؟</div><div class="multiplier">سلسلة التوقعات: '+streak+'</div></div><div class="game-controls"><button class="arcade-action" id="hiloHigh">⬆️ أعلى</button><button class="arcade-action" id="hiloLow">⬇️ أقل</button></div><div class="game-result" id="hiloResult">توقّع الورقة القادمة</div><button class="arcade-action" id="hiloNext">ابدأ من جديد</button></div>'+note);
        const guess=dir=>{if(locked)return;locked=true;const next=deck();const ok=dir==='high'?next>current:next<current;document.getElementById('hiloCard').textContent='🂠 '+face(next);document.getElementById('hiloResult').textContent=next===current?'تعادل — لا تغيير':ok?'🎉 توقّع صحيح!':'انتهت السلسلة';if(next!==current){if(ok)streak++;else streak=0;}current=next;document.querySelectorAll('#hiloHigh,#hiloLow').forEach(b=>b.disabled=true);};
        document.getElementById('hiloHigh').onclick=()=>guess('high');document.getElementById('hiloLow').onclick=()=>guess('low');document.getElementById('hiloNext').onclick=()=>{current=deck();streak=0;locked=false;draw();};
      };draw();
    } else if(game==='baccarat'){
      const card=()=>rand(13)+1;const value=n=>n>9?0:n===1?1:n;const hand=()=>[card(),card()];
      const p=hand(),b=hand(),ps=p.reduce((a,n)=>a+value(n),0)%10,bs=b.reduce((a,n)=>a+value(n),0)%10;
      const fmt=a=>a.map(n=>n===1?'A':n>10?['J','Q','K'][n-11]:n).join('　');
      const result=ps>bs?'🎉 اللاعب يفوز':bs>ps?'🏆 البنك يفوز':'🤝 تعادل';
      show(title('🎴 Baccarat')+'<div class="arcade-panel"><div class="cards">أوراق اللاعب<br>'+fmt(p)+'<br><strong>'+ps+'</strong></div><div class="cards">أوراق البنك<br>'+fmt(b)+'<br><strong>'+bs+'</strong></div><div class="game-result">'+result+'</div><button class="arcade-action" id="baccaratAgain">جولة جديدة</button></div>'+note);
      document.getElementById('baccaratAgain').onclick=()=>btn.click();
    } else if(game==='keno'){
      const picks=new Set();let drawn=[];
      const render=()=>{show(title('🎯 Golden Keno')+'<div class="arcade-panel"><div class="arcade-sub">اختار 5 أرقام ثم اسحب الكرات</div><div class="mine-grid" id="kenoGrid">'+Array.from({length:25},(_,i)=>'<button data-keno="'+(i+1)+'" style="'+(picks.has(i+1)?'background:#d6a83c;color:#171108':'')+'">'+(i+1)+'</button>').join('')+'</div><div class="game-result" id="kenoResult">'+(drawn.length?'الأرقام المسحوبة: '+drawn.join(' · '):'اختار خمسة أرقام')+'</div><button class="arcade-action" id="kenoDraw" '+(picks.size!==5?'disabled':'')+'>🎱 اسحب الأرقام</button><button id="kenoReset">جولة جديدة</button></div>'+note);
        area.querySelectorAll('[data-keno]').forEach(b=>b.onclick=()=>{const n=Number(b.dataset.keno);if(picks.has(n))picks.delete(n);else if(picks.size<5)picks.add(n);render();});
        document.getElementById('kenoDraw').onclick=()=>{drawn=[];while(drawn.length<5){const n=rand(25)+1;if(!drawn.includes(n))drawn.push(n);}const hits=drawn.filter(n=>picks.has(n)).length;document.getElementById('kenoResult').textContent='الأرقام: '+drawn.join(' · ')+' — أصبت '+hits+' من 5!';document.getElementById('kenoDraw').disabled=true;};
        document.getElementById('kenoReset').onclick=()=>{picks.clear();drawn=[];render();};
      };render();
    } else if(game==='memory'){
      const icons=['💎','🦁','👑','🍀','🔥','🌟'];let deck=[...icons,...icons].sort(()=>Math.random()-.5),opened=[],matched=new Set(),moves=0,lock=false;
      const render=()=>{show(title('🧠 Memory Match')+'<div class="arcade-panel"><div class="arcade-sub">اكشف الأزواج المتشابهة بأقل عدد من المحاولات</div><div class="mine-grid" id="memoryGrid">'+deck.map((v,i)=>'<button data-memory="'+i+'" style="font-size:25px">'+(matched.has(i)||opened.includes(i)?v:'❔')+'</button>').join('')+'</div><div class="game-result" id="memoryStatus">المحاولات: '+moves+' · الأزواج: '+matched.size/2+'/6</div><button class="arcade-action" id="memoryReset">إعادة اللعب</button></div>'+note);
        area.querySelectorAll('[data-memory]').forEach(b=>b.onclick=()=>{const i=Number(b.dataset.memory);if(lock||matched.has(i)||opened.includes(i))return;opened.push(i);if(opened.length===2){moves++;if(deck[opened[0]]===deck[opened[1]]){opened.forEach(x=>matched.add(x));opened=[];render();if(matched.size===12)document.getElementById('memoryStatus').textContent='🏆 ممتاز! أكملت كل الأزواج في '+moves+' محاولة.';}else{lock=true;const pair=[...opened];render();setTimeout(()=>{opened=[];lock=false;render();},750);}}else render();});
        document.getElementById('memoryReset').onclick=()=>{deck=[...icons,...icons].sort(()=>Math.random()-.5);opened=[];matched.clear();moves=0;lock=false;render();};
      };render();
    } else if(game==='scratch'){
      let revealed=new Set(),symbols=Array.from({length:9},()=>['💎','🍀','👑','⭐','7️⃣'][rand(5)]);
      const render=()=>{show(title('✨ Golden Scratch')+'<div class="arcade-panel"><div class="arcade-sub">اكشف الخانات التسع وابحث عن ثلاثة رموز متطابقة</div><div class="mine-grid" id="scratchGrid">'+symbols.map((v,i)=>'<button data-scratch="'+i+'" style="font-size:25px">'+(revealed.has(i)?v:'❔')+'</button>').join('')+'</div><div class="game-result" id="scratchStatus">الخانات المكشوفة: '+revealed.size+'/9</div><button class="arcade-action" id="scratchReset">بطاقة جديدة</button></div>'+note);
        area.querySelectorAll('[data-scratch]').forEach(b=>b.onclick=()=>{revealed.add(Number(b.dataset.scratch));render();if(revealed.size===9){const counts={};symbols.forEach(s=>counts[s]=(counts[s]||0)+1);const best=Math.max(...Object.values(counts));document.getElementById('scratchStatus').textContent=best>=3?'🎉 وجدت '+best+' رموز متطابقة!':'انتهت البطاقة — جرّب بطاقة جديدة.';}});
        document.getElementById('scratchReset').onclick=()=>{revealed.clear();symbols=Array.from({length:9},()=>['💎','🍀','👑','⭐','7️⃣'][rand(5)]);render();};
      };render();
    } else if(game==='poker'){
      const suits=['♠','♥','♦','♣'], ranks=['2','3','4','5','6','7','8','9','10','J','Q','K','A'];
      const deal=()=>{
        const deck=Array.from({length:52},(_,i)=>({r:i%13+2,s:suits[Math.floor(i/13)]}));
        for(let i=deck.length-1;i>0;i--){const j=rand(i+1);[deck[i],deck[j]]=[deck[j],deck[i]];}
        return deck.slice(0,5);
      };
      const evaluate=hand=>{
        const counts={};hand.forEach(c=>counts[c.r]=(counts[c.r]||0)+1);
        const groups=Object.entries(counts).map(([r,n])=>({r:Number(r),n})).sort((a,b)=>b.n-a.n||b.r-a.r);
        const flush=hand.every(c=>c.s===hand[0].s);
        const nums=hand.map(c=>c.r).sort((a,b)=>a-b);
        const unique=[...new Set(nums)];
        let straightHigh=0;
        if(unique.length===5){
          if(unique[4]-unique[0]===4)straightHigh=unique[4];
          else if(unique.join(',')==='2,3,4,5,14')straightHigh=5;
        }
        if(straightHigh&&flush)return {rank:8,tie:[straightHigh],name:'تسلسل من نفس النوع'};
        if(groups[0].n===4)return {rank:7,tie:[groups[0].r,groups[1].r],name:'أربع أوراق متشابهة'};
        if(groups[0].n===3&&groups[1].n===2)return {rank:6,tie:[groups[0].r,groups[1].r],name:'فل هاوس'};
        if(flush)return {rank:5,tie:nums.slice().sort((a,b)=>b-a),name:'فلاش'};
        if(straightHigh)return {rank:4,tie:[straightHigh],name:'تسلسل'};
        if(groups[0].n===3)return {rank:3,tie:[groups[0].r,...groups.slice(1).map(g=>g.r).sort((a,b)=>b-a)],name:'ثلاثة متشابهة'};
        if(groups[0].n===2&&groups[1].n===2)return {rank:2,tie:[Math.max(groups[0].r,groups[1].r),Math.min(groups[0].r,groups[1].r),groups[2].r],name:'زوجان'};
        if(groups[0].n===2)return {rank:1,tie:[groups[0].r,...groups.slice(1).map(g=>g.r).sort((a,b)=>b-a)],name:'زوج'};
        return {rank:0,tie:nums.slice().sort((a,b)=>b-a),name:'أعلى ورقة'};
      };
      const compare=(a,b)=>{
        if(a.rank!==b.rank)return a.rank>b.rank?1:-1;
        for(let i=0;i<Math.max(a.tie.length,b.tie.length);i++){
          const x=a.tie[i]||0,y=b.tie[i]||0;
          if(x!==y)return x>y?1:-1;
        }
        return 0;
      };
      const start=()=>{
        const player=deal(),dealer=deal(),p=evaluate(player),d=evaluate(dealer);
        const outcome=compare(p,d);
        const result=outcome>0?'🎉 فزت!':outcome<0?'الموزّع فاز':'تعادل';
        const cards=hand=>hand.map(c=>ranks[c.r-2]+c.s).join('　');
        show(title('♠️ Poker — خمس أوراق')+'<div class="cards">أوراقك<br>'+cards(player)+'</div><div class="cards">أوراق الموزّع<br>'+cards(dealer)+'</div><div class="game-result">يدك: '+p.name+'<br>يد الموزّع: '+d.name+'<br>'+result+'</div><div class="game-controls"><button class="primary" id="pokerAgain">جولة جديدة</button></div>'+note);
        document.getElementById('pokerAgain').onclick=start;
      };
      start();
    } else if(game.startsWith('variant_')){
      const number=Number(game.slice(8)),mode=number%5;
      const adjectives=['Golden','Mystic','Royal','Neon','Dragon','Crystal','Lucky','Ancient','Cosmic','Emerald','Phoenix','Diamond','Velvet','Thunder','Sapphire','Wild','Secret','Imperial','Sunset','Midnight','Ocean','Solar','Jade','Ruby','Silver','Turbo','Magic','Legend','Jungle','Arctic','Desert','Galaxy','Fortune','Shadow','Electric','Celestial','Treasure','Inferno','Glacier','Majestic','Eternal','Violet','Scarlet','Storm','Goldenfire','Moonlit','Starlight','Hidden','Crown','Mirage'];
      const nouns=['Reels','Fortune','Temple','Treasures','Legends','Quest','Jackpot','Kingdom','Riches','Adventure','Empire','Vault','Wonders','Rush','Odyssey','Crown','Islands','Mystery','Festival','Dreams','Dynasty','Sands','Gems','Safari','Palace','Heist','Harbor','Arena','Expedition','Manor'];
      const name=adjectives[Math.floor((number-1)/30)]+' '+nouns[(number-1)%30];
      let round=0;
      const render=message=>{
        let body='';
        if(mode===0)body='<div class="slot-cabinet"><div class="slot-marquee">'+name.toUpperCase()+'</div><div class="slot-reels" id="variantReels">'+Array.from({length:5},()=>'<div class="slot-reel">❔</div>').join('')+'</div><button class="slot-lever" id="variantAction">🎰 SPIN</button></div>';
        else if(mode===1)body='<div class="arcade-panel"><div class="arcade-sub">دوّر العجلة واكتشف الرمز</div><div class="game-result" id="variantResult">🎡</div><button class="arcade-action" id="variantAction">دوّر العجلة</button></div>';
        else if(mode===2)body='<div class="arcade-panel"><div class="arcade-sub">ارمِ النرد وشاهد النتيجة</div><div class="game-result" id="variantResult">🎲 🎲</div><button class="arcade-action" id="variantAction">ارمِ النرد</button></div>';
        else if(mode===3)body='<div class="arcade-panel"><div class="arcade-sub">افتح الصناديق التسعة وابحث عن الجوهرة</div><div class="mine-grid">'+Array.from({length:9},(_,i)=>'<button data-vpick="'+i+'">❔</button>').join('')+'</div><div class="game-result" id="variantResult">اختر صندوقاً</div><button id="variantAction">جولة جديدة</button></div>';
        else body='<div class="arcade-panel"><div class="arcade-sub">اختر خمسة أرقام ثم اكشف السحب</div><div class="mine-grid">'+Array.from({length:25},(_,i)=>'<button data-vnum="'+(i+1)+'">'+(i+1)+'</button>').join('')+'</div><div class="game-result" id="variantResult">اختر 5 أرقام</div><button class="arcade-action" id="variantAction" disabled>اسحب الأرقام</button></div>';
        show(title(name+' — '+(['Slots','Wheel','Dice','Treasure','Keno'][mode]))+'<div class="arcade-panel">'+body+'</div>'+note);
      };
      const selected=new Set();let treasure=[];
      render('ابدأ اللعب');
      if(mode===0){
        document.getElementById('variantAction').onclick=()=>{const s=['💎','🍒','👑','🔔','⭐','7️⃣','🍀','🦁'];document.getElementById('variantReels').innerHTML=Array.from({length:5},()=>'<div class="slot-reel">'+s[rand(s.length)]+'</div>').join('');};
      }else if(mode===1){
        document.getElementById('variantAction').onclick=()=>{const s=['💎','👑','🍀','⭐','🔥','🎁','🦁','🏆'];document.getElementById('variantResult').textContent=s[rand(s.length)];};
      }else if(mode===2){
        document.getElementById('variantAction').onclick=()=>{const a=rand(6)+1,b=rand(6)+1;document.getElementById('variantResult').textContent='🎲 '+a+'  +  🎲 '+b+'  =  '+(a+b);};
      }else if(mode===3){
        treasure=Array.from({length:9},()=> '🪙');treasure[rand(9)]='💎';
        area.querySelectorAll('[data-vpick]').forEach(b=>b.onclick=()=>{const i=Number(b.dataset.vpick);b.textContent=treasure[i];b.disabled=true;document.getElementById('variantResult').textContent=treasure[i]==='💎'?'💎 وجدت الجوهرة!':'واصل البحث عن الجوهرة';});
        document.getElementById('variantAction').onclick=()=>{render();treasure=Array.from({length:9},()=> '🪙');treasure[rand(9)]='💎';area.querySelectorAll('[data-vpick]').forEach(b=>b.onclick=()=>{const i=Number(b.dataset.vpick);b.textContent=treasure[i];b.disabled=true;document.getElementById('variantResult').textContent=treasure[i]==='💎'?'💎 وجدت الجوهرة!':'واصل البحث عن الجوهرة';});};
      }else{
        area.querySelectorAll('[data-vnum]').forEach(b=>b.onclick=()=>{const v=Number(b.dataset.vnum);if(selected.has(v))selected.delete(v);else if(selected.size<5)selected.add(v);b.style.background=selected.has(v)?'#d6a83c':'';const action=document.getElementById('variantAction');action.disabled=selected.size!==5;document.getElementById('variantResult').textContent='الأرقام المختارة: '+[...selected].join(' · ');});
        document.getElementById('variantAction').onclick=()=>{const draw=[];while(draw.length<5){const v=rand(25)+1;if(!draw.includes(v))draw.push(v);}document.getElementById('variantResult').textContent='السحب: '+draw.join(' · ')+' — إصاباتك: '+draw.filter(v=>selected.has(v)).length;};
      }
    }
    area.scrollIntoView({behavior:'smooth',block:'nearest'});
  }));
})();
