import React from 'react';
import portraitTechnologies from './assets/portfolio/retrato-tecnologias.png';
import notebookPortrait from './assets/portfolio/retrato-notebook-recorte.png';
import conversationalAi from './assets/portfolio/lia-ia-conversacional.png';
import computerPortrait from './assets/portfolio/odorlan-no-computador.jpg';

export function Backdrop() {
  return (
    <>
      <svg className="portrait-defs" aria-hidden="true" focusable="false" width="0" height="0"><defs>
      <image id="portrait-source" href={portraitTechnologies} width="1254" height="1254"/>
      <clipPath id="portrait-python"><path d="M213 336 242 209Q250 180 281 170Q288 167 304 171L419 203Q440 208 435 231L407 370Q404 382 392 389Q379 400 361 395L243 369Q216 365 213 336Z"/></clipPath>
      <clipPath id="portrait-yolo"><path d="M516 146Q511 134 522 126L541 114 645 105Q657 102 665 119L713 243Q720 265 697 271L594 283Q567 287 555 261Z"/></clipPath>
      <clipPath id="portrait-deep"><path d="M970 230 990 142Q994 125 1011 117L1106 95Q1123 91 1134 109Q1141 119 1137 134L1110 242Q1106 253 1090 257L1001 272Q980 243 970 230Z"/></clipPath>
      <clipPath id="portrait-figma"><path d="M998 628 1025 490Q1030 472 1048 463L1165 437Q1178 433 1190 443L1204 459Q1212 466 1210 482L1187 616Q1183 632 1168 642L1043 665Q1030 668 1015 655Q999 647 998 628Z"/></clipPath>
      <clipPath id="portrait-html"><path d="M75 995 98 895Q105 867 125 858Q133 855 149 860L234 891Q255 899 253 919L237 1035Q235 1047 218 1058Q208 1064 190 1058L95 1029Q75 1022 75 995Z"/></clipPath>
      <clipPath id="portrait-css"><path d="M521 1100 563 989Q572 969 594 960L708 977Q735 983 737 1007L710 1134Q706 1153 686 1165Q677 1171 659 1165L545 1138Q522 1130 521 1100Z"/></clipPath>
      <clipPath id="portrait-js"><path d="M1003 960 1036 855Q1043 838 1064 831L1167 848Q1184 852 1190 873L1161 988Q1155 1005 1137 1015Q1128 1020 1111 1015L1020 993Q1000 990 1003 960Z"/></clipPath>
      </defs></svg>
      <canvas className="dust" aria-hidden="true"></canvas><div className="code-backdrop" aria-hidden="true"></div><div className="scene-light" aria-hidden="true"></div><div className="project-floor" aria-hidden="true"></div><div className="travel-icons" aria-hidden="true"></div>
    </>
  );
}

