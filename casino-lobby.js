(() => {
 const boot=()=>{
  const games=document.getElementById('gamesCard'),wrap=document.querySelector('main.wrap');
  if(!games||!wrap||document.getElementById('gcHero'))return;
  const auth=document.getElementById('authCard');
  if(auth)wrap.insertBefore(games,auth);
  const side=document.createElement('aside');side.id='gcSide';
  side.innerHTML='<div class="gc-side-brand">✦ GOLDEN CASINO</div><nav class="gc-side-menu"><a class="gc-side-link active" data-filter="all">🏠 <span>كل الألعاب</span></a><a class="gc-side-link" data-filter="slots">🎰 <span>ألعاب السلوتس</span></a><a class="gc-side-link" data-filter="table">🎲 <span>ألعاب الطاولة</span></a><a class="gc-side-link" data-filter="instant">💎 <span>الألعاب السريعة</span></a><a class="gc-side-link" data-favs="1">♥ <span>المفضلة</span></a><a class="gc-side-link" data-login="1">👤 <span>حساب اللاعب</span></a></nav><div class="gc-side-note">ألعاب تفاعلية مستقلة<br>رصيد افتراضي فقط · لا إيداع ولا سحب</div>';
  wrap.append(side);
  const hero=document.createElement('section');hero.className='gc-hero';hero.id='gcHero';
  hero.innerHTML='<div class="gc-hero-copy"><div class="gc-kicker">WELCOME TO THE GOLDEN WORLD</div><h1>عالمك… لعبتك… حظّك</h1><p>اكتشف مجموعة ألعاب تفاعلية برسوم متحركة وأجواء كازينو فاخرة. اختر لعبتك وابدأ التجربة.</p><button type="button" id="gcFeatured">العب Golden Lion Reels</button></div>';
  games.prepend(hero);
  const toolbar=document.createElement('div');toolbar.className='gc-toolbar';
  toolbar.innerHTML='<div class="gc-search"><input id="gcSearch" type="search" placeholder="ابحث عن لعبة..." aria-label="ابحث عن لعبة"></div><div class="gc-filter"><button class="active" data-filter="all">الكل</button><button data-filter="slots">Slots</button><button data-filter="table">Table</button><button data-filter="instant">Instant</button></div>';
  hero.after(toolbar);
  const getFavorites=()=>{try{const value=JSON.parse(localStorage.getItem('gc-favorites')||'[]');return Array.isArray(value)?value.filter(x=>typeof x==='string'):[];}catch(_){return[];}};
  const setFavorites=value=>{try{localStorage.setItem('gc-favorites',JSON.stringify(value));}catch(_){}};
  const sections=[...games.querySelectorAll('.game-category')];
  const artMap={'slot_lion':['🦁',' #8d4a13','#28130e'],'slot_dragon':['🐉','#8c251d','#1c101a'],'slot_olympus':['⚡','#3b5b94','#141b38'],'slot_fishing':['🐠','#14677a','#10243c'],'slot_candy':['🍭','#9a326d','#35152f'],'slot_star':['🌟','#594c9d','#191634'],'slot_dogs':['🐶','#986326','#32200d'],'slot_book':['📜','#98732c','#32200d'],'slot_fruits':['🍒','#a33235','#30151d'],'slot_lady':['👑','#75529c','#24152f'],'slot_jungle':['🌴','#26704d','#10271e'],'slot_moon':['🌙','#405b8e','#141b36'],'slot_vault':['💰','#9b7725','#33230c'],'slots':['🎰','#8a6326','#25180c'],'roulette':['🎡','#246d54','#10241d'],'blackjack':['🃏','#384f83','#151d35'],'poker':['♠️','#3c4c70','#151c2d'],'mines':['💣','#80533a','#281a18'],'dice':['🎲','#416f7b','#14272d'],'plinko':['💎','#39778a','#142532'],'crash':['🚀','#9c3d29','#27111b'],'tower':['🏰','#8b642e','#251a0e'],'wheel':['🎡','#a77a27','#30200b'],'coinflip':['🪙','#a28b43','#211b0c'],'hilo':['🂡','#3b6992','#121e36'],'baccarat':['🎴','#2c8060','#10251d'],'keno':['🎯','#386f88','#10232d'],'memory':['🧠','#69549b','#21162e'],'scratch':['✨','#9a702a','#2b1c08']};
  games.querySelectorAll('button[data-game]').forEach(btn=>{
   const key=btn.dataset.game, art=artMap[key]||['🎮','#69512b','#1b1a20'];
   const originalLabel=btn.textContent.replace(/\s*العب الآن\s*/,'').trim();
   const nameMap={slot_lion:'Golden Lion Reels',slot_candy:'Sugar Rush Carnival',slot_olympus:'Thunder Gods Reels',slot_fishing:'Ocean Treasure Hunt',slot_star:'Starlight Empress',slot_dogs:'Puppy Gold Parade',slot_book:'Ra’s Golden Scroll',slot_fruits:'Fruit Blaze 7',slot_lady:'Lady Fortune Deluxe',slot_dragon:'Dragonfire Riches',slot_jungle:'Emerald Jungle Quest',slot_moon:'Moonlit Mysteries',slot_vault:'Vault of Fortune',slots:'Golden Classic Reels',roulette:'Golden Roulette',blackjack:'Royal Blackjack',poker:'Royal Poker',mines:'Diamond Mines',dice:'Lucky Dice',plinko:'Gem Drop Plinko',crash:'Rocket Rush',tower:'Tower Climb',wheel:'Wheel of Fortune',coinflip:'Coin Flip Duel',hilo:'High or Low',baccarat:'Golden Baccarat',keno:'Golden Keno',memory:'Memory Match',scratch:'Golden Scratch'};
   const label=nameMap[key]||originalLabel;
   btn.dataset.art=art[0];btn.style.setProperty('--art1',art[1]);btn.style.setProperty('--art2',art[2]);
   const gameArt=btn.querySelector('.gc-game-art');btn.innerHTML='<span class="gc-play">PLAY</span><span class="gc-game-name"></span><span class="gc-game-meta">FREE PLAY · POINTS</span>';if(gameArt)btn.prepend(gameArt);
   btn.querySelector('.gc-game-name').textContent=label;
   const fav=document.createElement('span');fav.className='gc-fav';fav.setAttribute('role','button');fav.setAttribute('tabindex','0');fav.setAttribute('aria-label','إضافة للمفضلة');fav.textContent='☆';btn.append(fav);
   fav.addEventListener('click',e=>{e.stopPropagation();const list=getFavorites();const at=list.indexOf(key);if(at>=0)list.splice(at,1);else list.push(key);setFavorites(list);fav.textContent=at>=0?'☆':'★';filter();});
   fav.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();fav.click();}});
   fav.textContent=getFavorites().includes(key)?'★':'☆';
   btn.dataset.search=label.toLowerCase();
  });
  sections.forEach((s,i)=>{s.dataset.category=['slots','table','instant'][i]||'all';});
  const empty=document.createElement('div');empty.className='gc-empty';empty.textContent='ما لقيناش ألعاب مطابقة للبحث.';toolbar.after(empty);
  let active='all',favorites=false;
  const filter=()=>{
   const q=(document.getElementById('gcSearch').value||'').trim().toLowerCase();let count=0;
   sections.forEach(section=>{
    let visible=false;
    section.querySelectorAll('button[data-game]').forEach(btn=>{
     const fav=(getFavorites()).includes(btn.dataset.game);
     const ok=(active==='all'||section.dataset.category===active)&&(!favorites||fav)&&(!q||btn.dataset.search.includes(q));
     btn.classList.toggle('gc-hidden',!ok);if(ok){visible=true;count++;}
    });
    section.classList.toggle('gc-hidden',!visible);
   });
   empty.style.display=count?'none':'block';
   document.querySelectorAll('[data-filter]').forEach(b=>b.classList.toggle('active',b.dataset.filter===active));
  };
  document.getElementById('gcSearch').addEventListener('input',filter);
  document.querySelectorAll('[data-filter]').forEach(b=>b.addEventListener('click',()=>{active=b.dataset.filter;favorites=false;filter();}));
  side.querySelector('[data-favs]').addEventListener('click',()=>{favorites=!favorites;active='all';filter();});
  side.querySelector('[data-login]').addEventListener('click',()=>document.getElementById('authCard')?.scrollIntoView({behavior:'smooth'}));
  document.getElementById('gcFeatured').addEventListener('click',()=>games.querySelector('[data-game="slot_lion"]')?.click());
  games.querySelectorAll('button[data-game]').forEach(btn=>{
   const old=btn.onclick;
   btn.addEventListener('contextmenu',e=>e.preventDefault());
   btn.addEventListener('dblclick',()=>{});
  });
  filter();
 };
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot);else boot();
})();