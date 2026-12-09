(() => {
 const boot=()=>{
  const games=document.getElementById('gamesCard'),wrap=document.querySelector('main.wrap');
  if(!games||!wrap||document.getElementById('gcHero'))return;
  const auth=document.getElementById('authCard');
  if(auth)wrap.insertBefore(games,auth);
  const side=document.createElement('aside');side.id='gcSide';
  side.innerHTML='<div class="gc-side-brand">✦ GOLDEN CASINO</div><nav class="gc-side-menu"><a class="gc-side-link active" data-filter="all">🏠 <span>كل الألعاب</span></a><a class="gc-side-link" data-filter="slots">🎰 <span>ألعاب السلوتس</span></a><a class="gc-side-link" data-filter="table">🎲 <span>ألعاب الطاولة</span></a><a class="gc-side-link" data-filter="instant">💎 <span>الألعاب السريعة</span></a><a class="gc-side-link" data-favs="1">♥ <span>المفضلة</span></a><a class="gc-side-link" data-login="1">👤 <span>حساب اللاعب</span></a></nav><div class="gc-side-note">ألعاب تفاعلية مستقلة<br>عملة DT افتراضية فقط · لا إيداع ولا سحب</div>';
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
  const assetMap={slot_lion:'slot_lion.svg',slot_dragon:'slot_dragon.svg',slot_olympus:'slot_olympus.svg',slot_fishing:'slot_fishing.svg',slot_candy:'slot_candy.svg',slot_star:'slot_star.svg',slot_dogs:'slot_dogs.svg',slot_book:'slot_book.svg',slot_fruits:'slot_fruits.svg',slot_lady:'slot_lady.svg',slot_jungle:'slot_jungle.svg',slot_moon:'slot_moon.svg',slot_vault:'slot_vault.svg',slots:'slots.svg',roulette:'roulette.svg',blackjack:'blackjack.svg',poker:'poker.svg',dice:'dice.svg',wheel:'wheel.svg',coinflip:'coinflip.svg',baccarat:'baccarat.svg',keno:'keno.svg'};\n   const artMap={'slot_lion':['🦁',' #8d4a13','#28130e'],'slot_dragon':['🐉','#8c251d','#1c101a'],'slot_olympus':['⚡','#3b5b94','#141b38'],'slot_fishing':['🐠','#14677a','#10243c'],'slot_candy':['🍭','#9a326d','#35152f'],'slot_star':['🌟','#594c9d','#191634'],'slot_dogs':['🐶','#986326','#32200d'],'slot_book':['📜','#98732c','#32200d'],'slot_fruits':['🍒','#a33235','#30151d'],'slot_lady':['👑','#75529c','#24152f'],'slot_jungle':['🌴','#26704d','#10271e'],'slot_moon':['🌙','#405b8e','#141b36'],'slot_vault':['💰','#9b7725','#33230c'],'slots':['🎰','#8a6326','#25180c'],'roulette':['🎡','#246d54','#10241d'],'blackjack':['🃏','#384f83','#151d35'],'poker':['♠️','#3c4c70','#151c2d'],'mines':['💣','#80533a','#281a18'],'dice':['🎲','#416f7b','#14272d'],'plinko':['💎','#39778a','#142532'],'crash':['🚀','#9c3d29','#27111b'],'tower':['🏰','#8b642e','#251a0e'],'wheel':['🎡','#a77a27','#30200b'],'coinflip':['🪙','#a28b43','#211b0c'],'hilo':['🂡','#3b6992','#121e36'],'baccarat':['🎴','#2c8060','#10251d'],'keno':['🎯','#386f88','#10232d'],'memory':['🧠','#69549b','#21162e'],'scratch':['✨','#9a702a','#2b1c08']};
  games.querySelectorAll('button[data-game]').forEach(btn=>{
   const key=btn.dataset.game, art=artMap[key]||['🎮','#69512b','#1b1a20'];
   const originalLabel=btn.textContent.replace(/\s*العب الآن\s*/,'').trim();
   const nameMap={slot_lion:'Golden Lion Reels',slot_candy:'Sugar Rush Carnival',slot_olympus:'Thunder Gods Reels',slot_fishing:'Ocean Treasure Hunt',slot_star:'Starlight Empress',slot_dogs:'Puppy Gold Parade',slot_book:'Ra’s Golden Scroll',slot_fruits:'Fruit Blaze 7',slot_lady:'Lady Fortune Deluxe',slot_dragon:'Dragonfire Riches',slot_jungle:'Emerald Jungle Quest',slot_moon:'Moonlit Mysteries',slot_vault:'Vault of Fortune',slots:'Golden Classic Reels',roulette:'Golden Roulette',blackjack:'Royal Blackjack',poker:'Royal Poker',mines:'Diamond Mines',dice:'Lucky Dice',plinko:'Gem Drop Plinko',crash:'Rocket Rush',tower:'Tower Climb',wheel:'Wheel of Fortune',coinflip:'Coin Flip Duel',hilo:'High or Low',baccarat:'Golden Baccarat',keno:'Golden Keno',memory:'Memory Match',scratch:'Golden Scratch'};
   const label=nameMap[key]||originalLabel;
   btn.dataset.art=art[0];btn.style.setProperty('--art1',art[1]);btn.style.setProperty('--art2',art[2]);
   const gameArt=btn.querySelector('.gc-game-art');btn.innerHTML='<span class="gc-play">PLAY</span><span class="gc-game-name"></span><span class="gc-game-meta">FREE PLAY · 🪙 DT</span>';const artFile=assetMap[key];if(artFile){const image=document.createElement('img');image.className='gc-game-art';image.src='assets/games/'+artFile;image.alt=label;image.loading='lazy';image.decoding='async';image.onerror=()=>image.remove();btn.prepend(image);}else if(gameArt)btn.prepend(gameArt);
   btn.querySelector('.gc-game-name').textContent=label;
   const fav=document.createElement('span');fav.className='gc-fav';fav.setAttribute('role','button');fav.setAttribute('tabindex','0');fav.setAttribute('aria-label','إضافة للمفضلة');fav.textContent='☆';btn.append(fav);
   fav.addEventListener('click',e=>{e.stopPropagation();const list=getFavorites();const at=list.indexOf(key);if(at>=0)list.splice(at,1);else list.push(key);setFavorites(list);fav.textContent=at>=0?'☆':'★';filter();});
   fav.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();fav.click();}});
   fav.textContent=getFavorites().includes(key)?'★':'☆';
   btn.dataset.search=label.toLowerCase();
  });
  const premiumStyle=document.createElement('style');
  premiumStyle.id='gc-premium-card-skin';
  premiumStyle.textContent=`
   #gamesCard .category-games{grid-template-columns:repeat(auto-fill,minmax(180px,1fr));gap:16px}
   #gamesCard button[data-game]{min-height:232px;aspect-ratio:4/5;padding:13px;border:1px solid color-mix(in srgb,var(--art1,#b78b39) 72%,#fff);border-radius:17px;background:radial-gradient(ellipse at 50% 24%,color-mix(in srgb,var(--art1,#7c5425) 80%,#fff 5%),transparent 38%),radial-gradient(ellipse at 50% 90%,var(--art2,#15111c),#07080d 76%)!important;box-shadow:inset 0 1px #fff6,inset 0 -24px 35px #0009,0 10px 22px #0009;transition:transform .24s,border-color .24s,box-shadow .24s;isolation:isolate}
   #gamesCard button[data-game]:before{top:14px;height:145px;font-size:clamp(66px,7vw,94px);filter:drop-shadow(0 12px 10px #000b) drop-shadow(0 0 18px color-mix(in srgb,var(--art1,#b78b39) 55%,transparent));animation:gcArtFloat 4.2s ease-in-out infinite}
   #gamesCard button[data-game]:after{inset:0;background:linear-gradient(115deg,#fff2 0%,transparent 23%,transparent 65%,#fff1 100%),linear-gradient(180deg,#0000 28%,#07080b55 54%,#050609 100%);border-radius:inherit}
   #gamesCard button[data-game] .gc-game-name{position:relative;z-index:2;display:block;padding:9px 8px 7px;border:1px solid #f4d27a66;border-radius:9px;background:linear-gradient(100deg,#08090de8,#292014eF,#08090de8);box-shadow:0 4px 12px #0009;color:#fff0c4;text-align:center;font-size:14px;letter-spacing:.2px;text-shadow:0 2px 3px #000}
   #gamesCard button[data-game] .gc-game-meta{position:relative;z-index:2;display:block;text-align:center;padding-top:7px;color:#e7c778;font-size:9px;letter-spacing:1.5px}
   #gamesCard button[data-game] .gc-play{z-index:3;left:11px;top:11px;padding:5px 9px;border:1px solid #fff0a6;border-radius:20px;background:linear-gradient(120deg,#fff0a8,#c68a27);box-shadow:0 3px 12px #0009;color:#201304;font-size:9px;letter-spacing:1px}
   #gamesCard button[data-game] .gc-fav{z-index:4;right:11px;top:11px;background:#080910c9;box-shadow:0 3px 12px #0009}
   #gamesCard button[data-game]:hover{transform:translateY(-7px) scale(1.018);border-color:#ffe59a;box-shadow:inset 0 1px #fff8,0 18px 35px #000c,0 0 24px color-mix(in srgb,var(--art1,#b78b39) 45%,transparent);filter:brightness(1.12)}
   #gamesCard .game-category{border-color:#5d4929;background:linear-gradient(145deg,#1b1920f2,#0a0c12f5);box-shadow:0 15px 32px #0008,inset 0 1px #ffffff0c}
   #gamesCard .category-heading h3{font-size:20px;text-shadow:0 0 14px #e9bb4b44}
   #gcHero{min-height:260px;border-radius:22px;background:radial-gradient(ellipse at 82% 48%,#a76c29 0,transparent 25%),radial-gradient(ellipse at 68% 0,#5b3470 0,transparent 38%),linear-gradient(115deg,#0c101b,#251b28 52%,#100d0a);box-shadow:inset 0 1px #fff3,0 20px 45px #000b}
   #gcHero:before{content:"♛";font-size:clamp(140px,19vw,240px);right:8%;top:-15px;color:#ffe09a30;text-shadow:0 0 38px #e9ad3b77}
   #gcHero h1{font-size:clamp(32px,5vw,54px);text-shadow:0 4px 24px #e7a62b77}
   #gcFeatured{border:1px solid #ffe6a0!important;border-radius:30px!important;background:linear-gradient(120deg,#fff0a5,#d69a34 58%,#875018)!important;box-shadow:0 8px 24px #0009,0 0 20px #d89c3944!important}
   @keyframes gcArtFloat{0%,100%{transform:translateY(0) rotate(-1deg)}50%{transform:translateY(-7px) rotate(1deg)}}
   @media(max-width:560px){#gamesCard .category-games{grid-template-columns:repeat(2,minmax(0,1fr));gap:9px}#gamesCard button[data-game]{min-height:174px;padding:8px}#gamesCard button[data-game]:before{height:105px;font-size:58px}#gamesCard button[data-game] .gc-game-name{font-size:12px;padding:7px 4px}#gamesCard button[data-game] .gc-game-meta{font-size:8px}}
   @media(prefers-reduced-motion:reduce){#gamesCard button[data-game]:before{animation:none}}
  `;

  /* PREMIUM ART LAYER: use the individual game artwork as the card hero, not emoji placeholders. */
  premiumStyle.textContent += `
   #gamesCard button[data-game]{position:relative;transform-style:preserve-3d;perspective:1100px;overflow:hidden;background:radial-gradient(ellipse at 50% 15%,color-mix(in srgb,var(--art1,#9c7028) 58%,#fff 4%),transparent 54%),linear-gradient(155deg,#171922,#08090e 76%)!important}
   #gamesCard button[data-game]:before{content:none!important;display:none!important}
   #gamesCard button[data-game] .gc-game-art{display:block!important;position:absolute;z-index:0;inset:0 0 auto;width:100%;height:76%;object-fit:cover;object-position:center 38%;opacity:.98;transform:translateZ(22px) scale(1.015);filter:saturate(1.2) contrast(1.08) drop-shadow(0 14px 13px #000b);-webkit-mask-image:linear-gradient(to bottom,#000 0%,#000 65%,#000b 82%,transparent 100%);mask-image:linear-gradient(to bottom,#000 0%,#000 65%,#000b 82%,transparent 100%);transition:transform .45s cubic-bezier(.2,.8,.2,1),filter .35s}
   #gamesCard button[data-game]:after{z-index:1;pointer-events:none;background:linear-gradient(115deg,#fff3 0%,transparent 19%,transparent 62%,#fff2 100%),linear-gradient(180deg,#05060900 24%,#05060938 55%,#050609 100%)}
   #gamesCard button[data-game] .gc-play,#gamesCard button[data-game] .gc-game-name,#gamesCard button[data-game] .gc-game-meta,#gamesCard button[data-game] .gc-fav{z-index:3}
   #gamesCard button[data-game] .gc-game-name{margin-top:auto;box-shadow:0 8px 20px #000b,inset 0 1px #fff3;transform:translateZ(30px)}
   #gamesCard button[data-game]:hover{transform:translateY(-8px) rotateX(2deg) rotateY(-1.5deg) scale(1.015)}
   #gamesCard button[data-game]:hover .gc-game-art{transform:translateZ(36px) scale(1.075);filter:saturate(1.32) contrast(1.1) drop-shadow(0 20px 18px #000c)}
   #gamesCard button[data-game] .gc-fav{transform:translateZ(34px)}
   @media(max-width:560px){#gamesCard button[data-game] .gc-game-art{height:72%}}
   @media(prefers-reduced-motion:reduce){#gamesCard button[data-game],#gamesCard button[data-game] .gc-game-art{transition:none!important;transform:none!important}}
  `;
  /* Full-bleed square artwork: fill each game tile with its image. */
  premiumStyle.textContent += `
   #gamesCard .category-games{grid-template-columns:repeat(auto-fill,minmax(180px,1fr))}
   #gamesCard button[data-game]{aspect-ratio:1/1;min-height:0;padding:12px}
   #gamesCard button[data-game] .gc-game-art{inset:0!important;width:100%!important;height:100%!important;max-height:none!important;object-fit:cover!important;object-position:center!important;opacity:1!important;transform:translateZ(12px) scale(1.025)!important;-webkit-mask-image:none!important;mask-image:none!important;filter:saturate(1.22) contrast(1.08)!important}
   #gamesCard button[data-game]:after{inset:0;z-index:1;background:linear-gradient(180deg,#05060918 0%,#05060900 35%,#05060955 62%,#050609ed 100%),linear-gradient(115deg,#fff2 0%,transparent 22%,transparent 72%,#fff1 100%)}
   #gamesCard button[data-game] .gc-game-name{position:relative;z-index:3;margin-top:auto;background:linear-gradient(100deg,#08090df0,#292014ed,#08090df0)}
   #gamesCard button[data-game] .gc-game-meta{position:relative;z-index:3}
   #gamesCard button[data-game]:hover .gc-game-art{transform:translateZ(24px) scale(1.09)!important}
   @media(max-width:560px){#gamesCard .category-games{grid-template-columns:repeat(2,minmax(0,1fr))}#gamesCard button[data-game]{aspect-ratio:1/1;min-height:0;padding:9px}#gamesCard button[data-game] .gc-game-art{height:100%!important}}
  `;
  document.head.append(premiumStyle);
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