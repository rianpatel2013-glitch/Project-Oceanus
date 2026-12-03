/* ---------- Nav toggle (mobile) ---------- */
document.getElementById('navToggle').addEventListener('click', function(){
  const links = document.getElementById('navLinks');
  const expanded = this.getAttribute('aria-expanded') === 'true';
  this.setAttribute('aria-expanded', String(!expanded));
  links.classList.toggle('is-open');
});

/* ---------- Flashcards ---------- */
const topics = [
  { name:"Rocket Fun Facts", items:[
    {q:"Rocket exhaust can reach temperatures hotter than 3,000°F. True or false?", opts:["True","False"], correct:0, explain:"Combustion temperatures inside rocket engines often exceed 3,000°F — some burn several thousand degrees hotter still."},
    {q:"Which early civilization invented the first rockets over 800 years ago?", opts:["Greece","China","Egypt","Persia"], correct:1, explain:"China is credited with inventing the first gunpowder-powered rockets around the 13th century, over 800 years ago."},
    {q:"What physical law explains why rockets move upward when gas is expelled downward?", opts:["Newton's First Law","Newton's Second Law","Newton's Third Law","Law of Gravitation"], correct:2, explain:"Newton's third law — for every action there's an equal and opposite reaction — explains how expelling gas downward propels a rocket upward."},
    {q:"Rocket fuel is so cold it can freeze metal instantly. True or false?", opts:["True","False"], correct:0, explain:"Cryogenic propellants like liquid oxygen and liquid hydrogen are chilled to hundreds of degrees below zero — cold enough to instantly frost or freeze surfaces they touch."},
    {q:"Which rocket remains one of the most powerful ever flown?", opts:["Falcon 9","Saturn V","Starship","Atlas V"], correct:1, explain:"Saturn V, used for the Apollo missions, produced about 7.6 million pounds of thrust at liftoff — one of the most powerful rockets ever successfully flown."},
    {q:"Rocket exhaust can expand dramatically in space because there is no ________.", opts:["Gravity","Air pressure","Radiation","Magnetism"], correct:1, explain:"Without atmospheric pressure to contain it, rocket exhaust expands far more dramatically in the vacuum of space than at sea level."},
    {q:"Reusable rockets reduce launch costs by allowing boosters to be flown again. Which company pioneered this at scale?", opts:["Blue Origin","NASA","SpaceX","ESA"], correct:2, explain:"SpaceX was the first company to land and reuse orbital-class rocket boosters at scale, starting with Falcon 9 in 2015."},
    {q:"Rocket launches can be heard miles away due to extreme noise levels. True or false?", opts:["True","False"], correct:0, explain:"Rocket launches can produce over 200 decibels near the pad — loud enough to be heard and felt for miles around."},
    {q:"The first liquid-fuel rocket was launched in 1926 by which scientist?", opts:["Wernher von Braun","Robert Goddard","Isaac Newton","Carl Sagan"], correct:1, explain:"Robert Goddard launched the world's first liquid-fueled rocket on March 16, 1926, in Massachusetts."},
    {q:"Rocket exhaust can move faster than the speed of sound. True or false?", opts:["True","False"], correct:0, explain:"Rocket exhaust routinely exits the nozzle at supersonic speeds — often several times the speed of sound."}
  ]},
  { name:"Rocket Technology", items:[
    {q:"Reusable rockets dramatically reduce cost by recovering and reflying boosters. Which rocket demonstrated this in 2015?", opts:["Delta IV","Falcon 9","Ariane 5","Atlas V"], correct:1, explain:"SpaceX's Falcon 9 completed the first successful landing of an orbital-class rocket booster in December 2015."},
    {q:"Chemical rockets work by burning fuel with oxygen carried onboard because space has none. True or false?", opts:["True","False"], correct:0, explain:"Since there's no oxygen in space to sustain combustion, chemical rockets carry their own oxidizer, like liquid oxygen, along with the fuel."},
    {q:"Which propulsion type provides high thrust for launch and landing?", opts:["Chemical","Ion","Nuclear electric","Solar sail"], correct:0, explain:"Chemical propulsion produces the high thrust needed to overcome gravity during launch and landing, unlike low-thrust systems like ion engines."},
    {q:"Nuclear propulsion could shorten travel time to Mars but faces challenges in ________.", opts:["Fuel cost","Heat management and shielding","Rocket size","Landing accuracy"], correct:1, explain:"Nuclear thermal or electric propulsion systems generate significant heat and radiation, requiring careful shielding and thermal management."},
    {q:"SpaceX's Starship is designed to throw over 100 tonnes toward Mars. True or false?", opts:["True","False"], correct:0, explain:"Starship is designed to carry over 100 tonnes of payload to Mars — far more than any current operational rocket."},
    {q:"What is the main advantage of electric engines compared to chemical engines?", opts:["More thrust","Higher efficiency","Lower temperature","Faster launch speed"], correct:1, explain:"Electric (ion) engines are far more fuel-efficient than chemical engines, though they produce much less thrust."},
    {q:"Rockets follow a curved ascent path called a ________ turn.", opts:["Gravity","Solar","Magnetic","Atmospheric"], correct:0, explain:"A gravity turn lets a rocket gradually pitch over using gravity itself, minimizing structural stress and fuel use during ascent."},
    {q:"Chemical rockets are still the backbone of near-term crewed Mars missions. True or false?", opts:["True","False"], correct:0, explain:"Despite research into nuclear and electric propulsion, chemical rockets remain the proven, near-term technology for crewed Mars missions."},
    {q:"Why must rocket fuel be loaded shortly before launch?", opts:["It evaporates quickly","It can freeze pipes and damage equipment","It reacts with air","It is too expensive to store"], correct:0, explain:"Cryogenic propellants like liquid oxygen and hydrogen are so cold that they boil off over time, so they're loaded as close to launch as possible."},
    {q:"Orbital refueling allows spacecraft to depart Earth fully fueled for Mars. True or false?", opts:["True","False"], correct:0, explain:"Orbital refueling lets a spacecraft top off its tanks in orbit, allowing it to leave for a long trip like Mars fully fueled instead of launching with everything it needs."}
  ]},
  { name:"Mars Facts", items:[
    {q:"Mars's atmosphere is mostly made of which gas?", opts:["Nitrogen","Oxygen","Carbon dioxide","Hydrogen"], correct:2, explain:"Mars's atmosphere is over 95% carbon dioxide, and far thinner than Earth's."},
    {q:"Temperatures at night on Mars can drop to around −130°F in Jezero Crater. True or false?", opts:["True","False"], correct:0, explain:"Nighttime temperatures in Jezero Crater, where the Perseverance rover landed, can plunge to around −130°F (−90°C)."},
    {q:"Mars is known as the Red Planet because of its ________.", opts:["Lava flows","Iron-rich soil","Red clouds","Magnetic storms"], correct:1, explain:"Mars's surface is covered in iron-rich soil that has oxidized — essentially rusted — over billions of years, giving the planet its reddish color."},
    {q:"What is the tallest volcano in the solar system, located on Mars?", opts:["Mauna Kea","Olympus Mons","Valles Marineris","Elysium Mons"], correct:1, explain:"Olympus Mons is a Martian shield volcano nearly three times the height of Mount Everest."},
    {q:"Mars has two moons. What are their names?", opts:["Titan & Rhea","Phobos & Deimos","Io & Europa","Ganymede & Callisto"], correct:1, explain:"Phobos and Deimos are Mars's two small moons, likely captured asteroids."},
    {q:"Dust storms on Mars can last for weeks and cover the entire planet. True or false?", opts:["True","False"], correct:0, explain:"Mars occasionally experiences global dust storms that can last for weeks, enveloping the entire planet."},
    {q:"Evidence shows Mars once had rivers and lakes, suggesting it may have supported life. True or false?", opts:["True","False"], correct:0, explain:"Orbital and rover data show ancient riverbeds, lake basins, and mineral deposits indicating Mars once had liquid water on its surface."},
    {q:"The journey to Mars typically takes how long?", opts:["1–2 months","3–4 months","6–9 months","2 years"], correct:2, explain:"Depending on the timing and trajectory of the launch, the trip to Mars typically takes 6 to 9 months."},
    {q:"Viking 1 was the first spacecraft to successfully land on Mars. True or false?", opts:["True","False"], correct:0, explain:"Viking 1 landed on Mars on July 20, 1976, becoming the first spacecraft to successfully operate on the Martian surface."},
    {q:"Which mission achieved the first global mapping of Mars's surface?", opts:["Viking 2","Mariner 9","Pathfinder","Curiosity"], correct:1, explain:"Mariner 9, which entered Mars orbit in 1971, was the first mission to map nearly the entire Martian surface."}
  ]}
];

