// POC PPAR · Navegable — app (3 modos de navegación)
const { useState, useEffect } = React;

/* ---------- Bloques de contenido reutilizables ---------- */
function Blocks({ blocks }) {
  if (!blocks || !blocks.length) return null;
  const cls = 'blocks' + (blocks.length === 1 ? ' one' : '');
  return (
    <div className={cls}>
      {blocks.map((b, i) => (
        <div className="block" key={i}>
          <div className="block__head">
            {b.rank && <span className="block__rank">{b.rank}</span>}
            {b.icon && <span className="icon-circle"><Icon name={b.icon} size={20} /></span>}
            {b.tag && <span className="tag">{b.tag}</span>}
            {!b.tag && (
              <div>
                <h4>{b.title}</h4>
                {b.meta && <div className="submeta">{b.meta}</div>}
              </div>
            )}
          </div>
          {b.tag && (
            <div>
              <h4>{b.title}</h4>
              {b.meta && <div className="submeta">{b.meta}</div>}
            </div>
          )}
          <p>{b.body}</p>
        </div>
      ))}
    </div>
  );
}

function Note({ note }) {
  if (!note) return null;
  return (
    <div className={'note note--' + (note.tone || 'brand')}>
      <span className="note__ic"><Icon name={note.tone === 'danger' ? 'alert' : (note.tone === 'amber' ? 'alert' : 'check')} size={18} /></span>
      <div>
        {note.label && <span className="note__lbl">{note.label}</span>}
        <p>{note.text}</p>
      </div>
    </div>
  );
}

/* ---------- Detalle de sección (compartido por los 3 modos) ---------- */
function SectionDetail({ section, onBack }) {
  const g = GROUPS[section.group];
  return (
    <div className="wrap detail">
      {onBack && (
        <button className="back" onClick={onBack}>
          <Icon name="arrow-left" size={16} /> Volver al inicio
        </button>
      )}
      <div className="detail__kicker">
        <span className="detail__num">{section.num}</span>
        <span className="detail__group">{g.label}</span>
      </div>
      <h1>{section.title}</h1>
      <div className="detail__lead">
        {section.lead.map((p, i) => <p key={i}>{p}</p>)}
      </div>

      {section.meta && (
        <div className="meta-row">
          {section.meta.map((m, i) => (
            <div className="meta-chip" key={i}>
              <span className="k">{m.k}</span>
              <span className="v">{m.v}</span>
            </div>
          ))}
        </div>
      )}

      {section.team && (
        <div className="team">
          {section.team.map((t, i) => (
            <div className="member" key={i}>
              <span className="av">{t.initials}</span>
              <div><b>{t.name}</b><span>{t.role}</span></div>
            </div>
          ))}
        </div>
      )}

      <Blocks blocks={section.blocks} />
      <Note note={section.note} />
    </div>
  );
}

