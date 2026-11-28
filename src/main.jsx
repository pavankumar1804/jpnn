import React, { useEffect, useMemo, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { ArrowDown, ArrowLeft, ArrowRight, Volume2, VolumeX, Volume1, Plane, Sparkles, Ticket, ChevronRight, X, Menu, Heart, Wind, Moon, Sun, Coffee, TrainFront, Camera, Flower2, Gift, Cloud, Bird, Waves, Compass, Play, Pause, RotateCcw } from 'lucide-react';
import { gsap } from 'gsap';
import './style.css';

const chapters = [
  { id: 0, n: '01', name: 'The dream', place: 'A QUIET BEGINNING' },
  { id: 1, n: '02', name: 'The airport', place: 'DEPARTURE' },
  { id: 2, n: '03', name: 'Take off', place: 'DREAM 001' },
  { id: 3, n: '04', name: 'Above the clouds', place: 'IN THE SKY' },
  { id: 4, n: '05', name: 'Arrival in Japan', place: 'ようこそ、日本へ' },
  { id: 5, n: '06', name: 'Tokyo', place: 'THE CITY THAT NEVER SLEEPS' },
  { id: 6, n: '07', name: 'Mount Fuji', place: 'A WORLD OF PEACE' },
  { id: 7, n: '08', name: 'Little magic', place: 'HIDDEN WONDERS' },
  { id: 8, n: '09', name: 'Her Japan dream', place: 'A DREAM TO KEEP' },
];

function App() {
  const [chapter, setChapter] = useState(0);
  const [transitioning, setTransitioning] = useState(false);
  const [passVisible, setPassVisible] = useState(false);
  const [sound, setSound] = useState(false);
  const [volume, setVolume] = useState(28);
  const [soundPanel, setSoundPanel] = useState(false);
  const [menu, setMenu] = useState(false);
  const [surprise, setSurprise] = useState('');
  const [vending, setVending] = useState(false);
  const [letterOpen, setLetterOpen] = useState(false);
  const [memory, setMemory] = useState(0);
  const [collection, setCollection] = useState([]);
  const gainRef = useRef(null);
  const ctxRef = useRef(null);

  const go = (next) => {
    if (next < 0 || next > 8 || transitioning) return;
    setTransitioning(true); setMenu(false); setPassVisible(false); setSurprise('');
    window.setTimeout(() => { setChapter(next); window.scrollTo({ top: 0, behavior: 'auto' }); setTransitioning(false); }, 520);
  };
  const next = () => go(Math.min(8, chapter + 1));
  const prev = () => go(Math.max(0, chapter - 1));

  useEffect(() => { document.body.dataset.chapter = chapter; }, [chapter]);
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') { setSurprise(''); setPassVisible(false); setMenu(false); setSoundPanel(false); }
      if (e.key === 'ArrowRight' && !passVisible && !surprise && !menu && !['INPUT','TEXTAREA'].includes(document.activeElement?.tagName)) next();
      if (e.key === 'ArrowLeft' && !passVisible && !surprise && !menu && !['INPUT','TEXTAREA'].includes(document.activeElement?.tagName)) prev();
    };
    window.addEventListener('keydown', onKey); return () => window.removeEventListener('keydown', onKey);
  }, [chapter, transitioning, passVisible, surprise, menu]);

  const toggleSound = async () => {
    if (!ctxRef.current) {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      if (!AudioContext) { setSoundPanel(true); return; }
      const ctx = new AudioContext(); const master = ctx.createGain(); master.gain.value = 0;
      master.connect(ctx.destination);
      const osc = ctx.createOscillator(); const low = ctx.createOscillator();
      const filter = ctx.createBiquadFilter(); filter.type = 'lowpass'; filter.frequency.value = 420;
      const g = ctx.createGain(); g.gain.value = 0.018;
      osc.type = 'sine'; osc.frequency.value = 174.61; low.type = 'sine'; low.frequency.value = 87.31;
      osc.connect(filter); low.connect(filter); filter.connect(g); g.connect(master); osc.start(); low.start();
      ctxRef.current = ctx; gainRef.current = master;
    }
    await ctxRef.current.resume();
    const on = !sound; setSound(on);
    gainRef.current.gain.setTargetAtTime(on ? volume / 100 * 0.22 : 0, ctxRef.current.currentTime, 0.6);
  };
  useEffect(() => { if (gainRef.current && sound) gainRef.current.gain.setTargetAtTime(volume / 100 * 0.22, ctxRef.current.currentTime, 0.2); }, [volume]);
  useEffect(() => () => { if (ctxRef.current) ctxRef.current.close(); }, []);

  const openSurprise = (kind) => setSurprise(kind);
  const title = chapters[chapter];

  return <main className={`experience chapter-${chapter} ${transitioning ? 'is-transitioning' : ''}`}>
    <div className="grain" aria-hidden="true" />
    <header className="topbar">
      <button className="brand" onClick={() => go(0)} aria-label="Return to beginning"><span className="brand-mark">✿</span><span>JAPAN <small>日本の旅</small></span></button>
      <div className="top-center"><span>AN IMMERSIVE JOURNEY</span><i /> <span>{title.n} / 09</span></div>
      <div className="top-actions">
        <div className="sound-wrap">
          <button className="icon-btn" onClick={toggleSound} aria-label={sound ? 'Turn sound off' : 'Turn sound on'}>{sound ? <Volume2 size={17}/> : <VolumeX size={17}/>}</button>
          <button className="sound-label" onClick={() => setSoundPanel(!soundPanel)}>{sound ? 'SOUND ON' : 'SOUND OFF'}</button>
          {soundPanel && <div className="sound-pop"><div className="pop-head"><span>AMBIENCE</span><button onClick={() => setSoundPanel(false)}><X size={14}/></button></div><p>A gentle generated ambient drone for atmosphere. This is not a music soundtrack.</p><input aria-label="Ambient volume" type="range" min="0" max="70" value={volume} onChange={e=>setVolume(+e.target.value)}/><span className="vol-label">VOLUME · {volume}%</span></div>}
        </div>
        <button className="menu-btn" onClick={() => setMenu(!menu)} aria-label="Open chapter menu">{menu ? <X size={19}/> : <Menu size={19}/>}<span>CHAPTERS</span></button>
      </div>
    </header>

    <div className="progress-track"><div className="progress-fill" style={{width:`${(chapter+1)/9*100}%`}}/></div>
    <aside className="side-index"><span>JOURNEY THROUGH JAPAN</span><div className="side-dots">{chapters.map(c=><button key={c.id} className={chapter===c.id?'active':''} onClick={()=>go(c.id)} aria-label={`Go to ${c.name}`}><i/></button>)}</div><span className="vertical-jp">日本の小さな夢</span></aside>

    {menu && <nav className="chapter-menu"><div className="menu-eyebrow">THE JOURNEY / 09 CHAPTERS</div>{chapters.map(c=><button key={c.id} className={chapter===c.id?'selected':''} onClick={()=>go(c.id)}><span>{c.n}</span><b>{c.name}</b><ChevronRight size={15}/></button>)}</nav>}

    <section className={`scene scene-${chapter}`} key={chapter}>
      {chapter===0 && <Opening onBegin={()=>go(1)}/>}
      {chapter===1 && <Airport onGet={()=>setPassVisible(true)} onNext={next}/>}
      {chapter===2 && <Takeoff onNext={next}/>}
      {chapter===3 && <Clouds onNext={next}/>}
      {chapter===4 && <Arrival onNext={next}/>}
      {chapter===5 && <Tokyo onDiscover={openSurprise} onNext={next}/>}
      {chapter===6 && <Fuji onNext={next}/>}
      {chapter===7 && <Magic onSurprise={openSurprise} vending={vending} setVending={setVending} letterOpen={letterOpen} setLetterOpen={setLetterOpen} memory={memory} setMemory={setMemory} collection={collection}/>}
      {chapter===8 && <Promise onAgain={()=>{setChapter(0);setSurprise('');setPassVisible(false);window.scrollTo({top:0,behavior:'auto'});}}/>}
    </section>

    {passVisible && <BoardingPass onClose={()=>setPassVisible(false)} onContinue={()=>{setPassVisible(false);next();}}/>}
    {surprise && <Surprise kind={surprise} onClose={()=>setSurprise('')} onCollect={(item)=>setCollection(items=>items.includes(item)?items:[...items,item])}/> }
    {chapter!==0 && chapter!==8 && <div className="chapter-footer"><button className="back-link" onClick={prev}><ArrowLeft size={14}/> PREVIOUS</button><span>{title.place}</span><button className="next-link" onClick={next}>CONTINUE <ArrowRight size={14}/></button></div>}
    <div className="corner-coordinates"><span>35° 21' N</span><i/> <span>138° 44' E</span></div>
    <div className="transition-curtain" />
  </main>;
}