const flashDecks = topics.map(t => ({
  name: t.name,
  cards: t.items.map(i => ({ q: i.q, a: i.explain }))
}));

let fcTopicIndex = 0;
let fcIndex = 0;
const fcCard = document.getElementById('flashcard');

function buildTopicPills(containerId, onSelect){
  const container = document.getElementById(containerId);
  container.innerHTML = '';
  flashDecks.forEach((deck, i)=>{
    const b = document.createElement('button');
    b.className = 'topic-pill' + (i===0 ? ' active' : '');
    b.textContent = deck.name;
    b.addEventListener('click', ()=>{
      container.querySelectorAll('.topic-pill').forEach(p=>p.classList.remove('active'));
      b.classList.add('active');
      onSelect(i);
    });
    container.appendChild(b);
  });
}
buildTopicPills('fcTopicPills', i => { fcTopicIndex = i; });

function renderFlashcard(){
  fcCard.classList.remove('flipped');
  const deck = flashDecks[fcTopicIndex];
  const item = deck.cards[fcIndex];
  document.getElementById('fcFront').textContent = item.q;
  document.getElementById('fcBack').textContent = item.a;
  document.getElementById('fcProgress').textContent = `${deck.name.toUpperCase()} · CARD ${fcIndex+1}/${deck.cards.length}`;
}
fcCard.addEventListener('click', ()=> fcCard.classList.toggle('flipped'));
document.getElementById('fcNext').addEventListener('click', ()=>{
  const len = flashDecks[fcTopicIndex].cards.length;
  fcIndex = (fcIndex+1) % len; renderFlashcard();
});
document.getElementById('fcPrev').addEventListener('click', ()=>{
  const len = flashDecks[fcTopicIndex].cards.length;
  fcIndex = (fcIndex-1+len) % len; renderFlashcard();
});
document.getElementById('fcStart').addEventListener('click', ()=>{
  fcIndex = 0; renderFlashcard();
  document.getElementById('fcTopicSelect').hidden = true;
  document.getElementById('fcProgress').hidden = false;
  document.getElementById('flashcard').hidden = false;
  document.getElementById('fcHint').hidden = false;
  document.getElementById('fcPrev').hidden = false;
  document.getElementById('fcNext').hidden = false;
  document.getElementById('fcStart').hidden = true;
  document.getElementById('fcChangeTopic').hidden = false;
});
document.getElementById('fcChangeTopic').addEventListener('click', ()=>{
  document.getElementById('fcTopicSelect').hidden = false;
  document.getElementById('fcProgress').hidden = true;
  document.getElementById('flashcard').hidden = true;
  document.getElementById('fcHint').hidden = true;
  document.getElementById('fcPrev').hidden = true;
  document.getElementById('fcNext').hidden = true;
  document.getElementById('fcStart').hidden = false;
  document.getElementById('fcChangeTopic').hidden = true;
});


