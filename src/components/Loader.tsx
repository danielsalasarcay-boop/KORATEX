import Image from "next/image";

const launchProducts = [
  { name: "Mortero Adhesivo C2", image: "/img/productos/mortero-adhesivo-c2.webp", number: "01" },
  { name: "Friso Pre Listo", image: "/img/productos/friso-pre-listo.webp", number: "02" },
  { name: "Estuco Constructor", image: "/img/productos/estuco-constructor.webp", number: "03" },
];

export function Loader() {
  return (
    <div className="loader" aria-hidden="true">
      <div className="loader-topline">
        <Image src="/koratex-logo.webp" alt="" width={94} height={90} priority />
        <span>TECNOLOGÍA PARA CONSTRUIR</span>
        <span className="loader-country">HECHO EN VENEZUELA · 2027</span>
      </div>
      <div className="loader-intro">
        <p>MEZCLAS FORMULADAS PARA LA OBRA <span>01—03</span></p>
        <h2>Todo empieza<br />con una buena <em>base.</em></h2>
      </div>
      <div className="loader-products">
        {launchProducts.map((product) => (
          <div className="loader-product" key={product.number}>
            <span>{product.number}</span>
            <Image src={product.image} alt="" width={250} height={250} priority />
            <b>{product.name}</b>
          </div>
        ))}
      </div>
      <div className="loader-progress">
        <span>PRODUCTOS KORATEX</span>
        <i><b /></i>
        <span>01 / 03</span>
      </div>
    </div>
  );
}
