import Image from "next/image";

export function Loader() {
  return <div className="route-loader" role="status"><Image src="/koratex-marca.webp" width={204} height={51} alt="KORATEX" /><div className="load-track" aria-hidden="true"><i /></div><span>Cargando página…</span></div>;
}
