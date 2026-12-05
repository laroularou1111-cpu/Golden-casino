(() => {
  const games = document.getElementById('gamesCard');
  if (!games) return;
  const row = games.querySelector('.row');
  if (!row) return;
  const style = document.createElement('style');
  style.textContent = `
    #gamesCard .casino-categories{display:block}
    #gamesCard .game-category{margin:20px 0;padding:15px;border:1px solid #59451b;border-radius:16px;background:linear-gradient(145deg,#19150d,#0e0d0a)}
    #gamesCard .category-heading{display:flex;justify-content:space-between;gap:10px;flex-wrap:wrap;margin-bottom:13px}
    #gamesCard .category-heading h3{margin:0;color:#f4d477}
    #gamesCard .category-games{display:grid;grid-template-columns:repeat(auto-fill,minmax(145px,1fr));gap:11px}
    #gamesCard button[data-game]{min-height:105px;border:1px solid #806323;border-radius:14px;background:linear-gradient(145deg,#4b3515,#17120b);color:#ffe6a0;font-weight:800;padding:14px;cursor:pointer}
    #gamesCard button[data-game]:before{content:attr(data-art);display:block;font-size:32px;margin-bottom:7px}
    #gameArea{margin-top:18px;padding:18px;border:1px solid #c99b37;border-radius:18px;background:radial-gradient(ellipse at top,#49300d,#100e09);text-align:center}
    #gameArea .game-title{font-size:23px;color:#ffe39a;margin:8px 0 18px}
    #gameArea .game-result{font-size:32px;min-height:72px;padding:18px;color:#ffe39a}
    #gameArea .game-controls{display:flex;justify-content:center;gap:10px;flex-wrap:wrap}
    #gameArea button{min-width:130px;padding:13px;border-radius:10px;background:linear-gradient(#f5d477,#a76b16);color:#211506;font-weight:900}
    #gameArea .game-note{font-size:12px;color:#c9bd9d;margin-top:15px}
    #gameArea .game-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;max-width:360px;margin:12px auto}
    #gameArea .game-grid button{min-width:0;min-height:62px;font-size:23px}
    @media(max-width:450px){#gamesCard .category-games{grid-template-columns:repeat(2,minmax(0,1fr))}}
  `;
  document.head.append(style);
  const categories = [
    {title:'🎰 ألعاب السلوتس والبكرات',desc:'ماكينات بمواضيع ورموز متنوعة',games:[
      ['Lion Megaways Gold','slot_lion','🦁'],['Sugar Rush Carnival','slot_candy','🍬'],['Thunder Gods Reels','slot_olympus','⚡'],['Ocean Treasure Hunt','slot_fishing','🐠'],['Starlight Empress','slot_star','🌟'],['Puppy Gold Parade','slot_dogs','🐶'],['Golden Scroll','slot_book','📜'],['Fruit Blaze 7','slot_fruits','🍒'],['Lady Fortune Deluxe','slot_lady','👑'],['Dragonfire Riches','slot_dragon','🐉'],['Emerald Jungle Quest','slot_jungle','🌴'],['Moonlit Mysteries','slot_moon','🌙'],['Vault of Fortune','slot_vault','💰'],['Golden Classic Reels','slots','🎰']
    ]},
    {title:'🎡 ألعاب الطاولة والكازينو',desc:'روليت وورق وتحديات كلاسيكية',games:[
      ['Golden Roulette','roulette','🎡'],['Royal Blackjack','blackjack','🃏'],['Royal Poker','poker','♠️']
    ]},
    {title:'💎 ألعاب سريعة وفورية',desc:'جولات قصيرة وتفاعلية',games:[
      ['Diamond Mines','mines','💣'],['Lucky Dice','dice','🎲'],['Gem Drop Plinko','plinko','💎'],['Rocket Rush','crash','🚀'],['Tower Climb','tower','🏰'],['Wheel of Fortune','wheel','🎡'],['Coin Flip Duel','coinflip','🪙'],['High or Low','hilo','🂡'],['Golden Baccarat','baccarat','🎴'],['Golden Keno','keno','🎯'],['Memory Match','memory','🧠'],['Golden Scratch','scratch','✨']
    ]}
  ];
  const adjectives=['Golden','Mystic','Royal','Neon','Dragon','Crystal','Lucky','Ancient','Cosmic','Emerald','Phoenix','Diamond','Velvet','Thunder','Sapphire','Wild','Secret','Imperial','Sunset','Midnight','Ocean','Solar','Jade','Ruby','Silver','Turbo','Magic','Legend','Jungle','Arctic','Desert','Galaxy','Fortune','Shadow','Electric','Celestial','Treasure','Inferno','Glacier','Majestic','Eternal','Violet','Scarlet','Storm','Goldenfire','Moonlit','Starlight','Hidden','Crown','Mirage'];
  const nouns=['Reels','Fortune','Temple','Treasures','Legends','Quest','Jackpot','Kingdom','Riches','Adventure','Empire','Vault','Wonders','Rush','Odyssey','Crown','Islands','Mystery','Festival','Dreams','Dynasty','Sands','Gems','Safari','Palace','Heist','Harbor','Arena','Expedition','Manor'];
  let count=0;
  for(let a=0;a<adjectives.length&&count<971;a++) for(let n=0;n<nouns.length&&count<971;n++){
    count++;
    const mode=count%5, type=['slots','wheel','dice','treasure','keno'][mode];
    const category=mode===0?0:mode<3?1:2;
    categories[category].games.push([adjectives[a]+' '+nouns[n]+' '+type,'variant_'+String(count).padStart(4,'0'),['🎰','🎡','🎲','💎','🎯'][mode]]);
  }
  row.replaceChildren();row.classList.add('casino-categories');
  categories.forEach(cat=>{
    const section=document.createElement('section');section.className='game-category';
    const heading=document.createElement('div');heading.className='category-heading';
    const h=document.createElement('h3');h.textContent=cat.title;
    const p=document.createElement('p');p.textContent=cat.desc;heading.append(h,p);
    const grid=document.createElement('div');grid.className='category-games';
    cat.games.forEach(([name,key,art])=>{
      const b=document.createElement('button');b.type='button';b.dataset.game=key;b.dataset.art=art;b.textContent=name+' · العب الآن';grid.append(b);
    });
    section.append(heading,grid);row.append(section);
  });
  const area=document.createElement('section');area.id='gameArea';area.className='hidden';games.append(area);
  const rand=n=>Math.floor(Math.random()*n);
  const icons=['🍒','⭐','🔔','💎','7️⃣','🍀','👑','🦁'];
  const draw=(name,key)=>{
    area.classList.remove('hidden');
    let mode=key.startsWith('variant_')?Number(key.slice(8))%5:
      (['slots','slot_lion','slot_candy','slot_olympus','slot_fishing','slot_star','slot_dogs','slot_book','slot_fruits','slot_lady','slot_dragon','slot_jungle','slot_moon','slot_vault'].includes(key)?0:
      (['roulette','blackjack','poker','wheel'].includes(key)?1:2));
    const title=document.createElement('div');title.className='game-title';title.textContent=name;
    const result=document.createElement('div');result.className='game-result';result.textContent=mode===0?'🎰 🎰 🎰':mode===1?'🎡 🃏 ♠️':'✨ اختر وابدأ اللعب';
    const controls=document.createElement('div');controls.className='game-controls';
    const action=document.createElement('button');action.type='button';action.textContent=mode===0?'🎰 تدوير البكرات':mode===1?'ابدأ الجولة':'العب الآن';
    const note=document.createElement('div');note.className='game-note';note.textContent='لعبة ترفيهية مستقلة — لا أموال حقيقية ولا إيداع أو سحب.';
    action.onclick=()=>{
      if(mode===0){const spin=Array.from({length:5},()=>icons[rand(icons.length)]);result.textContent=spin.join('  ');result.style.color=spin.every(x=>x===spin[0])?'#fff08a':'#ffe39a';}
      else if(mode===1){const vals=['🎉 فزت بالجولة!','تعادل — جرب مرة أخرى','هذه الجولة للموزّع','🏆 نتيجة جديدة'];result.textContent=vals[rand(vals.length)];}
      else {const vals=['💎 نتيجة ممتازة!','🍀 حظ موفق في الجولة القادمة','🎯 أصبت الهدف!','✨ جولة جديدة'];result.textContent=vals[rand(vals.length)];}
    };
    const back=document.createElement('button');back.type='button';back.textContent='العودة إلى الألعاب';back.onclick=()=>{area.classList.add('hidden');games.scrollIntoView({behavior:'smooth',block:'start'});};
    controls.append(action,back);area.replaceChildren(title,result,controls,note);area.scrollIntoView({behavior:'smooth',block:'nearest'});
  };
  row.addEventListener('click',e=>{const b=e.target.closest('button[data-game]');if(b)draw(b.textContent.replace(' · العب الآن',''),b.dataset.game);});
})();
