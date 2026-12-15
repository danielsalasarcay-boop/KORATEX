export function Loader() {
  return (
    <div className="loader" aria-hidden="true">
      <div className="loader-panel loader-panel-top" />
      <div className="loader-panel loader-panel-bottom" />
      <div className="loader-grid" />
      <div className="loader-scan" />
      <div className="loader-core">
        <span className="loader-mark">K</span>
        <span className="loader-word">KORATEX</span>
        <span className="loader-tag">TECNOLOGÍA PARA CONSTRUIR</span>
        <span className="loader-bar" />
      </div>
    </div>
  );
}
