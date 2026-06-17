import { readDb } from "@/lib/db";
import SpecialCollectionsClient from "./SpecialCollectionsClient";

export default async function SpecialCollections() {
  const db = await readDb();
  const banners = db.banners;
  const whatsAppNumber = db.settings.whatsAppNumber;

  return (
    <SpecialCollectionsClient 
      banners={banners} 
      whatsAppNumber={whatsAppNumber} 
    />
  );
}
