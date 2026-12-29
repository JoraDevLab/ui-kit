import { Meta, StoryObj } from '@storybook/angular';
import { JuiSidebarComponent } from './sidebar.component';
import { juiImage } from '../../../icons/icon.types';
import { demoStory } from '../../../../../.storybook/demo-story';
import { JuiDemoSidebarBasicComponent } from './demo/basic';
import { JuiDemoSidebarCollapsedComponent } from './demo/collapsed';

/** Full-colour brand mark: the case `juiImage()` exists for, unlike mono `juiMask()`. */
const BRAND_MARK_SVG =
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><rect width="20" height="20" x="2" y="2" rx="6" fill="#7c3aed"/><path fill="#f5b301" d="M13 5 7 13h4l-1 6 6-8h-4l1-6Z"/></svg>';
const BRAND_IMAGE_URL = `data:image/svg+xml,${encodeURIComponent(BRAND_MARK_SVG)}`;

const NAV_SECTIONS = [
  {
    title: 'Main',
    links: [
      { label: 'Dashboard', href: '#/dashboard', icon: '🏠', active: true },
      { label: 'Projects', href: '#/projects', icon: '📊' },
      { label: 'Members', href: '#/members', icon: '👥' },
    ],
  },
  {
    title: 'Manage',
    links: [
      { label: 'Schedule', href: '#/schedule', icon: '📅' },
      { label: 'Reports', href: '#/reports', icon: '📈' },
    ],
  },
  {
    title: 'Settings',
    links: [{ label: 'Preferences', href: '#/settings', icon: '⚙️' }],
  },
];

const meta: Meta<JuiSidebarComponent> = {
  title: 'UI Kit/Layout/Sidebar',
  component: JuiSidebarComponent,
  tags: ['autodocs'],
  argTypes: {
    brandName: { control: 'text', description: 'App / brand name' },
    brandIcon: { control: 'text', description: 'Brand glyph: text, or a value from juiMask()/juiSvg()' },
    brandVersion: { control: 'text', description: 'Version label shown below brand name' },
    collapsed: { control: 'boolean', description: 'Collapsed (icon-only) mode' },
    activeHref: { control: 'text', description: 'Current route href for active link highlight' },
  },
  render: (args) => ({
    props: { ...args, sections: NAV_SECTIONS },
    template: `
      <div style="height:600px;display:flex">
        <jui-sidebar
          [brandName]="brandName"
          [brandIcon]="brandIcon"
          [brandVersion]="brandVersion"
          [sections]="sections"
          [collapsed]="collapsed"
          [activeHref]="activeHref"
        ></jui-sidebar>
      </div>
    `,
  }),
};

export default meta;
type Story = StoryObj<JuiSidebarComponent>;

export const Default: Story = {
  args: {
    brandName: 'Acme',
    brandIcon: '⚡',
    brandVersion: 'v1.0',
    collapsed: false,
    activeHref: '#/dashboard',
  },
};

export const Collapsed: Story = {
  args: {
    brandName: 'Acme',
    brandIcon: '⚡',
    brandVersion: 'v1.0',
    collapsed: true,
    activeHref: '#/dashboard',
  },
};

export const WithImageIcon: Story = {
  args: {
    brandName: 'Acme',
    brandIcon: juiImage(BRAND_IMAGE_URL),
    brandVersion: 'v1.0',
    collapsed: false,
    activeHref: '#/dashboard',
  },
};

export const DocsBasic: Story = {
  ...demoStory(JuiDemoSidebarBasicComponent),
  name: 'Docs: Basic',
  tags: ['no-screenshot'],
};

export const DocsCollapsed: Story = {
  ...demoStory(JuiDemoSidebarCollapsedComponent),
  name: 'Docs: Collapsed rail and footer',
  tags: ['no-screenshot'],
};
