import { db } from '@/db';
import { scans } from '@/db/schema';
import { createScan } from '@/lib/create-scan';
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
        const { scan, result} = await createScan(url);
        return Response.json(
            {
                scan: scan,
                title: result.title,
                violationCount: result.violationCount,
                durationMs: result.durationMs,
            },
            { status: 201}
        );
        
    } catch (error) {
        console.error('Skanningen miusslyckades', error);
        return Response.json({ error: 'Skanningen misslyckades' }, { status: 500})
    }
}
