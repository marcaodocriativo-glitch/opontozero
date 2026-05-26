// sections-mid.jsx — Solution, Benefits, Offer, Proof

// ---------- SOLUTION ----------
function Solution() {
  const ref = useStaggerReveal(".stagger");
  const portraitRef = useReveal();
  return (
    <section className="section-pad solution" id="solucao" data-screen-label="04 Solução">
      <div className="container">
        <div className="solution-grid" ref={ref}>

          <div className="solution-portrait reveal" ref={portraitRef}>
            <div className="portrait-frame">
              <img src={(window.__resources && window.__resources.marcusPortrait) || "assets/marcus-portrait.jpg"} alt="Marcus Ribeiro" />
              <div className="overlay" />
              <div className="label">
                <span>Marcus Ribeiro</span>
                <span>SP · 2026</span>
              </div>
            </div>
            <div className="portrait-stats">
              <div className="portrait-stat">
                <div className="num">07</div>
                <div className="label">Anos em cozinha profissional</div>
              </div>
              <div className="portrait-stat">
                <div className="num">72h</div>
                <div className="label">Entrega no WhatsApp</div>
              </div>
            </div>
            <blockquote className="portrait-quote">
              <span className="mark">"</span>
              Branding feito por quem <em>viveu a cozinha</em><br/>
              para quem <em>vive a cozinha.</em>
            </blockquote>
          </div>

          <div className="solution-body">
            <span className="kicker stagger reveal">Mecanismo</span>
            <h2 className="section-title stagger reveal">
              Eu fui chef por <em>7 anos.</em> Isso muda tudo.
            </h2>
            <p className="stagger reveal">
              O Ponto Zero usa um método que construí a partir da minha vivência de 7 anos
              em cozinha profissional — e que tem uma vantagem que poucos estrategistas
              conseguem entregar.
            </p>
            <p className="stagger reveal">
              Cozinha profissional, rotina de serviço, conversa de preço com cliente difícil,
              sensação de ver o trabalho subvalorizado. <strong>Tudo que você vive, eu vivi antes.</strong>
            </p>
            <div className="highlight stagger reveal">
              Eu não estou olhando de fora achando que entendo.<br/>
              Eu vivi por dentro — e sei onde o problema costuma estar antes mesmo de você descrever.
            </div>
            <p className="stagger reveal">
              Você preenche um formulário estratégico, eu analiso, e em até 72 horas você recebe
              um pacote de entregáveis que já muda como você se apresenta.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

// ---------- BENEFITS — horizontal scroll-driven carousel ----------
const BenefitIcons = {
  funnel: (
    <svg viewBox="0 0 32 32" fill="none">
      <path d="M3 5h26L19 17v10l-6-3.5V17L3 5z" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round"/>
    </svg>
  ),
  eye: (
    <svg viewBox="0 0 32 32" fill="none">
      <path d="M2.5 16C6.5 8.5 11 5.5 16 5.5s9.5 3 13.5 10.5c-4 7.5-8.5 10.5-13.5 10.5S6.5 23.5 2.5 16z" stroke="currentColor" strokeWidth="1.4"/>
      <circle cx="16" cy="16" r="4.5" stroke="currentColor" strokeWidth="1.4"/>
      <circle cx="16" cy="16" r="1.8" fill="currentColor"/>
    </svg>
  ),
  phone: (
    <svg viewBox="0 0 32 32" fill="none">
      <rect x="8" y="3" width="16" height="26" rx="3" stroke="currentColor" strokeWidth="1.4"/>
      <rect x="11" y="11" width="10" height="10" rx="2.5" stroke="currentColor" strokeWidth="1.4"/>
      <circle cx="20" cy="8" r="0.9" fill="currentColor"/>
      <circle cx="16" cy="25" r="1" fill="currentColor"/>
    </svg>
  ),
  calendar: (
    <svg viewBox="0 0 32 32" fill="none">
      <rect x="4" y="6" width="24" height="22" rx="2.5" stroke="currentColor" strokeWidth="1.4"/>
      <line x1="4" y1="12" x2="28" y2="12" stroke="currentColor" strokeWidth="1.4"/>
      <line x1="10" y1="3" x2="10" y2="9" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/>
      <line x1="22" y1="3" x2="22" y2="9" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/>
      <path d="M11 19l3.5 3.5L21 16" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  ),
  pen: (
    <svg viewBox="0 0 32 32" fill="none">
      <path d="M22 4l6 6L11 27l-7 2 2-7L22 4z" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round"/>
      <path d="M19 7l6 6" stroke="currentColor" strokeWidth="1.4"/>
    </svg>
  ),
  compass: (
    <svg viewBox="0 0 32 32" fill="none">
      <circle cx="16" cy="16" r="12" stroke="currentColor" strokeWidth="1.4"/>
      <path d="M20 12l-3 8-5 4 4-5 3-8 1 1z" fill="currentColor"/>
      <circle cx="16" cy="16" r="1.6" fill="currentColor"/>
    </svg>
  ),
};

const benefitsWithIcons = [
  { icon: BenefitIcons.funnel, title: "Por que o cliente certo não está chegando", text: "E onde exatamente está o ruído no seu perfil." },
  { icon: BenefitIcons.eye, title: "O que o mercado pensa sobre você", text: "Antes mesmo da conversa de preço começar." },
  { icon: BenefitIcons.phone, title: "O que mudar no Instagram", text: "Pra parar de atrair curioso e começar a atrair comprador." },
  { icon: BenefitIcons.calendar, title: "O que fazer essa semana", text: "E o que exige reconstrução mais profunda." },
  { icon: BenefitIcons.pen, title: "Sua bio reescrita por mim", text: "Linha por linha justificada. Pronta pra aplicar no mesmo dia." },
  { icon: BenefitIcons.compass, title: "Por onde começar depois", text: "Se decidir levar o projeto mais fundo." },
];

function Benefits() {
  const wrapperRef = useRef(null);
  const trackRef = useRef(null);
  const progressRef = useRef(null);
  const headRef = useStaggerReveal(".stagger");

  useEffect(() => {
    const update = () => {
      const wrapper = wrapperRef.current;
      const track = trackRef.current;
      if (!wrapper || !track) return;
      const rect = wrapper.getBoundingClientRect();
      const scrollable = wrapper.offsetHeight - window.innerHeight;
      if (scrollable <= 0) return;
      const progress = Math.max(0, Math.min(1, -rect.top / scrollable));
      const padX = parseInt(getComputedStyle(document.documentElement).getPropertyValue("--pad-x")) || 64;
      const maxX = Math.max(0, track.scrollWidth - window.innerWidth + padX * 2);
      track.style.transform = `translate3d(${(-progress * maxX).toFixed(2)}px, 0, 0)`;
      if (progressRef.current) progressRef.current.style.transform = `scaleX(${progress})`;
    };
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    update();
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    <section ref={wrapperRef} className="benefits-carousel theme-light" data-screen-label="05 Benefícios">
      <div className="benefits-stage">
        <div className="container benefits-stage-header" ref={headRef}>
          <span className="kicker stagger reveal">O que você leva</span>
          <h2 className="section-title stagger reveal">
            Você termina o<br/>Ponto Zero <em>sabendo.</em>
          </h2>
          <p className="section-lede stagger reveal">
            Seis respostas concretas — não teoria, não "vai depender", não "talvez".
            Tudo aplicável no mesmo dia que você receber.
          </p>
        </div>

        <div className="benefits-track-wrap">
          <div className="benefits-track" ref={trackRef}>
            {benefitsWithIcons.map((b, i) => (
              <article className="benefit-slide" key={i}>
                <div className="benefit-slide-top">
                  <div className="benefit-slide-icon">{b.icon}</div>
                  <span className="benefit-slide-ix">{String(i+1).padStart(2,"0")} / 06</span>
                </div>
                <h3 className="benefit-slide-title">{b.title}</h3>
                <p className="benefit-slide-text">{b.text}</p>
              </article>
            ))}

            <article className="benefit-slide benefit-slide-cta">
              <div className="benefit-slide-top">
                <div className="cta-icon">
                  <svg viewBox="0 0 24 24" fill="none" width="22" height="22">
                    <path d="M5 12h14M13 5l7 7-7 7" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
                <span className="benefit-slide-ix" style={{color: "rgba(241,241,241,0.5)"}}>FIM / 06</span>
              </div>
              <h3>
                Pronto pra parar de <em>depender de indicação?</em>
              </h3>
              <a href="#oferta" data-checkout className="btn btn-primary">
                Quero meu diagnóstico <Arrow />
              </a>
            </article>
          </div>
        </div>

        <div className="container benefits-stage-foot">
          <div className="benefits-progress">
            <div className="benefits-progress-bar" ref={progressRef} />
          </div>
          <span className="benefits-foot-label">Role para avançar</span>
        </div>
      </div>
    </section>
  );
}

// ---------- OFFER ----------
const offerItems = [
  { ix: "01", title: "Diagnóstico completo em PDF", desc: "O que o mercado provavelmente enxerga sobre você hoje, e o que está causando isso.", value: "R$ 997,00" },
  { ix: "02", title: "Plano de ação dos próximos 30 dias", desc: "Prioridades, ordem de execução, o que não fazer agora.", value: "R$ 597,00" },
  { ix: "03", title: "Análise detalhada do perfil no Instagram", desc: "Cada ponto avaliado com o porquê de cada ajuste.", value: "R$ 350,00" },
  { ix: "04", title: "Sua bio reescrita por mim", desc: "Linha por linha justificada — pronta pra aplicar no mesmo dia.", value: "R$ 350,00" },
  { ix: "05", title: "Entrega direta no WhatsApp", desc: "Sem plataforma complicada. Sem login.", value: "Incluso" },
  { ix: "06", title: "Sessão de dúvidas pós-entrega", desc: "Reunião de 30-40 min + acompanhamento de 30 dias para aplicações.", value: "R$ 997,00" },
];

function Offer() {
  const headRef = useStaggerReveal(".stagger");
  const listRef = useStaggerReveal(".stagger-item");
  const cardRef = useReveal();

  // Counter for price
  const [trigger, setTrigger] = useState(false);
  const trigRef = useRef(null);
  useEffect(() => {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) { setTrigger(true); io.disconnect(); } });
    }, { threshold: 0.3 });
    if (trigRef.current) io.observe(trigRef.current);
    return () => io.disconnect();
  }, []);
  const price = useCounter(497, 1800, trigger);

  return (
    <section className="section-pad offer" id="oferta" data-screen-label="06 Oferta">
      <div className="container">
        <div className="benefits-header" ref={headRef}>
          <span className="kicker stagger reveal">A oferta</span>
          <h2 className="section-title stagger reveal">
            Ponto Zero.<br/><em>Onde o rebranding</em> começa.
          </h2>
          <p className="section-lede stagger reveal">
            Seis entregáveis, feitos por mim, sobre o seu caso específico.
            Tudo aplicável no dia que você receber.
          </p>
        </div>

        <div className="offer-grid">
          <div>
            <div className="offer-list" ref={listRef}>
              {offerItems.map((o) => (
                <div className="offer-line stagger-item reveal" key={o.ix}>
                  <span className="ix">{o.ix}</span>
                  <div>
                    <div className="title">{o.title}</div>
                    <div className="desc">{o.desc}</div>
                  </div>
                  <span className="value">{o.value}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="price-card reveal" ref={(el) => { cardRef.current = el; trigRef.current = el; }}>
            <span className="kicker">Acesso Ponto Zero</span>
            <h3>Ponto Zero</h3>
            <div className="tagline">Onde o rebranding começa.</div>

            <div className="price-stack">
              <span>Stack total</span>
              <span className="val">R$ 3.291,00</span>
            </div>

            <div className="price-main">
              <span className="curr">R$</span>
              <span className="num">{price}</span>
            </div>
            <div className="price-installments">
              ou em até <strong style={{color: "var(--text-primary)"}}>12× de R$ 50,50</strong> no cartão
            </div>

            <div className="price-badges">
              <span className="price-badge">7 dias garantia</span>
              <span className="price-badge">72h entrega</span>
              <span className="price-badge">12× sem juros*</span>
            </div>

            <a href="#" data-checkout className="btn btn-primary btn-large price-cta">
              Quero meu diagnóstico <Arrow />
            </a>

            <p className="price-micro">
              "Um cliente fechado no preço certo — paga esse investimento várias vezes."
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

// ---------- PROOF ----------
function Proof() {
  const ref = useStaggerReveal(".stagger");
  return (
    <section className="section-pad" id="prova" data-screen-label="07 Prova">
      <div className="container">
        <div className="proof-grid" ref={ref}>
          <div className="proof-bio">
            <span className="kicker stagger reveal">Quem te recebe</span>
            <h2 className="section-title stagger reveal">
              Marcus<br/>Ribeiro.
            </h2>
            <div className="stat stagger reveal">
              <span className="num">07</span>
              <span className="label">anos como chef profissional antes da estratégia</span>
            </div>
            <p className="stagger reveal">
              Foram 7 anos cozinhando profissionalmente antes de migrar para a estratégia.
              Isso muda a forma como eu leio o seu caso, porque meu olhar parte da vivência
              real da cozinha.
            </p>
            <p className="stagger reveal">
              Não olho de fora tentando entender. <strong>Eu vivi por dentro</strong> — e sei onde
              o problema costuma estar antes mesmo de você descrever.
            </p>
          </div>

          <div className="testimonial-card stagger reveal">
            <div className="quote-mark">"</div>
            <div className="testimonial-name">Nícollas Evangelista · Personal Chef</div>
            <div className="testimonial-fragments">
              <span className="frag">foda!!!!</span>
              <span className="frag">MANO</span>
              <span className="frag">surreal em que isso…</span>
              <span className="frag">impecável</span>
              <span className="frag muted">"conseguiu colocar tudo aqui… dentro de um documento"</span>
              <span className="frag muted">"você me surpreendeu.. simplesmente…."</span>
            </div>
            <div className="testimonial-pull">
              "Cara, assim, sua estratégia de marca completa precisa no mínimo ser 10K,
              você entrega muito, é surreal."
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ---------- NICOLLAS GALLERY (scroll-driven horizontal) ----------
const R = (typeof window !== "undefined" && window.__resources) || {};
const nicollasImages = [
  { src: R.nicollas07 || "assets/nicollas-07.jpg", label: "Lifestyle · mesa montada", w: 480, h: 810 },
  { src: R.nicollas10 || "assets/nicollas-10.jpg", label: "Cardápio · sistema visual", w: 480, h: 810 },
  { src: R.nicollas08 || "assets/nicollas-08.jpg", label: "Lifestyle · jantar autoral", w: 480, h: 810 },
  { src: R.nicollas01 || "assets/nicollas-01.jpg", label: "Bolachas · brindes", w: 1440, h: 823 },
  { src: R.nicollas11 || "assets/nicollas-11.jpg", label: "Cardápio · acabamento", w: 480, h: 810 },
  { src: R.nicollas12 || "assets/nicollas-12.jpg", label: "Cardápio · proposta de marca", w: 480, h: 810 },
  { src: R.nicollas09 || "assets/nicollas-09.jpg", label: "Lifestyle · ambiente", w: 480, h: 810 },
  { src: R.nicollas05 || "assets/nicollas-05.jpg", label: "Cartão de visita", w: 1440, h: 823 },
  { src: R.nicollas02 || "assets/nicollas-02.jpg", label: "Dolma de chef", w: 480, h: 810 },
  { src: R.nicollas03 || "assets/nicollas-03.jpg", label: "Avental bordado", w: 480, h: 810 },
  { src: R.nicollas04 || "assets/nicollas-04.jpg", label: "Avental · aplicação", w: 480, h: 810 },
  { src: R.nicollas06 || "assets/nicollas-06.jpg", label: "Proposta comercial", w: 1440, h: 823 },
];

function NicollasGallery() {
  const wrapperRef = useRef(null);
  const trackRef = useRef(null);
  const progressRef = useRef(null);
  const headRef = useStaggerReveal(".stagger");

  useEffect(() => {
    const update = () => {
      const wrapper = wrapperRef.current;
      const track = trackRef.current;
      if (!wrapper || !track) return;
      const rect = wrapper.getBoundingClientRect();
      const scrollable = wrapper.offsetHeight - window.innerHeight;
      if (scrollable <= 0) return;
      const progress = Math.max(0, Math.min(1, -rect.top / scrollable));
      const padX = parseInt(getComputedStyle(document.documentElement).getPropertyValue("--pad-x")) || 64;
      const maxX = Math.max(0, track.scrollWidth - window.innerWidth + padX * 2);
      track.style.transform = `translate3d(${(-progress * maxX).toFixed(2)}px, 0, 0)`;
      if (progressRef.current) progressRef.current.style.transform = `scaleX(${progress})`;
    };
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    update();
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    <section ref={wrapperRef} className="nicollas-gallery" data-screen-label="07b Caso Nicollas">
      <div className="nicollas-stage">
        <div className="container nicollas-header" ref={headRef}>
          <span className="kicker stagger reveal">Caso · rebranding completo</span>
          <h3 className="stagger reveal">
            Projeto <em>Nícollas Evangelista.</em>
          </h3>
          <p className="stagger reveal">
            O autor do depoimento acima recebeu o rebranding completo da minha mão.
            Mesmo olhar estratégico que sustenta o Ponto Zero — executado a fundo.
          </p>
        </div>

        <div className="nicollas-track-wrap">
          <div className="nicollas-track" ref={trackRef}>
            {nicollasImages.map((img, i) => (
              <figure key={i} className="nicollas-slide" style={{aspectRatio: `${img.w} / ${img.h}`}}>
                <img src={img.src} alt={img.label} loading="lazy" />
                <figcaption>
                  <span className="ix">{String(i+1).padStart(2,"0")} / {String(nicollasImages.length).padStart(2,"0")}</span>
                  <span className="lbl">{img.label}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>

        <div className="container nicollas-foot">
          <div className="nicollas-progress">
            <div className="nicollas-progress-bar" ref={progressRef} />
          </div>
          <span className="nicollas-foot-label">Role para avançar</span>
        </div>
      </div>
    </section>
  );
}

Object.assign(window, { Solution, Benefits, Offer, Proof, NicollasGallery });
