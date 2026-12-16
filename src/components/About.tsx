import Image from "next/image";

const promises = [
  { t: "Calidad comprobada", icon: <path d="M12 3l7 3v5c0 4.5-3 8.3-7 10-4-1.7-7-5.5-7-10V6l7-3zM8.5 12l2.5 2.5 4.5-5" /> },
  { t: "Alto rendimiento", icon: <path d="M4 20h16M6 16v-3M10 16V10M14 16V8M18 16V5M5 11l5-5 3 3 6-6" /> },
  { t: "Respaldo técnico", icon: <path d="M4 14v-2a8 8 0 0 1 16 0v2M4 14a2 2 0 0 0 2 2h1v-5H6a2 2 0 0 0-2 2M20 14a2 2 0 0 1-2 2h-1v-5h1a2 2 0 0 1 2 2M17 16v1a3 3 0 0 1-3 3h-2" /> },
  { t: "Acabados que perduran", icon: <path d="M3 17l8-4 3 3-4 8zM11 13l7-9 3 2-6 9M14 16l5-1" /> },
];

const values = [
  ["Trabajo duro", "Honramos el legado de nuestra familia con esfuerzo, constancia y dedicación diaria. Creemos que los grandes resultados se construyen con disciplina, compromiso y responsabilidad."],
  ["Calidad", "Desarrollamos productos confiables, consistentes y competitivos. La calidad no es negociable: es la base de nuestra reputación y de la confianza que construimos con cada cliente."],
  ["Confianza", "Construimos relaciones honestas, cercanas y duraderas con clientes, aliados, proveedores y colaboradores. Cumplimos nuestra palabra y respondemos con seriedad."],
  ["Innovación con propósito", "Incorporamos tecnología, nuevas soluciones y mejores procesos para responder a las necesidades del mercado, sin perder nuestra esencia familiar ni nuestro compromiso con la calidad."],
  ["Compromiso con quienes construyen", "Somos aliados de ferreteros, constructores, maestros de obra, distribuidores y familias que confían en nuestros productos para levantar hogares, comercios y proyectos de futuro."],
];

export function About() {
  return (
    <section id="nosotros" className="about" aria-labelledby="about-title">
      <div className="wrap about-grid">
        <div className="about-media reveal">
          <div className="about-photo">
            <Image src="/img/obra/hero-koratex.webp" alt="Maestro de obra aplicando mortero con llana sobre una pared de bloques" fill sizes="(max-width: 900px) 100vw, 46vw" />
          </div>
          <div className="about-stamp" aria-hidden="true"><span>Hecho en</span><strong>Venezuela</strong></div>
        </div>

        <div className="about-copy">
          <p className="eyebrow"><i />Nosotros</p>
          <h2 id="about-title" className="display">Calidad que se ve, <em>respaldo que perdura.</em></h2>
          <p className="about-lead">En KORATEX® desarrollamos y producimos soluciones tecnológicas de alto rendimiento para la construcción. Cada producto nace con calidad comprobada, respaldo técnico y el compromiso de acompañar tu obra de principio a fin.</p>

          <ul className="promises">
            {promises.map(p => (
              <li key={p.t} className="reveal">
                <svg viewBox="0 0 24 24" width="30" height="30" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{p.icon}</svg>
                <span>{p.t}</span>
              </li>
            ))}
          </ul>

          <div className="mv">
            <article className="reveal"><h3>Misión</h3><p>Desarrollar y comercializar materiales de construcción innovadores, confiables y de alta calidad, siendo aliados de quienes construyen hogares, comercios y futuro. Honramos nuestro legado familiar de trabajo duro y compromiso, ofreciendo soluciones que generan confianza, respaldo técnico y valor para nuestros clientes.</p></article>
            <article className="reveal"><h3>Visión</h3><p>Ser una empresa familiar venezolana preparada para competir globalmente, reconocida por la calidad de sus productos, la confianza de sus clientes, su capacidad de innovación y el orgullo por hacer las cosas bien.</p></article>
          </div>

          <div className="values">
            <h3 className="values-title">Nuestros valores</h3>
            {values.map(([t, d], i) => (
              <details key={t} className="value" name="valores" open={i === 0}>
                <summary><span className="mono">0{i + 1}</span>{t}<i aria-hidden="true" /></summary>
                <p>{d}</p>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