export function Opening() {
  return (
    <>
      <div className="hero-scene"><div className="opening-stage"><section className="hero" aria-labelledby="nome"><header><a className="brand" href="#inicio" aria-label="Odorlan Yves, início"><strong>OY.</strong></a></header><div className="portrait-composition">
      <figure className="portrait-stage"><img src={notebookPortrait} width="1024" height="1536" alt="Odorlan Yves trabalhando no notebook" /></figure>
      <h1 id="nome" aria-label="Odorlan Yves"><span className="name-tiles" aria-hidden="true"><span className="name-word"><span className="name-tile">O</span><span className="name-tile">d</span><span className="name-tile">o</span><span className="name-tile">r</span><span className="name-tile">l</span><span className="name-tile">a</span><span className="name-tile">n</span></span><span className="name-word"><span className="name-tile">Y</span><span className="name-tile">v</span><span className="name-tile">e</span><span className="name-tile">s</span></span></span></h1>
      <div className="orbit-icons" aria-hidden="true">
      
      <span className="orbit-badge"><svg viewBox="205 164 238 238"><use href="#portrait-source" clipPath="url(#portrait-python)"/></svg></span>
      <span className="orbit-badge"><svg viewBox="510 99 211 191"><use href="#portrait-source" clipPath="url(#portrait-yolo)"/></svg></span>
      <span className="orbit-badge"><svg viewBox="962 89 184 188"><use href="#portrait-source" clipPath="url(#portrait-deep)"/></svg></span>
      <span className="orbit-badge"><svg viewBox="992 430 224 242"><use href="#portrait-source" clipPath="url(#portrait-figma)"/></svg></span>
      <span className="orbit-badge"><svg viewBox="70 850 188 217"><use href="#portrait-source" clipPath="url(#portrait-html)"/></svg></span>
      <span className="orbit-badge"><svg viewBox="515 953 228 222"><use href="#portrait-source" clipPath="url(#portrait-css)"/></svg></span>
      <span className="orbit-badge"><svg viewBox="996 824 202 201"><use href="#portrait-source" clipPath="url(#portrait-js)"/></svg></span>
      <span className="orbit-badge"><span className="orbit-emblem orbit-claude" title="Claude"><svg viewBox="0 0 64 64"><path d="M31 32 8 34m23-2L12 20m19 12L21 9m10 23L32 7m-1 25L44 11M31 32l22-13M31 32l25-2m-25 2 21 10M31 32l15 20M31 32l3 25m-3-25L22 54m9-22L9 46"/></svg></span></span>
      <span className="orbit-badge"><span className="orbit-emblem orbit-codex" title="Codex"><svg viewBox="0 0 64 64"><defs><linearGradient id="codex-blue" x1="0" x2="0" y1="0" y2="1"><stop stopColor="#a89af5"/><stop offset=".49" stopColor="#7491f1"/><stop offset="1" stopColor="#4035e7"/></linearGradient></defs><path fill="url(#codex-blue)" d="M33 3c6 0 11 3 14 7 9-1 15 6 14 14 5 6 4 15-2 20-2 8-9 13-16 12-5 7-15 8-21 1-9 2-17-5-17-14C-1 36 1 26 7 22 7 14 14 9 21 9c3-4 7-6 12-6Z"/><path className="codex-prompt" d="m19 25 5 8-5 8m15 0h11"/></svg></span></span>
      <span className="orbit-badge"><span className="orbit-emblem orbit-vscode" title="VS Code">
        <svg viewBox="0 0 64 64">
          <path fill="#0077bd" d="M5 20l7-5 37 29v12L5 25z"/>
          <path fill="#179bea" d="M5 44l7 5 37-29V8L5 39z"/>
          <path fill="#63ccff" d="M49 8l11 6v36l-11 6z"/>
        </svg>
      </span></span>
      <span className="orbit-badge"><span className="orbit-emblem orbit-oxygen" title="Oxygeni HUB"><svg viewBox="0 0 64 64"><defs><linearGradient id="oxygen-shine" x2=".85" y2="1"><stop stopColor="#e5c8ff"/><stop offset=".52" stopColor="#a762ed"/><stop offset="1" stopColor="#4c168c"/></linearGradient></defs><path fill="url(#oxygen-shine)" stroke="#e8bcff" strokeOpacity=".55" strokeWidth="1.1" d="M27 6 5 27a8 8 0 0 0 0 11l19 19a6 6 0 0 0 4 2h12L20 38a5 5 0 0 1 0-7l8-8zm11-4h7a3 3 0 0 1 3 3v12l12 12a7 7 0 0 1 0 10L44 55l-8-8 12-12a4 4 0 0 0 0-5L37 19V3a1 1 0 0 1 1-1ZM33 24l9 9-9 9-9-9z"/></svg></span></span>
      </div></div><p className="kicker">Engenharia de Software <span>e ADS</span></p></section>
      </div></div>
    </>
  );
}

export function Expertise() {
  return (
    <>
      <section className="section expertise" aria-labelledby="titulo-areas">
        <h2 id="titulo-areas" data-reveal="">Áreas de atuação</h2>
        <div className="expertise-track">
          <div className="expertise-stage">
        <article className="expertise-scene">
          <div className="expertise-card">
            <div className="expertise-mark"><span className="area-icon" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6-10-6-10-6Z"/><circle cx="12" cy="12" r="2.5"/></svg></span></div>
            <div className="expertise-copy"><h3>Visão computacional</h3><p>Trabalho com análise de imagens e detecção de objetos usando Python, OpenCV, YOLOv8 e deep learning.</p><ul className="expertise-tags" aria-label="Tecnologias e práticas"><li>Python</li><li>OpenCV</li><li>YOLOv8</li><li>Deep learning</li></ul></div>
          </div>
        </article>
        <article className="expertise-scene">
          <div className="expertise-card">
            <div className="expertise-mark"><span className="area-icon" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="m8 7-5 5 5 5m8-10 5 5-5 5m-3-12-2 14"/></svg></span></div>
            <div className="expertise-copy"><h3>Front-end e UX/UI</h3><p>Desenvolvo interfaces web com HTML, CSS e JavaScript. Na Hubia, atuo no front-end da interface touch que os visitantes usarão para conversar com a IA.</p><ul className="expertise-tags" aria-label="Tecnologias e práticas"><li>HTML</li><li>CSS</li><li>JavaScript</li><li>UX/UI</li></ul></div>
          </div>
        </article>
        <article className="expertise-scene">
          <div className="expertise-card">
            <div className="expertise-mark"><span className="area-icon" aria-hidden="true"><svg viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 9h18M9 9v11"/></svg></span></div>
            <div className="expertise-copy"><h3>Design de interfaces</h3><p>Uso o Figma para desenhar interfaces, organizar informações e explorar fluxos de interação por meio de protótipos.</p><ul className="expertise-tags" aria-label="Tecnologias e práticas"><li>Figma</li><li>Prototipagem</li><li>Fluxos de interação</li></ul></div>
          </div>
        </article>
          </div>
        </div>
      </section>
    </>
  );
}

