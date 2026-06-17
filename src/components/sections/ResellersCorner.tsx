import { readDb } from "@/lib/db";
import ResellersCornerClient from "./ResellersCornerClient";

export default async function ResellersCorner() {
  const db = await readDb();
  return (
    <ResellersCornerClient 
      whatsAppNumber={db.settings.whatsAppNumber} 
      resellersContent={db.resellersContent} 
    />
  );
}
