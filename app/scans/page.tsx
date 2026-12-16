import Link from "next/link";
import { desc } from 'drizzle-orm'
import { db } from '@/db'
import { scans } from '@/db/schema'
import { startScan } from './actions';

export default async function ScansPage() {
    const allScans = await db.select().from(scans).orderBy(desc(scans.createdAt));
    
    return (
        <main>
            <h1>Skanningar</h1>
            <form action={startScan}>
                <label htmlFor="url">Adress att skanna</label>
                <input id="url" name="url" required placeholder="https://" />
                <button type="submit">Skanna</button>
            </form>
            {allScans.length === 0 ? (
                <p>Inga skanningar än.</p>
            ) : (
                <table>
                    <thead>
                        <tr>
                            <th scope="col">Adress</th>
                            <th scope="col">Betyg</th>
                            <th scope="col">Skannad</th>
                        </tr>
                    </thead>
                    <tbody>
                        {allScans.map((scan) => (
                            <tr key={scan.id}>
                                <td>
                                    <Link href={`/scans/${scan.id}`}>{scan.url}</Link>
                                </td>
                                <td>{scan.score}</td>
                                <td>{scan.createdAt.toLocaleString('sv-SE')}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            )}
        </main>
    )
}