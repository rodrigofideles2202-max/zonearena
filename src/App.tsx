import { useEffect, useState } from 'react';
import { Activity, ArrowUpRight, Crosshair, Menu, Radio, Shield, Trophy, Users, X, Play, RotateCcw, Camera, Monitor, Clock3, Target } from 'lucide-react';

const navItems = ['Visão geral', 'Modos de jogo', 'Treinamento', 'Ranking'];
const scenes = [{ id: 'urbana', name: 'Distrito urbano', detail: 'Corredores e ângulos fechados' }, { id: 'deserto', name: 'Posto avançado', detail: 'Campo aberto e alvos distantes' }, { id: 'industrial', name: 'Zona industrial', detail: 'Precisão entre estruturas' }];
const difficulties = [{ id: 'recruta', name: 'Recruta', count: 8 }, { id: 'operador', name: 'Operador', count: 12 }, { id: 'elite', name: 'Elite', count: 16 }];

type Result = { score: number; hits: number; total: number; seconds: number };
function Mark() { return <span className="brand-mark" aria-hidden="true"><span /></span>; }

export default function App() {
  const [active, setActive] = useState('Visão geral');
  const [menuOpen, setMenuOpen] = useState(false);
  const [scene, setScene] = useState('urbana');
  const [difficulty, setDifficulty] = useState('recruta');
  const [playing, setPlaying] = useState(false);
  const [seconds, setSeconds] = useState(45);
  const [hits, setHits] = useState(0);
  const [result, setResult] = useState<Result | null>(null);
  const [cameraMode, setCameraMode] = useState(false);
  const [target, setTarget] = useState(0);
  const targetCount = difficulties.find((item) => item.id === difficulty)?.count ?? 8;

  useEffect(() => {
    if (!playing) return;
    const timer = window.setInterval(() => setSeconds((current) => {
      if (current <= 1) { window.clearInterval(timer); setPlaying(false); setResult({ score: hits * 100, hits, total: targetCount, seconds: 45 - current + 1 }); return 0; }
      return current - 1;
    }), 1000);
    return () => window.clearInterval(timer);
  }, [playing, hits, targetCount]);

  const jumpTo = (item: string) => {
    setActive(item); setMenuOpen(false);
    document.getElementById(item === 'Visão geral' ? 'inicio' : item === 'Modos de jogo' ? 'modos' : item === 'Treinamento' ? 'treino' : 'ranking')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };
  const startGame = () => { setResult(null); setHits(0); setTarget(0); setSeconds(45); setPlaying(true); document.getElementById('game-panel')?.scrollIntoView({ behavior: 'smooth', block: 'center' }); };
  const hitTarget = () => {
    if (!playing) return;
    const nextHits = hits + 1; setHits(nextHits); setTarget((value) => value + 1);
    if (nextHits >= targetCount) { setPlaying(false); setSeconds((value) => { setResult({ score: nextHits * 100, hits: nextHits, total: targetCount, seconds: 45 - value }); return value; }); }
  };
  const reset = () => { setPlaying(false); setResult(null); setSeconds(45); setHits(0); };

  return <main>
    <header className="topbar"><a className="brand" href="#inicio" onClick={() => setActive('Visão geral')} aria-label="ZONE ARENA, início"><Mark /><span>ZONE<span className="brand-light">ARENA</span></span></a><nav className={menuOpen ? 'nav nav-open' : 'nav'} aria-label="Navegação principal">{navItems.map((item) => <button key={item} className={active === item ? 'nav-link active' : 'nav-link'} onClick={() => jumpTo(item)}>{item}</button>)}</nav><div className="top-actions"><span className="status"><i /> Arena online</span><button className="signin" onClick={() => jumpTo('Treinamento')}>Entrar</button><button className="mobile-menu" aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X /> : <Menu />}</button></div></header>
    <section className="hero" id="inicio"><div className="hero-copy"><div className="eyebrow"><span className="eyebrow-line" /> O campo está aberto</div><h1>Domine<br />a <span>zona.</span></h1><p className="hero-text">Precisão é só o começo. Entre na arena, refine sua mira e transforme cada partida em território conquistado.</p><div className="hero-buttons"><button className="primary-button" onClick={() => jumpTo('Treinamento')}><Crosshair size={17} /> Começar a jogar <ArrowUpRight size={16} /></button><button className="text-button" onClick={() => jumpTo('Modos de jogo')}>Conheça os modos <span>↘</span></button></div><div className="hero-foot"><div className="avatar-stack"><span>R</span><span>K</span><span>M</span><b>+</b></div><p><strong>Jogue no seu ritmo.</strong><br />Compita quando estiver pronto.</p></div></div><div className="arena-art" aria-label="Ilustração abstrata de uma arena tática"><div className="art-grid" /><div className="art-orbit orbit-one" /><div className="art-orbit orbit-two" /><div className="art-orbit orbit-three" /><div className="crosshair-art"><span /><i /><b /></div><div className="art-label label-top"><Radio size={13} /> SINAL ESTÁVEL <i /></div><div className="art-label label-bottom"><span>SETOR</span><strong>07</strong><b>●</b></div><div className="art-coordinate">37° 46' 49.2" N<br />122° 25' 09.8" W</div><div className="art-side">ZONA DE IMPACTO</div></div><div className="hero-index"><span>01</span><i /> A arena começa aqui</div></section>
    <section className="intro-strip" id="modos"><div className="strip-title"><span>O QUE TE ESPERA</span><h2>Uma arena.<br />Várias formas de vencer.</h2></div><div className="strip-note"><p>Treine, dispute e evolua em um espaço feito para quem gosta de melhorar a cada rodada.</p><button className="round-link" aria-label="Ver modos de jogo" onClick={() => jumpTo('Treinamento')}><ArrowUpRight size={18} /></button></div></section>
    <section className="feature-grid" aria-label="Recursos da arena"><article className="feature-card feature-main" id="treino"><div className="feature-icon"><Crosshair size={20} /></div><div><span className="feature-kicker">01 / PRÁTICA</span><h3>Treine até<br />virar instinto.</h3><p>Encontre seu ritmo e trabalhe sua precisão em sessões feitas para você.</p></div><button className="card-action" onClick={() => document.getElementById('game-panel')?.scrollIntoView({ behavior: 'smooth' })}>Explorar treino <ArrowUpRight size={15} /></button><div className="target-decoration"><span /><i /><b /></div></article><article className="feature-card"><div className="feature-icon"><Users size={20} /></div><span className="feature-kicker">02 / CONFRONTO</span><h3>Chame alguém<br />para a disputa.</h3><p>Partidas entre amigos. Habilidade contra habilidade, sem atalhos.</p><button className="card-action" onClick={() => setActive('Modos de jogo')}>Ver modos <ArrowUpRight size={15} /></button><div className="mini-lines" /></article><article className="feature-card" id="ranking"><div className="feature-icon"><Trophy size={20} /></div><span className="feature-kicker">03 / PROGRESSO</span><h3>Seu próximo<br />recorde começa.</h3><p>Acompanhe sua evolução e encontre novos objetivos a cada sessão.</p><button className="card-action" onClick={() => setActive('Ranking')}>Ver ranking <ArrowUpRight size={15} /></button><div className="bars"><i /><i /><i /><i /><i /><i /></div></article></section>
    <section className="game-section" id="game-panel"><div className="game-heading"><div><span className="feature-kicker">CAMPO DE TREINO / SOLO</span><h2>Prepare sua sessão.</h2><p>Escolha o cenário e a intensidade. Sem câmera? A arena virtual está pronta.</p></div><div className="mode-badge"><Monitor size={15} /> MODO VIRTUAL</div></div><div className="game-setup"><div className="setup-group"><span className="setup-label">01 — CENÁRIO</span><div className="choice-list">{scenes.map((item) => <button key={item.id} className={scene === item.id ? 'choice selected' : 'choice'} onClick={() => setScene(item.id)}><span className="choice-dot" /><span><b>{item.name}</b><small>{item.detail}</small></span></button>)}</div></div><div className="setup-group"><span className="setup-label">02 — DIFICULDADE</span><div className="difficulty-list">{difficulties.map((item) => <button key={item.id} className={difficulty === item.id ? 'difficulty selected' : 'difficulty'} onClick={() => setDifficulty(item.id)}><b>{item.name}</b><small>{item.count} alvos</small></button>)}</div><div className="camera-note"><Camera size={15} /> Sem câmera necessária — jogue no cenário virtual.</div></div></div>
      <div className={playing ? 'playfield is-playing' : 'playfield'}><div className="playfield-top"><span><i /> {playing ? 'SESSÃO EM ANDAMENTO' : 'ARENA DE PRÁTICA'}</span><div className="session-stats"><span><Clock3 size={14} /> 00:{String(seconds).padStart(2, '0')}</span><span><Target size={14} /> {hits} / {targetCount}</span><span><Trophy size={14} /> {hits * 100} PTS</span></div></div><div className={'target-board scene-' + scene}>{playing ? <button className="live-target" style={{ left: `${18 + ((target * 29 + 12) % 68)}%`, top: `${22 + ((target * 37 + 9) % 54)}%` }} onClick={hitTarget} aria-label="Acertar alvo"><span /><i /><b /></button> : <div className="board-placeholder"><Crosshair size={34} /><strong>{result ? 'Sessão encerrada' : 'Alvos aguardando'}</strong><small>{result ? 'Confira seu desempenho abaixo.' : 'Inicie a sessão para revelar os alvos.'}</small></div>}{playing && <span className="board-hint">TOQUE NO ALVO</span>}</div><div className="playfield-actions">{playing ? <span className="live-score">Pontuação <b>{hits * 100}</b></span> : <button className="primary-button" onClick={startGame}><Play size={16} fill="currentColor" /> Iniciar sessão</button>}{result && <button className="text-button" onClick={reset}><RotateCcw size={15} /> Nova sessão</button>}</div></div>
      {result && <div className="result-card" aria-live="polite"><div className="result-title"><span>RELATÓRIO DA SESSÃO</span><h3>Boa rodada, operador.</h3></div><div className="result-metrics"><div><small>PONTUAÇÃO</small><b>{result.score}</b></div><div><small>ALVOS ATINGIDOS</small><b>{result.hits}<i> / {result.total}</i></b></div><div><small>TEMPO</small><b>{result.seconds}<i> seg</i></b></div><div><small>PRECISÃO</small><b>{result.hits ? '100' : '0'}<i>%</i></b></div></div></div>}
      {!playing && !result && <div className="camera-option"><Camera size={16} /><span><b>Experiência sem câmera</b><small>A partida é jogada inteiramente nesta arena virtual; nenhum acesso ao dispositivo é solicitado.</small></span><span className="camera-state">ATIVA</span></div>}
    </section>
    <section className="closing"><div className="closing-mark"><Shield size={18} /></div><div><span>SEU CAMPO. SUAS REGRAS.</span><h2>Pronto para entrar?</h2></div><button className="primary-button" onClick={() => document.getElementById('game-panel')?.scrollIntoView({ behavior: 'smooth' })}>Entrar na arena <ArrowUpRight size={16} /></button></section><footer><a className="brand footer-brand" href="#inicio"><Mark /><span>ZONE<span className="brand-light">ARENA</span></span></a><span>Jogo limpo. Mira firme. Zona conquistada.</span><span className="footer-right"><Activity size={14} /> Sistema ativo</span></footer>
  </main>;
}
