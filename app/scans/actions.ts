"use server";

import { redirect } from "next/navigation";
import { createScan } from "@/lib/create-scan";
import { scanRequestSchema, type ScanFormState } from "@/lib/schemas";

export async function startScan(
  _prevState: ScanFormState,
  formData: FormData,
): Promise<ScanFormState> {
  const rawUrl = formData.get("url");
  const url = typeof rawUrl === "string" ? rawUrl : "";

  const parsed = scanRequestSchema.safeParse({ url });

  if (!parsed.success) {
    return { error: parsed.error.issues[0].message, url };
  }

  let scanId: number;

  try {
    const { scan } = await createScan(parsed.data.url);
    scanId = scan.id;
  } catch (error) {
    console.error("Skanningen misslyckades:", error);
    return {
      error: "Det gick inte att skanna sidan. Kontrollera att adressen finns.",
      url,
    };
  }

  redirect(`/scans/${scanId}`);
}
