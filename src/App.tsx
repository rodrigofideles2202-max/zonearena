import { useState } from 'react';
import { Activity, ArrowUpRight, Crosshair, Menu, Radio, Shield, Sparkles, Trophy, Users, X } from 'lucide-react';

const navItems = ['Visão geral', 'Modos de jogo', 'Treinamento', 'Ranking'];

function Mark() {
  return <span className="brand-mark" aria-hidden="true"><span /></span>;
}

export default function App() {
  const [active, setActive] = useState('Visão geral');
  const [menuOpen, setMenuOpen] = useState(false);

  const jumpTo = (item: string) => {
    setActive(item);
    setMenuOpen(false);
    const target = document.getElementById(item === 'Visão geral' ? 'inicio' : item === 'Modos de jogo' ? 'modos' : item === 'Treinamento' ? 'treino' : 'ranking');
    target?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <main>
      <header className="topbar">
        <a className="brand" href="#inicio" onClick={() => setActive('Visão geral')} aria-label="ZONE ARENA, início"><Mark /><span>ZONE<span className="brand-light">ARENA</span></span></a>
        <nav className={menuOpen ? 'nav nav-open' : 'nav'} aria-label="Navegação principal">
          {navItems.map((item) => <button key={item} className={active === item ? 'nav-link active' : 'nav-link'} onClick={() => jumpTo(item)}>{item}</button>)}
        </nav>
        <div className="top-actions"><span className="status"><i /> Arena online</span><button className="signin" onClick={() => jumpTo('Treinamento')}>Entrar</button><button className="mobile-menu" aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X /> : <Menu />}</button></div>
      </header>

      <section className="hero" id="inicio">
        <div className="hero-copy">
          <div className="eyebrow"><span className="eyebrow-line" /> O campo está aberto</div>
          <h1>Domine<br />a <span>zona.</span></h1>
          <p className="hero-text">Precisão é só o começo. Entre na arena, refine sua mira e transforme cada partida em território conquistado.</p>
          <div className="hero-buttons"><button className="primary-button" onClick={() => jumpTo('Treinamento')}><Crosshair size={17} /> Começar a jogar <ArrowUpRight size={16} /></button><button className="text-button" onClick={() => jumpTo('Modos de jogo')}>Conheça os modos <span>↘</span></button></div>
          <div className="hero-foot"><div className="avatar-stack"><span>R</span><span>K</span><span>M</span><b>+</b></div><p><strong>Jogue no seu ritmo.</strong><br />Compita quando estiver pronto.</p></div>
        </div>
        <div className="arena-art" aria-label="Ilustração abstrata de uma arena tática">
          <div className="art-grid" /><div className="art-orbit orbit-one" /><div className="art-orbit orbit-two" /><div className="art-orbit orbit-three" />
          <div className="crosshair-art"><span /><i /><b /></div>
          <div className="art-label label-top"><Radio size={13} /> SINAL ESTÁVEL <i /></div>
          <div className="art-label label-bottom"><span>SETOR</span><strong>07</strong><b>●</b></div>
          <div className="art-coordinate">37° 46' 49.2" N<br />122° 25' 09.8" W</div>
          <div className="art-side">ZONA DE IMPACTO</div>
        </div>
        <div className="hero-index"><span>01</span><i /> A arena começa aqui</div>
      </section>

      <section className="intro-strip" id="modos"><div className="strip-title"><span>O QUE TE ESPERA</span><h2>Uma arena.<br />Várias formas de vencer.</h2></div><div className="strip-note"><p>Treine, dispute e evolua em um espaço feito para quem gosta de melhorar a cada rodada.</p><button className="round-link" aria-label="Ver modos de jogo" onClick={() => jumpTo('Treinamento')}><ArrowUpRight size={18} /></button></div></section>
      <section className="feature-grid" aria-label="Recursos da arena">
        <article className="feature-card feature-main" id="treino"><div className="feature-icon"><Crosshair size={20} /></div><div><span className="feature-kicker">01 / PRÁTICA</span><h3>Treine até<br />virar instinto.</h3><p>Encontre seu ritmo e trabalhe sua precisão em sessões feitas para você.</p></div><button className="card-action" onClick={() => setActive('Treinamento')}>Explorar treino <ArrowUpRight size={15} /></button><div className="target-decoration"><span /><i /><b /></div></article>
        <article className="feature-card"><div className="feature-icon"><Users size={20} /></div><span className="feature-kicker">02 / CONFRONTO</span><h3>Chame alguém<br />para a disputa.</h3><p>Partidas entre amigos. Habilidade contra habilidade, sem atalhos.</p><button className="card-action" onClick={() => setActive('Modos de jogo')}>Ver modos <ArrowUpRight size={15} /></button><div className="mini-lines" /></article>
        <article className="feature-card" id="ranking"><div className="feature-icon"><Trophy size={20} /></div><span className="feature-kicker">03 / PROGRESSO</span><h3>Seu próximo<br />recorde começa.</h3><p>Acompanhe sua evolução e encontre novos objetivos a cada sessão.</p><button className="card-action" onClick={() => setActive('Ranking')}>Ver ranking <ArrowUpRight size={15} /></button><div className="bars"><i /><i /><i /><i /><i /><i /></div></article>
      </section>
      <section className="closing"><div className="closing-mark"><Shield size={18} /></div><div><span>SEU CAMPO. SUAS REGRAS.</span><h2>Pronto para entrar?</h2></div><button className="primary-button" onClick={() => jumpTo('Treinamento')}>Entrar na arena <ArrowUpRight size={16} /></button></section>
      <footer><a className="brand footer-brand" href="#inicio"><Mark /><span>ZONE<span className="brand-light">ARENA</span></span></a><span>Jogo limpo. Mira firme. Zona conquistada.</span><span className="footer-right"><Activity size={14} /> Sistema ativo</span></footer>
    </main>
  );
}
