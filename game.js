'use strict';
const byId = id => document.getElementById(id);
const copy = {
  ru:{brand:'Контур Авроры',tag:'Полярная станция',title:'Верни свет<br>на станцию',lead:'Крути модули, чтобы энергия от реактора прошла через все реле и дошла до антенны.',campaign:'Кампания',daily:'Задача дня',source:'Реактор',relay:'Реле на маршруте',sink:'Антенна',moves:'Ходы',relays:'Реле',reset:'Заново',next:'Дальше',hint:'Подсказка',adHint:'Подсказка за рекламу',sector:'Сектор',module:'Модуль',rotate:'Повернуть',idle:'Нажми на модуль, чтобы повернуть его.',open:'Антенна подключена. Включи оставшиеся реле.',won:'Связь восстановлена!',dailyWon:'Задача дня решена!',final:'Станция полностью восстановлена!',hinted:'Положение одного модуля исправлено.',unavailable:'Видео сейчас недоступно. Можно продолжить игру.',lostReward:'Подсказка выдаётся после полного просмотра.'},
  en:{brand:'Aurora Circuit',tag:'Polar station',title:'Bring light back<br>to the station',lead:'Rotate the modules to route power from the reactor through every relay to the antenna.',campaign:'Campaign',daily:'Daily puzzle',source:'Reactor',relay:'Relay on the route',sink:'Antenna',moves:'Moves',relays:'Relays',reset:'Restart',next:'Next',hint:'Hint',adHint:'Watch ad for hint',sector:'Sector',module:'Module',rotate:'Rotate',idle:'Tap a module to rotate it.',open:'Antenna connected. Power the remaining relays.',won:'Signal restored!',dailyWon:'Daily puzzle complete!',final:'The whole station is back online!',hinted:'One module was corrected.',unavailable:'Video unavailable. You can keep playing.',lostReward:'Finish the video to earn a hint.'}
};

Object.assign(copy.ru,{map:'Секторы',mapHelp:'Проходи секторы, чтобы открыть следующие. Можно переиграть любой открытый.',close:'Закрыть',soundOn:'♪ Звук',soundOff:'♪ Выкл.',first:'Начни с подсвеченного модуля возле реактора.',ordered:'Включи пронумерованные реле по порядку, от реактора к антенне.',frozen:'Замёрзшие модули заблокированы. Проложи маршрут в обход.',combined:'Обойди лёд и включи реле по порядку.',wrongOrder:'Питание дошло до антенны. Проверь порядок номеров реле.',ice:'Замёрзший модуль',rating:'Звёзды'});
Object.assign(copy.en,{map:'Sectors',mapHelp:'Complete sectors to unlock new ones. Replay any unlocked sector.',close:'Close',soundOn:'♪ Sound',soundOff:'♪ Off',first:'Start with the highlighted module by the reactor.',ordered:'Connect the numbered relays in order, from reactor to antenna.',frozen:'Frozen modules are locked. Route around them.',combined:'Route around the ice and connect relays in order.',wrongOrder:'Power reached the antenna. Check the relay order.',ice:'Frozen module',rating:'Stars'});
Object.assign(copy.ru,{undo:'Отмена',undone:'Последнее действие отменено.',restored:'Секторы восстановлены'});
Object.assign(copy.en,{undo:'Undo',undone:'Last action undone.',restored:'Sectors restored'});
Object.assign(copy.ru,{replay:'Переиграть',resume:'В процессе',locked:'Закрыт',available:'Доступен',dailyBest:'Лучший результат за день'});
Object.assign(copy.en,{replay:'Replay',resume:'In progress',locked:'Locked',available:'Available',dailyBest:'Daily best'});
Object.assign(copy.ru,{saveFailed:'Браузер не сохранил прогресс. Пока вкладка открыта, ремонт можно продолжить.'});
Object.assign(copy.en,{saveFailed:'The browser could not save progress. You can continue while this tab stays open.'});
Object.assign(copy.ru,{row:'Ряд',column:'столбец',poweredModule:'Под напряжением',markedModule:'Отмечен подсказкой'});
Object.assign(copy.en,{row:'Row',column:'column',poweredModule:'Live',markedModule:'Highlighted by hint'});
const chapters=[
  {last:8,title:{ru:'Первый свет',en:'First light'}},
  {last:18,ordered:true,title:{ru:'Цепочка реле',en:'Relay chain'}},
  {last:30,frozen:true,title:{ru:'Морозный фронт',en:'Cold front'}},
  {last:48,ordered:true,frozen:true,title:{ru:'Полярная ночь',en:'Polar night'}}
];

Object.assign(copy.ru,{brand:'Последний свет: Станция Норд',tag:'Аварийный пульт станции Норд',title:'Верни свет<br> на станцию',lead:'Шторм обесточил четыре отсека. Восстанавливай цепи по одной и следи, как станция оживает.',load:'Нагрузка',pairHelp:'Одинаковая буква связывает два модуля',partner:'связка',paired:'Поворот модуля с буквой поворачивает и его напарника.',overloaded:'Перегрузка. Сократи активную цепь до допустимого предела.',signalTesting:'Питание проверяется',signalOff:'Станция на аварийном питании',signalOn:'Питание отсеков',night:'Дежурный вызов'});
Object.assign(copy.en,{brand:'Last Light: Nord Station',tag:'Nord Station emergency console',title:'Bring the light<br> back online',lead:'A storm knocked out four facilities. Repair each circuit and watch the station come back to life.',load:'Load',pairHelp:'Matching letters link two modules',partner:'pair',paired:'Rotating a lettered module also rotates its partner.',overloaded:'Overload. Shorten the powered circuit to stay within the limit.',signalTesting:'Testing the circuit',signalOff:'Station on emergency power',signalOn:'Facility power',night:'Emergency call'});
const facilities=[
 {name:{ru:'Генераторная',en:'Generator'},message:{ru:'Генераторная на связи. Восстанови питание подогрева, пока резерв не остыл.',en:'Generator room reporting. Restore heating before the backup freezes.'}},
 {name:{ru:'Релейная',en:'Relay tower'},message:{ru:'Релейная потеряла синхронизацию. Питание должно пройти через реле в правильном порядке.',en:'The relay tower lost synchronization. Route power through its relays in order.'}},
 {name:{ru:'Лаборатория',en:'Laboratory'},message:{ru:'Лёд заклинил часть модулей. Связанные модули поворачиваются вместе.',en:'Ice has jammed several modules. Interlocked modules rotate together.'}},
 {name:{ru:'Радиорубка',en:'Comms'},message:{ru:'Передатчик питается от резервной линии. Длинный маршрут может перегрузить её.',en:'The transmitter is running on its backup line. Long routes can overload it.'}}
];
chapters.forEach((chapter,i)=>{chapter.title=facilities[i].name;});


const totalLevels = chapters.at(-1).last;
const currentChapter=()=>mode==='daily'?chapters[3]:chapters.find(chapter=>level<=chapter.last);
const reduceMotion=matchMedia('(prefers-reduced-motion: reduce)');

