import { db } from '@/db';
import { scans } from '@/db/schema';

export async function GET() {
    const allScans = await db.select().from(scans);
    return Response.json(allScans);
}


export async function POST( request: Request) {
    const body = await request.json();
    const url = body.url;
    const score = body.score;

    if (!url || typeof score !== 'number') {
        return Response.json({ error: 'Skicka med url (text) och score (tal)'}, { status: 400})
    }

    const inserted = await db.insert(scans).values({ url, score}).returning();

    return Response.json(inserted[0], {status: 201})
}
