import { neon } from '@neondatabase/serverless';

export async function GET() {
    const dataBaseUrl = process.env.DATABASE_URL;

    if (!dataBaseUrl) {
        throw new Error('DATABASE_URL saknas i -env-local');
    }

    const sql = neon(dataBaseUrl);
    const rows = await sql`SELECT now()`;

    return Response.json(rows);
}