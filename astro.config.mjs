import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';
import { remarkMermaid } from './src/plugins/remark-mermaid.mjs';

export default defineConfig({
  integrations: [
    starlight({
      title: 'Understanding Transformers',
      description: 'A comprehensive course on Transformer architecture — from basics to cutting-edge research',
      social: [
        { icon: 'github', label: 'GitHub', href: 'https://github.com/transformer-course' }
      ],
      head: [
        {
          tag: 'script',
          attrs: { type: 'module' },
          content: `
            const containers = document.querySelectorAll('.mermaid-container');
            if (containers.length > 0) {
              const { default: mermaid } = await import('https://cdn.jsdelivr.net/npm/mermaid@11/dist/mermaid.esm.min.mjs');
              async function renderDiagrams() {
                const isDark = document.documentElement.dataset.theme === 'dark';
                mermaid.initialize({ startOnLoad: false, theme: isDark ? 'dark' : 'neutral', fontFamily: 'inherit' });
                for (let i = 0; i < containers.length; i++) {
                  const el = containers[i];
                  const code = decodeURIComponent(el.dataset.diagram);
                  try {
                    const { svg } = await mermaid.render('m-' + Date.now() + '-' + i, code);
                    el.innerHTML = svg;
                    el.classList.add('mermaid-rendered');
                  } catch (e) {
                    el.innerHTML = '<pre class="mermaid-error">' + e.message + '</pre>';
                  }
                }
              }
              renderDiagrams();
              new MutationObserver(() => renderDiagrams()).observe(
                document.documentElement, { attributes: true, attributeFilter: ['data-theme'] }
              );
            }
          `,
        },
      ],
      customCss: [
        './src/assets/custom.css',
      ],
      sidebar: [
        {
          label: 'Course Overview',
          link: '/',
        },
        {
          label: '1. Foundations',
          collapsed: false,
          badge: { text: 'Beginner', variant: 'note' },
          items: [
            { label: 'Linear Algebra Essentials', link: '/01-foundations/01-linear-algebra/' },
            { label: 'Neural Networks', link: '/01-foundations/02-neural-networks/' },
            { label: 'Python & PyTorch Primer', link: '/01-foundations/03-python-pytorch-primer/' },
          ],
        },
        {
          label: '2. Before Transformers',
          collapsed: true,
          badge: { text: 'Beginner', variant: 'note' },
          items: [
            { label: 'RNNs & LSTMs', link: '/02-before-transformers/01-rnns-lstms/' },
            { label: 'Seq2Seq & Attention Origins', link: '/02-before-transformers/02-seq2seq-attention/' },
            { label: 'Limitations of Recurrence', link: '/02-before-transformers/03-limitations/' },
          ],
        },
        {
          label: '3. Attention Is All You Need',
          badge: { text: 'Core', variant: 'tip' },
          link: '/03-attention-is-all-you-need/',
        },
        {
          label: '4. Self-Attention',
          badge: { text: 'Core', variant: 'tip' },
          link: '/04-self-attention/',
        },
        {
          label: '5. Multi-Head Architecture',
          badge: { text: 'Core', variant: 'tip' },
          link: '/05-multi-head-architecture/',
        },
        {
          label: '6. Encoder-Decoder',
          badge: { text: 'Core', variant: 'tip' },
          link: '/06-encoder-decoder/',
        },
        {
          label: '7. Tokenization',
          badge: { text: 'Intermediate', variant: 'tip' },
          link: '/07-tokenization/',
        },
        {
          label: '8. Landmark Models',
          collapsed: true,
          badge: { text: 'Advanced', variant: 'caution' },
          items: [
            { label: 'BERT', link: '/08-landmark-models/01-bert/' },
            { label: 'GPT Series', link: '/08-landmark-models/02-gpt-series/' },
            { label: 'T5, LLaMA & Mistral', link: '/08-landmark-models/03-t5-llama-mistral/' },
            { label: 'Architectural Evolution', link: '/08-landmark-models/04-architectural-evolution/' },
          ],
        },
        {
          label: '9. Training Process',
          badge: { text: 'Advanced', variant: 'caution' },
          link: '/09-training-process/',
        },
        {
          label: '10. Efficient Methods',
          badge: { text: 'Advanced', variant: 'caution' },
          link: '/10-efficient-methods/',
        },
        {
          label: '11. RAG & Applications',
          badge: { text: 'Advanced', variant: 'caution' },
          link: '/11-rag-applications/',
        },
        {
          label: '12. Frontier Topics',
          badge: { text: 'Research', variant: 'danger' },
          link: '/12-frontier-topics/',
        },
      ],
      expressiveCode: {
        themes: ['github-dark', 'github-light'],
        styleOverrides: {
          borderRadius: '0.5rem',
          frames: {
            shadowColor: 'transparent',
          },
        },
      },
    }),
  ],
  markdown: {
    remarkPlugins: [remarkMermaid, remarkMath],
    rehypePlugins: [rehypeKatex],
  },
  vite: {
    optimizeDeps: {
      include: ['d3', 'gsap', 'mermaid'],
    },
  },
});