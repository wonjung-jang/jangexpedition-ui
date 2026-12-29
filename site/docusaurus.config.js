// @ts-check

/** @type {import('@docusaurus/types').Config} */
export default {
  title: '@jangexpedition/ui',
  tagline: '개인적으로 만드는 여러 프로젝트에서 함께 쓰는 디자인 시스템',
  url: 'https://ui.jangexpedition.com',
  baseUrl: '/',
  onBrokenLinks: 'throw',
  i18n: { defaultLocale: 'ko', locales: ['ko'] },
  presets: [
    [
      'classic',
      {
        docs: { routeBasePath: '/', sidebarPath: './sidebars.js' },
        blog: false,
        theme: { customCss: './src/css/custom.css' },
      },
    ],
  ],
  themeConfig: {
    colorMode: { respectPrefersColorScheme: true },
    navbar: {
      title: '@jangexpedition/ui',
      items: [
        { href: 'https://www.npmjs.com/package/@jangexpedition/ui', label: 'npm', position: 'right' },
        { href: 'https://jangexpedition.com', label: '블로그', position: 'right' },
      ],
    },
  },
}
