import type { Page } from '@playwright/test';

// Fallback fonts present in both Docker and a Linux desktop; any other font breaks the baselines.
const ALLOWED = new Set(['Noto Color Emoji', 'Liberation Sans']);

interface DomNode {
  nodeId: number;
  nodeType: number;
  nodeName: string;
  nodeValue: string;
  children?: DomNode[];
  shadowRoots?: DomNode[];
  pseudoElements?: DomNode[];
}

/** Text in the page that is drawn with an OS font outside ALLOWED, as `font: "text"` lines. */
export async function osFontUsage(page: Page): Promise<string[]> {
  const cdp = await page.context().newCDPSession(page);
  try {
    await cdp.send('DOM.enable');
    await cdp.send('CSS.enable');
    const { root } = (await cdp.send('DOM.getDocument', { depth: -1, pierce: true })) as unknown as { root: DomNode };

    const targets: { nodeId: number; text: string }[] = [];
    const walk = (node: DomNode) => {
      if (['HEAD', 'STYLE', 'SCRIPT'].includes(node.nodeName)) return;
      const text = (node.children ?? [])
        .filter((c) => c.nodeType === 3)
        .map((c) => c.nodeValue.trim())
        .join(' ')
        .trim();
      if (text) targets.push({ nodeId: node.nodeId, text });
      for (const pseudo of node.pseudoElements ?? []) targets.push({ nodeId: pseudo.nodeId, text: pseudo.nodeName });
      [...(node.children ?? []), ...(node.shadowRoots ?? [])].forEach(walk);
    };
    walk(root);

    const found = await Promise.all(
      targets.map(async ({ nodeId, text }) => {
        const { fonts } = await cdp.send('CSS.getPlatformFontsForNode', { nodeId });
        return fonts
          .filter((f) => !f.isCustomFont && !ALLOWED.has(f.familyName))
          .map((f) => `${f.familyName}: "${text.slice(0, 40)}"`);
      }),
    );
    return found.flat();
  } finally {
    await cdp.detach();
  }
}
