// Placeholder generator for public/legal/cgu-loi-18-07.pdf (3 pages, valid PDF 1.4).
// Replace with GAM's validated legal PDF before production.
import fs from "node:fs";
import path from "node:path";

const PAGES: string[][] = [
  [
    "GAM ASSURANCES - CONDITIONS GENERALES D'UTILISATION",
    "ET INFORMATION PROTECTION DES DONNEES (LOI 18-07)",
    "Version placeholder v1.0 - A remplacer par le document valide par GAM.",
    "",
    "1. OBJET DU DOCUMENT",
    "Les presentes conditions generales d'utilisation (CGU) regissent l'acces",
    "et l'utilisation de l'Espace Client GAM Assurances (gam.dz).",
    "En creant un compte, l'utilisateur accepte sans reserve les presentes CGU.",
    "",
    "2. CREATION DE COMPTE ET VERIFICATION",
    "Deux types de comptes sont proposes :",
    "- Compte Prospect : acces restreint aux demandes de devis et a l'onglet Utile.",
    "- Compte Client : acces complet aux contrats, sinistres, pre-declarations,",
    "  reclamations, assistance, carnet d'entretien et renouvellements.",
    "",
    "Pour activer un compte Client, le systeme verifie le numero de police,",
    "le numero de telephone associe au contrat et le nom du titulaire.",
    "L'adresse e-mail est confirmee par un code a 6 chiffres (validite 10 min).",
    "",
    "3. RESPONSABILITE DE L'UTILISATEUR",
    "L'utilisateur s'engage a fournir des informations exactes et a preserver",
    "la confidentialite de son mot de passe. Toute utilisation effectuee via",
    "son compte est reputee realisee par lui.",
    "",
    "4. PRE-DECLARATION DE SINISTRE",
    "La pre-declaration en ligne permet d'alerter votre agence mais ne remplace",
    "pas la declaration officielle du sinistre. Le client doit se presenter en",
    "agence dans le delai legal applicable pour formaliser sa declaration.",
  ],
  [
    "5. PROTECTION DES DONNEES PERSONNELLES (LOI N 18-07 DU 10 JUIN 2018)",
    "Conformement a la loi n 18-07 relative a la protection des personnes",
    "physiques dans le traitement des donnees a caractere personnel, GAM",
    "Assurances traite les donnees collectees de maniere licite et loyale.",
    "",
    "6. FINALITES DU TRAITEMENT",
    "Les donnees personnelles collectees (identite, coordonnees, wilaya,",
    "commune, numero de police, informations vehicule, pieces jointes) sont",
    "utilisees exclusivement pour :",
    "- la gestion de votre compte et de vos contrats d'assurance,",
    "- le suivi des sinistres, pre-declarations et reclamations,",
    "- la preparation et le suivi des demandes de devis,",
    "- l'envoi des rappels d'echeance et d'entretien,",
    "- le respect des obligations legales et reglementaires.",
    "",
    "7. DUREE DE CONSERVATION",
    "Les donnees sont conservees pendant la duree de la relation contractuelle,",
    "augmentee des delais legaux de prescription et d'archivage applicables.",
    "",
    "8. SECURITE ET CONFIDENTIALITE",
    "GAM Assurances met en oeuvre des mesures techniques et organisationnelles",
    "adaptees pour proteger les donnees contre la perte, l'alteration ou l'acces",
    "non autorise. L'historique de consentement (version, date, IP) est conserve.",
  ],
  [
    "9. DROITS DES PERSONNES CONCERNEES",
    "Conformement a la loi 18-07, vous disposez des droits suivants :",
    "- Droit d'information et d'acces a vos donnees personnelles,",
    "- Droit de rectification des donnees inexactes ou incompletes,",
    "- Droit d'opposition pour motifs legitimes,",
    "- Droit de suppression dans les limites prevues par la loi.",
    "",
    "Pour exercer ces droits, vous pouvez contacter le delegue a la protection",
    "des donnees (DPO) de GAM Assurances : service.client@gam.dz",
    "(adresse a confirmer avec la direction juridique de GAM).",
    "",
    "10. DESTINATAIRES DES DONNEES",
    "Vos donnees peuvent etre communiquees aux services internes habilites",
    "de GAM Assurances, a votre agence de gestion ou agence de suivi, ainsi",
    "qu'aux prestataires autorises (assistance, expertise) dans la stricte",
    "limite necessaire a l'execution de vos garanties.",
    "",
    "11. MODIFICATIONS ET LOI APPLICABLE",
    "GAM Assurances peut mettre a jour les presentes CGU. En cas de changement",
    "substantiel, un nouveau consentement sera demande a l'utilisateur.",
    "Les presentes conditions sont soumises au droit algerien.",
    "",
    "--- FIN DU DOCUMENT ---",
    "En cliquant sur ACCEPTER, vous confirmez avoir lu l'integralite des CGU",
    "et de la notice d'information relative a la loi 18-07.",
  ],
];

