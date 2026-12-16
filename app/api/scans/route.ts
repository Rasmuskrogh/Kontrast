import { db } from '@/db';
import { scans, violations } from '@/db/schema';
import { scanUrl } from '@/lib/scanner';
import { scanRequestSchema } from '@/lib/schemas';

export async function GET() {
    const allScans = await db.select().from(scans);
    return Response.json(allScans);
}


export async function POST( request: Request) {
    const body = await request.json();
    const parsed = scanRequestSchema.safeParse(body);
    if (!parsed.success) {
        return Response.json({ error: parsed.error.issues[0].message }, { status: 400})
    }
    const url  = parsed.data.url;

    try {
        const result = await scanUrl(url);

        const inserted = await db.insert(scans).values({ url, score: result.score}).returning();
        const scan = inserted[0];

        if (result.violations.length > 0) {
            await db.insert(violations).values(
                result.violations.map((violation) => ({
                    ...violation,
                    scanId: scan.id
                }))
            )
        }

        return Response.json(
            {
                scan: scan,
                title: result.title,
                voilationCount: result.violationCount,
                durationMs: result.durationMs,
            },
            { status: 201}
        );
    } catch (error) {
        console.error('Skanningen miusslyckades', error);
        return Response.json({ error: 'Skanningen misslyckades' }, { status: 500})
    }
}
