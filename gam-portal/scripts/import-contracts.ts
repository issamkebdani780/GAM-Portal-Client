// Importe data/contrats.xlsx dans la base. Relançable sans créer de doublons.
// Usage : pnpm db:import
import "dotenv/config";
import ExcelJS from "exceljs";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient, ContractStatus } from "../src/generated/prisma/client";

const prisma = new PrismaClient({
  adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL! }),
});

const WILAYAS: Record<string, string> = {
  "Agence Alger Centre": "Alger",
  "Agence Annaba": "Annaba",
  "Agence Batna": "Batna",
  "Agence Béjaïa": "Béjaïa",
  "Agence Blida": "Blida",
  "Agence Boumerdès": "Boumerdès",
  "Agence Chlef": "Chlef",
  "Agence Constantine": "Constantine",
  "Agence Mostaganem": "Mostaganem",
  "Agence Oran": "Oran",
  "Agence Sétif": "Sétif",
  "Agence Tizi Ouzou": "Tizi Ouzou",
};

const STATUS: Record<string, ContractStatus> = {
  "Actif": ContractStatus.ACTIF,
  "À renouveler": ContractStatus.A_RENOUVELER,
  "Suspendu": ContractStatus.SUSPENDU,
  "Résilié": ContractStatus.RESILIE,
};

// "Mohamed Ait Ali" -> prénom "Mohamed", nom "Ait Ali"
function splitName(full: string) {
  const parts = full.trim().split(/\s+/);
  let cut = parts.length - 1;
  if (cut > 1 && ["Ait", "Ben", "El"].includes(parts[cut - 1])) cut--;
  return { firstName: parts.slice(0, cut).join(" "), lastName: parts.slice(cut).join(" ") };
}

function text(v: ExcelJS.CellValue): string {
  return v == null ? "" : String(v).trim();
}

async function main() {
  const wb = new ExcelJS.Workbook();
  await wb.xlsx.readFile("data/contrats.xlsx");
  const ws = wb.worksheets[0];

  // position de chaque colonne d'après l'en-tête
  const col: Record<string, number> = {};
  ws.getRow(1).eachCell((cell, i) => (col[text(cell.value)] = i));
  const get = (row: ExcelJS.Row, name: string) => row.getCell(col[name]).value;

  let count = 0;
  for (let r = 2; r <= ws.rowCount; r++) {
    const row = ws.getRow(r);
    const policyNumber = text(get(row, "NUMÉRO POLICE"));
    if (!policyNumber) continue;

    const agencyName = text(get(row, "NOM AGENCE"));
    const agency = await prisma.agency.upsert({
      where: { name: agencyName },
      update: {},
      create: { name: agencyName, wilaya: WILAYAS[agencyName] ?? "" },
    });

    const phone = text(get(row, "NUMERO TELEPHONE"));
    const client = await prisma.client.upsert({
      where: { phone },
      update: {},
      create: { ...splitName(text(get(row, "NOM CLIENT"))), phone, agencyId: agency.id },
    });

    const data = {
      type: text(get(row, "TYPE CONTRAT")),
      pack: text(get(row, "PACK D’ASSURANCE")),
      status: STATUS[text(get(row, "STATUT CONTRAT"))],
      startDate: get(row, "DATE CRÉATION") as Date,
      endDate: get(row, "DATE EXPIRATION") as Date,
      paymentMode: text(get(row, "MODE DE PAIEMENT")),
      premium: Number(get(row, "PRIME (DZD)")),
      channel: text(get(row, "CANAL DE SOUSCRIPTION")),
      clientId: client.id,
      agencyId: agency.id,
    };
    const contract = await prisma.contract.upsert({
      where: { policyNumber },
      update: data,
      create: { policyNumber, ...data },
    });

    const plate = text(get(row, "IMMATRICULATION"));
    if (plate) {
      const vehicle = {
        brand: text(get(row, "MARQUE VÉHICULE")),
        model: text(get(row, "MODÈLE VÉHICULE")),
        plate,
      };
      await prisma.vehicle.upsert({
        where: { contractId: contract.id },
        update: vehicle,
        create: { ...vehicle, contractId: contract.id },
      });
    }
    count++;
  }

  console.log(`${count} contrats importés`);
  console.log(`${await prisma.client.count()} clients, ${await prisma.agency.count()} agences, ${await prisma.vehicle.count()} véhicules`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());