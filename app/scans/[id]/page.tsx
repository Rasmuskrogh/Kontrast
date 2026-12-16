import Link from "next/link";
import { notFound } from "next/navigation";
import { eq } from "drizzle-orm";
import { db } from "@/db";
import { scans, violations } from "@/db/schema";

const order: Record<string, number> = { critical: 0, serious: 1, moderate: 2, minor: 3 };

export default async function ScanPage({ params }: { params: Promise<{ id: string}>}) {
    const { id } = await params;
    const scanId = Number(id);

    if (!Number.isInteger(scanId)) {
        notFound();
    }

    const rows = await db
        .select()
        .from(scans)
        .leftJoin(violations, eq(violations.scanId, scans.id))
        .where(eq(scans.id, scanId));

    if (rows.length === 0) {
        return notFound();
    }
    
    const scan = rows[0].scans;
    const scanViolations = rows
    .map((row) => row.violations)
    .filter((violations) => violations !== null);
    
    scanViolations.sort((a, b) => (order[a.impact ?? ''] ?? 4) - (order[b.impact ?? ''] ?? 4));
    
    return (
        <main>
            <p> 
                <Link href="/scans">← Alla skanningar</Link>
            </p>

            <h1>{scan.url}</h1>
            <p>Betyg: {scan.score} av 100</p>
            <p>Skannad: {scan.createdAt.toLocaleString('sv-SE')}</p>

            <h2>Problem ({scanViolations.length})</h2>

            {scanViolations.length === 0 ? (
                <p>Inga problem hittades.</p>
            ) : (
                <ul>
                    {scanViolations.map((violations) => (
                        <li key={violations.id}>
                            <strong>{violations.impact ?? 'okänd'}</strong>: {violations.help} ({violations.nodeCount} element).{' '}
                            <a href={violations.helpUrl}>Läs mer om {violations.ruleId}</a>
                        </li>
                    ))}
                </ul>
            )}
        </main>
    )
}