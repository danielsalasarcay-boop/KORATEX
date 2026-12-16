"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";

export function LeadForm() {
  const [busy, setBusy] = useState(false);
  const [feedback, setFeedback] = useState("");
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    if (busy) return;
    setBusy(true); setFeedback("");
    try {
      const response = await fetch("/api/leads", {method:"POST", body:new FormData(form)});
      const result = await response.json();
      if (!response.ok) { setFeedback(result.error ?? "No se pudo enviar. Inténtalo de nuevo."); return; }
      if (result.demo) { setFeedback("Vista local de demostración. Puedes continuar por WhatsApp."); return; }
      form.reset(); setFeedback("Recibimos tu solicitud.");
    } catch { setFeedback("No se pudo enviar la solicitud. Puedes volver a intentarlo o escribirnos por WhatsApp."); }
    finally { setBusy(false); }
  }
  return <form className="lead-form" onSubmit={submit}>
    <label>Nombre y apellido<input name="name" autoComplete="name" minLength={2} maxLength={120} required /></label><label>Teléfono<input name="phone" type="tel" autoComplete="tel" minLength={7} maxLength={40} required /></label>
    <label>Correo electrónico<input name="email" type="email" autoComplete="email" maxLength={254} required /></label><label>Motivo<select name="interest" required defaultValue=""><option value="" disabled>Selecciona una opción</option><option>Información de productos</option><option>Asesoría técnica</option><option>Quiero distribuir KORATEX</option><option>Otro proyecto</option></select></label>
    <label className="wide">Tu consulta<textarea name="message" maxLength={2000} rows={3} /></label><label hidden>Deja este campo vacío<input name="website" tabIndex={-1} autoComplete="off" /></label>
    <label className="wide consent"><input type="checkbox" name="privacyConsent" value="yes" required /><span>Acepto la <Link href="/privacidad">política de privacidad</Link> para atender mi solicitud.</span></label><label className="wide consent"><input type="checkbox" name="marketingConsent" value="yes" /><span>Quiero recibir novedades y comunicaciones comerciales de KORATEX.</span></label>
    <button className="button" disabled={busy}>{busy ? "Enviando…" : "Enviar solicitud"}</button><p className="wide" role="status">{feedback}</p>
  </form>;
}
