import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Política de privacidad",
  description: "Información sobre el uso de los datos enviados a KORATEX.",
  robots: { index: false, follow: true },
};

export default function PrivacyPage() {
  return <main id="contenido" className="legal wrap"><Link href="/">← Volver a KORATEX</Link><h1>Política de privacidad</h1><p><strong>KORATEX Mortero Seco, C.A.</strong> (RIF J-30805882-3) recibe los datos que compartes voluntariamente mediante sus formularios de contacto: nombre, correo, teléfono, consulta y preferencias de consentimiento.</p><h2>Para qué usamos tus datos</h2><p>Usamos la información necesaria para responder tu solicitud, ofrecer orientación comercial y dar seguimiento al contacto que iniciaste. Solo enviaremos novedades y comunicaciones comerciales si marcas por separado la casilla opcional correspondiente. Retirar ese consentimiento no afecta la atención de tu solicitud.</p><h2>Conservación y acceso</h2><p>Conservamos los datos durante el tiempo razonablemente necesario para atender la consulta y gestionar la relación comercial, y aplicamos controles de acceso. El alojamiento web y el almacenamiento de formularios pueden ser prestados por Vercel como proveedor tecnológico. No vendemos los datos personales.</p><h2>Tus derechos y consultas</h2><p>Puedes solicitar acceso, actualización, rectificación o eliminación de los datos que nos hayas enviado, así como retirar tu consentimiento comercial, escribiendo al <a href="https://wa.me/584143306733" target="_blank" rel="noreferrer">WhatsApp de KORATEX</a> e indicando el correo o teléfono usado en el formulario. Estos canales se atienden conforme al marco aplicable, incluido el artículo 28 de la Constitución venezolana.</p><h2>Seguridad y cambios</h2><p>Adoptamos medidas razonables para proteger la información frente a acceso o uso no autorizado. Esta política puede actualizarse para reflejar cambios en las funciones del sitio. La fecha de última actualización aparecerá aquí cuando se publique la versión definitiva.</p><p>Última actualización: 15 de diciembre de 2026.</p></main>;
}