/* ---------- Modo Hub (grilla tipo portal PP) ---------- */
function Hub({ onOpen }) {
  const groups = [
    ['inicio',  SECTIONS.filter(s => s.group === 'inicio')],
    ['interno', SECTIONS.filter(s => s.group === 'interno')],
    ['externo', SECTIONS.filter(s => s.group === 'externo')],
  ];
  return (
    <div className="wrap">
      <div className="hub-hero">
        <h1>POC AI sobre PPAR</h1>
        <p>Alineamiento interno del equipo Magoya — scope, equipo, tiempos y estrategia de uso. Elegí una sección para continuar.</p>
        <div className="rule" />
      </div>
      {groups.map(([key, list]) => (
        <div key={key}>
          <div className="group-head">
            <span className="lbl">{GROUPS[key].label}</span>
            <span className="ln" />
            <span className="ct">{String(list.length).padStart(2, '0')}</span>
          </div>
          <div className={'cards' + (list.length === 3 ? ' two' : '')}>
            {list.map(s => (
              <button className="card" key={s.id} onClick={() => onOpen(s.id)}
                style={list.length === 1 ? { gridColumn: '1 / -1', minHeight: 0, flexDirection: 'row', alignItems: 'center', gap: 'var(--sp-24)' } : null}>
                {list.length === 1 ? (
                  <>
                    <span className="icon-circle" style={{ width: 64, height: 64 }}><Icon name={s.icon} size={28} /></span>
                    <div style={{ flex: 1 }}>
                      <div className="card__num" style={{ marginBottom: 6 }}>{s.num}</div>
                      <h3 style={{ marginBottom: 6 }}>{s.title}</h3>
                      <p>{s.teaser}</p>
                    </div>
                    <span className="card__go">Abrir <Icon name="arrow-right" size={16} /></span>
                  </>
                ) : (
                  <>
                    <div className="card__top">
                      <span className="icon-circle"><Icon name={s.icon} size={22} /></span>
                      <span className="card__num">{s.num}</span>
                    </div>
                    <h3>{s.title}</h3>
                    <p>{s.teaser}</p>
                    <span className="card__go">Abrir sección <Icon name="arrow-right" size={15} /></span>
                  </>
                )}
              </button>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

/* ---------- Modo Índice (sidebar) ---------- */
function Indice({ active, onSelect }) {
  const sec = SECTIONS.find(s => s.id === active) || SECTIONS[0];
  const groups = ['inicio', 'interno', 'externo'];
  return (
    <div className="split">
      <nav className="idx">
        {groups.map(g => (
          <div key={g}>
            <div className="idx__grp">{GROUPS[g].label}</div>
            {SECTIONS.filter(s => s.group === g).map(s => (
              <button key={s.id} className="idx__item" aria-current={s.id === sec.id}
                onClick={() => onSelect(s.id)}>
                <span className="n">{s.num}</span>
                <span className="t">{s.title}</span>
              </button>
            ))}
          </div>
        ))}
      </nav>
      <div className="idx__panel" key={sec.id}>
        <SectionDetail section={sec} />
      </div>
    </div>
  );
}

/* ---------- Modo Recorrido (timeline) ---------- */
function Recorrido({ active, onSelect }) {
  const idx = Math.max(0, SECTIONS.findIndex(s => s.id === active));
  const sec = SECTIONS[idx];
  return (
    <>
      <div className="timeline-bar">
        <div className="steps">
          {SECTIONS.map((s, i) => (
            <button className={'step' + (i === idx ? ' active' : (i < idx ? ' done' : ''))}
              key={s.id} onClick={() => onSelect(s.id)} title={s.title}>
              <span className="bar" />
              <span className="dot">{i < idx ? <Icon name="check" size={14} /> : s.num}</span>
              <span className="cap">{s.title}</span>
            </button>
          ))}
        </div>
      </div>
      <div className="canvas" key={sec.id}>
        <SectionDetail section={sec} />
        <div className="tl-nav">
          <button className="btn-nav" disabled={idx === 0} onClick={() => onSelect(SECTIONS[idx - 1].id)}>
            <Icon name="arrow-left" size={16} /> Anterior
          </button>
          <span style={{ font: '400 13px/1 var(--font-mono)', color: 'var(--text-tertiary)' }}>
            {String(idx + 1).padStart(2, '0')} / {String(SECTIONS.length).padStart(2, '0')}
          </span>
          <button className="btn-nav btn-nav--brand" disabled={idx === SECTIONS.length - 1} onClick={() => onSelect(SECTIONS[idx + 1].id)}>
            Siguiente <Icon name="arrow-right" size={16} />
          </button>
        </div>
      </div>
    </>
  );
}

/* ---------- App shell ---------- */
const MODES = [
  ['hub', 'home',    'Hub'],
  ['idx', 'doc',     'Índice'],
  ['tl',  'compass', 'Recorrido'],
];

const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "theme": "light",
  "mode": "hub",
  "density": "comoda"
}/*EDITMODE-END*/;

function App() {
  const [t, setTweak] = useTweaks(TWEAK_DEFAULTS);
  const mode = t.mode;
  const [active, setActive] = useState(null); // id de sección

  useEffect(() => {
    document.body.className = 'theme-' + (t.theme === 'dark' ? 'dark' : 'light');
  }, [t.theme]);

  function switchMode(m) {
    setTweak('mode', m);
    if (m === 'hub') setActive(null);
    else if (!active) setActive(SECTIONS[0].id);
  }
  // keep active valid when a non-hub mode is the initial tweak
  useEffect(() => {
    if (mode !== 'hub' && !active) setActive(SECTIONS[0].id);
  }, [mode]);

  const current = active ? SECTIONS.find(s => s.id === active) : null;

  return (
    <div className={'app' + (t.density === 'compacta' ? ' dense' : '')}>
      {/* Topbar */}
      <header className="topbar">
        <img className="topbar__logo" src="assets/magoya-wordmark.png" alt="Magoya" />
        <span className="topbar__div" />
        <div className="topbar__proj">
          <b>POC · Inteligencia Artificial</b>
          <span>MAGOYA × PRECISION PLANTING</span>
        </div>
        <span className="topbar__spacer" />
        <span className="pill pill--confid"><span className="dot" /> Confidencial</span>
        <div className="topbar__user">
          <span>Equipo interno</span>
          <span className="avatar">AD</span>
        </div>
      </header>

      {/* Mode bar */}
      <div className="modebar">
        <nav className="crumbs">
          <button onClick={() => switchMode('hub')}>
            <Icon name="home" size={14} /> POC AI · PPAR
          </button>
          {current && mode === 'hub' && (
            <>
              <span className="sep"><Icon name="chevron-right" size={14} /></span>
              <span className="now">{current.num} · {current.title}</span>
            </>
          )}
          {mode !== 'hub' && (
            <>
              <span className="sep"><Icon name="chevron-right" size={14} /></span>
              <span className="now">{mode === 'idx' ? 'Índice' : 'Recorrido'}</span>
            </>
          )}
        </nav>
        <div className="segmented">
          {MODES.map(([m, ic, lbl]) => (
            <button key={m} aria-pressed={mode === m} onClick={() => switchMode(m)}>
              <Icon name={ic} size={15} /> {lbl}
            </button>
          ))}
        </div>
      </div>

      {/* Body */}
      {mode === 'hub' && (
        <div className="canvas">
          {current
            ? <SectionDetail section={current} onBack={() => setActive(null)} />
            : <Hub onOpen={setActive} />}
        </div>
      )}
      {mode === 'idx' && <Indice active={active} onSelect={setActive} />}
      {mode === 'tl' && <Recorrido active={active} onSelect={setActive} />}

      <TweaksPanel title="Tweaks">
        <TweakSection label="Apariencia" />
        <TweakRadio label="Tema" value={t.theme}
          options={[{ value: 'light', label: 'Claro' }, { value: 'dark', label: 'Oscuro' }]}
          onChange={(v) => setTweak('theme', v)} />
        <TweakRadio label="Densidad" value={t.density}
          options={[{ value: 'comoda', label: 'Cómoda' }, { value: 'compacta', label: 'Compacta' }]}
          onChange={(v) => setTweak('density', v)} />
        <TweakSection label="Navegación" />
        <TweakRadio label="Modo" value={mode}
          options={[{ value: 'hub', label: 'Hub' }, { value: 'idx', label: 'Índice' }, { value: 'tl', label: 'Recorrido' }]}
          onChange={switchMode} />
      </TweaksPanel>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<App />);
