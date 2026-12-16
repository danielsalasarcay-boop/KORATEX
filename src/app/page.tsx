import { HeroCompass } from "@/components/HeroCompass";
import { Marquee } from "@/components/Marquee";
import { ProductCatalog } from "@/components/ProductCatalog";
import { SystemStory } from "@/components/SystemStory";
import { PurchaseTools } from "@/components/PurchaseTools";
import { About } from "@/components/About";

export const metadata = { alternates: { canonical: "/" } };

export default function Home() {
  return (
    <main id="contenido">
      <HeroCompass />
      <Marquee />
      <ProductCatalog />
      <SystemStory />
      <PurchaseTools acceptsLeads={Boolean(process.env.BLOB_READ_WRITE_TOKEN)}>
        <About />
      </PurchaseTools>
    </main>
  );
}
