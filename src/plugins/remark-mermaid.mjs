/**
 * Remark plugin that converts ```mermaid code blocks into client-rendered diagrams.
 *
 * Must run BEFORE Expressive Code (which is injected by Starlight) so that
 * mermaid fences are turned into raw HTML nodes and never reach the code-block
 * highlighter.  The diagram source is URL-encoded into a data attribute;
 * a companion <script> on the page decodes it and calls mermaid.render().
 */
import { visit, SKIP } from 'unist-util-visit';

export function remarkMermaid() {
  return (tree) => {
    visit(tree, 'code', (node, index, parent) => {
      if (node.lang !== 'mermaid' || !parent) return;

      const encoded = encodeURIComponent(node.value);

      parent.children.splice(index, 1, {
        type: 'html',
        value: [
          `<div class="mermaid-container" data-diagram="${encoded}">`,
          `  <p class="mermaid-loading">Loading diagram…</p>`,
          `</div>`,
        ].join('\n'),
      });

      // Tell unist-util-visit not to recurse into the replacement and to
      // re-check the current index (in case the next sibling is also mermaid).
      return [SKIP, index];
    });
  };
}
