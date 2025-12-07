/**
 * Creating a sidebar enables you to:
 - create an ordered group of docs
 - render a sidebar for each doc of that group
 - provide next/previous navigation

 The sidebars can be generated from the filesystem, or explicitly defined here.
 */

// @ts-check

/** @type {import('@docusaurus/plugin-content-docs').SidebarsConfig} */
const sidebars = {
  tutorialSidebar: [
    'overview',
    'learning-outcomes',
    {
      type: 'category',
      label: 'Modules',
      items: [
        'modules/ros2',
        'modules/gazebo-unity',
        'modules/nvidia-isaac',
        'modules/vla',
      ],
    },
    'weekly-plan',
    'assessments',
    'capstone',
    'hardware',
    'lab-architecture',
    'on-prem-vs-cloud',
    'risks',
    'sim-to-real',
  ],
};

module.exports = sidebars;