const steps = [[-1,0],[0,1],[1,0],[0,-1]];
const flip = direction => (direction+2)%4;
const rotate = value => ((value << 1) & 15) | (value >> 3);
function random(seed) {
  let bits = seed >>> 0;
  return () => {
    bits = (Math.imul(bits,1664525) + 1013904223) >>> 0;
    return bits / 4294967296;
  };
}
function neighbor(index,direction,size) {
  const [dy,dx] = steps[direction];
  const y = Math.floor(index/size)+dy;
  const x = index%size+dx;
  return y>=0 && y<size && x>=0 && x<size ? y*size+x : -1;
}
function makePuzzle(size,seed,tutorial=false) {
  const rng = random(seed);
  const count = size*size;
  const start = size*Math.floor(size/2);
  const finish = start+size-1;
  let path = tutorial ? [4,5,1,2,6,7] : [start];
  const minimumLength = size*2+1;
  if (!tutorial) {
    const seen = new Set(path);
    let attempts = 22000;
    function search(index) {
      if (--attempts < 0) return false;
      if (index===finish) return path.length>=minimumLength;
      const directions = [0,1,2,3];
      for (let i=3;i>0;i--) {
        const selected = Math.floor(rng()*(i+1));
        [directions[i],directions[selected]] = [directions[selected],directions[i]];
      }
      for (const dir of directions) {
        const next = neighbor(index,dir,size);
        if (next<0 || seen.has(next)) continue;
        seen.add(next); path.push(next);
        if (search(next)) return true;
        path.pop(); seen.delete(next);
      }
      return false;
    }
    if (!search(start)) path = [start,start-size,start-2*size,...Array.from({length:size-1},(_,i)=>start-2*size+i+1),finish-size,finish];
  }
  const relays = [path[Math.floor(path.length/2)]];
  if (!tutorial) relays.push(path[Math.floor(path.length*.75)]);
  const source = path[0], sink = path.at(-1);
  const directionTo = (a,b) => steps.findIndex((_,dir)=>neighbor(a,dir,size)===b);
  const masks = Array.from({length:count},()=>[3,5,6,9,10,12][Math.floor(rng()*6)]);
  for (let i=0;i<path.length;i++) {
    const previous = i ? 1<<directionTo(path[i],path[i-1]) : 0;
    const next = i<path.length-1 ? 1<<directionTo(path[i],path[i+1]) : 0;
    masks[path[i]]=previous | next;
  }
  const initial=masks.map((mask,index)=>{
    if (index===source || index===sink) return mask;
    const turns = tutorial ? (index===5 ? 3 : 0) : Math.floor(rng()*4);
    for(let i=0;i<turns;i++) mask=rotate(mask);
    return mask;
  });
  const puzzle={size,source,sink,masks,initial,path,relays};
  if (trace(puzzle,initial).won) initial[path[1]]=rotate(masks[path[1]]);
  return puzzle;
}
const dualLevels=new Set([4,7,10,12,15,18,21,24,27,30]);
const earlyRotationBudgets=new Map([[7,13],[15,22]]);
const dualCopy={
 ru:{rules:'Две независимые линии. Отключай питание перед поворотом модулей под током.', lock:'Модуль под напряжением. Отключи его линию на пульте.', pairLock:'Связанный модуль под напряжением. Отключи его линию на пульте.', cross:'Линии пересеклись или питают чужой узел. Раздели цепи.', test:'Схема готова. Включи оба автомата для проверки.', off:'Отключена', ready:'Исправна', pending:'Ищет цепь', fault:'Замыкание', channel:'Линия', working:'В каждом контуре питание должно пройти через оба реле к своему приёмнику.', hint:'Проверь ориентацию отмеченного модуля и его пары.', probe:'Диагностика', adProbe:'Диагностика за рекламу', load:'Перегрузка'},
 en:{rules:'Keep the lines independent. Switch off power before rotating live modules.', lock:'Module is live. Switch off its breaker before rotating it.', pairLock:'Its paired module is live. Switch off that breaker first.', cross:'The lines are joined or feeding the wrong terminal. Isolate the circuits.', test:'Wiring is ready. Close both breakers to test the repair.', off:'Isolated', ready:'Ready', pending:'Incomplete', fault:'Cross-feed', channel:'Line', working:'Both relays in each circuit must feed their own receiver.', hint:'Check the orientation of the marked module and its partner.', probe:'Diagnose', adProbe:'Watch ad to diagnose', load:'Overload'}
};
Object.assign(dualCopy.ru,{
  lock:'Отключи питание на отмеченных автоматах, чтобы повернуть модуль.',
  pairLock:'Отключи питание на отмеченных автоматах, чтобы повернуть связку.',
  hint:'Поверни отмеченный модуль по часовой стрелке. Осталось поворотов',
  hintLocked:'Отключи отмеченные автоматы, затем поверни выделенный модуль. Осталось поворотов',
  order:'Порядок реле',
  wrongOrder:'Приёмник подключён через оба реле. Проверь порядок на отмеченной линии: сначала 1, потом 2.',
  practiceIsolate:'Отключи оба автомата. После этого все подвижные модули можно вращать.',
  practiceWire:'Собери две отдельные цепи. В каждой соедини реактор, реле 1, реле 2 и приёмник.',
  practiceTest:'Обе цепи собраны. Включи оставшиеся автоматы, чтобы проверить ремонт.',
});
Object.assign(dualCopy.en,{
  lock:'Switch off the highlighted breakers to rotate this module.',
  pairLock:'Switch off the highlighted breakers to rotate this pair.',
  hint:'Rotate the marked module clockwise. Turns remaining',
  hintLocked:'Switch off the highlighted breakers and rotate the marked module. Turns remaining',
  order:'Relay order',
  wrongOrder:'The receiver is connected through both relays. Check the marked line: relay 1 must come before relay 2.',
  practiceIsolate:'Switch off both breakers. You can then turn every movable module.',
  practiceWire:'Build two separate circuits. Connect each reactor to relay 1, relay 2, and its receiver.',
  practiceTest:'Both circuits are ready. Switch on the remaining breakers to test the repair.',
});
const spinMask=(mask,turns)=>{while(turns-->0)mask=rotate(mask);return mask;};
const dualTemplates={
  5:[[0,1,6,7,2,3,4,9,14],[20,15,10,11,12,17,18,13,8]],
  6:[[0,1,7,8,2,3,9,10,4,5,11,17,23],[30,24,18,12,13,14,20,19,25,26,27,21,15,16,22,28,29,35]]
};
function shuffle(values,rng){
  for(let i=values.length-1;i>0;i--){
    const j=Math.floor(rng()*(i+1));
    [values[i],values[j]]=[values[j],values[i]];
  }
  return values;
}
function findDualPaths(size,rng){
  const count=size*size;
  const firstFrom=0, firstTo=2*size-1, secondFrom=count-size, secondTo=count-1;
  function route(from,to,occupied,maximum){
    const path=[from], seen=new Set([...occupied,from]);
    let budget=2200;
    function search(index){
      if(--budget<0)return false;
      if(index===to)return path.length>=size+3;
      const distance=Math.abs(index%size-to%size)+Math.abs(Math.floor(index/size)-Math.floor(to/size));
      if(path.length+distance>maximum)return false;
      for(const dir of shuffle([0,1,2,3],rng)){
        const next=neighbor(index,dir,size);
        if(next<0||seen.has(next))continue;
        seen.add(next);path.push(next);
        if(search(next))return true;
        path.pop();seen.delete(next);
      }
      return false;
    }
    return search(from)?path:null;
  }
  for(let attempt=0;attempt<5;attempt++){
    const a=route(firstFrom,firstTo,[secondFrom,secondTo],Math.round(count*.47));
    if(!a)continue;
    const b=route(secondFrom,secondTo,a,count-a.length-3);
    if(!b)continue;
    const occupied=new Set(b);
    const borders=a.reduce((sum,index)=>sum+steps.filter((_,dir)=>occupied.has(neighbor(index,dir,size))).length,0);
    if(borders>=4)return [a,b];
  }
  return dualTemplates[size];
}
function makeDualPuzzle(size,seed,onboarding=false,expert=false){
  const rng=random(seed);
  const twist=Math.floor(rng()*8);
  const paths=findDualPaths(size,rng).map(path=>path.map(index=>{
    const row=Math.floor(index/size), col=index%size;
    const y=twist&1?size-1-row:row, x=twist&2?size-1-col:col;
    return twist&4?x*size+y:y*size+x;
  }));
  const switches=new Map();
  const wires=[3,5,6,9,10,12];
  const masks=Array.from({length:size*size},()=>wires[Math.floor(rng()*wires.length)]);
  const circuits=paths.map((path,id)=>{
    const relays=[path[Math.floor(path.length*.34)],path[Math.floor(path.length*.66)]];
    path.forEach((index,i)=>{
      masks[index]=[path[i-1],path[i+1]].reduce((mask,other)=>{
        const port=steps.findIndex((_,dir)=>neighbor(index,dir,size)===other);
        return port<0?mask:mask|(1<<port);
      },0);
    });
    return {source:path[0],sink:path.at(-1),relays,path,id,ordered:true,capacity:expert?path.length:Infinity};
  });
  const ends=new Set(circuits.flatMap(line=>[line.source,line.sink]));
  const initial=masks.map((mask,index)=>ends.has(index)||onboarding?mask:spinMask(mask,Math.floor(rng()*4)));
  if(onboarding)for(const path of paths){
    for(const index of [path[1],path.at(-2)])initial[index]=spinMask(masks[index],3);
  }
  const candidates=paths.map(path=>shuffle(path.slice(2,-2),rng));
  for(const name of (expert?['A','B']:['A'])){
    const a=candidates[0].pop(),b=candidates[1].pop();
    switches.set(a,{index:b,name});switches.set(b,{index:a,name});
    const turn=onboarding?3:1+Math.floor(rng()*3);
    initial[a]=spinMask(masks[a],turn); initial[b]=spinMask(masks[b],turn);
  }
  const path=paths.flat();
  const ice=new Set(expert?shuffle(masks.map((_,i)=>i).filter(i=>!path.includes(i)),rng).slice(0,3):[]);
  const puzzle={size,initial,masks,circuits,ends,path,ice,pairs:switches,relays:circuits.flatMap(line=>line.relays)};
  if(traceBoth(puzzle,initial,[true,true]).won){
    const index=paths[0][1];
    initial[index]=rotate(masks[index]);
  }
  return puzzle;
}
function traceLine(puzzle,line,board) {
  const live=new Set([line.source]);
  const queue=[line.source];
  for (const index of queue) {
    for(let dir=0;dir<4;dir++) {
      if (!(board[index] & (1<<dir))) continue;
      const next=neighbor(index,dir,puzzle.size);
      if(next<0 || live.has(next) || puzzle.ice?.has(next) || !(board[next] & (1<<flip(dir)))) continue;
      live.add(next); queue.push(next);
    }
  }
  const relayCount=line.relays.filter(index=>live.has(index)).length;
  
  const sequence=queue.filter(index=>line.relays.includes(index));
  const overloaded=queue.length>(line.capacity??Infinity);
  const ordered=!line.ordered || sequence.every((index,n)=>index===line.relays[n]);
  const connected=live.has(line.sink)&&relayCount===line.relays.length;
  return {live,queue,relayCount,overloaded,wrongOrder:connected&&!ordered,won:connected&&ordered&&!overloaded};
}
function trace(puzzle,board){
  return traceLine(puzzle,puzzle,board);
}
function traceBoth(puzzle,board,power){
  const reports=puzzle.circuits.map((line,i)=>{
    const other=puzzle.circuits[1-i];
    const report=traceLine(puzzle,line,board);
    const cross=[other.source,other.sink,...other.relays].some(index=>report.live.has(index));
    return {...report,cross,powered:power[i],ready:report.won&&!cross};
  });
  const colors=new Map();
  let relayCount=0;
  for(const [index,line] of reports.entries()){
    if(!line.powered)continue;
    relayCount+=line.relayCount;
    for(const tile of line.live)colors.set(tile,colors.has(tile)?2:index);
  }
  const queue=[...colors.keys()];
  return {reports,colors,live:new Set(queue),queue,relayCount,
    won:reports.every(line=>line.powered&&line.ready),
    cross:reports.some(line=>line.powered&&line.cross),
    overloaded:reports.some(line=>line.powered&&line.overloaded)};
}
const key='station-nord-v1';
const record=value=>value!==null&&typeof value==='object'&&!Array.isArray(value);
function load() {
  try {
    const data=JSON.parse(localStorage.getItem(key));
    if(record(data))return data;
  } catch {}
  return {};
}
const saved=load();
const campaignSlots=record(saved.campaignSlots)?saved.campaignSlots:{};
if(Number.isInteger(saved.campaign?.id)&&!campaignSlots[saved.campaign.id]){
  campaignSlots[saved.campaign.id]=saved.campaign;
}
delete saved.campaign;
let priority=['heat','radio'].includes(saved.priority)?saved.priority:null;
let breakers=[true,true];
const calls={
 ru:{first:'Норд, ответьте. В коридоре темно. Подай питание на аварийную линию.',choose:'В коридоре есть свет. Куда направить резерв?',heat:'Включить обогрев',radio:'Восстановить связь',heatWork:'Жилой блок: одно движение поворачивает оба переключателя A.',radioWork:'Радиорубка: включи реле 1, затем 2, чтобы услышать экипаж.',heatDone:'Обогрев работает. Люди отогреваются.',radioDone:'Связь восстановлена. Экипаж на линии.',complete:'Связь и обогрев восстановлены. Продолжай ремонт станции.',light:'Аварийный свет включён'},
 en:{first:'Nord, do you copy? The corridor is dark. Power the emergency line.',choose:'The corridor has light. Where should backup power go?',heat:'Restore heating',radio:'Contact the crew',heatWork:'Living quarters: one move rotates both switches marked A.',radioWork:'Radio room: power relay 1, then 2, to reach the crew.',heatDone:'Heating restored. The crew is warming up.',radioDone:'Signal restored. The crew is on the line.',complete:'Heat and radio are back. Continue repairing the station.',light:'Emergency lights online'}
};
function repairCall(){
 const first=priority??'radio';
 return level===2?first:first==='radio'?'heat':'radio';
}
function renderCall(){
 const active=mode==='campaign'&&level<=3;
 const choose=active&&level===1&&state.won&&!priority;
 const line=calls[language];
 byId('incident').hidden=!active;
 byId('decision').hidden=!choose;
 if(active)byId('callMessage').textContent=level===1?
   (state.won?(priority?line.light:line.choose):line.first):
   state.won?(level===3?line.complete:line[repairCall()+'Done']):line[repairCall()+'Work'];
 for(const choice of ['heat','radio']){
   const button=byId(choice);
   button.textContent=line[choice];
   button.disabled=adOpen||platformPaused;
 }
 return choose;
}
function chooseDispatch(choice){
 if(mode!=='campaign'||level!==1||!state.won||priority||platformPaused||adOpen)return;
 priority=choice; level=2; startSound(); begin();
}
const best={};
for(let sector=1;sector<=totalLevels;sector++){
  const award=saved.best?.[sector];
  if(['★☆☆','★★☆','★★★'].includes(award))best[sector]=award;
}
let unlocked=Math.min(totalLevels,Math.max(1,Number.isInteger(saved.unlocked)?saved.unlocked:0,Number.isInteger(saved.level)?saved.level:0));
let audible=saved.audible!==false, audio=null, master=null, musicTimer=null, beat=0, soundAllowed=false;
const notes=[45,null,57,52,60,null,57,52,41,null,53,48,57,null,53,48,48,null,55,52,60,null,55,52,43,null,55,50,59,null,55,50];
function tone(note,volume,duration,type='sine',offset=0) {
  if(!audio||!soundAllowed||!audible||adOpen||platformPaused||document.hidden)return;
  const time=audio.currentTime+offset;
  const oscillator=audio.createOscillator(), envelope=audio.createGain();
  oscillator.type=type;
  oscillator.frequency.value=440*2**((note-69)/12);
  envelope.gain.setValueAtTime(.0001,time);
  envelope.gain.exponentialRampToValueAtTime(volume,time+.05);
  envelope.gain.exponentialRampToValueAtTime(.0001,time+duration);
  oscillator.connect(envelope).connect(master);
  oscillator.start(time);
  oscillator.stop(time+duration+.01);
}
function tickMusic(){
  const note=notes[beat%notes.length];
  if(note!==null)tone(note,.135,beat%8===0?1.9:.92);
  if(beat%8===0)tone(note-12,.12,3.8);
  beat++;
}
function syncSound(){
  if(!audio||!master)return;
  const active=soundAllowed&&audible&&!adOpen&&!platformPaused&&!document.hidden;
  master.gain.value=active ? .24 : 0;
  if(!active){
    clearInterval(musicTimer); musicTimer=null; if(audio.state!=='suspended')audio.suspend().catch(()=>{}); return;
  }
  if(audio.state!=='running')audio.resume().catch(()=>{});
  if(musicTimer===null){tickMusic();musicTimer=setInterval(tickMusic,475);}
}
function circuitFeedback(before,fallback){
  if(state.won)return;
  if(state.cross&&!before.cross){
    tone(48,.26,.16,'triangle');
    tone(36,.23,.26,'triangle',.12);
  }else if(state.overloaded&&!before.overloaded){
    tone(36,.22,.38,'sawtooth');
  }else if(state.relayCount>before.relayCount){
    tone(74,.28,.28,'triangle');
  }else{
    tone(fallback,.16,.19,'triangle');
  }
}
function startSound(){
  if(soundAllowed||!audible||document.hidden||adOpen||platformPaused)return;
  const Context=window.AudioContext||window.webkitAudioContext;
  if(!Context)return;
  try {
    audio=new Context(); master=audio.createGain(); master.gain.value=.24; master.connect(audio.destination);
    soundAllowed=true; syncSound();
  } catch {}
}
function soundLabel(){
  const button=byId('sound');
  button.textContent=copy[language][audible?'soundOn':'soundOff'];
  button.setAttribute('aria-pressed',String(audible));
}
function spark(){
  if(reduceMotion.matches)return;
  const boardNode=byId('board');
  for(let i=0;i<18;i++){
    const dot=document.createElement('span');
    const angle=i*2*Math.PI/18+.08;
    dot.className='spark';
    dot.style.setProperty('--x',Math.round(Math.cos(angle)*(70+i*5))+'px');
    dot.style.setProperty('--y',Math.round(Math.sin(angle)*(70+i*5))+'px');
    dot.style.setProperty('--spark',['#9ef9cc','#ffd181','#e2a7fa'][i%3]);
    boardNode.append(dot); setTimeout(()=>dot.remove(),780);
  }
}
function stars(){
  if(!state?.won)return '';
  const count=moves<=puzzle.par?3:moves<=puzzle.par+6?2:1;
  return '★'.repeat(count)+'☆'.repeat(3-count);
}
function campaignSummary(){
  const awards=Object.values(best);
  const count=awards.reduce((sum,award)=>sum+award.split('★').length-1,0);
  return copy[language].restored+' '+awards.length+'/'+totalLevels+' · ★ '+count+'/'+totalLevels*3;
}
function drawMap(){
  const host=byId('mapList');host.replaceChildren();
  byId('mapProgress').textContent=campaignSummary();
  const words=copy[language];
  let first=1;
  for(const chapter of chapters){
    const heading=document.createElement('h3');
    heading.textContent=chapter.title[language];host.append(heading);
    const group=document.createElement('div');group.className='map-grid';
    for(let id=first;id<=chapter.last;id++){
      const button=document.createElement('button');
      button.disabled=id>unlocked;
      button.setAttribute('aria-current',String(mode==='campaign'&&level===id));
      const slot=campaignSlots[id];
      const inProgress=slot?.complete!==true&&(slot?.moves>0||slot?.breakers?.includes?.(false));
      const marker=document.createElement('small');
      marker.textContent=best[id]||(!button.disabled&&inProgress?'•':'');
      marker.setAttribute('aria-hidden','true');
      button.dataset.inProgress=String(Boolean(inProgress)&&!button.disabled);
      button.setAttribute('aria-label',[
        words.sector+' '+id,
        button.disabled?words.locked:inProgress?words.resume:words.available,
        best[id]?words.rating+' '+[...best[id]].filter(star=>star==='★').length+'/3':null
      ].filter(Boolean).join(', '));
      button.append(String(id),marker);
      button.onclick=()=>{
        byId('mapDialog').close();
        if(mode==='campaign'&&level===id)return;
        mode='campaign';level=id;begin();
      };
      group.append(button);
    }
    host.append(group);first=chapter.last+1;
  }
}
let language=saved.language==='en'?'en':'ru', mode='campaign';
let level=Number.isInteger(saved.level) && saved.level>=1 && saved.level<=totalLevels ? saved.level:1;
let puzzle, board, tiles=[], moves=0, highlighted=-1, diagnosis=false, state, sdk=null, adOpen=false, platformPaused=false, playing=false;
let sdkReady=false;
let saveFailed=false;
const historyLimit=32;
const undoStack=[];
const utcDay=()=>new Date().toISOString().slice(0,10);
let day=utcDay();
function save() {
  saved.language=language; saved.level=level; saved.unlocked=unlocked; saved.best=best; saved.audible=audible; saved.priority=priority;
  const progress={
    id:mode==='daily'?day:level,layout:puzzle.layout,...snapshot(),
    complete:state.won,history:state.won?[]:[...undoStack]
  };
  if(mode==='daily')saved.daily=progress;
  else campaignSlots[level]=progress;
  saved.campaignSlots=campaignSlots;
  try {
    localStorage.setItem(key,JSON.stringify(saved));
    saveFailed=false;
  } catch {
    saveFailed=true;
  }
  renderSaveNotice();
}
function renderSaveNotice(){
  const notice=byId('saveNotice');
  notice.hidden=!saveFailed;
  const message=saveFailed?copy[language].saveFailed:'';
  if(notice.textContent!==message)notice.textContent=message;
}
function adopt(lang) {
  language=lang==='ru'?'ru':'en';
  document.documentElement.lang=language;
  document.title=copy[language].brand;
  for (const item of document.querySelectorAll('[data-copy]')) {
    if(item.dataset.copy==='title') item.innerHTML=copy[language].title;
    else item.textContent=copy[language][item.dataset.copy];
  }
  byId('lang').textContent=language==='ru'?'EN':'РУ';
  soundLabel();
  renderSaveNotice();
  if (puzzle) render();
}

