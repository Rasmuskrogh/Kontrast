import { z } from "zod";

export const scanRequestSchema = z.object({
    url: z.httpUrl({error: 'Skriv en giltig adress som börjar med http:// eller https://'})
})

export type ScanFormState = {
    error: string | null;
    url: string;
  };