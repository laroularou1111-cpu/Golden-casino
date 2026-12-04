(() => {
  const style = document.createElement('style');
  style.textContent = `
    #gameArea{margin-top:18px;border:1px solid #806323;border-radius:14px;padding:16px;background:#100e09}
    #gameArea .game-title{color:#f4d477;font-size:20px;font-weight:bold;margin-bottom:12px}
    #gameArea .game-result{font-size:24px;text-align:center;padding:22px 8px;color:#f4d477;min-height:76px}
    #gameArea .game-controls{display:flex;gap:9px;flex-wrap:wrap;align-items:center}
    #gameArea .game-controls input{max-width:130px}
    #gameArea .game-controls button{flex:1;min-width:110px}
    #gameArea .game-note{font-size:12px;color:#b9b09a;line-height:1.7;margin-top:12px}
    #gameArea .cards{font-size:34px;letter-spacing:5px;text-align:center;padding:16px}
  `;
  document.head.append(style);
  const games = document.getElementById('gamesCard');
  if (!games) return;
  games.querySelector('p').textContent = 'الألعاب متاحة الآن للتجربة المجانية. وضع التجربة لا يخصم ولا يضيف نقاطاً إلى رصيد الحساب.';
  const buttons = games.querySelectorAll('button');
  const names = ['🎰 Slots','🎡 Roulette','🃏 Blackjack'];
  buttons.forEach((b,i) => { b.disabled=false; b.textContent=names[i]+' — تجربة'; b.dataset.game=['slots','roulette','blackjack'][i]; });
  const area = document.createElement('div');
  area.id='gameArea';
  area.className='hidden';
  games.append(area);
  const show = (html) => { area.innerHTML=html; area.classList.remove('hidden'); };
  const title = (name) => '<div class="game-title">'+name+' <span class="badge">تجربة مجانية</span></div>';
  const note = '<div class="game-note">هذه جولة تدريبية فقط. لا يتم تغيير رصيد النقاط في هذا الوضع.</div>';
  games.querySelectorAll('button[data-game]').forEach(btn => btn.addEventListener('click', () => {
    const game=btn.dataset.game;
    if(game==='slots'){
      show(title('🎰 ماكينة الحظ')+'<div class="game-result" id="slotResult">🍒　⭐　🔔</div><div class="game-controls"><button class="primary" id="spin">لفّ البكرات</button></div>'+note);
      document.getElementById('spin').onclick=()=>{
        const symbols=['🍒','⭐','🔔','💎','7️⃣','🍀'];
        const result=Array.from({length:3},()=>symbols[Math.floor(Math.random()*symbols.length)]);
        document.getElementById('slotResult').textContent=result.join('　');
        const win=result.every(x=>x===result[0]);
        document.getElementById('slotResult').insertAdjacentHTML('beforeend','<div style="font-size:16px;margin-top:10px">'+(win?'🎉 ثلاثة رموز متطابقة!':'حاول مرة أخرى')+'</div>');
      };
    } else if(game==='roulette'){
      show(title('🎡 الروليت')+'<div class="game-result" id="rouletteResult">اختر اللون ثم أدر العجلة</div><div class="game-controls"><button data-color="أحمر">أحمر</button><button data-color="أسود">أسود</button><button data-color="أخضر">أخضر</button><button class="primary" id="roll">أدر العجلة</button></div>'+note);
      let chosen='';
      area.querySelectorAll('[data-color]').forEach(b=>b.onclick=()=>{chosen=b.dataset.color;document.getElementById('rouletteResult').textContent='اختيارك: '+chosen;});
      document.getElementById('roll').onclick=()=>{
        const n=Math.floor(Math.random()*37);
        const color=n===0?'أخضر':n%2?'أحمر':'أسود';
        document.getElementById('rouletteResult').textContent='النتيجة: '+n+' — '+color+(chosen?(chosen===color?' ✓ اختيار صحيح':' — اختيار غير مطابق'):'');
      };
    } else {
      let player=[],dealer=[],over=false;
      const draw=()=>Math.floor(Math.random()*13)+1;
      const val=n=>Math.min(n,10);
      const total=a=>a.reduce((s,n)=>s+val(n),0);
      const face=n=>n===1?'A':n===11?'J':n===12?'Q':n===13?'K':String(n);
      const render=()=>{
        area.innerHTML=title('🃏 بلاك جاك')+'<div class="cards">أوراقك: '+player.map(face).join('  ')+'<br><span style="font-size:17px">المجموع: '+total(player)+'</span></div><div class="cards" style="font-size:22px">أوراق الموزّع: '+(over?dealer.map(face).join('  '):face(dealer[0])+'  🂠')+(over?'<br><span style="font-size:16px">المجموع: '+total(dealer)+'</span>':'')+'</div><div class="game-result" id="bjResult">'+(over?(total(player)>21?'تجاوزت 21 — خسرت':total(dealer)>21||total(player)>total(dealer)?'فزت في الجولة!':total(player)===total(dealer)?'تعادل':'الموزّع فاز'):'اسحب ورقة أو قف')+'</div><div class="game-controls">'+(!over?'<button class="primary" id="hit">اسحب ورقة</button><button id="stand">قف</button>':'<button class="primary" id="again">جولة جديدة</button>')+'</div>'+note;
        if(!over){document.getElementById('hit').onclick=()=>{player.push(draw());if(total(player)>=21)finish();else render();};document.getElementById('stand').onclick=finish;}
        else document.getElementById('again').onclick=start;
      };
      const finish=()=>{while(total(dealer)<17)dealer.push(draw());over=true;render();};
      const start=()=>{player=[draw(),draw()];dealer=[draw(),draw()];over=false;render();if(total(player)===21)finish();};
      start();
    }
    area.scrollIntoView({behavior:'smooth',block:'nearest'});
  }));
})();