export function Projects() {
  return (
    <>
      <section className="section" id="projetos" aria-labelledby="titulo-projetos">
      
        <h2 id="titulo-projetos">Projetos selecionados</h2>
        <div className="project-stories">
          <article className="project-story">
            <div className="project-panel">
              <span className="project-art" aria-hidden="true">TechX</span>
              <div className="project-summary">
                <h3>TechX · Universidade Ceuma</h3>
                <p>O TechX reúne atividades de desenvolvimento de projetos em equipe na Universidade Ceuma, em parceria com o Oxygeni HUB.</p>
                <button type="button" className="project-control project-story-open" aria-haspopup="dialog" aria-controls="techx-details">Ver projeto <span aria-hidden="true">↗</span></button>
              </div>
            </div>
          </article>
          <article className="project-story">
            <div className="project-panel">
              <span className="project-art"><img src={conversationalAi} width="488" height="488" loading="lazy" alt="" /></span>
              <div className="project-summary">
                <h3>Hubia · IA conversacional</h3>
                <p>A Hubia é uma IA conversacional desenvolvida pela Liga Acadêmica de Inteligência Artificial (LIA) para o Oxygeni HUB. A proposta é que visitantes usem uma tela sensível ao toque para conversar com a IA, tirar dúvidas e conhecer o hub.</p>
                <button type="button" className="project-control project-story-open" aria-haspopup="dialog" aria-controls="ruby-details">Ver projeto <span aria-hidden="true">↗</span></button>
              </div>
            </div>
          </article>
          <article className="project-story">
            <div className="project-panel">
              <span className="project-art" style={{"--art":"#27577e"}} aria-hidden="true">YOLO</span>
              <div className="project-summary">
                <h3>Visão computacional · Exemplo</h3>
                <p>Estudo de como detectar objetos em imagens com Python e YOLO. A proposta é comparar o desempenho em cenas com iluminação e enquadramentos diferentes.</p>
                <button type="button" className="project-control project-story-open" aria-haspopup="dialog" aria-controls="vision-details">Ver projeto <span aria-hidden="true">↗</span></button>
              </div>
            </div>
          </article>
          <article className="project-story">
            <div className="project-panel">
              <span className="project-art" style={{"--art":"#286450"}} aria-hidden="true">Dados</span>
              <div className="project-summary">
                <h3>Painel de indicadores · Exemplo</h3>
                <p>Conceito de um painel para acompanhar indicadores de uma equipe, com filtros por período e gráficos para comparar resultados.</p>
                <button type="button" className="project-control project-story-open" aria-haspopup="dialog" aria-controls="dashboard-details">Ver projeto <span aria-hidden="true">↗</span></button>
              </div>
            </div>
          </article>
          <article className="project-story">
            <div className="project-panel">
              <span className="project-art" style={{"--art":"#894165"}} aria-hidden="true">UI</span>
              <div className="project-summary">
                <h3>Biblioteca de interface · Exemplo</h3>
                <p>Conceito de uma biblioteca de componentes com botões, campos e cartões, incluindo variações para estados de foco, erro e carregamento.</p>
                <button type="button" className="project-control project-story-open" aria-haspopup="dialog" aria-controls="design-details">Ver projeto <span aria-hidden="true">↗</span></button>
              </div>
            </div>
          </article>
        </div>
        <dialog className="project-dialog" id="techx-details" aria-labelledby="techx-title">
          <form method="dialog"><button className="project-control" autoFocus>Fechar</button></form>
          <h3 id="techx-title">TechX · Universidade Ceuma</h3>
          <p>O TechX reúne atividades de desenvolvimento de projetos em equipe na Universidade Ceuma, em parceria com o Oxygeni HUB.</p>
          <p><a href="https://www.linkedin.com/feed/update/urn:li:activity:7531367634601181184/">Ver publicação sobre o TechX no LinkedIn</a></p>
        </dialog>
        <dialog className="project-dialog" id="ruby-details" aria-labelledby="ruby-title">
          <form method="dialog"><button className="project-control" autoFocus>Fechar</button></form>
          <h3 id="ruby-title">Hubia · IA conversacional</h3>
          <p>A Hubia é uma IA conversacional desenvolvida pela Liga Acadêmica de Inteligência Artificial (LIA) para o Oxygeni HUB. A proposta é que visitantes usem uma tela sensível ao toque para conversar com a IA, tirar dúvidas e conhecer o hub.</p>
          <p>Minha contribuição é no desenvolvimento front-end da interface que os visitantes usarão para interagir com a Hubia.</p>
          <img src={conversationalAi} width="488" height="488" loading="lazy" alt="Interface roxa da IA conversacional Hubia" />
        </dialog>
        <dialog className="project-dialog" id="vision-details" aria-labelledby="vision-title">
          <form method="dialog"><button className="project-control" autoFocus>Fechar</button></form>
          <h3 id="vision-title">Visão computacional · Exemplo</h3>
          <p>Estudo de como detectar objetos em imagens com Python e YOLO. A proposta é comparar o desempenho em cenas com iluminação e enquadramentos diferentes.</p>
        </dialog>
        <dialog className="project-dialog" id="dashboard-details" aria-labelledby="dashboard-title">
          <form method="dialog"><button className="project-control" autoFocus>Fechar</button></form>
          <h3 id="dashboard-title">Painel de indicadores · Exemplo</h3>
          <p>Conceito de um painel para acompanhar indicadores de uma equipe, com filtros por período e gráficos para comparar resultados.</p>
        </dialog>
        <dialog className="project-dialog" id="design-details" aria-labelledby="design-title">
          <form method="dialog"><button className="project-control" autoFocus>Fechar</button></form>
          <h3 id="design-title">Biblioteca de interface · Exemplo</h3>
          <p>Conceito de uma biblioteca de componentes com botões, campos e cartões, incluindo variações para estados de foco, erro e carregamento.</p>
        </dialog>
      </section>
    </>
  );
}

