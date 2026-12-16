const items = ["Innovación en materiales", "Calidad que se ve", "Acabados que perduran", "Alianza en cada proyecto", "Hecho en Venezuela"];

export function Marquee() {
  const row = items.map(t => <span key={t} className="mq-item">{t}<i aria-hidden="true">/</i></span>);
  return (
    <div className="mq-wrap"><div className="marquee" aria-label={items.join(" · ")} role="img">
      <div className="mq-track" aria-hidden="true">
        <div className="mq-row">{row}</div>
        <div className="mq-row">{row}</div>
      </div>
    </div></div>
  );
}
