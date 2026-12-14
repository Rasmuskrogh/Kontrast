import { chromium} from "playwright";
import AxeBuilder from "@axe-core/playwright";
import type { Result } from "axe-core";

type Impact = 'critical' | 'serious' | 'moderate' | 'minor';

const penalty: Record<Impact, number> = { critical: 10, serious: 5, moderate:2, minor: 1 }

function calculateScore(violations: Result[]): number {
    let score = 100;

    for (const violation of violations) {
        if (violation.impact) {
            score = score - penalty[violation.impact]
        }
    }

    return Math.max(score, 0);
}

export async function scanUrl(url: string) {
    const start = Date.now();
    const browser = await chromium.launch();

    try {
        const context = await browser.newContext();
        const page = await context.newPage();
        await page.goto(url);

        const title = await page.title();
        const results = await new AxeBuilder({ page }).analyze();
        const score = calculateScore(results.violations);

        return {
            title: title,
            score: score,
            violationCount: results.violations.length,
            durationMs: Date.now() - start,
            violations: results.violations.map((violation) => ({
                ruleId: violation.id,
                impact: violation.impact ?? null,
                help: violation.help,
                helpUrl: violation.helpUrl,
                nodeCount: violation.nodes.length,
            }))
        };
    } finally {
        await browser.close();
    }
}