function Opening({onBegin}) { return <div className="opening-content">
  <div className="opening-art" />
  <div className="opening-vignette" />
  <div className="opening-copy">
    <div className="eyebrow reveal delay-1"><span/> A QUIET PLACE TO BEGIN <span/></div>
    <p className="opening-quote reveal delay-2">Some dreams deserve their own little world.</p>
    <h1 className="opening-title reveal delay-3">A LITTLE DREAM<br/><em>IN JAPAN</em></h1>
    <p className="opening-sub reveal delay-4">An unforgettable journey through the beauty of Japan.</p>
    <button className="gold-button reveal delay-5" onClick={onBegin}>BEGIN THE JOURNEY <ArrowRight size={16}/></button>
  </div>
  <div className="opening-caption"><span>01 — THE DREAM</span><span>静けさの中から</span></div>
  <div className="scroll-cue"><span>SCROLL TO EXPLORE</span><ArrowDown size={14}/></div>
  <Petals count={18}/>
</div>; }

function Airport({onGet,onNext}) { return <div className="airport-scene"><Petals count={12}/>
  <div className="airport-window"><div className="runway"/><div className="plane-silhouette"><Plane size={88}/></div><div className="airport-haze"/></div>
  <div className="airport-content"><div className="eyebrow"><span/> CHAPTER 02 · DEPARTURE <span/></div><p className="kicker">THE WORLD IS WAITING</p><h2>Every journey<br/>begins <em>somewhere.</em></h2><p className="scene-description">A quiet terminal. A little anticipation. And a destination that has lived in the imagination for a long time.</p>
    <div className="departure-board"><div className="board-title">DEPARTURES <span>INTERNATIONAL · 01</span></div><div className="board-row"><b>IND</b><span>JAPAN / TOKYO</span><strong>READY</strong></div><div className="board-row muted"><b>001</b><span>DREAM AIRWAYS</span><strong>FIRST</strong></div></div>
    <button className="gold-button" onClick={onGet}><Ticket size={16}/> GET BOARDING PASS <ArrowRight size={16}/></button>
    <p className="micro-note">YOUR JOURNEY IS ABOUT TO BEGIN.</p>
  </div>
  <div className="airport-terminal-label">INTERNATIONAL DEPARTURES <span>—</span> GATE 01</div>
</div>; }

