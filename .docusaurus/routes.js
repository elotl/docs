import React from 'react';
import ComponentCreator from '@docusaurus/ComponentCreator';

export default [
  {
    path: '/__docusaurus/debug',
    component: ComponentCreator('/__docusaurus/debug', 'ef4'),
    exact: true
  },
  {
    path: '/__docusaurus/debug/config',
    component: ComponentCreator('/__docusaurus/debug/config', '7d9'),
    exact: true
  },
  {
    path: '/__docusaurus/debug/content',
    component: ComponentCreator('/__docusaurus/debug/content', 'd89'),
    exact: true
  },
  {
    path: '/__docusaurus/debug/globalData',
    component: ComponentCreator('/__docusaurus/debug/globalData', '204'),
    exact: true
  },
  {
    path: '/__docusaurus/debug/metadata',
    component: ComponentCreator('/__docusaurus/debug/metadata', '49c'),
    exact: true
  },
  {
    path: '/__docusaurus/debug/registry',
    component: ComponentCreator('/__docusaurus/debug/registry', '1be'),
    exact: true
  },
  {
    path: '/__docusaurus/debug/routes',
    component: ComponentCreator('/__docusaurus/debug/routes', 'f13'),
    exact: true
  },
  {
    path: '/markdown-page',
    component: ComponentCreator('/markdown-page', '5d4'),
    exact: true
  },
  {
    path: '/luna/v0.4.0',
    component: ComponentCreator('/luna/v0.4.0', '230'),
    routes: [
      {
        path: '/luna/v0.4.0/configuration',
        component: ComponentCreator('/luna/v0.4.0/configuration', '2ab'),
        exact: true,
        sidebar: "sidebarsLuna"
      },
      {
        path: '/luna/v0.4.0/Install/eks',
        component: ComponentCreator('/luna/v0.4.0/Install/eks', '15f'),
        exact: true,
        sidebar: "sidebarsLuna"
      },
      {
        path: '/luna/v0.4.0/Install/gke',
        component: ComponentCreator('/luna/v0.4.0/Install/gke', 'dad'),
        exact: true,
        sidebar: "sidebarsLuna"
      },
      {
        path: '/luna/v0.4.0/intro',
        component: ComponentCreator('/luna/v0.4.0/intro', 'fa2'),
        exact: true,
        sidebar: "sidebarsLuna"
      },
      {
        path: '/luna/v0.4.0/metrics',
        component: ComponentCreator('/luna/v0.4.0/metrics', '8f9'),
        exact: true,
        sidebar: "sidebarsLuna"
      },
      {
        path: '/luna/v0.4.0/node-management',
        component: ComponentCreator('/luna/v0.4.0/node-management', '282'),
        exact: true,
        sidebar: "sidebarsLuna"
      },
      {
        path: '/luna/v0.4.0/troubleshooting',
        component: ComponentCreator('/luna/v0.4.0/troubleshooting', 'fa0'),
        exact: true,
        sidebar: "sidebarsLuna"
      },
      {
        path: '/luna/v0.4.0/Tutorials/eks-poc-testing',
        component: ComponentCreator('/luna/v0.4.0/Tutorials/eks-poc-testing', '854'),
        exact: true,
        sidebar: "sidebarsLuna"
      },
      {
        path: '/luna/v0.4.0/Tutorials/gke-poc-testing',
        component: ComponentCreator('/luna/v0.4.0/Tutorials/gke-poc-testing', '684'),
        exact: true,
        sidebar: "sidebarsLuna"
      }
    ]
  },
  {
    path: '/luna/v0.4.3',
    component: ComponentCreator('/luna/v0.4.3', '36f'),
    routes: [
      {
        path: '/luna/v0.4.3/configuration',
        component: ComponentCreator('/luna/v0.4.3/configuration', '40d'),
        exact: true,
        sidebar: "sidebarsLuna"
      },
      {
        path: '/luna/v0.4.3/install/eks',
        component: ComponentCreator('/luna/v0.4.3/install/eks', 'a92'),
        exact: true,
        sidebar: "sidebarsLuna"
      },
      {
        path: '/luna/v0.4.3/install/gke',
        component: ComponentCreator('/luna/v0.4.3/install/gke', '118'),
        exact: true,
        sidebar: "sidebarsLuna"
      },
      {
        path: '/luna/v0.4.3/install/logs',
        component: ComponentCreator('/luna/v0.4.3/install/logs', 'de8'),
        exact: true,
        sidebar: "sidebarsLuna"
      },
      {
        path: '/luna/v0.4.3/intro',
        component: ComponentCreator('/luna/v0.4.3/intro', 'c6e'),
        exact: true,
        sidebar: "sidebarsLuna"
      },
      {
        path: '/luna/v0.4.3/metrics',
        component: ComponentCreator('/luna/v0.4.3/metrics', '2e6'),
        exact: true,
        sidebar: "sidebarsLuna"
      },
      {
        path: '/luna/v0.4.3/node-management',
        component: ComponentCreator('/luna/v0.4.3/node-management', '09b'),
        exact: true,
        sidebar: "sidebarsLuna"
      },
      {
        path: '/luna/v0.4.3/troubleshooting',
        component: ComponentCreator('/luna/v0.4.3/troubleshooting', '2db'),
        exact: true,
        sidebar: "sidebarsLuna"
      },
      {
        path: '/luna/v0.4.3/Tutorials/eks-poc-testing',
        component: ComponentCreator('/luna/v0.4.3/Tutorials/eks-poc-testing', 'de1'),
        exact: true,
        sidebar: "sidebarsLuna"
      },
      {
        path: '/luna/v0.4.3/Tutorials/gke-poc-testing',
        component: ComponentCreator('/luna/v0.4.3/Tutorials/gke-poc-testing', '7b3'),
        exact: true,
        sidebar: "sidebarsLuna"
      }
    ]
  },
  {
    path: '/luna/v0.4.4',
    component: ComponentCreator('/luna/v0.4.4', 'a7d'),
    routes: [
      {
        path: '/luna/v0.4.4/configuration',
        component: ComponentCreator('/luna/v0.4.4/configuration', '11f'),
        exact: true,
        sidebar: "sidebarsLuna"
      },
      {
        path: '/luna/v0.4.4/install/eks',
        component: ComponentCreator('/luna/v0.4.4/install/eks', 'bf6'),
        exact: true,
        sidebar: "sidebarsLuna"
      },
      {
        path: '/luna/v0.4.4/install/gke',
        component: ComponentCreator('/luna/v0.4.4/install/gke', '29b'),
        exact: true,
        sidebar: "sidebarsLuna"
      },
      {
        path: '/luna/v0.4.4/install/logs',
        component: ComponentCreator('/luna/v0.4.4/install/logs', 'e8b'),
        exact: true,
        sidebar: "sidebarsLuna"
      },
      {
        path: '/luna/v0.4.4/intro',
        component: ComponentCreator('/luna/v0.4.4/intro', '74d'),
        exact: true,
        sidebar: "sidebarsLuna"
      },
      {
        path: '/luna/v0.4.4/metrics',
        component: ComponentCreator('/luna/v0.4.4/metrics', 'a79'),
        exact: true,
        sidebar: "sidebarsLuna"
      },
      {
        path: '/luna/v0.4.4/node-management',
        component: ComponentCreator('/luna/v0.4.4/node-management', '077'),
        exact: true,
        sidebar: "sidebarsLuna"
      },
      {
        path: '/luna/v0.4.4/troubleshooting',
        component: ComponentCreator('/luna/v0.4.4/troubleshooting', 'eea'),
        exact: true,
        sidebar: "sidebarsLuna"
      },
      {
        path: '/luna/v0.4.4/Tutorials/eks-poc-testing',
        component: ComponentCreator('/luna/v0.4.4/Tutorials/eks-poc-testing', 'aeb'),
        exact: true,
        sidebar: "sidebarsLuna"
      },
      {
        path: '/luna/v0.4.4/Tutorials/gke-poc-testing',
        component: ComponentCreator('/luna/v0.4.4/Tutorials/gke-poc-testing', '086'),
        exact: true,
        sidebar: "sidebarsLuna"
      }
    ]
  },
  {
    path: '/luna',
    component: ComponentCreator('/luna', 'f37'),
    routes: [
      {
        path: '/luna/configuration',
        component: ComponentCreator('/luna/configuration', '372'),
        exact: true,
        sidebar: "sidebarsLuna"
      },
      {
        path: '/luna/install/eks',
        component: ComponentCreator('/luna/install/eks', 'ee2'),
        exact: true,
        sidebar: "sidebarsLuna"
      },
      {
        path: '/luna/install/gke',
        component: ComponentCreator('/luna/install/gke', '735'),
        exact: true,
        sidebar: "sidebarsLuna"
      },
      {
        path: '/luna/install/logs',
        component: ComponentCreator('/luna/install/logs', '239'),
        exact: true,
        sidebar: "sidebarsLuna"
      },
      {
        path: '/luna/intro',
        component: ComponentCreator('/luna/intro', 'e8d'),
        exact: true,
        sidebar: "sidebarsLuna"
      },
      {
        path: '/luna/metrics',
        component: ComponentCreator('/luna/metrics', '064'),
        exact: true,
        sidebar: "sidebarsLuna"
      },
      {
        path: '/luna/node-management',
        component: ComponentCreator('/luna/node-management', 'cea'),
        exact: true,
        sidebar: "sidebarsLuna"
      },
      {
        path: '/luna/troubleshooting',
        component: ComponentCreator('/luna/troubleshooting', '8dc'),
        exact: true,
        sidebar: "sidebarsLuna"
      },
      {
        path: '/luna/Tutorials/eks-poc-testing',
        component: ComponentCreator('/luna/Tutorials/eks-poc-testing', '45d'),
        exact: true,
        sidebar: "sidebarsLuna"
      },
      {
        path: '/luna/Tutorials/gke-poc-testing',
        component: ComponentCreator('/luna/Tutorials/gke-poc-testing', '76d'),
        exact: true,
        sidebar: "sidebarsLuna"
      }
    ]
  },
  {
    path: '/nova',
    component: ComponentCreator('/nova', 'b88'),
    routes: [
      {
        path: '/nova/installation',
        component: ComponentCreator('/nova/installation', 'ed9'),
        exact: true,
        sidebar: "sidebarsNova"
      },
      {
        path: '/nova/intro',
        component: ComponentCreator('/nova/intro', '092'),
        exact: true,
        sidebar: "sidebarsNova"
      },
      {
        path: '/nova/quick_start',
        component: ComponentCreator('/nova/quick_start', 'd23'),
        exact: true,
        sidebar: "sidebarsNova"
      },
      {
        path: '/nova/Testing/poc-annotation-based-scheduling',
        component: ComponentCreator('/nova/Testing/poc-annotation-based-scheduling', '51b'),
        exact: true,
        sidebar: "sidebarsNova"
      },
      {
        path: '/nova/Testing/poc-policy-based-scheduling',
        component: ComponentCreator('/nova/Testing/poc-policy-based-scheduling', '28a'),
        exact: true,
        sidebar: "sidebarsNova"
      },
      {
        path: '/nova/Testing/poc-smart-scheduling',
        component: ComponentCreator('/nova/Testing/poc-smart-scheduling', '792'),
        exact: true,
        sidebar: "sidebarsNova"
      },
      {
        path: '/nova/troubleshooting',
        component: ComponentCreator('/nova/troubleshooting', '3cc'),
        exact: true,
        sidebar: "sidebarsNova"
      }
    ]
  },
  {
    path: '/',
    component: ComponentCreator('/', '05e'),
    routes: [
      {
        path: '/',
        component: ComponentCreator('/', '7d9'),
        exact: true,
        sidebar: "tutorialSidebar"
      }
    ]
  },
  {
    path: '*',
    component: ComponentCreator('*'),
  },
];
