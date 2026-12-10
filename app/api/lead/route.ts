import { NextResponse } from "next/server";

/**
 * Ontvangt berichten van het contactformulier.
 * Nu worden ze alleen gecontroleerd en in de serverlogs gezet.
 * Koppel hier later een mailservice (bijv. Resend) of CRM aan.
 */
type Issue = { path: string[]; message: string };

export async function POST(req: Request) {
  let data: Record<string, unknown>;
  try {
    data = await req.json();
  } catch {
    return NextResponse.json({ error: "Ongeldige aanvraag" }, { status: 400 });
  }
  // honeypot: bots vullen dit veld in
  if (typeof data.website === "string" && data.website.length > 0) return NextResponse.json({ ok: true });

  const str = (k: string) => (typeof data[k] === "string" ? (data[k] as string).trim() : "");
  const issues: Issue[] = [];
  if (str("naam").length < 2) issues.push({ path: ["naam"], message: "Vul je naam in." });
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(str("email"))) issues.push({ path: ["email"], message: "Dit lijkt geen geldig e-mailadres." });
  if (str("bericht").length < 10) issues.push({ path: ["bericht"], message: "Vertel iets meer, minimaal 10 tekens." });
  if (str("telefoon") && !/^[0-9+()\s-]*$/.test(str("telefoon"))) issues.push({ path: ["telefoon"], message: "Gebruik alleen cijfers, spaties en + ( ) -." });
  if (issues.length) return NextResponse.json({ issues }, { status: 422 });

  console.log("Nieuw bericht via de site:", {
    type: str("type") || "contact",
    naam: str("naam"),
    email: str("email"),
    telefoon: str("telefoon"),
    bedrijf: str("bedrijf"),
    aantalPersonen: str("aantalPersonen"),
    bericht: str("bericht"),
  });
  return NextResponse.json({ ok: true });
}