export function TechnologyBand() {
  return (
    <>
      <div className="scroll-band" aria-hidden="true">
        <div className="scroll-band-row">Python · YOLOv8 · Deep learning · Figma · Python · YOLOv8 · Deep learning · Figma</div>
        <div className="scroll-band-row">HTML · CSS · JavaScript · Oxygeni HUB · HTML · CSS · JavaScript · Oxygeni HUB</div>
      </div>
    </>
  );
}

export function About() {
  return (
    <>
      <section id="sobre" className="section about-section" aria-labelledby="titulo-sobre">
        <h2 data-reveal="" id="titulo-sobre">Sobre mim</h2>
        <div className="about-layout">
          <div className="about-copy" data-reveal="">
            <p className="scroll-statement">Sou estudante de Engenharia de Software e Análise e Desenvolvimento de Sistemas (ADS) na Universidade Ceuma.</p>
            <p>No Oxygeni HUB, desenvolvo projetos reais em equipe e aplico o que aprendo para resolver problemas na prática.</p>
          </div>
          <figure className="about-photo" data-reveal="">
              <img src={computerPortrait} width="6000" height="4000" loading="lazy" decoding="async" alt="Odorlan Yves trabalhando em frente a um computador amarelo" />
          </figure>
          </div>
        <div className="about-tools" data-reveal="">
            <h3>Tecnologias que uso</h3>
      <ul className="skills" aria-label="Tecnologias do perfil">
      <li><span className="tech-icon tech-python" aria-hidden="true">Py</span>Python</li>
      <li><span className="tech-icon tech-yolo" aria-hidden="true">Y8</span>YOLOv8</li>
      <li><span className="tech-icon tech-dl" aria-hidden="true">DL</span>Deep learning</li>
      <li><span className="tech-icon tech-figma" aria-hidden="true"><span className="figma-mark"><i></i><i></i><i></i><i></i><i></i></span></span>Figma</li>
      <li><span className="tech-icon tech-html" aria-hidden="true">5</span>HTML</li>
      <li><span className="tech-icon tech-css" aria-hidden="true">#</span>CSS</li>
      <li><span className="tech-icon tech-js" aria-hidden="true">JS</span>JavaScript</li>
      <li><span className="tech-icon orbit-claude" aria-hidden="true">✳</span>Claude</li>
      <li><span className="tech-icon orbit-codex" aria-hidden="true">›_</span>Codex</li>
      <li><span className="tech-icon orbit-vscode" aria-hidden="true">VS</span>VS Code</li>
      <li><span className="tech-icon tech-ux" aria-hidden="true">UX</span>UX</li>
      <li><span className="tech-icon tech-ui" aria-hidden="true">UI</span>UI</li>
      </ul>
          </div>
      </section>
    </>
  );
}

