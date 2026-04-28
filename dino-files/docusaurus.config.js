// @ts-check
// Note: type annotations allow type checking and IDEs autocompletion

const lightCodeTheme = require('prism-react-renderer/themes/github');
const darkCodeTheme = require('prism-react-renderer/themes/dracula');

/** @type {import('@docusaurus/types').Config} */
const config = {
  title: 'Elotl Documentation',
  tagline: 'Kubernetes node management simplified',
  favicon: 'img/favicon.ico',
  themes: ['@docusaurus/theme-mermaid'],
  markdown: {
    mermaid: true,
  },

  // Set the production url of your site here
  url: 'https://docs.elotl.co',
  // Set the /<baseUrl>/ pathname under which your site is served
  // For GitHub pages deployment, it is often '/<projectName>/'
  baseUrl: '/',
  trailingSlash: true,

  // GitHub pages deployment config.
  // If you aren't using GitHub pages, you don't need these.
  organizationName: 'elotl', // Usually your GitHub org/user name.
  projectName: 'docs', // Usually your repo name.

  onBrokenLinks: 'warn',
  onBrokenMarkdownLinks: 'warn',

  // Even if you don't use internalization, you can use this field to set useful
  // metadata like html lang. For example, if your site is Chinese, you may want
  // to replace "en" with "zh-Hans".
  i18n: {
    defaultLocale: 'en',
    locales: ['en'],
  },

  presets: [
    [
      'classic',
      /** @type {import('@docusaurus/preset-classic').Options} */
      ({
        docs: {
          routeBasePath: '/',
          sidebarPath: require.resolve('./sidebars.js'),
          // Please change this to your repo.
          // Remove this to remove the "edit this page" links.
          breadcrumbs: true,
          // editUrl:
          //   'https://github.com/elotl/docs',
          sidebarCollapsible: true,
        },
        // blog: {
        //   showReadingTime: true,
        //   // Please change this to your repo.
        //   // Remove this to remove the "edit this page" links.
        //   editUrl:
        //     'https://github.com/elotl/docs',
        // },
        theme: {
          customCss: require.resolve('./src/css/custom.css'),
        },
      }),
    ],
  ],
  plugins:[
    [
      '@docusaurus/plugin-content-docs',
      {
        id: 'luna',
        path: 'luna',
        routeBasePath: 'luna',
        sidebarPath: require.resolve('./sidebarsLuna.js'),
        breadcrumbs: false,
        includeCurrentVersion: false,
        // ... other options
      }
    ],
    [
      '@docusaurus/plugin-content-docs',
      {
        id: 'nova',
        path: 'nova',
        routeBasePath: 'nova',
        breadcrumbs: false,
        sidebarPath: require.resolve('./sidebarsNova.js'),
        includeCurrentVersion: false,
        // ... other options
      }
    ],
    [
      require.resolve("@easyops-cn/docusaurus-search-local"),
      {
        hashed: true,
        indexBlog: false,
        docsRouteBasePath: ["/", "luna", "nova"],
        docsPluginIdForPreferredVersion: "default",
        searchContextByPaths: ["luna", "nova"],
        useAllContextsWithNoSearchContext: true,
      },
    ],
  ],
  themeConfig:
    /** @type {import('@docusaurus/preset-classic').ThemeConfig} */
    ({
      // Replace with your project's social card
      image: 'img/docusaurus-social-card.jpg',
      docs: {
        sidebar: {
          hideable: true,
        },
      },
      navbar: {
        title: '',
        logo: {
          alt: 'Elotl',
          src: 'img/logo.png',
          href: 'https://www.elotl.co'
        },
        items: [
          {
            type: 'doc',
            docId: 'index',
            position: 'left',
            label: 'Overview',
          },
          {
            to: '/luna/intro', // To highlight the navbar item, you must link to a document, not a top-level directory
            position: 'left',
            label: 'Luna: Cluster Autoscaler',
            activeBaseRegex: `/luna/`,
        },
        {
          type: 'docsVersionDropdown',
          position: 'left',
          dropdownActiveClassDisabled: true,
          docsPluginId: 'luna'
        },
        {
          to: '/nova/intro', // To highlight the navbar item, you must link to a document, not a top-level directory
          position: 'left',
          label: 'Nova: Federated Orchestrator',
          activeBaseRegex: `/nova/`,
      },
      {
        type: 'docsVersionDropdown',
        position: 'left',
        dropdownActiveClassDisabled: true,
        docsPluginId: 'nova'
      },
          // {to: '/blog', label: 'Blog', position: 'left'},
          // {
          //   href: 'https://github.com/elotl/docs',
          //   label: 'GitHub',
          //   position: 'right',
          // },
        ],
      },
      footer: {
        style: 'dark',
        links: [
          {
            title: 'Docs',
            items: [
              {
                label: 'Overview',
                to: '/',
              },
              {
                to: '/luna/intro', // To highlight the navbar item, you must link to a document, not a top-level directory
                position: 'left',
                label: 'Luna: Cluster Autoscaler',
                activeBaseRegex: `/luna/`,
            },
            {
              to: '/nova/intro', // To highlight the navbar item, you must link to a document, not a top-level directory
              position: 'left',
              label: 'Nova: Federated Orchestrator',
              activeBaseRegex: `/nova/`,
          },
            ],
          },
          {
            title: 'Community',
            items: [
              // {
              //   label: 'Stack Overflow',
              //   href: 'https://stackoverflow.com/questions/tagged/docusaurus',
              // },
              // {
              //   label: 'Discord',
              //   href: 'https://discordapp.com/invite/docusaurus',
              // },
              {
                label: 'Twitter',
                href: 'https://twitter.com/ElotlInc',
              },
            ],
          },
          // {
          //   title: 'More',
          //   items: [
          //     // {
          //     //   label: 'Blog',
          //     //   to: '/blog',
          //     // },
          //     {
          //       label: 'GitHub',
          //       href: 'https://github.com/elotl/docs',
          //     },
          //   ],
          // },
        ],
        copyright: `Copyright © ${new Date().getFullYear()} Elotl, Inc. Built with Docusaurus.`,
      },
      prism: {
        theme: lightCodeTheme,
        darkTheme: darkCodeTheme,
      },
    }),
};

module.exports = config;
