import { Meta, StoryObj } from '@storybook/angular';
import { JuiSettingsGroupComponent, JuiSettingsItem } from './settings-group.component';
import { demoStory } from '../../../../../.storybook/demo-story';
import { JuiDemoSettingsGroupBasicComponent } from './demo/basic';
import { JuiDemoSettingsGroupCustomComponent } from './demo/custom';

const ACCOUNT_ITEMS: JuiSettingsItem[] = [
  { icon: '👤', iconBg: 'linear-gradient(135deg,#6366f1,#8b5cf6)', label: 'Profile', detail: 'John Doe' },
  { icon: '✉️', iconBg: 'linear-gradient(135deg,#3b82f6,#60a5fa)', label: 'Email', detail: 'john@example.com' },
  { icon: '🔒', iconBg: 'linear-gradient(135deg,#64748b,#94a3b8)', label: 'Password', detail: 'Change' },
];

const PREFERENCES_ITEMS: JuiSettingsItem[] = [
  { icon: '🌙', iconBg: 'linear-gradient(135deg,#1e1b4b,#4338ca)', label: 'Dark Mode', type: 'toggle' },
  { icon: '🔔', iconBg: 'linear-gradient(135deg,#d97706,#fbbf24)', label: 'Notifications', type: 'toggle' },
  { icon: '🌐', iconBg: 'linear-gradient(135deg,#059669,#34d399)', label: 'Language', detail: 'English' },
];

const DANGER_ITEMS: JuiSettingsItem[] = [
  { icon: '🗑️', iconBg: 'linear-gradient(135deg,#dc2626,#f87171)', label: 'Delete Account', type: 'danger' },
];

const meta: Meta<JuiSettingsGroupComponent> = {
  title: 'UI Kit/Layout/SettingsGroup',
  component: JuiSettingsGroupComponent,
  tags: ['autodocs'],
  argTypes: {
    title: { control: 'text', description: 'Group heading' },
  },
  render: (args) => ({
    props: { ...args, items: ACCOUNT_ITEMS },
    template: `<jui-settings-group [title]="title" [items]="items" style="max-width:380px;display:block"></jui-settings-group>`,
  }),
};

export default meta;
type Story = StoryObj<JuiSettingsGroupComponent>;

export const Account: Story = {
  args: { title: 'Account' },
};

export const Preferences: Story = {
  render: () => ({
    props: { items: PREFERENCES_ITEMS },
    template: `<jui-settings-group title="Preferences" [items]="items" style="max-width:380px;display:block"></jui-settings-group>`,
  }),
};

export const FullPage: Story = {
  render: () => ({
    props: { accountItems: ACCOUNT_ITEMS, prefItems: PREFERENCES_ITEMS, dangerItems: DANGER_ITEMS },
    template: `
      <div style="display:flex;flex-direction:column;gap:24px;max-width:380px">
        <jui-settings-group title="Account" [items]="accountItems"></jui-settings-group>
        <jui-settings-group title="Preferences" [items]="prefItems"></jui-settings-group>
        <jui-settings-group title="Danger Zone" [items]="dangerItems"></jui-settings-group>
      </div>
    `,
  }),
};

export const DocsBasic: Story = {
  ...demoStory(JuiDemoSettingsGroupBasicComponent),
  name: 'Docs: Account settings',
  tags: ['no-screenshot'],
};

export const DocsCustom: Story = {
  ...demoStory(JuiDemoSettingsGroupCustomComponent),
  name: 'Docs: A custom row',
  tags: ['no-screenshot'],
};