function BoardingPass({onClose,onContinue}) { return <div className="modal-backdrop pass-backdrop" onClick={onClose}><div className="boarding-modal" onClick={e=>e.stopPropagation()}><button className="modal-close" onClick={onClose}><X size={18}/></button><div className="pass-top"><span className="pass-logo">✿ DREAM AIRWAYS</span><span className="pass-type">DIGITAL BOARDING PASS</span></div><div className="pass-main"><div className="pass-heading">A little journey<br/><em>to somewhere beautiful.</em></div><div className="pass-route"><div><small>FROM</small><strong>IND</strong><span>INDIA</span></div><div className="route-plane"><span/><Plane size={22}/><span/></div><div><small>TO</small><strong>JPN</strong><span>JAPAN</span></div></div><div className="pass-divider"><i/><i/></div><div className="pass-grid"><div><small>PASSENGER</small><strong>SIRI</strong></div><div><small>FLIGHT</small><strong>DREAM 001</strong></div><div><small>CLASS</small><strong>FIRST CLASS</strong></div><div><small>STATUS</small><strong className="ready-status">● READY FOR DEPARTURE</strong></div></div><div className="barcode"><div/><div/><div/><div/><div/><div/><div/><div/><div/><div/><div/><div/><div/><div/><div/><div/><div/><div/><div/><div/><div/><div/><div/><div/><div/><div/><div/><div/><div/><div/></div></div><div className="pass-stub"><div className="stub-circle"/><div className="stub-text">GATE<br/><b>01</b></div><div className="stub-text">BOARDING<br/><b>SOON</b></div><div className="stub-stamp">DREAM<br/>001</div></div><button className="gold-button pass-continue" onClick={onContinue}>LET'S TAKE OFF <ArrowRight size={16}/></button></div></div>; }

function Takeoff({onNext}) { const [launched,setLaunched]=useState(false); return <div className="flight-scene takeoff-scene"><Petals count={9}/><div className="flight-sky"/><div className="city-grid"/><div className={`runway-plane ${launched?'launched':''}`}><Plane size={76}/><span className="plane-trail"/></div><div className="flight-copy"><div className="eyebrow"><span/> CHAPTER 03 · TAKE OFF <span/></div><p className="kicker">DREAM 001 · INDIA → JAPAN</p><h2>The moment<br/>the world <em>falls away.</em></h2><p className="scene-description">The runway lights blur into a ribbon of gold. Below, familiar lights become tiny constellations.</p><button className="gold-button" onClick={()=>launched?onNext():setLaunched(true)}>{launched?'INTO THE CLOUDS':'WATCH THE TAKE OFF'} <ArrowRight size={16}/></button></div><div className="flight-altitude"><span>ALTITUDE</span><b>{launched?'32,000':'000'} FT</b><i className={launched?'rising':''}/></div></div>; }

function Clouds({onNext}) { const [progress,setProgress]=useState(28); useEffect(()=>{const id=setInterval(()=>setProgress(p=>p>=100?100:p+1),650);return()=>clearInterval(id)},[]);return <div className="cloud-scene"><Petals count={8}/><div className="cloud-layer cloud-back"/><div className="cloud-layer cloud-mid"/><div className="cloud-layer cloud-front"/><div className="cloud-sun"/><div className="cloud-copy"><div className="eyebrow"><span/> CHAPTER 04 · IN TRANSIT <span/></div><h2>Somewhere beyond<br/>the clouds, <em>a new world<br/>is waiting.</em></h2><p className="scene-description">For a little while, there is nothing to do but look out the window and let the world unfold.</p><div className="flight-progress"><div className="flight-progress-top"><span>INDIA</span><Plane size={14}/><span>JAPAN</span></div><div className="flight-line"><i style={{width:`${progress}%`}}/></div><div className="flight-progress-bottom"><span>DEPARTED</span><b>{progress}%</b><span>ALMOST THERE</span></div></div><button className="text-button" onClick={onNext}>SKIP TO ARRIVAL <ArrowRight size={14}/></button></div><div className="window-frame"/></div>; }

function Arrival({onNext}) {
  const [speed,setSpeed]=useState(0);
  const [distance,setDistance]=useState(0);
  const [station,setStation]=useState(0);
  const [paused,setPaused]=useState(false);
  const [doorsOpen,setDoorsOpen]=useState(true);
  const speedRef=useRef(0);
  const targetRef=useRef(0);
  const progressRef=useRef(0);
  const pausedRef=useRef(false);
  const stationRef=useRef(0);
  const reducedMotionRef=useRef(false);
  const stops=[{name:'NARITA'},{name:'UENO'},{name:'TOKYO'}];
  const restart=()=>{speedRef.current=0;targetRef.current=0;progressRef.current=0;stationRef.current=0;pausedRef.current=false;setSpeed(0);setDistance(0);setStation(0);setPaused(false);setDoorsOpen(true)};
  const accelerate=()=>{if(stationRef.current>=2){onNext();return;}if(pausedRef.current){pausedRef.current=false;setPaused(false)}setDoorsOpen(false);targetRef.current=260;};
  const brake=()=>{targetRef.current=0;};
  const togglePause=()=>{const next=!pausedRef.current;pausedRef.current=next;setPaused(next);};

  useEffect(()=>{
    const media=window.matchMedia('(prefers-reduced-motion: reduce)');
    const update=()=>{reducedMotionRef.current=media.matches};
    update();
    media.addEventListener?.('change',update);
    return()=>media.removeEventListener?.('change',update);
  },[]);

  useEffect(()=>{
    if(reducedMotionRef.current)return;
    gsap.fromTo('.train-game-scene .game-station',{y:8,opacity:.35},{y:0,opacity:1,duration:.55,ease:'power2.out'});
  },[station]);

  useEffect(()=>{
    if(reducedMotionRef.current)return;
    if(doorsOpen)gsap.fromTo('.train-game-scene .cabin-door-glow',{scaleX:.15,opacity:0},{scaleX:1,opacity:.8,duration:.65,ease:'power2.out'});
  },[doorsOpen]);

  useEffect(()=>{
    let raf=0,alive=true,last=0,uiStamp=0;
    const tick=(now)=>{
      if(!alive)return;
      const dt=Math.min((now-last)/1000||0,0.05);last=now;
      if(!pausedRef.current){
        const current=speedRef.current,target=targetRef.current;
        if(reducedMotionRef.current){
          speedRef.current=target;
        }else if(target>current){
          const acceleration=(target-current)*Math.min(1,dt*.72);
          speedRef.current+=acceleration;
        }else{
          const braking=(target-current)*Math.min(1,dt*2.35);
          speedRef.current+=braking;
        }
        if(Math.abs(speedRef.current-target)<.25)speedRef.current=target;
        if(speedRef.current>0){
          const nextProgress=Math.min(100,progressRef.current+(speedRef.current/320)*5.4*dt);
          const nextStop=stationRef.current===0?50:100;
          if(nextProgress>=nextStop){
            progressRef.current=nextStop;speedRef.current=0;targetRef.current=0;
            stationRef.current=stationRef.current+1;setStation(stationRef.current);setDoorsOpen(true);
          } else progressRef.current=nextProgress;
        }
      }
      if(now-uiStamp>90){setSpeed(speedRef.current);setDistance(progressRef.current);uiStamp=now;}
      raf=requestAnimationFrame(tick);
    };
    raf=requestAnimationFrame(tick);
    return()=>{alive=false;cancelAnimationFrame(raf)};
  },[]);
  const nextStop=station===0?'UENO':station===1?'TOKYO':'DESTINATION';
  const region=distance<35?'narita':distance<75?'ueno':'tokyo';
  return <div className={`arrival-scene train-game-scene route-${region} ${doorsOpen?'doors-open':''}`}>
    <div className="arrival-backdrop"/><div className="game-skyline"/><div className="game-sun-glow"/><div className="arrival-neon one">{region==='narita'?'成田':region==='ueno'?'上野':'東京'}</div>
    <div className="train-game-hud"><div><small>SHINKANSEN · DRIVER VIEW</small><b>{String(Math.round(speed)).padStart(3,'0')} <i>KM/H</i></b></div><div className="hud-route"><span>NARITA</span><i><b style={{width:`${distance}%`}}/></i><span>TOKYO</span></div><div className="hud-distance"><small>ROUTE PROGRESS</small><b>{Math.round(distance)}%</b></div></div>
    <div className={`train-game-world ${speed>2?'is-running':'is-stopped'} ${paused?'is-paused':''}`} style={{'--train-speed':`${Math.max(2,18-speed/20)}s`}}>
      <div className="game-clouds"/><div className="game-distant-hills"/><div className="game-far-mountains"/><div className="game-rural-fields"/><div className="game-city-layer"><i/><i/><i/><i/><i/><i/><i/><i/></div><div className="game-scenic-landmarks" aria-hidden="true"><span className="landmark-fuji"/><span className="landmark-pagoda"/><span className="landmark-torii"/><span className="landmark-bridge"/></div><div className="game-power-lines"><i/><i/><i/></div><div className="game-track-bed"><i/><i/><i/><i/><i/><i/><i/><i/></div><div className="game-rails"><i/><i/></div>
      <div className="game-train-cabin"><div className="cabin-window"><div className="cabin-reflection"/></div><div className="cabin-frame-left"/><div className="cabin-frame-right"/><div className="cabin-dashboard"><span>JR EAST · E7 SERIES</span><b>{Math.round(speed)} km/h</b></div><div className="cabin-door-glow"/></div><div className="speed-lines"><i/><i/><i/><i/><i/></div>
    </div>
    <div className="train-game-controls"><div className="game-station"><small>CURRENT LOCATION · {station===0?'NARITA':station===1?'UENO':'TOKYO'}</small><b>{station===2?'TOKYO':nextStop}</b><span>{station===2?'Destination reached · ready to explore':`NEXT STATION · ${nextStop}`}</span></div>
      <div className="game-control-buttons"><button className="brake-control" onClick={brake}>BRAKE</button><button className="throttle-control" onClick={accelerate}>{station===2?'EXPLORE TOKYO':'ACCELERATE'}</button><button className="pause-control" onClick={togglePause}>{paused?<Play size={13}/>:<Pause size={13}/>} {paused?'RESUME':'PAUSE'}</button><button className="restart-control" onClick={restart} aria-label="Restart journey"><RotateCcw size={14}/></button></div>
    </div>
    <div className="train-route-stops">{stops.map((stop,i)=><span key={stop.name} className={station>=i?'passed':''}><i/>{stop.name}</span>)}</div>
    <div className="arrival-bottom"><span>JAPAN RAIL · SHINKANSEN EXPERIENCE</span><span>運転体験</span></div>
  </div>;
}

const tokyoPlaces=[{name:'Shibuya Crossing',jp:'渋谷',tag:'THE PULSE OF TOKYO',desc:'A thousand little journeys crossing at once.',icon:TrainFront,kind:'shibuya'},{name:'Tokyo Tower',jp:'東京タワー',tag:'A LIGHT ABOVE THE CITY',desc:'A warm orange beacon over an endless sea of lights.',icon:Sparkles,kind:'tower'},{name:'Lantern Alley',jp:'横丁',tag:'A TURN INTO ANOTHER WORLD',desc:'Little doorways, glowing lanterns, and the smell of something wonderful.',icon:Moon,kind:'alley'},{name:'A quiet café',jp:'喫茶店',tag:'A MOMENT TO SLOW DOWN',desc:'A little cup of warmth in the middle of a restless city.',icon:Coffee,kind:'cafe'}];
function Tokyo({onDiscover,onNext}) { const [selected,setSelected]=useState(0);const p=tokyoPlaces[selected];return <div className={`tokyo-scene tokyo-${p.kind}`}><div className="tokyo-backdrop"/><div className="tokyo-city-depth"><i/><i/><i/><i/><i/><i/><b className="tokyo-tower-model"/></div><div className="tokyo-glow"/><div className="tokyo-train-pass">🚄</div><div className="tokyo-content"><div className="eyebrow"><span/> CHAPTER 06 · TOKYO <span/></div><p className="kicker">THE CITY THAT NEVER SLEEPS</p><h2>Tokyo, in a<br/><em>thousand lights.</em></h2><p className="scene-description">A city of beautiful contrasts: glowing arcades, tiny cafés, character shops, and quiet corners waiting to be found.</p><div className="tokyo-feature"><div className="feature-no">0{selected+1} <i/></div><div><span>{p.tag}</span><h3>{p.name} <small>{p.jp}</small></h3><p>{p.desc}</p></div><button onClick={()=>onDiscover(p.kind)} aria-label={`Discover ${p.name}`}><p.icon size={20}/><ArrowRight size={14}/></button></div><div className="tokyo-switcher">{tokyoPlaces.map((place,i)=><button key={place.kind} onClick={()=>setSelected(i)} className={selected===i?'active':''}><span>0{i+1}</span>{place.name}</button>)}</div><button className="text-button" onClick={onNext}>LEAVE THE CITY LIGHTS <ArrowRight size={14}/></button></div><div className="tokyo-signs"><span>東京</span><span>喫茶</span><span>ネオン</span></div><div className="tokyo-reflection"/></div>; }

function Fuji({onNext}) { const [view,setView]=useState(0);const views=[['Lake view','A perfect reflection, held for a moment.'],['Panorama view','The full sweep of Fuji and the distant ridgelines.'],['Sakura view','A thousand soft pink petals drift along the shore.'],['Sunset view','Warm evening light settles over the mountain.']];return <div className={`fuji-scene fuji-view-${view}`}><div className="fuji-image"/><div className="fuji-cloud-bank fuji-cloud-back"/><div className="fuji-cloud-bank fuji-cloud-front"/><div className="fuji-lake-reflection"/><div className="fuji-parallax-foreground"><i/><b/></div><div className="fuji-mist"/><div className="fuji-copy"><div className="eyebrow"><span/> CHAPTER 07 · MOUNT FUJI <span/></div><p className="kicker">A WORLD OF PEACE</p><h2>And then,<br/><em>everything is quiet.</em></h2><p className="scene-description">{views[view][1]}</p><div className="fuji-places">{views.map((v,i)=><button key={v[0]} className={view===i?'active':''} onClick={()=>setView(i)}><span>0{i+1}</span>{v[0]}</button>)}</div><button className="gold-button" onClick={onNext}>FIND A LITTLE MAGIC <ArrowRight size={16}/></button></div><div className="fuji-caption"><span>富士山</span><span>THE ART OF SLOWING DOWN</span></div><Petals count={10}/></div>; }

function Magic({onSurprise,vending,setVending,letterOpen,setLetterOpen,memory,setMemory,collection=[]}) { return <div className="magic-scene"><div className="magic-backdrop"/><div className="magic-heading"><div className="eyebrow"><span/> CHAPTER 08 · LITTLE MAGIC <span/></div><h2>Look a little closer.<br/><em>Wonder is everywhere.</em></h2><p>Choose, collect, taste and explore.</p><div className="collection-counter">✦ {collection.length} COLLECTED</div></div><div className="magic-world">
  <button className={`magic-object vending-object ${vending?'opened':''}`} onClick={()=>{setVending(true);onSurprise('vending')}}><span className="vending-top">DRINKS · 24H</span><span className="vending-window"><i>🍵</i><i>🥤</i><i>🍓</i><i>☕</i></span><span className="vending-slot"/><small>01 / VENDING MACHINE</small></button>
  <button className="magic-object letter-object" onClick={()=>{setLetterOpen(true);onSurprise('letter')}}><span className="envelope"><i>✿</i></span><small>02 / OPEN THE ENVELOPE</small></button>
  <button className="magic-object tree-object" onClick={()=>onSurprise('memory')}><span className="tree-crown">✿</span><span className="tree-trunk"/><small>03 / SAKURA PHOTO SPOT</small></button>
  <button className="magic-object fortune-object" onClick={()=>onSurprise('fortune')}><span className="fortune-paper"><b>おみくじ</b><i>御</i></span><small>04 / DRAW A FORTUNE</small></button>
  <button className="magic-object memory-object" onClick={()=>{setMemory(v=>(v+1)%4);onSurprise('memory')}}><span className={`memory-window memory-view-${memory}`}><i/><i/><i/></span><small>05 / MEMORY WALL</small></button>
  <button className="magic-object kyoto-object" onClick={()=>onSurprise('kyoto')}><span className="discovery-illustration torii-illustration">⛩</span><small>06 / KYOTO GARDEN</small></button>
  <button className="magic-object japan-corner-object" onClick={()=>onSurprise('corner')}><span className="discovery-illustration">🎐</span><small>07 / SOUVENIR SHOP</small></button>
  <button className="magic-object tea-object" onClick={()=>onSurprise('tea')}><span className="discovery-illustration">🍵</span><small>08 / MATCHA STAND</small></button>
  <button className="magic-object festival-object" onClick={()=>onSurprise('festival')}><span className="discovery-illustration">🏮</span><small>09 / FESTIVAL + FIREWORKS</small></button>
  </div><div className="magic-footnote">EVERY OBJECT HAS A LITTLE INTERACTIVE SURPRISE.</div></div>; }

function Promise({onAgain}) { return <div className="promise-scene"><div className="promise-backdrop"/><div className="promise-overlay"/><FireworksCanvas className="promise-fireworks-canvas" launchSignal={0} styleName="rainbow"/><Petals count={15}/><div className="promise-copy"><div className="eyebrow"><span/> CHAPTER 09 · A DREAM TO KEEP <span/></div><p className="promise-intro">Some places are too beautiful<br/>to experience only once.</p><div className="promise-divider"><i/>✿<i/></div><h2>A little dream<br/><em>with a thousand details.</em></h2><div className="promise-lines"><p>Wander beneath the Tokyo lights.</p><p>Find a quiet Kyoto garden.</p><p>Watch the sunrise over Mount Fuji.</p><p>Save a little time for matcha and sakura.</p></div><p className="promise-last">May the places she dreams about become<br/>beautiful memories one day.</p><h3>JAPAN IS WAITING<br/><em>WHENEVER SHE IS READY.</em></h3><button className="gold-button" onClick={onAgain}><RotateCcw size={15}/> EXPERIENCE AGAIN</button></div><div className="promise-footer"><span>またいつか</span><span>A DREAM WORTH KEEPING</span></div></div>; }

function Surprise({kind,onClose,onCollect}) {
  const [replay,setReplay]=useState(0); const [selected,setSelected]=useState(-1); const [dispensed,setDispensed]=useState(false); const [launchSignal,setLaunchSignal]=useState(0); const [fireworkStyle,setFireworkStyle]=useState('gold');
  const data={
    vending:{label:'JAPANESE VENDING MACHINE',items:[['🍵','Matcha latte','¥180'],['🥤','Ramune soda','¥160'],['🍓','Strawberry milk','¥190'],['☕','Hot coffee','¥140'],['🍑','Peach water','¥150'],['🧋','Milk tea','¥200']],action:'SELECT A DRINK'},
    letter:{label:'OPEN THE ENVELOPE',items:[['🌸','Sakura sticker','Keepsake'],['🎟️','Museum ticket','Explore'],['🗾','Tokyo map','Discover']],action:'CHOOSE WHAT TO FIND'},
    fortune:{label:'OMIKUJI · FORTUNE DRAW',items:[['🎋','Great blessing','大吉'],['🌸','Good fortune','吉'],['🍀','Small blessing','小吉']],action:'DRAW YOUR FORTUNE'},
    memory:{label:'SAKURA PHOTO SPOT',items:[['🌸','Sakura season','Capture'],['🗻','Fuji view','Capture'],['🏮','Evening lights','Capture']],action:'CHOOSE A PHOTO SCENE'},
    kyoto:{label:'KYOTO GARDEN',items:[['⛩️','Red torii path','Enter'],['🎋','Bamboo grove','Wander'],['🏯','Golden temple','Visit']],action:'CHOOSE A PATH'},
    corner:{label:'JAPAN SOUVENIR SHOP',items:[['🎐','Wind chime','Collect'],['🧸','Lucky plush','Collect'],['🚄','Mini shinkansen','Collect'],['🍡','Dango charm','Collect']],action:'PICK A SOUVENIR'},
    tea:{label:'MATCHA STAND',items:[['🍵','Ceremonial matcha','¥420'],['🍡','Mitarashi dango','¥280'],['🍰','Matcha roll cake','¥380']],action:'CHOOSE A TREAT'},
    festival:{label:'SUMMER FESTIVAL',items:[['🏮','Lantern glow','Light'],['🎆','Gold fireworks','Launch'],['🎇','Sakura fireworks','Launch'],['🧨','Starburst fireworks','Launch']],action:'CHOOSE YOUR FESTIVAL MOMENT'},
    shibuya:{label:'SHIBUYA CROSSING',items:[['🚦','Cross on green','Go'],['📸','Take a city photo','Capture'],['🚕','Catch a taxi','Ride']],action:'CHOOSE AN ACTION'},
    tower:{label:'TOKYO TOWER',items:[['🔭','Observation deck','Visit'],['🌃','Night panorama','View'],['📷','Photo point','Capture']],action:'CHOOSE AN EXPERIENCE'},
    alley:{label:'LANTERN ALLEY',items:[['🍜','Ramen bowl','Order'],['🥟','Gyoza plate','Order'],['🏮','Lantern street','Explore']],action:'PICK A STOP'},
    cafe:{label:'JAPANESE CAFÉ',items:[['☕','Kissaten coffee','Order'],['🍰','Strawberry shortcake','Order'],['🍵','Hojicha latte','Order']],action:'CHOOSE YOUR ORDER'}
  };
  const scene=data[kind]||data.memory; const item=scene.items[selected];
  return <div className={`clip-backdrop clip-${kind}`} onClick={onClose}><div className="clip-frame" onClick={e=>e.stopPropagation()} key={replay}>
    <button className="modal-close clip-close" onClick={onClose} aria-label="Close experience"><X size={19}/></button>
    <div className="clip-sky"/><div className="clip-horizon"/><div className="clip-orbit orbit-one"/><div className="clip-orbit orbit-two"/><div className="clip-platform"><div className="clip-platform-top"/></div>
    {kind==='festival'?<div className="festival-night"><FireworksCanvas key={replay} launchSignal={launchSignal} styleName={fireworkStyle}/><span>FESTIVAL NIGHT</span></div>:<><div className="clip-prop clip-prop-back">{kind==='vending'?'🍹':scene.items[0][0]}</div><div className="clip-prop clip-prop-main">{kind==='vending'?<div className="vending-model"><div className="vm-header">JAPAN DRINKS</div><div className="vm-glass">{scene.items.slice(0,4).map((x,i)=><i key={i}>{x[0]}</i>)}</div><div className="vm-controls"><i/><i/><i/></div><div className="vm-slot"/></div>:kind==='tea'?<div className="tea-model"><div className="tea-steam"/><div className="tea-bowl">🍵</div></div>:scene.items[Math.max(0,selected)][0]}</div><div className="clip-prop clip-prop-front">{scene.items[1]?.[0]||'✨'}</div><div className="clip-prop clip-prop-side">{scene.items[2]?.[0]||'✨'}</div></>}
    <div className="clip-particles"><i/><i/><i/><i/><i/><i/><i/><i/></div>
    <div className="selection-panel"><div className="selection-title"><span>{scene.label}</span><small>{scene.action}</small></div><div className="selection-grid">{scene.items.map((x,i)=><button key={x[1]} className={selected===i?'chosen':''} onClick={()=>{setSelected(i);setDispensed(false)}}><b>{x[0]}</b><span>{x[1]}</span><small>{x[2]}</small></button>)}</div>{kind==='festival'&&<div className="firework-styles">{[['gold','GOLDEN BURST'],['pink','SAKURA PINK'],['blue','BLUE STAR'],['rainbow','RAINBOW']].map(([v,label])=><button key={v} className={fireworkStyle===v?'active':''} onClick={()=>setFireworkStyle(v)}>{label}</button>)}</div>}{kind==='festival'&&<button className="festival-launch-all" onClick={()=>{setSelected(1);setLaunchSignal(v=>v+1);setDispensed(true);onCollect?.(`Fireworks · ${fireworkStyle}`)}}>🎆 LAUNCH FIREWORKS <ArrowRight size={14}/></button>}{selected>=0&&<div className={`selection-result ${dispensed?'dispensed':''}`}><span className="result-object">{item[0]}</span><div><b>{dispensed?(kind==='vending'?'ITEM DISPENSED':kind==='festival'?'FIREWORK LAUNCHED':'ADDED TO YOUR EXPERIENCE'):item[1]}</b><small>{dispensed?'Enjoy your little Japan moment.':`Ready · ${item[2]}`}</small></div><button onClick={()=>{setDispensed(true);onCollect?.(item[1]);if(kind==='festival')setLaunchSignal(v=>v+1)}}>{kind==='vending'?'DISPENSE':kind==='festival'?'LAUNCH':'SELECT'} <ArrowRight size={13}/></button></div>}</div>
    <button className="clip-replay" onClick={()=>{setReplay(v=>v+1);setSelected(-1);setDispensed(false)}}><RotateCcw size={14}/> REPLAY SCENE</button>
  </div></div>;
}

function FireworksCanvas({launchSignal=0,styleName='gold',className='festival-fireworks-canvas'}) {
  const canvasRef=useRef(null);
  const burstRef=useRef(()=>{});
  const styleRef=useRef(styleName); styleRef.current=styleName;
  useEffect(()=>{
    const canvas=canvasRef.current;
    if(!canvas) return;
    const ctx=canvas.getContext('2d');
    if(!ctx) return;
    let width=0,height=0,raf=0,alive=true,particles=[],trails=[];
    let draw=()=>{};
    const reducedMotion=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const resize=()=>{
      const rect=canvas.getBoundingClientRect();
      const dpr=Math.min(window.devicePixelRatio||1,2);
      width=Math.max(1,rect.width); height=Math.max(1,rect.height);
      canvas.width=Math.round(width*dpr); canvas.height=Math.round(height*dpr);
      ctx.setTransform(dpr,0,0,dpr,0,0);
      if(reducedMotion)draw();
    };
    const burst=(x=width*(.18+Math.random()*.64),y=height*(.12+Math.random()*.48))=>{
      if(!alive||!width||!height)return;
      const palettes={gold:['#ffd16e','#fff0b8','#ff9b45'],pink:['#ff78b7','#ffd0e5','#ffb0ca'],blue:['#6edcff','#9daaff','#e5f8ff'],rainbow:['#ff6868','#ffc65d','#7ce7a1','#69c9ff','#c58aff']};
      const colors=palettes[styleRef.current]||palettes.gold;
      const base=colors[Math.floor(Math.random()*colors.length)];
      const count=reducedMotion?28:88;
      for(let i=0;i<count;i++){
        const angle=(Math.PI*2*i/count)+(Math.random()-.5)*.075;
        const velocity=(reducedMotion?1.2:1.5)+Math.random()*3.6;
        const color=colors[Math.floor(Math.random()*colors.length)]||base;
        particles.push({x,y,px:x,py:y,vx:Math.cos(angle)*velocity,vy:Math.sin(angle)*velocity,life:reducedMotion?120:82+Math.random()*38,max:120,color,size:.8+Math.random()*1.8,twinkle:Math.random()*Math.PI*2});
      }
      if(particles.length>650)particles.splice(0,particles.length-650);
      if(reducedMotion)draw();
    };
    burstRef.current=burst;
    resize();
    const onPointer=e=>{const r=canvas.getBoundingClientRect();burst(e.clientX-r.left,e.clientY-r.top)};
    canvas.addEventListener('pointerdown',onPointer);
    const resizeObserver=new ResizeObserver(resize);resizeObserver.observe(canvas);
    draw=()=>{
      if(!alive)return;
      ctx.clearRect(0,0,width,height);
      particles=particles.filter(p=>p.life>0);
      for(const p of particles){
        p.px=p.x;p.py=p.y;
        p.x+=p.vx;p.y+=p.vy;
        p.vx*=.992;p.vy=p.vy*.992+.038;
        p.life--;
        const alpha=Math.max(0,p.life/p.max);
        const pulse=.72+.28*Math.sin(p.twinkle+p.life*.16);
        ctx.globalAlpha=alpha*pulse;
        ctx.strokeStyle=p.color;ctx.fillStyle=p.color;ctx.shadowBlur=reducedMotion?4:12;ctx.shadowColor=p.color;
        ctx.beginPath();ctx.moveTo(p.px,p.py);ctx.lineTo(p.x,p.y);ctx.stroke();
        ctx.beginPath();ctx.arc(p.x,p.y,p.size,0,Math.PI*2);ctx.fill();
      }
      ctx.globalAlpha=1;ctx.shadowBlur=0;
      if(!reducedMotion)raf=requestAnimationFrame(draw);
    };
    burst(width*.28,height*.28); burst(width*.72,height*.22); burst(width*.52,height*.36);
    if(reducedMotion){draw();}else{raf=requestAnimationFrame(draw)}
    const timer=reducedMotion?0:window.setInterval(()=>burst(),2200);
    const onWindowResize=()=>resize();window.addEventListener('resize',onWindowResize);
    return()=>{alive=false;cancelAnimationFrame(raf);if(timer)clearInterval(timer);canvas.removeEventListener('pointerdown',onPointer);window.removeEventListener('resize',onWindowResize);resizeObserver.disconnect();particles=[];trails=[];burstRef.current=()=>{};};
  },[]);
  useEffect(()=>{if(launchSignal>0)burstRef.current()},[launchSignal]);
  return <canvas ref={canvasRef} className={className} aria-label="Interactive fireworks; tap or click the sky to launch"/>;
}

function Petals({count=12}) { const petals=useMemo(()=>Array.from({length:count},(_,i)=>({left:`${(i*37+7)%100}%`,delay:`${(i%7)*-1.7}s`,duration:`${9+(i%6)*2}s`,size:`${6+(i%4)*3}px`,rotate:`${i*31}deg`})),[count]);return <div className="petals" aria-hidden="true">{petals.map((p,i)=><i key={i} style={{left:p.left,animationDelay:p.delay,animationDuration:p.duration,width:p.size,height:p.size,transform:`rotate(${p.rotate})`}}/>)}</div>; }

createRoot(document.getElementById('root')).render(<React.StrictMode><App/></React.StrictMode>);
