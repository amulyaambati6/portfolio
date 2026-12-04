// Schematic illustrations for projects that have no public screenshots.
// They show how the system works, never real data.

function Box({ x, y, w, h, label, sub, tone = "light" }) {
  return (
    <g className={`pv-box pv-box--${tone}`}>
      <rect x={x} y={y} width={w} height={h} rx="14" />
      <text x={x + w / 2} y={y + h / 2 + (sub ? -4 : 5)} textAnchor="middle" className="pv-label">
        {label}
      </text>
      {sub && (
        <text x={x + w / 2} y={y + h / 2 + 15} textAnchor="middle" className="pv-sub">
          {sub}
        </text>
      )}
    </g>
  );
}

function Arrow({ d, delay = 0 }) {
  return <path d={d} className="pv-arrow" style={{ animationDelay: `${delay}s` }} markerEnd="url(#pv-head)" />;
}

function Defs() {
  return (
    <defs>
      <marker id="pv-head" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto">
        <path d="M0,0 L10,5 L0,10 z" className="pv-headfill" />
      </marker>
    </defs>
  );
}

function Pipeline() {
  return (
    <svg viewBox="0 0 560 340" role="img" aria-label="Schematic: applications go through BM25 keyword search and BGE-M3 semantic search, then a local LLM via Ollama, producing a ranked shortlist in a web app for reviewers.">
      <Defs />
      <Box x={20} y={140} w={110} h={60} label="Applications" />
      <Box x={180} y={70} w={150} h={60} label="BM25" sub="keyword search" />
      <Box x={180} y={210} w={150} h={60} label="BGE-M3" sub="semantic search" />
      <Box x={380} y={140} w={160} h={60} label="Local LLM" sub="via Ollama" tone="dark" />
      <Arrow d="M130,160 C155,160 155,100 178,100" delay={0.2} />
      <Arrow d="M130,180 C155,180 155,240 178,240" delay={0.35} />
      <Arrow d="M330,100 C355,100 355,160 378,160" delay={0.5} />
      <Arrow d="M330,240 C355,240 355,180 378,180" delay={0.65} />
      <g className="pv-rank" style={{ animationDelay: "1s" }}>
        {[0, 1, 2].map((i) => (
          <g key={i}>
            <rect x={400 + i * 6} y={236 + i * 22} width={120 - i * 12} height={14} rx="7" />
            <text x={394} y={247 + i * 22} textAnchor="end" className="pv-sub">
              {i + 1}
            </text>
          </g>
        ))}
        <text x={460} y={316} textAnchor="middle" className="pv-sub">
          ranked shortlist · web app
        </text>
      </g>
      <Arrow d="M460,200 L460,228" delay={0.85} />
    </svg>
  );
}

function Disagreement() {
  const humans = [0.5, 0.36, 0.08, 0.06];
  const model = [0.46, 0.38, 0.1, 0.06];
  const bars = (vals, x0, cls) =>
    vals.map((v, i) => (
      <rect
        key={i}
        x={x0 + i * 26}
        y={250 - v * 150}
        width={18}
        height={v * 150}
        rx="4"
        className={cls}
        style={{ animationDelay: `${0.6 + i * 0.08}s` }}
      />
    ));
  return (
    <svg viewBox="0 0 560 340" role="img" aria-label="Schematic: an image goes into a ResNet-18, which outputs a distribution over classes that is compared with the distribution of human labels. Illustration only, not results.">
      <Defs />
      <g className="pv-image">
        <rect x={20} y={110} width={110} height={110} rx="14" />
        <circle cx={62} cy={150} r="16" />
        <path d="M30,210 L70,170 L95,192 L112,178 L122,210 Z" />
      </g>
      <text x={75} y={244} textAnchor="middle" className="pv-sub">
        CIFAR-10H image
      </text>
      <Box x={170} y={135} w={130} h={60} label="ResNet-18" sub="+ VAE parts" tone="dark" />
      <Arrow d="M130,165 L168,165" delay={0.2} />
      <Arrow d="M300,165 C320,165 322,120 338,120" delay={0.4} />
      <Arrow d="M300,165 C320,165 322,210 338,210" delay={0.4} />
      <text x={392} y={74} textAnchor="middle" className="pv-label">
        Model
      </text>
      <text x={500} y={74} textAnchor="middle" className="pv-label">
        Humans
      </text>
      {bars(model, 345, "pv-bar pv-bar--model")}
      {bars(humans, 452, "pv-bar pv-bar--human")}
      <line x1={340} x2={550} y1={250} y2={250} className="pv-axis" />
      <text x={445} y={282} textAnchor="middle" className="pv-sub">
        losses: entropy-aware · EMD · KL
      </text>
      <text x={445} y={306} textAnchor="middle" className="pv-note">
        illustration, not results
      </text>
    </svg>
  );
}

function ProjectVisual({ kind }) {
  return (
    <div className="pv" aria-hidden={false}>
      {kind === "pipeline" ? <Pipeline /> : <Disagreement />}
    </div>
  );
}

export default ProjectVisual;