/* ---------- Quiz ---------- */
const quizzes = topics.map(t => ({ name: t.name, questions: t.items }));
let quizRound = 0;
let quizIndex=0, quizScore=0;
const quizBody = document.getElementById('quizBody');
const quizIntroHTML = quizBody.innerHTML;
document.getElementById('quizStart').addEventListener('click', startQuiz);
document.getElementById('quizRetry').addEventListener('click', backToQuizTopics);

function shuffle(arr){
  const a = arr.slice();
  for(let i=a.length-1;i>0;i--){
    const j = Math.floor(Math.random()*(i+1));
    [a[i],a[j]] = [a[j],a[i]];
  }
  return a;
}
buildTopicPills('quizTopicPills', i => { quizRound = i; });

let activeQuestionSet = [];
function startQuiz(){
  quizIndex=0; quizScore=0;
  activeQuestionSet = shuffle(currentQuiz().questions);
  document.getElementById('quizStart').hidden = true;
  document.getElementById('quizRetry').hidden = true;
  renderQuizQ();
}
function backToQuizTopics(){
  quizBody.innerHTML = quizIntroHTML;
  buildTopicPills('quizTopicPills', i => { quizRound = i; });
  document.querySelectorAll('#quizTopicPills .topic-pill')[quizRound].classList.add('active');
  document.querySelectorAll('#quizTopicPills .topic-pill').forEach((p,i)=>{ if(i!==quizRound) p.classList.remove('active'); });
  document.getElementById('quizStart').hidden = false;
  document.getElementById('quizRetry').hidden = true;
}
function currentQuiz(){ return quizzes[quizRound]; }

function renderQuizQ(){
  const quiz = currentQuiz();
  const item = activeQuestionSet[quizIndex];
  const shuffledOpts = item.opts.map((text,i)=>({text, isCorrect:i===item.correct}));
  const displayOpts = shuffle(shuffledOpts);
  quizBody.innerHTML = `
    <div class="quiz-progress">${quiz.name.toUpperCase()} &middot; QUESTION ${quizIndex+1}/${activeQuestionSet.length} &middot; SCORE ${quizScore}</div>
    <div class="quiz-q">${item.q}</div>
    <div class="quiz-opts" id="quizOpts"></div>
    <div class="quiz-explain" id="quizExplain"></div>
  `;
  document.getElementById('quizNext').hidden = true;
  const optsEl = document.getElementById('quizOpts');
  displayOpts.forEach(opt=>{
    const b = document.createElement('button');
    b.className='quiz-opt';
    b.textContent = opt.text;
    b.addEventListener('click', ()=> selectQuizOpt(opt.isCorrect, b));
    optsEl.appendChild(b);
  });
}
function selectQuizOpt(isCorrect, btn){
  const item = activeQuestionSet[quizIndex];
  const buttons = document.querySelectorAll('#quizOpts .quiz-opt');
  buttons.forEach(b=>{
    b.disabled=true;
    if(b.textContent === item.opts[item.correct]) b.classList.add('correct');
  });
  if(isCorrect){ quizScore++; }
  else { btn.classList.add('wrong'); }
  document.getElementById('quizExplain').textContent = item.explain;
  document.getElementById('quizNext').hidden = false;
}
document.getElementById('quizNext').addEventListener('click', ()=>{
  quizIndex++;
  const quiz = currentQuiz();
  if(quizIndex < activeQuestionSet.length){
    renderQuizQ();
  } else {
    quizBody.innerHTML = `
      <div class="quiz-result">
        <div class="score">${quizScore}/${activeQuestionSet.length}</div>
        <p style="color:var(--muted);margin-top:2px;font-size:12.5px;">${quiz.name} quiz complete</p>
        <p style="color:var(--muted);margin-top:6px;">${["Time to review the mission brief.","Solid grasp of the fundamentals.","You know this mission well.","Mission control material.","Flawless — you're ready for launch."][Math.min(quizScore,4)]}</p>
      </div>`;
    document.getElementById('quizNext').hidden = true;
    document.getElementById('quizRetry').hidden = false;
  }
});