function escapePdfText(line: string): string {
  return line.replace(/\\/g, "\\\\").replace(/\(/g, "\\(").replace(/\)/g, "\\)");
}

function buildPdf(pages: string[][]): Buffer {
  const objects: string[] = [];
  const addObj = (body: string) => {
    objects.push(body);
    return objects.length;
  };

  // 1: Catalog, 2: Pages, 3: Font
  const catalogId = addObj("");
  const pagesId = addObj("");
  const fontId = addObj("<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>");

  const pageIds: number[] = [];
  for (const lines of pages) {
    const contentLines = ["BT", "/F1 11 Tf", "50 770 Td", "18 TL"];
    for (const line of lines) {
      contentLines.push(`(${escapePdfText(line)}) Tj`);
      contentLines.push("T*");
    }
    contentLines.push("ET");
    const stream = contentLines.join("\n");
    const contentId = addObj(
      `<< /Length ${Buffer.byteLength(stream, "utf8")} >>\nstream\n${stream}\nendstream`
    );
    const pageId = addObj(
      `<< /Type /Page /Parent ${pagesId} 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 ${fontId} 0 R >> >> /Contents ${contentId} 0 R >>`
    );
    pageIds.push(pageId);
  }

  objects[catalogId - 1] = `<< /Type /Catalog /Pages ${pagesId} 0 R >>`;
  objects[pagesId - 1] = `<< /Type /Pages /Kids [${pageIds.map((id) => `${id} 0 R`).join(" ")}] /Count ${pageIds.length} >>`;

  const chunks: string[] = ["%PDF-1.4\n"];
  const offsets: number[] = [0];
  let pos = Buffer.byteLength(chunks[0], "utf8");

  for (let i = 0; i < objects.length; i++) {
    offsets.push(pos);
    const objStr = `${i + 1} 0 obj\n${objects[i]}\nendobj\n`;
    chunks.push(objStr);
    pos += Buffer.byteLength(objStr, "utf8");
  }

  const xrefPos = pos;
  chunks.push(`xref\n0 ${objects.length + 1}\n`);
  chunks.push("0000000000 65535 f \n");
  for (let i = 1; i < offsets.length; i++) {
    chunks.push(`${String(offsets[i]).padStart(10, "0")} 00000 n \n`);
  }
  chunks.push(`trailer\n<< /Size ${objects.length + 1} /Root ${catalogId} 0 R >>\nstartxref\n${xrefPos}\n%%EOF\n`);

  return Buffer.from(chunks.join(""), "utf8");
}

const outPath = path.join(process.cwd(), "public", "legal", "cgu-loi-18-07.pdf");
fs.mkdirSync(path.dirname(outPath), { recursive: true });
fs.writeFileSync(outPath, buildPdf(PAGES));
console.log(`Generated ${outPath}`);
