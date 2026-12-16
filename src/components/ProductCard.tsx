import Image from "next/image";
import Link from "next/link";
import type { KoratexProduct } from "@/data/products";

export function ProductCard({ product }: { product: KoratexProduct }) {
  return <Link className="product-card" href={`/productos/${product.slug}`}>
    <div className="card-photo"><Image src={product.image} alt="" fill sizes="(max-width: 740px) 43vw, (max-width: 1023px) 29vw, 22vw" /></div>
    <p>{product.category}</p><h3>{product.name}</h3><div className="card-bottom"><span>{product.presentation.split(".")[0]}</span><span aria-hidden="true">→</span></div>
  </Link>;
}