/* ---------- Shared input controller (prevents arrow keys from scrolling the page) ---------- */
const Input = { keys:{}, pointerTargetX:null };
let gameIsOpen = false;
const SCROLL_KEYS = ['ArrowLeft','ArrowRight','ArrowUp','ArrowDown',' '];
window.addEventListener('keydown', e=>{
  if(gameIsOpen && SCROLL_KEYS.includes(e.key)) e.preventDefault();
  Input.keys[e.key] = true;
}, {passive:false});
window.addEventListener('keyup', e=>{ Input.keys[e.key] = false; });

/* ---------- Game: Rocket Run ---------- */
function showGameState(state){
  gameIsOpen = (state === 'active');
  document.getElementById('gameIntro').style.display = state==='intro' ? 'block' : 'none';
  document.getElementById('gameActive').style.display = state==='active' ? 'block' : 'none';
  document.getElementById('gameOver').style.display = state==='over' ? 'block' : 'none';
}

let gameEngine = null;
document.getElementById('gameStart').addEventListener('click', function(){
  showGameState('active');
  this.textContent = 'Restart Game';
  if(gameEngine) gameEngine.stop();
  gameEngine = runGame();
});
document.getElementById('gamePlayAgain').addEventListener('click', function(){
  showGameState('active');
  if(gameEngine) gameEngine.stop();
  gameEngine = runGame();
});
document.getElementById('gameHowToBtn').addEventListener('click', function(){
  const panel = document.getElementById('gameHowTo');
  const isHidden = panel.hidden;
  panel.hidden = !isHidden;
  this.textContent = isHidden ? 'Hide Instructions' : 'How to Play';
});

const spaceFacts = [
  "Mars has the largest volcano in the solar system, Olympus Mons — nearly three times the height of Mount Everest.",
  "A day on Mars is only about 40 minutes longer than a day on Earth.",
  "Mars's thin atmosphere is mostly carbon dioxide, less than 1% as dense as Earth's.",
  "The two moons of Mars, Phobos and Deimos, are small enough that a person could jump off either one.",
  "Ion engines like the one on the Horizon Transit Vehicle use electricity to accelerate ions, producing gentle but highly efficient thrust.",
  "Mars's red color comes from iron oxide — rust — coating its surface dust.",
  "Rockets typically leave Earth's surface at over 28,000 km/h to reach orbital velocity.",
  "Water ice has been found just below the Martian surface at both poles.",
  "Because Mars has weaker gravity than Earth, a 68 kg astronaut would weigh about 26 kg there.",
  "Solar panels on Mars produce less power than on Earth, since Mars is roughly 1.5 times farther from the Sun."
];
const gameOverLines = [
  "Every mission teaches the next one something. Give it another run.",
  "Hull breach logged. Recalibrate and fly again.",
  "Not bad for a first pass through the debris field.",
  "Mission control is standing by whenever you're ready to relaunch."
];

/* Rocket tiers — unlocked by points earned, not by a difficulty level */
const rocketTiers = [
  { name:"Prototype",    threshold:0 },
  { name:"Advanced",     threshold:10 },
  { name:"Elite",        threshold:25 },
  { name:"Legendary",    threshold:50 },
  { name:"Celestial",    threshold:75 },
  { name:"Interstellar", threshold:100 }
];
function tierForScore(score){
  let idx = 0;
  for(let i=0;i<rocketTiers.length;i++){ if(score >= rocketTiers[i].threshold) idx = i; }
  return idx;
}
const HULL_MAX = 6;