function configureStationCircuit(puzzle,chapter,seed){
  const final=chapter===chapters[3];
  const paired=chapter===chapters[2]||final;
  puzzle.pairs=new Map();
  if(final)puzzle.capacity=puzzle.path.length;
  if(!paired)return;
  const rng=random(seed+12947);
  const candidates=puzzle.path.slice(1,-1);
  for(let i=candidates.length-1;i>0;i--){
    const j=Math.floor(rng()*(i+1));
    [candidates[i],candidates[j]]=[candidates[j],candidates[i]];
  }
  for(const name of (final?['A','B']:['A'])){
    const a=candidates.pop(), b=candidates.pop();
    if(a===undefined||b===undefined)break;
    puzzle.pairs.set(a,{index:b,name});
    puzzle.pairs.set(b,{index:a,name});
    puzzle.initial[a]=puzzle.masks[a];
    puzzle.initial[b]=puzzle.masks[b];
    const turns=1+Math.floor(rng()*3);
    for(let i=0;i<turns;i++)turnModule(puzzle.initial,puzzle,a);
  }
  if(trace(puzzle,puzzle.initial).won)turnModule(puzzle.initial,puzzle,puzzle.path[1]);
}
function rotationGroup(puzzle,index){
  const mate=puzzle.pairs.get(index);
  return mate?[index,mate.index]:[index];
}
function lockingBreakers(index){
  if(index<0||!puzzle.circuits)return [];
  const group=rotationGroup(puzzle,index);
  return state.reports.flatMap((line,id)=>line.powered&&group.some(tile=>line.live.has(tile))?[id]:[]);
}
function turnsToMatch(puzzle,index,from,to){
  const group=rotationGroup(puzzle,index);
  for(let turns=0;turns<4;turns++){
    if(group.every(tile=>spinMask(from[tile],turns)===to[tile]))return turns;
  }
  return null;
}
function solutionGroups(puzzle){
  const seen=new Set();
  return puzzle.path.filter(index=>{
    if(seen.has(index))return false;
    for(const tile of rotationGroup(puzzle,index))seen.add(tile);
    return true;
  });
}
function easeInitialLayout(puzzle,budget,seed){
  const groups=solutionGroups(puzzle);
  const costs=groups.map(index=>turnsToMatch(puzzle,index,puzzle.initial,puzzle.masks));
  let remaining=costs.reduce((sum,cost)=>sum+cost,0);
  // Keep the linked adjustment and the bends next to both reactors in play.
  const candidates=groups.map((index,i)=>({index,i})).filter(({index})=>
    !puzzle.pairs.has(index)&&!puzzle.circuits.some(line=>line.path[1]===index)
  );
  for(const {index,i} of shuffle(candidates,random(seed+24719))){
    if(remaining<=budget)break;
    const reduction=Math.min(costs[i],remaining-budget);
    puzzle.initial[index]=spinMask(puzzle.initial[index],reduction);
    remaining-=reduction;
  }
}
function turnModule(board,puzzle,index){
  const affected=rotationGroup(puzzle,index);
  affected.forEach(tile=>{board[tile]=rotate(board[tile]);});
  return affected;
}
function snapshot(){
  return {board:[...board],breakers:[...breakers],moves};
}
function rememberAction(){
  if(undoStack.length===historyLimit)undoStack.shift();
  undoStack.push(snapshot());
}
function undo(event){
  if(adOpen||platformPaused||state.won||!undoStack.length)return;
  ({board,breakers,moves}=undoStack.pop());
  highlighted=-1;
  diagnosis=false;
  render('undone');
  save();
  if(event.detail===0&&!undoStack.length)focusBoard();
}
function focusBoard(){
  tiles.find(tile=>tile.tabIndex===0)?.focus({preventScroll:true});
}
function focusRepairAction(){
  if(!byId('decision').hidden)byId('heat').focus();
  else if(!byId('next').hidden)byId('next').focus();
  else byId('reset').focus();
}
function restart(){
  const history=state.won?[]:[...undoStack];
  if(!state.won&&(moves||breakers.some(value=>!value)))history.push(snapshot());
  begin(false,history.slice(-historyLimit));
}
function drawStation(report){
  const words=copy[language], current=chapters.indexOf(currentChapter());
  const lights=[...byId('stationLights').children];
  const tabs=byId('stationTabs');
  let powered=0;
  const emergency=Boolean(best[1]);
  if(!tabs.children.length)facilities.forEach(()=>tabs.append(document.createElement('span')));
  for(let i=0;i<facilities.length;i++){
    const first=i?chapters[i-1].last+1:1;
    const complete=Array.from({length:chapters[i].last-first+1},(_,n)=>first+n).every(id=>Boolean(best[id]));
    const testing=i===current&&!complete&&report.relayCount>0&&!report.overloaded;
    if(complete)powered++;
    const firstRepair=priority??'radio';
    const repairedEarly=choice=>Boolean(best[choice===firstRepair?2:3]);
    const partial=i===0&&emergency||i===2&&repairedEarly('heat')||i===3&&repairedEarly('radio');
    lights[i].classList.toggle('active',complete||partial);
    lights[i].classList.toggle('testing',testing&&!partial);
    tabs.children[i].textContent=facilities[i].name[language];
    tabs.children[i].dataset.state=complete?'active':partial||testing?'testing':'off';
  }
  const station=byId('station');
  station.classList.toggle('live',powered>0||emergency||report.won);
  const status=powered?words.signalOn+' '+powered+'/4':emergency?calls[language].light:report.relayCount>0?words.signalTesting:words.signalOff;
  station.setAttribute('aria-label',status);
  byId('stationSignal').textContent=status;
  byId('dispatch').textContent=facilities[current].message[language];
}


