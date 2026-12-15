import Image from "next/image";
import Link from "next/link";
import type { KoratexProduct } from "@/data/products";

export function ProductCard({ product, index }: { product: KoratexProduct; index: number }) {
  return (
    <Link className="product-card" href={`/productos/${product.slug}`} aria-label={`Ver ficha de ${product.name}`}>
      <div className="product-image">
        <Image src={product.image} alt={`Empaque ${product.name}`} fill sizes="(max-width: 640px) 45vw, (max-width: 1024px) 30vw, 22vw" />
        <span className="product-index">{String(index + 1).padStart(2, "0")}</span>
        <span className="product-open" aria-hidden="true">↗</span>
      </div>
      <div className="product-meta">
        <div><span className="product-label">{product.label}</span><h3>{product.name}</h3></div>
        <span className="product-category">{product.category}</span>
      </div>
    </Link>
  );
}
