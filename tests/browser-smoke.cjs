const assert = require('node:assert/strict');
const { spawnSync } = require('node:child_process');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { pathToFileURL } = require('node:url');

const root = path.resolve(__dirname, '..');
const browser = process.argv[2] || 'chrome';
const workspace = fs.mkdtempSync(path.join(os.tmpdir(), 'station-nord-test-'));

function exercise() {
  const check = (condition, name) => {
    if (!condition) throw new Error(name);
  };
  const solve = () => {
    if (puzzle.circuits) {
      for (let i = 0; i < 2; i++) if (breakers[i]) byId('breaker'+i).click();
      if(mode==='campaign'&&level===4){
        check(byId('breakerManual').textContent===dualCopy[language].practiceWire,'Training explains isolated wiring');
      }
    }
    for (const index of puzzle.path) {
      const turns = turnsToMatch(puzzle,index,board,puzzle.masks);
      check(turns !== null, 'Unreachable rotation group');
      for (let turn = 0; turn < turns; turn++) tiles[index].click();
    }
    if (puzzle.circuits) {
      if(mode==='campaign'&&level===4){
        check(byId('breakerManual').textContent===dualCopy[language].practiceTest,'Training calls for final testing');
        check(byId('breaker0').classList.contains('practice-target'),'Training marks off breaker');
      }
      byId('breaker0').click();
      check(!state.won, 'Victory with only one breaker');
      byId('breaker1').click();
    }
    check(state.won, 'Solution rejected for '+mode+' '+level+' '+day);
    check(moves <= puzzle.par, 'Incorrect par for '+level);
  };

  audible = false;
  for (const choice of ['heat','radio']) {
    priority = null;
    level = 1;
    begin(false);
    check(!state.won, 'Tutorial starts solved');
    const first = tiles[puzzle.path[1]];
    tiles[puzzle.size*puzzle.size-1].click();
    check(first.classList.contains('starter'),'Intro guide remains after exploring another module');
    byId('undo').click();
    check(document.activeElement===first,'Last keyboard undo returns focus to the board');
    first.focus();
    first.dispatchEvent(new KeyboardEvent('keydown',{key:'ArrowRight'}));
    check(document.activeElement === tiles[puzzle.path[1]+1], 'Arrow navigation');
    check(tiles.filter(tile=>tile.tabIndex===0).length === 1, 'Board tab stop');
    tiles[puzzle.path[1]].click();
    check(state.won && !byId('decision').hidden, 'First repair choice');
    check(document.activeElement===byId('heat'),'First win moves keyboard focus to the repair choice');
    byId(choice).click();
    check(level === 2 && repairCall() === choice && !state.won, 'Selected repair');
    check(document.activeElement===tiles[puzzle.path[1]],'Repair choice returns keyboard focus to the board');
    solve();
    byId('next').click();
    check(level === 3 && repairCall() !== choice && !state.won, 'Other repair');
    check(document.activeElement===tiles[puzzle.path[1]],'Next returns keyboard focus to the board');
    solve();
  }
  for (let sector = 4; sector <= totalLevels; sector++) {
    byId('next').click();
    check(level === sector && !state.won, 'Initial board for '+sector);
    if(sector===7||sector===15){
      check(puzzle.layout==='split-grid-v2' && puzzle.par-2===(sector===7?13:22), 'Early dual difficulty at '+sector);
    }
    if (sector === 4) {
      check(byId('breakerManual').textContent===dualCopy[language].practiceIsolate,'Training explains live breakers');
      check(tiles.filter(tile=>tile.querySelector('.line-label')).length===8,'Terminals and relays identify their own circuits');
      byId('breaker0').click();
      check(!breakers[0], 'Breaker switched off');
      byId('undo').click();
      check(breakers[0] && byId('undo').disabled, 'Breaker undo');
      for (let i=0;i<2;i++) byId('breaker'+i).click();
      const before = board.join();
      const target = puzzle.path.find(index=>puzzle.pairs.has(index));
      tiles[target].click();
      check(board.join() !== before && moves === 1, 'Linked rotation');
      byId('undo').click();
      check(board.join() === before && moves === 0, 'Linked rotation undo');
      for (let i=0;i<2;i++) byId('breaker'+i).click();
      byId('hint').click();
      check(diagnosis && highlighted !== -1, 'Diagnostic highlights a module');
      const locked = lockingBreakers(highlighted);
      check(locked.every(i=>byId('breaker'+i).classList.contains('needs-isolation')), 'Diagnostic shows breakers');
      check(tiles[highlighted].getAttribute('aria-label').includes(copy[language].markedModule), 'Diagnostics are exposed to assistive technology');
      check(tiles[puzzle.circuits[0].source].getAttribute('aria-label').includes(copy[language].poweredModule), 'Live status is exposed to assistive technology');
    }
    solve();
  }
  check(unlocked === totalLevels && Object.keys(best).length === totalLevels, 'Campaign results');
  check(byId('stationSignal').textContent.endsWith('4/4'), 'Station restored');
  check(!byId('campaignResult').hidden && byId('campaignResult').textContent.includes('48/48'), 'Campaign finale');
  level=7;
  const legacy=makeDualPuzzle(5,7*11987);
  campaignSlots[7]={id:7,layout:'split-grid-v1',board:legacy.initial,breakers:[false,true],moves:0};
  begin();
  check(puzzle.layout==='split-grid-v1' && board.join()===legacy.initial.join() && !breakers[0], 'Legacy layout restores without discarding a repair');
  priority=null; level=1; begin(false);
  byId('hint').click();
  check(state.won && document.activeElement===byId('heat'),'Winning keyboard hint focuses repair choice');
  priority='radio';
  level = 4; begin(false);
  byId('breaker0').click();
  const partial = JSON.stringify(campaignSlots[4]);
  byId('reset').click();
  check(breakers[0] && !byId('undo').disabled, 'Restart is reversible');
  byId('reset').click();
  check(!byId('undo').disabled, 'Restarting an untouched board retains history');
  byId('undo').click();
  check(JSON.stringify(campaignSlots[4]) === partial, 'Restart undo restores sector');
  byId('map').click();
  check(byId('mapDialog').open, 'Sector dialog');
  check(byId('mapList').querySelectorAll('button')[3].dataset.inProgress === 'true','Map marks unfinished attempt');
  byId('mapList').querySelectorAll('button')[4].click();
  check(level === 5 && !byId('mapDialog').open, 'Sector selection');
  byId('daily').click();
  check(mode === 'daily', 'Daily mode switch');
  byId('campaign').click();
  level = 4; begin();
  check(JSON.stringify(campaignSlots[4]) === partial && !breakers[0], 'Separate sector saves');
  check(JSON.parse(localStorage.getItem(key)).campaignSlots[4].breakers[0] === false, 'Persisted breaker');
  const group = {pairs:new Map([[0,{index:1}],[1,{index:0}]])};
  check(turnsToMatch(group,0,[5,3],[5,12]) === 2, 'Symmetric module in pair');
  const reversed = traceLine({size:4},{source:0,sink:3,relays:[2,1],ordered:true},[2,10,10,8]);
  check(reversed.wrongOrder && !reversed.won, 'Connected line reports reversed relay order');

  mode = 'daily';
  for (const date of ['2024-02-29','2026-01-01','2026-12-03','2027-01-01']) {
    day = date;
    begin(false);
    check(!state.won,'Daily starts solved');
    solve();
    const record = JSON.stringify(saved.dailyResult);
    check(record === JSON.stringify({id:date,moves}), 'Daily best recorded');
    byId('reset').click();
    check(!state.won && !byId('campaignResult').hidden, 'Daily best survives replay');
    solve();
    check(JSON.stringify(saved.dailyResult) === record, 'Daily replay preserves the record');
  }
  for (let offset=0;offset<365;offset++) {
    const date = new Date(Date.UTC(2026,0,1+offset)).toISOString().slice(0,10);
    const daily = makeDualPuzzle(6,Number(date.replaceAll('-',''))*6959,false,true);
    check(!traceBoth(daily,daily.initial,[true,true]).won, 'Solved generated daily '+date);
    check(traceBoth(daily,daily.masks,[true,true]).won, 'Invalid generated daily '+date);
    check(daily.path.every(index=>turnsToMatch(daily,index,daily.initial,daily.masks)!==null), 'Unreachable daily '+date);
  }
  adopt('en');
  check(document.documentElement.lang === 'en' && byId('status').textContent.includes('complete'), 'English localization');
  check(document.documentElement.scrollWidth <= innerWidth, 'Horizontal overflow');
  check(tiles[0].getBoundingClientRect().width >= 40, 'Touch targets: '+tiles[0].getBoundingClientRect().width);
  if(innerWidth <= 730){
    check(byId('hint').getBoundingClientRect().bottom <= innerHeight, 'Mobile controls require scrolling');
    check(byId('station').getBoundingClientRect().top > byId('board').getBoundingClientRect().bottom, 'Mobile board priority');
  }
  const style = getComputedStyle(byId('next'));
  check(style.display === 'none', 'Hidden action');
  check(getComputedStyle(tiles[0]).animationName === 'none', 'Reduced motion');

  mode = 'campaign'; level = 5; begin(false);
  let reward, fullscreen;
  const events=[];
  const listeners={};
  connectSdk({
    environment:{i18n:{lang:'en'}},
    on:(name,callback)=>{listeners[name]=callback;},
    features:{
      LoadingAPI:{ready:()=>events.push('ready')},
      GameplayAPI:{start:()=>events.push('start'),stop:()=>events.push('stop')},
    },
    adv:{
    showRewardedVideo:({callbacks})=>{reward=callbacks;},
    showFullscreenAdv:({callbacks})=>{fullscreen=callbacks;},
  }});
  check(events.join() === 'ready,start', 'SDK loading precedes gameplay');
  listeners.game_api_pause();
  check(events.at(-1)==='stop' && tiles.every(tile=>tile.disabled), 'Platform pause stops play');
  listeners.game_api_resume();
  check(events.at(-1)==='start' && tiles.every(tile=>!tile.disabled), 'Platform resume restores play');
  const unsolved = board.join();
  byId('hint').click();
  check(adOpen && byId('reset').disabled && events.at(-1)==='stop', 'Reward pauses controls');
  reward.onClose();
  check(!adOpen && board.join() === unsolved && moves === 0, 'Skipped reward');
  byId('hint').click();
  reward.onRewarded(); reward.onClose(); reward.onError();
  check(!adOpen && board.join() !== unsolved && moves > 0, 'One rewarded hint');
  level = 10; begin(false); solve();
  byId('next').click();
  check(adOpen && level === 10, 'Fullscreen transition');
  fullscreen.onError(); fullscreen.onClose();
  check(!adOpen && level === 11, 'Fullscreen advances once after failure');
  sdk = null; sdkReady=false;
  level = 4; begin();
  check(!breakers[0], 'Prior isolation preserved');
  const writeStorage = Storage.prototype.setItem;
  try {
    Storage.prototype.setItem = () => { throw new DOMException('Test quota', 'QuotaExceededError'); };
    byId('breaker1').click();
    check(!breakers[1] && !byId('saveNotice').hidden, 'Storage failure keeps the current game playable');
  } finally {
    Storage.prototype.setItem = writeStorage;
  }
  byId('undo').click();
  check(breakers[1] && byId('saveNotice').hidden, 'Save recovers after temporary storage failure');
  const report=state;
  const playTone=tone;
  const feedback=[];
  try {
    tone=(note)=>feedback.push(note);
    state={cross:true,relayCount:2};
    circuitFeedback({relayCount:0},60);
    check(feedback.join()==='48,36','Cross-feed plays an alarm instead of a relay chime');
    feedback.length=0;
    state={overloaded:true,relayCount:2};
    circuitFeedback({relayCount:0},60);
    check(feedback.join()==='36','Overload sounds different from cross-feed');
  } finally {
    tone=playTone;
    state=report;
  }
  byId('sound').click();
  check(audio && master.gain.value>.2 && musicTimer!==null,'Web Audio starts from the sound control');
  byId('sound').click();
  check(master.gain.value===0 && musicTimer===null,'Mute stops music and silences active notes');
  check(localStorage.getItem(key).includes('"level":4'), 'Reload target saved');
}

