import { whatsappLink } from "@/data/site";
import { WhatsAppIcon } from "./SiteHeader";

export function FloatingWhatsApp() {
  return (
    <a className="fab-wa" href={whatsappLink("Hola, KORATEX. Vi su página web y quisiera información.")} target="_blank" rel="noreferrer" aria-label="Escríbenos por WhatsApp">
      <span className="fab-ring" aria-hidden="true" />
      <WhatsAppIcon size={26} />
      <span className="fab-tip">¿Te asesoramos?</span>
    </a>
  );
}
