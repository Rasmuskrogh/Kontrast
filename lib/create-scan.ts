import { db } from '@/db';
import { scans, violations } from '@/db/schema';
import { scanUrl } from '@/lib/scanner';

export async function createScan(url: string) {
    const result = await scanUrl(url);

const inserted = await db.insert(scans).values({url, score: result.score}).returning();
const scan = inserted[0];

if (result.violations.length > 0) {
    await db.insert(violations).values(
        result.violations.map((violation) => ({
            ...violation,
            scanId: scan.id,
        }))
    )
}

return { scan: scan, result: result };
}