try {
  const page = path.join(workspace, 'test.html');
  const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
  const base = pathToFileURL(root + path.sep).href;
  const runner = `<script>
    const result = document.createElement('output');
    result.id = 'test-result';
    try { (${exercise.toString()})(); result.textContent = 'PASS'; }
    catch (error) { result.textContent = error.stack; }
    document.body.append(result);
    parent.postMessage({ result:result.textContent, width:innerWidth }, '*');
  </script>`;
  const game = html.replace('<head>', `<head><base href="${base}">`);
  const embed = script => game.replace('</body>', script+'</body>').replaceAll('&','&amp;').replaceAll('"','&quot;');
  const reload = `<script>
    const restored = level===4 && !breakers[0] && breakers[1] && mode==='campaign' && undoStack.length===1;
    byId('undo').click();
    const undid = breakers.every(Boolean) && byId('undo').disabled;
    const position = campaignSlots[4];
    position.history = [{board:[0],breakers:[true,true],moves:0}];
    begin();
    parent.postMessage({ reload:restored && undid && undoStack.length===0 && breakers.every(Boolean) }, '*');
  </script>`;
  for (const viewport of ['1280,800','780,720','320,700']) {
    const [width,height] = viewport.split(',');
    fs.writeFileSync(page, `<!doctype html><meta charset="utf-8">
      <template><iframe width="${width}" height="${height}" srcdoc="${embed(reload)}"></iframe></template>
      <output id="test-result"></output><script>
        const output = document.getElementById('test-result');
        addEventListener('message', ({data}) => {
          if ('reload' in data) {
            output.textContent = data.reload ? 'PASS' : 'Save could not be restored on a fresh page';
          } else if (data.width !== ${width} || data.result !== 'PASS') {
            output.textContent = data.width === ${width} ? data.result : 'Unexpected viewport: '+data.width;
          } else {
            const next = document.querySelector('template').content.cloneNode(true);
            document.querySelector('body > iframe').replaceWith(next);
          }
        });
      </script><iframe width="${width}" height="${height}" srcdoc="${embed(runner)}"></iframe>`);
    const run = spawnSync(browser, [
      '--headless', '--disable-gpu', '--no-first-run', '--disable-extensions',
      '--autoplay-policy=no-user-gesture-required',
      '--force-prefers-reduced-motion', '--force-device-scale-factor=1',
      `--user-data-dir=${path.join(workspace, 'profile-'+width)}`,
      '--window-size=1360,960', '--virtual-time-budget=3000', '--dump-dom', pathToFileURL(page).href,
    ], { encoding:'utf8', timeout:45000, maxBuffer:4*1024*1024 });
    if (run.error) throw run.error;
    assert.equal(run.status, 0, run.stderr);
    const result = run.stdout.match(/<output id="test-result">([\s\S]*?)<\/output>/)?.[1];
    assert.equal(result, 'PASS', `Browser test at ${viewport}`);
    console.log(`PASS ${viewport}`);
  }
} finally {
  fs.rmSync(workspace, { recursive:true, force:true, maxRetries:3 });
}
