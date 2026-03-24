// utils/generatePrompt.ts
import type { Page } from '@playwright/test';

interface PromptInput {
    testName: string;
    location: string;
    errorMessage: string;
    page: Page;
}

export async function generatePrompt({ testName, location, errorMessage, page }: PromptInput): Promise<string> {
    let ariaSnapshotYaml = 'Unable to capture page snapshot.';

    try {
        // Use the modern ariaSnapshot() API instead of deprecated accessibility.snapshot()
       // ariaSnapshotYaml = await page.locator('body').ariaSnapshot();
        ariaSnapshotYaml = await page.locator('body:not(.pdf-body)').ariaSnapshot();

    } catch (err) {
        console.warn('Failed to capture accessibility snapshot:', err);
    }

    return `# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: ${testName}
- Location: ${location}

# Error details

\`\`\`
${errorMessage}
\`\`\`

# Page snapshot

\`\`\`yaml
${ariaSnapshotYaml}
\`\`\`

# Suggested fix

\`\`\`ts
// Use a more specific locator or add a data-test attribute.
// Example:
await page.getByRole('button', { name: 'Open Menu' }).click();
\`\`\`
`;
}