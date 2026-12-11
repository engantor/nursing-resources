import { defineConfig } from 'vitepress'

// GitHub Pages project sites are served from /<repo-name>/.
// If you rename the repo or use a custom domain, update `base`.
const repo = 'nursing-resources'
const owner = 'engantor'

export default defineConfig({
  lang: 'en-AU',
  title: 'Nursing Student Resources',
  description: 'An unofficial community wiki of free and legal resources for nursing students at Victoria University (VU) and across Australia.',
  base: `/${repo}/`,
  cleanUrls: true,
  lastUpdated: true,

  head: [['meta', { name: 'theme-color', content: '#0f766e' }]],

  themeConfig: {
    nav: [
      { text: 'Home', link: '/' },
      { text: 'Entry format', link: '/entry-format' },
      { text: 'Disclaimer', link: '/disclaimer' },
      { text: 'Contribute', link: `https://github.com/${owner}/${repo}/blob/main/README.md` }
    ],

    sidebar: [
      {
        text: 'Resources',
        items: [
          { text: 'VU pathway: Diploma → Bachelor', link: '/vu-pathway' },
          { text: 'Getting started', link: '/getting-started' },
          { text: 'Study skills', link: '/study-skills' },
          { text: 'Textbooks & references', link: '/textbooks-references' },
          { text: 'Anatomy & physiology', link: '/anatomy-physiology' },
          { text: 'Pharmacology & drug calcs', link: '/pharmacology' },
          { text: 'Clinical skills', link: '/clinical-skills' },
          { text: 'Placement survival', link: '/placement' },
          { text: 'Tools', link: '/tools' }
        ]
      },
      {
        text: 'About',
        items: [
          { text: 'Entry format & tags', link: '/entry-format' },
          { text: 'Disclaimer', link: '/disclaimer' }
        ]
      }
    ],

    search: { provider: 'local' },

    editLink: {
      pattern: `https://github.com/${owner}/${repo}/edit/main/docs/:path`,
      text: 'Suggest an edit to this page'
    },

    socialLinks: [{ icon: 'github', link: `https://github.com/${owner}/${repo}` }],

    footer: {
      message: 'Study aid only; always follow your course and facility guidelines. <a href="/nursing-resources/disclaimer">Disclaimer</a>',
      copyright: 'Content contributed by the community.'
    },

    outline: { level: [2, 3], label: 'On this page' }
  }
})
