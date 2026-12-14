import { db } from '@/db';
import { scans, violations } from '@/db/schema';
import { scanUrl } from '@/lib/scanner';

export async function GET() {
    const allScans = await db.select().from(scans);
    return Response.json(allScans);
}


export async function POST( request: Request) {
    const body = await request.json();
    const url = body.url;

    if ( typeof url !== 'string' || !url ) {
        return Response.json({ error: 'Skicka med url (text)'}, { status: 400})
    }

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
