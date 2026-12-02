// @ts-check
import {themes as prismThemes} from 'prism-react-renderer';
import {createInfoPageMD} from 'docusaurus-plugin-openapi-docs/lib/markdown';


/** @type {import('@docusaurus/types').Config} */
const config = {
  title: 'LibreTranslate API',
  tagline: 'Документация разработчика и справочник REST API',
  favicon: 'img/favicon.ico',

  url: 'https://example.com',
  baseUrl: '/',

  onBrokenLinks: 'warn',
  onBrokenMarkdownLinks: 'warn',

  i18n: {
    defaultLocale: 'ru',
    locales: ['ru'],
  },

  presets: [
    [
      'classic',
      /** @type {import('@docusaurus/preset-classic').Options} */
      ({
        docs: {
          sidebarPath: './sidebars.js',
          docItemComponent: '@theme/ApiItem',
          /** @param {any} args */
          sidebarItemsGenerator: async ({defaultSidebarItemsGenerator, ...args}) => {
            const sidebarItems = await defaultSidebarItemsGenerator(args);
            return sidebarItems.map((/** @type {any} */ item) => {
              if (item.type === 'category' && item.label === 'api') {
                return {
                  ...item,
                  label: 'Методы API',
                  items: item.items.map((/** @type {any} */ subItem) =>
                    subItem.type === 'doc' && subItem.id === 'api/libretranslate-api'
                      ? {...subItem, label: 'Обзор API'}
                      : subItem
                  ),
                };
              }
              return item;
            });
          },
        },
        blog: false,
        theme: {
          customCss: './src/css/custom.css',
        },
      }),
    ],
  ],

  plugins: [
    [
      'docusaurus-plugin-openapi-docs',
      {
        id: 'api',
        docsPluginId: 'classic',
        config: {
          libretranslate: {
            specPath: '../openapi/openapi.yaml',
            outputDir: 'docs/api',
            sidebarOptions: {
              groupPathsBy: 'tag',
            },
          },
        },
      },
    ],
  ],

  themes: ['docusaurus-theme-openapi-docs'],

  themeConfig:
    /** @type {import('@docusaurus/preset-classic').ThemeConfig} */
    ({
      navbar: {
        title: 'LibreTranslate API',
        logo: {
          alt: 'LibreTranslate Logo',
          src: 'img/logo.svg',
        },
        items: [
          {
            type: 'docSidebar',
            sidebarId: 'tutorialSidebar',
            position: 'left',
            label: 'Руководство',
          },
          {
            to: '/docs/api/libretranslate-api',
            label: 'Справочник API',
            position: 'left',
          },
          {
            href: 'https://github.com',
            label: 'GitHub',
            position: 'right',
          },
        ],
      },
      footer: {
        style: 'dark',
        links: [
          {
            title: 'Документация',
            items: [
              {
                label: 'Быстрый старт',
                to: '/docs/intro',
              },
              {
                label: 'Справочник API',
                to: '/docs/api/libretranslate-api',
              },
            ],
          },
        ],
        copyright: `Документация LibreTranslate API (Docs-as-Code Portfolio). Собрано на Docusaurus.`,
      },
      prism: {
        theme: prismThemes.github,
        darkTheme: prismThemes.dracula,
        additionalLanguages: ['bash', 'json', 'python'],
      },
    }),
};

export default config;