export function Information() {
  return (
    <>
      <section id="informacoes" className="section" aria-labelledby="titulo-informacoes">
        <h2 id="titulo-informacoes" data-reveal="">Informações</h2>
        <dl className="profile-info">
          <div className="profile-education" data-reveal="">
            <dt>Formação acadêmica</dt>
            <dd>
              <strong>Universidade Ceuma</strong>
              <ul>
                <li>Engenharia de Software</li>
                <li>Análise e Desenvolvimento de Sistemas (ADS)</li>
              </ul>
            </dd>
          </div>
          <div data-reveal="">
            <dt>Liga Acadêmica de Inteligência Artificial</dt>
            <dd>Faço parte da LIA, a Liga Acadêmica de Inteligência Artificial.</dd>
          </div>
          <div data-reveal="">
            <dt>Projetos em equipe</dt>
            <dd><strong>Oxygeni HUB</strong>Participo dos desafios propostos aos alunos e aplico o que aprendo no desenvolvimento de projetos práticos.</dd>
          </div>
        </dl>
      </section>
    </>
  );
}

export function Contact() {
  return (
    <>
      <section id="contato" className="section" aria-label="Contato">
        <div className="contact-marquee">
          <div className="contact-track">
            <div className="contact-group">
              <a className="contact-icon" href="https://www.linkedin.com/in/odorlan-yves-lago-ba746a360/"><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill="currentColor" d="M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.13 1.45-2.13 2.94v5.67H9.35V9h3.42v1.56h.05a3.75 3.75 0 0 1 3.37-1.85c3.61 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12ZM7.12 20.45H3.56V9h3.56v11.45ZM22.23 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.46c.98 0 1.77-.77 1.77-1.73V1.73C24 .77 23.21 0 22.23 0Z"/></svg><span>LinkedIn</span></a>
              <a className="contact-icon" href="https://github.com/odorlan-yves"><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill="currentColor" d="M12 .75a11.25 11.25 0 0 0-3.56 21.92c.56.1.77-.24.77-.54v-2.1c-3.13.68-3.79-1.33-3.79-1.33-.51-1.3-1.25-1.65-1.25-1.65-1.02-.7.08-.69.08-.69 1.13.08 1.72 1.16 1.72 1.16 1 1.72 2.63 1.22 3.27.93.1-.73.39-1.22.71-1.5-2.5-.28-5.13-1.25-5.13-5.56 0-1.23.44-2.23 1.16-3.02-.12-.28-.5-1.43.11-2.97 0 0 .95-.3 3.09 1.15a10.76 10.76 0 0 1 5.62 0c2.15-1.45 3.09-1.15 3.09-1.15.61 1.54.23 2.69.11 2.97.72.79 1.16 1.79 1.16 3.02 0 4.32-2.63 5.27-5.14 5.55.4.35.76 1.03.76 2.08v3.11c0 .3.2.65.77.54A11.25 11.25 0 0 0 12 .75Z"/></svg><span>GitHub</span></a>
              <a className="contact-icon" tabIndex="-1" aria-hidden="true" href="https://www.linkedin.com/in/odorlan-yves-lago-ba746a360/"><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill="currentColor" d="M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.13 1.45-2.13 2.94v5.67H9.35V9h3.42v1.56h.05a3.75 3.75 0 0 1 3.37-1.85c3.61 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12ZM7.12 20.45H3.56V9h3.56v11.45ZM22.23 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.46c.98 0 1.77-.77 1.77-1.73V1.73C24 .77 23.21 0 22.23 0Z"/></svg><span>LinkedIn</span></a>
              <a className="contact-icon" tabIndex="-1" aria-hidden="true" href="https://github.com/odorlan-yves"><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill="currentColor" d="M12 .75a11.25 11.25 0 0 0-3.56 21.92c.56.1.77-.24.77-.54v-2.1c-3.13.68-3.79-1.33-3.79-1.33-.51-1.3-1.25-1.65-1.25-1.65-1.02-.7.08-.69.08-.69 1.13.08 1.72 1.16 1.72 1.16 1 1.72 2.63 1.22 3.27.93.1-.73.39-1.22.71-1.5-2.5-.28-5.13-1.25-5.13-5.56 0-1.23.44-2.23 1.16-3.02-.12-.28-.5-1.43.11-2.97 0 0 .95-.3 3.09 1.15a10.76 10.76 0 0 1 5.62 0c2.15-1.45 3.09-1.15 3.09-1.15.61 1.54.23 2.69.11 2.97.72.79 1.16 1.79 1.16 3.02 0 4.32-2.63 5.27-5.14 5.55.4.35.76 1.03.76 2.08v3.11c0 .3.2.65.77.54A11.25 11.25 0 0 0 12 .75Z"/></svg><span>GitHub</span></a>
              <a className="contact-icon" tabIndex="-1" aria-hidden="true" href="https://www.linkedin.com/in/odorlan-yves-lago-ba746a360/"><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill="currentColor" d="M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.13 1.45-2.13 2.94v5.67H9.35V9h3.42v1.56h.05a3.75 3.75 0 0 1 3.37-1.85c3.61 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12ZM7.12 20.45H3.56V9h3.56v11.45ZM22.23 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.46c.98 0 1.77-.77 1.77-1.73V1.73C24 .77 23.21 0 22.23 0Z"/></svg><span>LinkedIn</span></a>
              <a className="contact-icon" tabIndex="-1" aria-hidden="true" href="https://github.com/odorlan-yves"><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill="currentColor" d="M12 .75a11.25 11.25 0 0 0-3.56 21.92c.56.1.77-.24.77-.54v-2.1c-3.13.68-3.79-1.33-3.79-1.33-.51-1.3-1.25-1.65-1.25-1.65-1.02-.7.08-.69.08-.69 1.13.08 1.72 1.16 1.72 1.16 1 1.72 2.63 1.22 3.27.93.1-.73.39-1.22.71-1.5-2.5-.28-5.13-1.25-5.13-5.56 0-1.23.44-2.23 1.16-3.02-.12-.28-.5-1.43.11-2.97 0 0 .95-.3 3.09 1.15a10.76 10.76 0 0 1 5.62 0c2.15-1.45 3.09-1.15 3.09-1.15.61 1.54.23 2.69.11 2.97.72.79 1.16 1.79 1.16 3.02 0 4.32-2.63 5.27-5.14 5.55.4.35.76 1.03.76 2.08v3.11c0 .3.2.65.77.54A11.25 11.25 0 0 0 12 .75Z"/></svg><span>GitHub</span></a>
            </div>
            <div className="contact-group" aria-hidden="true">
              <a className="contact-icon" tabIndex="-1" aria-hidden="true" href="https://www.linkedin.com/in/odorlan-yves-lago-ba746a360/"><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill="currentColor" d="M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.13 1.45-2.13 2.94v5.67H9.35V9h3.42v1.56h.05a3.75 3.75 0 0 1 3.37-1.85c3.61 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12ZM7.12 20.45H3.56V9h3.56v11.45ZM22.23 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.46c.98 0 1.77-.77 1.77-1.73V1.73C24 .77 23.21 0 22.23 0Z"/></svg><span>LinkedIn</span></a>
              <a className="contact-icon" tabIndex="-1" aria-hidden="true" href="https://github.com/odorlan-yves"><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill="currentColor" d="M12 .75a11.25 11.25 0 0 0-3.56 21.92c.56.1.77-.24.77-.54v-2.1c-3.13.68-3.79-1.33-3.79-1.33-.51-1.3-1.25-1.65-1.25-1.65-1.02-.7.08-.69.08-.69 1.13.08 1.72 1.16 1.72 1.16 1 1.72 2.63 1.22 3.27.93.1-.73.39-1.22.71-1.5-2.5-.28-5.13-1.25-5.13-5.56 0-1.23.44-2.23 1.16-3.02-.12-.28-.5-1.43.11-2.97 0 0 .95-.3 3.09 1.15a10.76 10.76 0 0 1 5.62 0c2.15-1.45 3.09-1.15 3.09-1.15.61 1.54.23 2.69.11 2.97.72.79 1.16 1.79 1.16 3.02 0 4.32-2.63 5.27-5.14 5.55.4.35.76 1.03.76 2.08v3.11c0 .3.2.65.77.54A11.25 11.25 0 0 0 12 .75Z"/></svg><span>GitHub</span></a>
              <a className="contact-icon" tabIndex="-1" aria-hidden="true" href="https://www.linkedin.com/in/odorlan-yves-lago-ba746a360/"><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill="currentColor" d="M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.13 1.45-2.13 2.94v5.67H9.35V9h3.42v1.56h.05a3.75 3.75 0 0 1 3.37-1.85c3.61 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12ZM7.12 20.45H3.56V9h3.56v11.45ZM22.23 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.46c.98 0 1.77-.77 1.77-1.73V1.73C24 .77 23.21 0 22.23 0Z"/></svg><span>LinkedIn</span></a>
              <a className="contact-icon" tabIndex="-1" aria-hidden="true" href="https://github.com/odorlan-yves"><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill="currentColor" d="M12 .75a11.25 11.25 0 0 0-3.56 21.92c.56.1.77-.24.77-.54v-2.1c-3.13.68-3.79-1.33-3.79-1.33-.51-1.3-1.25-1.65-1.25-1.65-1.02-.7.08-.69.08-.69 1.13.08 1.72 1.16 1.72 1.16 1 1.72 2.63 1.22 3.27.93.1-.73.39-1.22.71-1.5-2.5-.28-5.13-1.25-5.13-5.56 0-1.23.44-2.23 1.16-3.02-.12-.28-.5-1.43.11-2.97 0 0 .95-.3 3.09 1.15a10.76 10.76 0 0 1 5.62 0c2.15-1.45 3.09-1.15 3.09-1.15.61 1.54.23 2.69.11 2.97.72.79 1.16 1.79 1.16 3.02 0 4.32-2.63 5.27-5.14 5.55.4.35.76 1.03.76 2.08v3.11c0 .3.2.65.77.54A11.25 11.25 0 0 0 12 .75Z"/></svg><span>GitHub</span></a>
              <a className="contact-icon" tabIndex="-1" aria-hidden="true" href="https://www.linkedin.com/in/odorlan-yves-lago-ba746a360/"><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill="currentColor" d="M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.13 1.45-2.13 2.94v5.67H9.35V9h3.42v1.56h.05a3.75 3.75 0 0 1 3.37-1.85c3.61 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12ZM7.12 20.45H3.56V9h3.56v11.45ZM22.23 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.46c.98 0 1.77-.77 1.77-1.73V1.73C24 .77 23.21 0 22.23 0Z"/></svg><span>LinkedIn</span></a>
              <a className="contact-icon" tabIndex="-1" aria-hidden="true" href="https://github.com/odorlan-yves"><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill="currentColor" d="M12 .75a11.25 11.25 0 0 0-3.56 21.92c.56.1.77-.24.77-.54v-2.1c-3.13.68-3.79-1.33-3.79-1.33-.51-1.3-1.25-1.65-1.25-1.65-1.02-.7.08-.69.08-.69 1.13.08 1.72 1.16 1.72 1.16 1 1.72 2.63 1.22 3.27.93.1-.73.39-1.22.71-1.5-2.5-.28-5.13-1.25-5.13-5.56 0-1.23.44-2.23 1.16-3.02-.12-.28-.5-1.43.11-2.97 0 0 .95-.3 3.09 1.15a10.76 10.76 0 0 1 5.62 0c2.15-1.45 3.09-1.15 3.09-1.15.61 1.54.23 2.69.11 2.97.72.79 1.16 1.79 1.16 3.02 0 4.32-2.63 5.27-5.14 5.55.4.35.76 1.03.76 2.08v3.11c0 .3.2.65.77.54A11.25 11.25 0 0 0 12 .75Z"/></svg><span>GitHub</span></a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export function Footer() {
  return (
    <>
      <footer><span>Odorlan Yves</span><a href="#inicio">Voltar ao início</a></footer>
    </>
  );
}