function runGame(){
  const canvas = document.getElementById('gameCanvas');
  const ctx = canvas.getContext('2d');
  const factEl = document.getElementById('gameFact');
  const W = canvas.width, H = canvas.height;
  let rocket, rocks, samples, shootingStars, stars, particles, score, lives, running, lastSpawn, spawnInterval, lastShootSpawn, shootSpawnInterval, loopId, usedFacts, shake, frame, tier;

  function resetState(){
    rocket = { x: W/2-14, y: H-52, w:28, h:40, speed:4.6, targetX:null };
    rocks = []; samples = []; shootingStars = []; particles = [];
    stars = Array.from({length:55}, ()=>({
      x:Math.random()*W, y:Math.random()*H,
      r:Math.random()*1.4+0.4, speed:0.4+Math.random()*1.1,
      tw:Math.random()*Math.PI*2
    }));
    score = 0; lives = 3; running = true; usedFacts = []; tier = 0;
    lastSpawn = 0; spawnInterval = 58; shake = 0; frame = 0;
    lastShootSpawn = 0; shootSpawnInterval = 650 + Math.random()*300;
    Input.pointerTargetX = null;
  }
  function spawnShootingStar(){
    const size = 15;
    const x = Math.random()*(W-size);
    const vx = (Math.random()-0.5)*1.6;
    const vy = 3.6+Math.random()*1.4;
    shootingStars.push({x, y:-size, size, vx, vy});
  }
  const sampleTierConfig = {
    standard: { value:1, color:'76,124,240' },
    silver:   { value:2, color:'200,208,220' },
    gold:     { value:3, color:'240,194,87' },
    platinum: { value:5, color:'214,226,255' }
  };
  function pickSampleTier(){
    const r = Math.random();
    if(r < 0.03) return 'platinum';
    if(r < 0.12) return 'gold';
    if(r < 0.32) return 'silver';
    return 'standard';
  }
  function spawnEntity(){
    const isSample = Math.random() < 0.45;
    const size = 16;
    const x = Math.random()*(W-size);
    const speed = (1.8 + Math.random()*1.6) * (1 + score*0.025);
    if(isSample){
      const tierKey = pickSampleTier();
      samples.push({x,y:-size,size,speed, tier:tierKey, value:sampleTierConfig[tierKey].value});
    }
    else rocks.push({x,y:-size,size,speed, spin:Math.random()*Math.PI, spinSpeed:(Math.random()-0.5)*0.08});
  }
  function rectHit(o, rv){
    return o.x < rv.x+rv.w && o.x+o.size > rv.x && o.y < rv.y+rv.h && o.y+o.size > rv.y;
  }
  function burst(x, y, color, count){
    for(let i=0;i<count;i++){
      const ang = Math.random()*Math.PI*2;
      const spd = 1+Math.random()*2.5;
      particles.push({x,y,vx:Math.cos(ang)*spd,vy:Math.sin(ang)*spd,life:24+Math.random()*10,maxLife:34,color});
    }
  }
  function nextFact(){
    if(usedFacts.length === spaceFacts.length) usedFacts = [];
    let idx;
    do { idx = Math.floor(Math.random()*spaceFacts.length); } while(usedFacts.includes(idx));
    usedFacts.push(idx);
    if(factEl) factEl.textContent = spaceFacts[idx];
  }
  function update(){
    if(!running) return;
    frame++;
    if(Input.keys['ArrowLeft']||Input.keys['a']) rocket.x -= rocket.speed;
    if(Input.keys['ArrowRight']||Input.keys['d']) rocket.x += rocket.speed;
    if(gameIsOpen && Input.pointerTargetX!==null){
      const dx = Input.pointerTargetX - (rocket.x+rocket.w/2);
      rocket.x += Math.max(-rocket.speed*1.4, Math.min(rocket.speed*1.4, dx));
    }
    rocket.x = Math.max(0, Math.min(W-rocket.w, rocket.x));

    stars.forEach(s=>{ s.y += s.speed; s.tw += 0.03; if(s.y > H){ s.y = 0; s.x = Math.random()*W; } });

    lastSpawn++;
    if(lastSpawn > spawnInterval){
      spawnEntity(); lastSpawn = 0;
      spawnInterval = Math.max(22, spawnInterval - 0.5);
    }

    lastShootSpawn++;
    if(lastShootSpawn > shootSpawnInterval){
      spawnShootingStar(); lastShootSpawn = 0;
      shootSpawnInterval = 650 + Math.random()*300;
    }

    const newTier = tierForScore(score);
    if(newTier !== tier){
      tier = newTier;
      burst(rocket.x+rocket.w/2, rocket.y+rocket.h/2, '76,124,240', 22);
      lives = Math.min(lives+1, HULL_MAX);
      if(factEl) factEl.textContent = `Rocket upgraded to ${rocketTiers[tier].name} — hull reinforced.`;
    }

    for(let i=rocks.length-1;i>=0;i--){
      const r = rocks[i]; r.y += r.speed; r.spin += r.spinSpeed;
      if(rectHit(r, rocket)){
        rocks.splice(i,1); lives--; shake = 10;
        burst(r.x+r.size/2, r.y+r.size/2, '232,120,61', 16);
        if(lives<=0){ endGame(); return; }
        continue;
      }
      if(r.y > H) rocks.splice(i,1);
    }
    for(let i=samples.length-1;i>=0;i--){
      const s = samples[i]; s.y += s.speed;
      if(rectHit(s, rocket)){
        samples.splice(i,1); score += s.value; nextFact();
        burst(s.x+s.size/2, s.y+s.size/2, sampleTierConfig[s.tier].color, s.tier==='standard' ? 12 : 20);
        continue;
      }
      if(s.y > H) samples.splice(i,1);
    }
    for(let i=shootingStars.length-1;i>=0;i--){
      const st = shootingStars[i];
      st.x += st.vx; st.y += st.vy;
      if(rectHit(st, rocket)){
        shootingStars.splice(i,1);
        lives = Math.min(lives+1, HULL_MAX);
        score += 2;
        burst(st.x+st.size/2, st.y+st.size/2, '255,255,255', 24);
        if(factEl) factEl.textContent = "Shooting star collected — hull reinforced, +2 points.";
        continue;
      }
      if(st.y > H+40) shootingStars.splice(i,1);
    }
    for(let i=particles.length-1;i>=0;i--){
      const p = particles[i];
      p.x += p.vx; p.y += p.vy; p.life--;
      if(p.life<=0) particles.splice(i,1);
    }
    if(shake>0) shake *= 0.85;
  }
  function drawRocket(x,y,w,h,tierIdx){
    const palettes = [
      { body:['#c9d6ec','#f4f8ff','#c9d6ec'], fin:'#3a5a8a', nose:'#e8783d', window:'#4C7CF0', windowRing:'#1c2f5c', flameOuter:'#e8783d', flameInner:'#ffb37a', glow:'232,120,61' },
      { body:['#5f86e0','#dbe6ff','#5f86e0'], fin:'#16234a', nose:'#8aa8ff', window:'#dbe6ff', windowRing:'#1c2f5c', flameOuter:'#4C7CF0', flameInner:'#aebfff', glow:'76,124,240' },
      { body:['#f0c257','#fff6d0','#f0c257'], fin:'#8a6414', nose:'#ff5f5f', window:'#fff6d0', windowRing:'#8a6414', flameOuter:'#ff8a3d', flameInner:'#ffe08a', glow:'255,200,60' },
      { body:['#b98cff','#f1e6ff','#b98cff'], fin:'#5a2f8a', nose:'#ffe08a', window:'#ffe08a', windowRing:'#8a6414', flameOuter:'#b98cff', flameInner:'#e9d6ff', glow:'190,140,255' },
      { body:['#ff8cc8','#ffe6f5','#ff8cc8'], fin:'#8a2f5a', nose:'#4C7CF0', window:'#4C7CF0', windowRing:'#1c2f5c', flameOuter:'#ff8cc8', flameInner:'#ffe6f5', glow:'255,140,200' },
      { body:['#1b2a4a','#4a6bb0','#1b2a4a'], fin:'#0c1730', nose:'#ffffff', window:'#ffffff', windowRing:'#4C7CF0', flameOuter:'#4C7CF0', flameInner:'#ffffff', glow:'76,124,240' }
    ];
    const pal = palettes[tierIdx] || palettes[0];
    ctx.save();
    ctx.translate(x+w/2, y+h/2);
    // engine glow
    const glowR = w*(1.1+tierIdx*0.15) + Math.sin(frame*0.4)*2;
    const glow = ctx.createRadialGradient(0,h/2,0,0,h/2,glowR);
    glow.addColorStop(0,`rgba(${pal.glow},0.55)`);
    glow.addColorStop(1,`rgba(${pal.glow},0)`);
    ctx.fillStyle = glow;
    ctx.beginPath(); ctx.arc(0,h/2,glowR,0,Math.PI*2); ctx.fill();
    // exhaust flame (flickers), bigger for higher tiers
    const flameLen = h*(0.32+tierIdx*0.06) + Math.random()*h*0.22;
    ctx.beginPath();
    ctx.fillStyle = pal.flameInner;
    ctx.moveTo(-w*0.14, h/2-2);
    ctx.lineTo(0, h/2-2+flameLen*0.6);
    ctx.lineTo(w*0.14, h/2-2);
    ctx.closePath(); ctx.fill();
    ctx.beginPath();
    ctx.fillStyle = pal.flameOuter;
    ctx.moveTo(-w*0.18, h/2-2);
    ctx.lineTo(0, h/2-2+flameLen);
    ctx.lineTo(w*0.18, h/2-2);
    ctx.closePath(); ctx.fill();
    if(tierIdx>=1){
      // twin side thrusters for Advanced and Elite
      [-1,1].forEach(dir=>{
        ctx.beginPath();
        ctx.fillStyle = pal.flameOuter;
        ctx.moveTo(dir*w*0.36, h*0.42);
        ctx.lineTo(dir*w*0.36, h*0.42+flameLen*0.4);
        ctx.lineTo(dir*w*0.5, h*0.42);
        ctx.closePath(); ctx.fill();
      });
    }
    // fins
    ctx.fillStyle = pal.fin;
    ctx.beginPath();
    ctx.moveTo(-w*0.32, h*0.1); ctx.lineTo(-w*0.55, h*0.42); ctx.lineTo(-w*0.32, h*0.42); ctx.closePath(); ctx.fill();
    ctx.beginPath();
    ctx.moveTo(w*0.32, h*0.1); ctx.lineTo(w*0.55, h*0.42); ctx.lineTo(w*0.32, h*0.42); ctx.closePath(); ctx.fill();
    // body with shading
    const bodyGrad = ctx.createLinearGradient(-w*0.34,0,w*0.34,0);
    bodyGrad.addColorStop(0,pal.body[0]);
    bodyGrad.addColorStop(0.5,pal.body[1]);
    bodyGrad.addColorStop(1,pal.body[2]);
    ctx.fillStyle = bodyGrad;
    ctx.beginPath();
    ctx.moveTo(0, -h/2);
    ctx.quadraticCurveTo(w*0.34, -h*0.1, w*0.32, h*0.42);
    ctx.lineTo(-w*0.32, h*0.42);
    ctx.quadraticCurveTo(-w*0.34, -h*0.1, 0, -h/2);
    ctx.closePath();
    ctx.fill();
    if(tierIdx>=2){
      // Elite and up: gold racing stripe
      ctx.fillStyle = 'rgba(255,255,255,0.55)';
      ctx.fillRect(-w*0.05, -h*0.35, w*0.1, h*0.7);
    }
    if(tierIdx>=3){
      // Legendary: violet pulsing ring; Celestial: magenta ring; Interstellar: shimmering rainbow ring
      let ringColor, ringMult;
      if(tierIdx>=5){ ringColor = `hsla(${(frame*3)%360},85%,68%,0.6)`; ringMult = 0.7; }
      else if(tierIdx===4){ ringColor = 'rgba(255,140,200,0.55)'; ringMult = 0.65; }
      else { ringColor = 'rgba(185,140,255,0.55)'; ringMult = 0.6; }
      ctx.strokeStyle = ringColor;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(0, -h*0.02, w*ringMult + Math.sin(frame*0.15)*2.5, 0, Math.PI*2);
      ctx.stroke();
      if(tierIdx>=4){
        // Celestial and up: faint outer halo
        ctx.strokeStyle = 'rgba(255,255,255,0.15)';
        ctx.beginPath();
        ctx.arc(0, -h*0.02, w*(ringMult+0.25) + Math.sin(frame*0.15+1)*2.5, 0, Math.PI*2);
        ctx.stroke();
      }
    }
    // nose cone accent
    ctx.fillStyle = pal.nose;
    ctx.beginPath();
    ctx.moveTo(0,-h/2); ctx.lineTo(w*0.18,-h*0.28); ctx.lineTo(-w*0.18,-h*0.28); ctx.closePath(); ctx.fill();
    // window with glassy highlight
    ctx.beginPath();
    ctx.fillStyle = pal.windowRing;
    ctx.arc(0, -h*0.02, w*0.17, 0, Math.PI*2);
    ctx.fill();
    ctx.beginPath();
    ctx.fillStyle = pal.window;
    ctx.arc(0, -h*0.02, w*0.13, 0, Math.PI*2);
    ctx.fill();
    ctx.beginPath();
    ctx.fillStyle = 'rgba(255,255,255,0.5)';
    ctx.arc(-w*0.04, -h*0.06, w*0.045, 0, Math.PI*2);
    ctx.fill();
    ctx.restore();
  }
  function draw(){
    ctx.save();
    if(shake>0.3){
      ctx.translate((Math.random()-0.5)*shake, (Math.random()-0.5)*shake);
    }
    ctx.clearRect(-10,-10,W+20,H+20);
    // deep space gradient backdrop
    const bg = ctx.createLinearGradient(0,0,0,H);
    bg.addColorStop(0,'#050a17'); bg.addColorStop(1,'#0a1224');
    ctx.fillStyle = bg; ctx.fillRect(-10,-10,W+20,H+20);
    stars.forEach(s=>{
      const alpha = 0.4+Math.sin(s.tw)*0.4+0.2;
      ctx.beginPath(); ctx.fillStyle=`rgba(200,220,255,${Math.max(0.1,alpha)})`;
      ctx.arc(s.x,s.y,s.r,0,Math.PI*2); ctx.fill();
    });
    samples.forEach(s=>{
      const cx = s.x+s.size/2, cy = s.y+s.size/2;
      if(s.tier === 'standard'){
        ctx.beginPath(); ctx.fillStyle='#4C7CF0'; ctx.arc(cx,cy,s.size/2,0,Math.PI*2); ctx.fill();
        ctx.strokeStyle='#101d3f'; ctx.lineWidth=1.5;
        ctx.beginPath(); ctx.moveTo(s.x+s.size*0.3,cy); ctx.lineTo(s.x+s.size*0.7,cy); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(cx,s.y+s.size*0.3); ctx.lineTo(cx,s.y+s.size*0.7); ctx.stroke();
      } else if(s.tier === 'silver'){
        const glow = ctx.createRadialGradient(cx,cy,0,cx,cy,s.size*1.1);
        glow.addColorStop(0,'rgba(200,208,220,0.5)'); glow.addColorStop(1,'rgba(200,208,220,0)');
        ctx.fillStyle = glow; ctx.beginPath(); ctx.arc(cx,cy,s.size*1.1,0,Math.PI*2); ctx.fill();
        ctx.beginPath(); ctx.fillStyle='#dbe3ec'; ctx.arc(cx,cy,s.size/2,0,Math.PI*2); ctx.fill();
        ctx.strokeStyle='#7c8fb3'; ctx.lineWidth=1.5;
        ctx.beginPath(); ctx.arc(cx,cy,s.size*0.26,0,Math.PI*2); ctx.stroke();
      } else if(s.tier === 'gold'){
        const glow = ctx.createRadialGradient(cx,cy,0,cx,cy,s.size*1.3);
        glow.addColorStop(0,'rgba(240,194,87,0.6)'); glow.addColorStop(1,'rgba(240,194,87,0)');
        ctx.fillStyle = glow; ctx.beginPath(); ctx.arc(cx,cy,s.size*1.3,0,Math.PI*2); ctx.fill();
        ctx.fillStyle = '#f0c257';
        ctx.beginPath();
        const spikes=5, outerR=s.size/2, innerR=s.size/4.2;
        for(let i=0;i<spikes*2;i++){
          const ang = (i/(spikes*2))*Math.PI*2 - Math.PI/2;
          const rad = i%2===0 ? outerR : innerR;
          const px = cx+Math.cos(ang)*rad, py = cy+Math.sin(ang)*rad;
          if(i===0) ctx.moveTo(px,py); else ctx.lineTo(px,py);
        }
        ctx.closePath(); ctx.fill();
      } else if(s.tier === 'platinum'){
        const glow = ctx.createRadialGradient(cx,cy,0,cx,cy,s.size*1.6);
        glow.addColorStop(0,'rgba(214,226,255,0.75)'); glow.addColorStop(1,'rgba(214,226,255,0)');
        ctx.fillStyle = glow; ctx.beginPath(); ctx.arc(cx,cy,s.size*1.6,0,Math.PI*2); ctx.fill();
        ctx.save();
        ctx.translate(cx,cy); ctx.rotate(Math.PI/4);
        ctx.fillStyle = '#eef3ff';
        ctx.fillRect(-s.size*0.32,-s.size*0.32,s.size*0.64,s.size*0.64);
        ctx.strokeStyle = '#9fb6e0'; ctx.lineWidth = 1.3;
        ctx.strokeRect(-s.size*0.32,-s.size*0.32,s.size*0.64,s.size*0.64);
        ctx.restore();
      }
    });
    shootingStars.forEach(st=>{
      const cx = st.x+st.size/2, cy = st.y+st.size/2;
      ctx.strokeStyle = 'rgba(255,255,255,0.5)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(cx - st.vx*6, cy - st.vy*6);
      ctx.stroke();
      const glow = ctx.createRadialGradient(cx,cy,0,cx,cy,st.size*1.4);
      glow.addColorStop(0,'rgba(255,255,255,0.7)'); glow.addColorStop(1,'rgba(255,255,255,0)');
      ctx.fillStyle = glow; ctx.beginPath(); ctx.arc(cx,cy,st.size*1.4,0,Math.PI*2); ctx.fill();
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      const spikes=4, outerR=st.size/2, innerR=st.size/5;
      for(let i=0;i<spikes*2;i++){
        const ang = (i/(spikes*2))*Math.PI*2;
        const rad = i%2===0 ? outerR : innerR;
        const px = cx+Math.cos(ang)*rad, py = cy+Math.sin(ang)*rad;
        if(i===0) ctx.moveTo(px,py); else ctx.lineTo(px,py);
      }
      ctx.closePath(); ctx.fill();
    });
    rocks.forEach(r=>{
      ctx.save();
      ctx.translate(r.x+r.size/2, r.y+r.size/2);
      ctx.rotate(r.spin);
      ctx.fillStyle='#8a5334';
      ctx.beginPath();
      const pts=7;
      for(let i=0;i<pts;i++){
        const ang = (i/pts)*Math.PI*2;
        const rad = r.size/2 * (i%2===0 ? 1 : 0.68);
        const px = Math.cos(ang)*rad, py = Math.sin(ang)*rad;
        if(i===0) ctx.moveTo(px,py); else ctx.lineTo(px,py);
      }
      ctx.closePath(); ctx.fill();
      ctx.fillStyle='#e8783d';
      ctx.beginPath(); ctx.arc(-r.size*0.1,-r.size*0.1,r.size*0.22,0,Math.PI*2); ctx.fill();
      ctx.restore();
    });
    particles.forEach(p=>{
      const alpha = Math.max(0, p.life/p.maxLife);
      ctx.beginPath();
      ctx.fillStyle = `rgba(${p.color},${alpha})`;
      ctx.arc(p.x, p.y, 2.2*alpha+0.5, 0, Math.PI*2);
      ctx.fill();
    });
    drawRocket(rocket.x, rocket.y, rocket.w, rocket.h, tier);
    ctx.restore();

    const scoreEl = document.getElementById('gameScore');
    const livesEl = document.getElementById('gameLives');
    const tierEl = document.getElementById('gameTier');
    if(scoreEl) scoreEl.textContent = score;
    if(livesEl) livesEl.textContent = lives;
    if(tierEl) tierEl.textContent = rocketTiers[tier].name;
  }
  function loop(){ update(); draw(); if(running) loopId = requestAnimationFrame(loop); }
  function endGame(){
    running = false; cancelAnimationFrame(loopId);
    document.getElementById('gameFinalScore').textContent = score;
    document.getElementById('gameOverMsg').textContent =
      `${gameOverLines[Math.floor(Math.random()*gameOverLines.length)]} You flew the ${rocketTiers[tier].name} rocket.`;
    showGameState('over');
  }
  function getCanvasX(e){ const rect = canvas.getBoundingClientRect(); return (e.clientX-rect.left) * (W/rect.width); }
  function onPointerDown(e){ Input.pointerTargetX = getCanvasX(e); }
  function onPointerMove(e){ if(e.buttons>0 || e.pointerType==='touch') Input.pointerTargetX = getCanvasX(e); }
  function onPointerUp(){ Input.pointerTargetX = null; }
  canvas.addEventListener('pointerdown', onPointerDown);
  canvas.addEventListener('pointermove', onPointerMove);
  canvas.addEventListener('pointerup', onPointerUp);

  resetState();
  loop();
  return {
    stop(){
      running = false;
      cancelAnimationFrame(loopId);
      canvas.removeEventListener('pointerdown', onPointerDown);
      canvas.removeEventListener('pointermove', onPointerMove);
      canvas.removeEventListener('pointerup', onPointerUp);
    }
  };
}