function validPosition(position){
  if(!Array.isArray(position?.board)||position.board.length!==puzzle.initial.length)return false;
  return puzzle.initial.every((mask,index)=>{
    if(index===puzzle.source||index===puzzle.sink||puzzle.ends?.has(index)||puzzle.ice.has(index))return position.board[index]===mask;
    return turnsToMatch(puzzle,index,puzzle.initial,position.board)!==null;
  });
}
function validBreakers(value){
  return Array.isArray(value)&&value.length===2&&value.every(item=>typeof item==='boolean');
}
function validMoves(value){
  return Number.isSafeInteger(value)&&value>=0;
}
function begin(restore=true, restartHistory=[]) {
  const dual=mode==='daily'||dualLevels.has(level)||level>=31;
  const size=dual?(mode==='campaign'&&level<=15?5:6):level<=4?4:level<=16?5:6;
  const id=mode==='daily'?day:level;
  const opening=mode==='campaign'&&level<=3;
  const call=opening&&level>1?repairCall():null;
  const seed=mode==='daily'?Number(day.replaceAll('-',''))*6959:level*11987+(call==='radio'?12331:0);
  puzzle=dual?makeDualPuzzle(size,seed,mode==='campaign'&&level===4,mode==='daily'||level>=18):makePuzzle(size,seed,mode==='campaign'&&level===1);

  const chapter=currentChapter();
  const prev=mode==='daily'?saved.daily:campaignSlots[level];
  const budget=mode==='campaign'?earlyRotationBudgets.get(level):undefined;
  const usingLegacy=budget&&prev?.id===id&&prev.layout==='split-grid-v1';
  puzzle.layout=dual?(budget&&!usingLegacy?'split-grid-v2':'split-grid-v1'):opening?'shift-v2-'+(call??'line'):undefined;
  if(budget&&!usingLegacy)easeInitialLayout(puzzle,budget,seed);
  if(!dual){
    configureStationCircuit(puzzle,call==='heat'?chapters[2]:chapter,seed);
    puzzle.ordered=Boolean(chapter.ordered)||call==='radio';
    const decoys=puzzle.initial.map((_,index)=>index).filter(index=>!puzzle.path.includes(index));
    const rng=random(seed+17647);
    for(let i=decoys.length-1;i>0;i--){
      const j=Math.floor(rng()*(i+1));[decoys[i],decoys[j]]=[decoys[j],decoys[i]];
    }
    puzzle.ice=new Set(chapter.frozen?decoys.slice(0,Math.min(4,Math.max(2,size-2))):[]);
  }
  puzzle.par=solutionGroups(puzzle).reduce((sum,index)=>
    sum+turnsToMatch(puzzle,index,puzzle.initial,puzzle.masks),2);
  const valid=restore&&prev?.id===id&&prev.layout===puzzle.layout&&validPosition(prev);
  board=valid?[...prev.board]:[...puzzle.initial];
  breakers=valid&&validBreakers(prev.breakers)?[...prev.breakers]:[true,true];
  moves=valid&&validMoves(prev.moves)?prev.moves:0;
  highlighted=-1; diagnosis=false; state=null; undoStack.length=0;
  if(valid&&prev.complete!==true&&Array.isArray(prev.history)){
    const recent=prev.history.slice(-historyLimit);
    if(recent.every(entry=>validPosition(entry)&&validBreakers(entry.breakers)&&validMoves(entry.moves))){
      undoStack.push(...recent);
    }
  }
  if(!restore)undoStack.push(...restartHistory);
  byId('board').style.gridTemplateColumns='repeat('+size+', minmax(0, 1fr))';
  byId('board').style.gridTemplateRows='repeat('+size+', minmax(0, 1fr))';
  tiles=board.map((_,index)=>{
    const button=document.createElement('button');
    button.className='tile';
    button.tabIndex=index===puzzle.path[1]?0:-1;
    button.onfocus=()=>{
      const previous=tiles.find(tile=>tile.tabIndex===0);
      if(previous)previous.tabIndex=-1;
      button.tabIndex=0;
    };
    button.onkeydown=event=>{
      const direction=['ArrowUp','ArrowRight','ArrowDown','ArrowLeft'].indexOf(event.key);
      if(direction<0)return;
      event.preventDefault();
      const target=neighbor(index,direction,size);
      if(target>=0)tiles[target].focus();
    };
    const canvas=document.createElement('canvas');
    canvas.width=canvas.height=96;
    button.append(canvas);
    button.onclick=event=>{
      
      if(adOpen || platformPaused || state.won || index===puzzle.source || index===puzzle.sink || puzzle.ends?.has(index) || puzzle.ice.has(index)) return;
      if(puzzle.circuits){
        if(lockingBreakers(index).length){
          highlighted=index;
          diagnosis=false;
          tone(41,.22,.21,'triangle');
          render(state.live.has(index)?'lock':'pairLock');return;
        }
      }
      startSound();
      const before=state;
      rememberAction();
      const affected=turnModule(board,puzzle,index); moves++;
      if(!diagnosis||turnsToMatch(puzzle,highlighted,board,puzzle.masks)===0){
        highlighted=-1;
        diagnosis=false;
      }
      render();
      circuitFeedback(before,54+(index%8));
      if(!reduceMotion.matches)for(const turned of affected)tiles[turned].firstChild.animate([{transform:'rotate(-85deg)',filter:'brightness(1.4)'},{transform:'rotate(0)'}],{duration:170,easing:'ease-out'});
      save();
      if(event.detail===0&&state.won)focusRepairAction();
    };
    return button;
  });
  byId('board').replaceChildren(...tiles);
  if(!reduceMotion.matches)byId('board').animate([{opacity:.42,transform:'translateY(4px)'},{opacity:1,transform:'none'}],{duration:280,easing:'ease-out'});
  render(); save();
}
function syncGameplay() {
  syncSound();
  const shouldPlay=sdkReady && !!state && !state.won && !adOpen && !platformPaused && !document.hidden && !byId('mapDialog').open;
  if(shouldPlay===playing)return;
  playing=shouldPlay;
  const api=sdk?.features?.GameplayAPI;
  if(shouldPlay) api?.start();
  else api?.stop();
}
function connectSdk(instance){
  sdk=instance;
  sdk.on?.('game_api_pause',()=>{platformPaused=true;render();});
  sdk.on?.('game_api_resume',()=>{platformPaused=false;render();});
  adopt(sdk.environment.i18n.lang);
  sdk.features?.LoadingAPI?.ready();
  sdkReady=true;
  syncGameplay();
}
function draw(canvas,mask,lit,kind,phase) {
  const context=canvas.getContext('2d');
  context.clearRect(0,0,96,96);
  const palette={source:'#9ef9cc',relay:'#ffd181',sink:'#e2a7fa'};
  const signal=phase===1?'#87e1ff':phase===2?'#ff8e7c':'#a1f9ce';
  const ports=[[48,0],[96,48],[48,96],[0,48]];
  for(let direction=0;direction<4;direction++) {
    if(!(mask & (1<<direction)))continue;
    const [x,y]=ports[direction];
    context.beginPath();context.moveTo(48,48);context.lineTo(x,y);
    context.strokeStyle=lit?'#4cbb9c':'#405974';context.lineWidth=18;context.stroke();
    context.strokeStyle=lit?signal:'#6d8ba5';context.lineWidth=7;context.stroke();
  }
  context.beginPath();
  if(phase!==undefined&&kind==='sink')context.rect(34,34,28,28);
  else context.arc(48,48,kind?16:9,0,Math.PI*2);
  context.fillStyle=kind?(phase!==undefined&&kind!=='relay'?signal:palette[kind]):lit?signal:'#6d8ba5';context.fill();
  if (kind) {
    context.beginPath();context.arc(48,48,kind==='relay'&&lit?4:7,0,Math.PI*2);
    context.fillStyle=lit?'#16352f':'#202d45';context.fill();
  }
  if(phase!==undefined&&(kind==='source'||kind==='sink')){
    context.beginPath();
    if(kind==='source'){
      context.moveTo(50,38);context.lineTo(42,49);context.lineTo(49,49);context.lineTo(46,57);
      context.lineTo(55,46);context.lineTo(48,46);context.closePath();context.fillStyle='#192e36';context.fill();
    }else{
      context.arc(48,45,7,.25,Math.PI-.25);
      context.moveTo(48,51);context.lineTo(48,57);
      context.lineWidth=2;context.strokeStyle='#192e36';context.stroke();
    }
  }
}
function renderBreakers(){
  const controls=byId('breakers');
  controls.hidden=!puzzle.circuits;
  if(!puzzle.circuits)return;
  const words=dualCopy[language];
  const practice=firstDualInstruction();
  const manual=byId('breakerManual');
  const instruction=words[practice??'rules'];
  if(manual.textContent!==instruction)manual.textContent=instruction;
  for(let i=0;i<2;i++){
    const button=byId('breaker'+i),line=state.reports[i];
    const status=!line.powered?'off':line.cross?'fault':line.overloaded?'load':line.wrongOrder?'order':line.ready?'ready':'pending';
    button.querySelector('strong').textContent=words.channel+' '+(i===0?'I':'II');
    const capacity=puzzle.circuits[i].capacity;
    const load=line.powered&&Number.isFinite(capacity)?' · '+line.queue.length+'/'+capacity:'';
    button.querySelector('small').textContent=words[status]+load;
    button.setAttribute('aria-pressed',String(line.powered));
    button.dataset.status=status;
    button.classList.toggle('needs-isolation',lockingBreakers(highlighted).includes(i));
    button.classList.toggle('practice-target',practice==='practiceIsolate'&&line.powered||practice==='practiceTest'&&!line.powered);
    button.disabled=adOpen||platformPaused||state.won;
  }
}
function firstDualInstruction(){
  if(mode!=='campaign'||level!==4||!state.reports||state.won)return null;
  if(state.reports.every(line=>line.ready))return 'practiceTest';
  return breakers.some(Boolean)?'practiceIsolate':'practiceWire';
}
function toggleBreaker(index,event){
  if(!puzzle.circuits||adOpen||platformPaused||state.won)return;
  rememberAction();
  const before=state;
  startSound();breakers[index]=!breakers[index];
  render();
  circuitFeedback(before,breakers[index]?65:45);
  save();
  if(event.detail===0&&state.won)focusRepairAction();
}
function render(message) {

  const wasWon=state?.won??null;
  state=puzzle.circuits?traceBoth(puzzle,board,breakers):trace(puzzle,board);
  if(state.won && mode==='campaign') {
    unlocked=Math.min(totalLevels,Math.max(unlocked,level+1));
    const award=stars();
    if(!best[level]||award.split('★').length>best[level].split('★').length)best[level]=award;
  }
  if(state.won&&mode==='daily'){
    const previous=saved.dailyResult;
    if(previous?.id!==day||!Number.isInteger(previous.moves)||moves<previous.moves){
      saved.dailyResult={id:day,moves};
    }
  }
  if(state.won&&wasWon===false){
    spark(); [64,67,71,76].forEach((note,i)=>tone(note,.25,.6,'sine',i*.11));
  }
  const words=copy[language];
  if(state.won){diagnosis=false;highlighted=-1;}
  byId('level').textContent=mode==='daily'?words.daily+' · '+day.slice(8)+'.'+day.slice(5,7):words.sector+' '+level+' / '+totalLevels;
  drawStation(state);
  renderBreakers();
  byId('chapter').textContent=currentChapter().title[language];
  byId('loadWrap').hidden=!puzzle.capacity;
  byId('load').textContent=state.queue.length+' / '+(puzzle.capacity??0);
  byId('load').classList.toggle('over',state.overloaded);
  byId('linkLegend').hidden=!puzzle.pairs.size;
  byId('moves').textContent=moves;
  byId('relays').textContent=state.relayCount+' / '+puzzle.relays.length;
  byId('campaign').setAttribute('aria-pressed',mode==='campaign');
  byId('daily').setAttribute('aria-pressed',mode==='daily');
  byId('next').hidden=renderCall()||!state.won||mode!=='campaign'||level===totalLevels;
  byId('undo').disabled=state.won||adOpen||platformPaused||!undoStack.length;
  byId('reset').textContent=words[state.won?'replay':'reset'];
  for(const id of ['reset','campaign','daily'])byId(id).disabled=adOpen||platformPaused;
  byId('hint').disabled=state.won||adOpen||platformPaused||Boolean(state.reports?.every(line=>line.ready));
  byId('map').disabled=adOpen||platformPaused;
  const hasReward=typeof sdk?.adv?.showRewardedVideo==='function'&&!(mode==='campaign'&&level<=3);
  byId('hint').textContent=puzzle.circuits?dualCopy[language][hasReward?'adProbe':'probe']:words[hasReward?'adHint':'hint'];
  const status=byId('status');
  status.classList.toggle('won',state.won);

  const starter=puzzle.path[1];
  const guideStarter=mode==='campaign'&&level===1&&!state.won&&board[starter]!==puzzle.masks[starter];
  let instruction='idle';
  if(guideStarter)instruction='first';
  if(puzzle.ordered)instruction=puzzle.ice.size?'combined':'ordered';
  else if(puzzle.ice.size)instruction='frozen';
  if(puzzle.pairs.size)instruction='paired';
  if(state.live.has(puzzle.sink))instruction=state.relayCount===puzzle.relays.length?'wrongOrder':'open';
  if(state.overloaded)instruction='overloaded';
  if(puzzle.circuits){
    const wording=dualCopy[language];
    const wrongOrder=state.reports.some(line=>line.powered&&line.wrongOrder);
    const situation=state.cross?'cross':state.overloaded?'load':wrongOrder?'wrongOrder':
      firstDualInstruction()?null:state.reports.every(line=>line.ready)?'test':'working';
    instruction=situation;
    if(!state.won){
      const turns=diagnosis?turnsToMatch(puzzle,highlighted,board,puzzle.masks):0;
      const hintText=turns?wording[lockingBreakers(highlighted).length?'hintLocked':'hint']+' · '+turns:null;
      status.textContent=wording[message]??words[message]??hintText??wording[situation]??'';
    }
  }
  if(state.won||!puzzle.circuits)status.textContent=state.won?words[mode==='daily'?'dailyWon':level===totalLevels?'final':'won']+' '+stars():words[message||instruction];
  const result=byId('campaignResult');
  const dailyBest=saved.dailyResult;
  const dailyRecord=mode==='daily'&&dailyBest?.id===day&&Number.isInteger(dailyBest.moves)&&dailyBest.moves>=0;
  result.hidden=!dailyRecord&&!(state.won&&mode==='campaign'&&level===totalLevels);
  if(!result.hidden)result.textContent=dailyRecord?
    words.dailyBest+' · '+words.moves.toLowerCase()+' '+dailyBest.moves:campaignSummary();
  const directions=language==='ru'?['север','восток','юг','запад']:['north','east','south','west'];
  for(let index=0;index<tiles.length;index++) {
    const line=puzzle.circuits?.find(line=>line.source===index||line.sink===index||line.relays.includes(index));
    const owner=line??puzzle;
    const kind=index===owner.source?'source':index===owner.sink?'sink':puzzle.relays.includes(index)?'relay':null;
    const button=tiles[index];

    const ice=puzzle.ice.has(index);
    const fixed=kind==='source'||kind==='sink'||ice;
    const relayNumber=kind==='relay'&&owner.ordered?owner.relays.indexOf(index)+1:0;
    let marker=button.querySelector('.relay-number');
    const pair=puzzle.pairs.get(index);
    if(pair && !button.querySelector('.pair-label')){
      const label=document.createElement('span');label.className='pair-label';label.textContent=pair.name;
      label.dataset.name=pair.name; button.append(label);
    }
    if(relayNumber&&!marker){marker=document.createElement('span');marker.className='relay-number';marker.textContent=relayNumber;button.append(marker);}
    if(line&&!button.querySelector('.line-label')){
      const label=document.createElement('span');
      label.className='line-label';
      label.textContent=line.id===0?'I':'II';
      label.setAttribute('aria-hidden','true');
      button.append(label);
    }
    button.classList.toggle('ice',ice);
    button.classList.toggle('starter',guideStarter&&index===starter);
    button.style.setProperty('--distance',Math.max(0,state.queue.indexOf(index)));
    button.classList.toggle('fixed', fixed);
    button.classList.toggle('lit',state.live.has(index));
    button.dataset.line=String(state.colors?.get(index)??line?.id??'');
    button.dataset.owner=String(line?.id??'');
    button.dataset.pair=pair?.name??'';
    button.classList.toggle('under-load',Boolean(puzzle.circuits)&&state.live.has(index));
    const marked=highlighted===index||Boolean(puzzle.circuits)&&pair?.index===highlighted;
    button.classList.toggle('hinted',marked);
    button.disabled=adOpen||platformPaused;
    button.setAttribute('aria-disabled',String(fixed||state.won));
    const ports=directions.filter((_,direction)=>board[index]&(1<<direction));
    const channel=line?dualCopy[language].channel+' '+(line.id===0?'I':'II'):null;
    button.setAttribute('aria-label',[
      (ice?words.ice:kind?words[kind]:words.module)+' '+(relayNumber||index+1),
      words.row+' '+(Math.floor(index/puzzle.size)+1)+' '+words.column+' '+(index%puzzle.size+1),
      channel,...ports,pair?words.partner+' '+pair.name:null,fixed?null:words.rotate,
      state.live.has(index)?words.poweredModule:null,marked?words.markedModule:null
    ].filter(Boolean).join(', '));
    draw(button.firstChild,board[index],state.live.has(index),kind,state.colors?.get(index)??line?.id);
  }
  syncGameplay();
}
function applyHint() {
  const index=puzzle.path.find(index=>turnsToMatch(puzzle,index,board,puzzle.masks)>0);
  if(index===undefined)return;
  highlighted=index;
  if(puzzle.circuits){diagnosis=true;return;}
  const turns=turnsToMatch(puzzle,index,board,puzzle.masks);
  rememberAction();
  for(let turn=0;turn<turns;turn++)turnModule(board,puzzle,index);
  moves+=turns;
}
function hint(event) {
  if(adOpen||platformPaused||state.won||state.reports?.every(line=>line.ready))return;
  startSound();
  const grant=()=>{
    applyHint();
    render(puzzle.circuits?undefined:'hinted');
    save();
    if(event.detail===0&&state.won&&!platformPaused)focusRepairAction();
  };
  if(typeof sdk?.adv?.showRewardedVideo!=='function'||(mode==='campaign'&&level<=3)){grant();return;}
  adOpen=true; render();
  let granted=false, ended=false;
  const close=message=>{
    if(ended)return;
    ended=true; adOpen=false;
    if(granted)grant();
    else render(message);
  };
  try {sdk.adv.showRewardedVideo({callbacks:{
    onRewarded:()=>{granted=true;},
    onClose:()=>close('lostReward'),
    onError:()=>close('unavailable')
  }});} catch {close('unavailable');}
}
function selectMode(next) {
  if(adOpen||platformPaused)return;
  const today=utcDay();
  if(mode===next&&(next!=='daily'||day===today))return;
  if(next==='daily')day=today;
  mode=next;
  begin();
}

