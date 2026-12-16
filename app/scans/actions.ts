'use server';

import { redirect } from 'next/navigation';
import { createScan } from '@/lib/create-scan';
import { scanRequestSchema } from '@/lib/schemas';

export async function startScan(formData: FormData) {
    const parsed = scanRequestSchema.safeParse({
        url: formData.get('url'),
    })

    if (!parsed.success) {
        return;
    }

    const { scan } = await createScan(parsed.data.url);

    redirect(`/scans/${scan.id}`);
}