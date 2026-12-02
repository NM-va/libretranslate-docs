// @ts-check
import apiSidebar from './docs/api/sidebar.ts';

/** @type {import('@docusaurus/plugin-content-docs').SidebarsConfig} */
const sidebars = {
  tutorialSidebar: [
    'intro',
    {
      type: 'category',
      label: 'Справочник API',
      collapsed: false,
      items: apiSidebar,
    },
  ],
};

export default sidebars;