byId('sound').onclick=()=>{
  audible=!audible;
  if(audible)startSound();
  soundLabel(); syncSound(); save();
};
byId('map').onclick=()=>{drawMap();byId('mapDialog').showModal();syncGameplay();};
byId('mapClose').onclick=()=>byId('mapDialog').close();
byId('mapDialog').addEventListener('close',syncGameplay);
byId('campaign').onclick=()=>selectMode('campaign');
byId('daily').onclick=()=>selectMode('daily');
byId('reset').onclick=event=>{
  if(adOpen||platformPaused)return;
  restart();
  if(event.detail===0)focusBoard();
};
byId('undo').onclick=undo;
byId('hint').onclick=hint;
byId('breaker0').onclick=event=>toggleBreaker(0,event);
byId('breaker1').onclick=event=>toggleBreaker(1,event);
for(const choice of ['heat','radio']){
  byId(choice).onclick=event=>{
    chooseDispatch(choice);
    if(event.detail===0&&level===2)focusBoard();
  };
}
byId('next').onclick=event=>{
  if(adOpen||platformPaused||!state.won||level>=totalLevels)return;
  if(level===1&&!priority)return;
  const advance=()=>{
    level++;
    begin();
    if(event.detail===0)focusBoard();
  };
  if(level<10||level%5!==0||!sdk?.adv?.showFullscreenAdv){advance();return;}
  adOpen=true; byId('next').disabled=true; render();
  let ended=false;
  const close=()=>{
    if(ended)return;
    ended=true; adOpen=false; byId('next').disabled=false; advance();
  };
  try {sdk.adv.showFullscreenAdv({callbacks:{onClose:close,onError:close}});}
  catch {close();}
};
byId('lang').onclick=()=>{adopt(language==='ru'?'en':'ru');save();};
document.addEventListener('visibilitychange',syncGameplay);
byId('board').addEventListener('contextmenu',event=>event.preventDefault());
byId('lang').hidden=!!window.YaGames;
adopt(language);
begin();
if(window.YaGames) {
  window.YaGames.init().then(connectSdk).catch(()=>{
    sdk=null;sdkReady=false;platformPaused=false;
    byId('lang').hidden=false;
    render();
  });
}
