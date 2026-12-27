import { Meta, StoryObj } from '@storybook/angular';
import { JuiToggleComponent } from './toggle.component';
import { demoStory } from '../../../../../.storybook/demo-story';
import { JuiDemoToggleBasicComponent } from './demo/basic';
import { JuiDemoToggleDisabledComponent } from './demo/disabled';

const meta: Meta<JuiToggleComponent> = {
  title: 'UI Kit/Forms/Toggle',
  component: JuiToggleComponent,
  tags: ['autodocs'],
  argTypes: {
    label: { control: 'text', description: 'Label text next to the toggle' },
    description: { control: 'text', description: 'Helper text below the label' },
  },
  render: (args) => ({
    props: args,
    template: `<jui-toggle [label]="label" [description]="description"></jui-toggle>`,
  }),
};

export default meta;
type Story = StoryObj<JuiToggleComponent>;

export const Default: Story = {
  args: { label: 'Enable notifications', description: '' },
};

export const WithDescription: Story = {
  args: {
    label: 'Dark mode',
    description: 'Switch between light and dark theme',
  },
};

export const SettingsList: Story = {
  render: () => ({
    template: `
      <div style="display:flex;flex-direction:column;gap:12px;max-width:360px">
        <jui-toggle label="Push notifications" description="Receive alerts for task updates"></jui-toggle>
        <jui-toggle label="Dark mode" description="Switch to dark theme"></jui-toggle>
        <jui-toggle label="Auto-save" description="Save changes automatically"></jui-toggle>
      </div>
    `,
  }),
};

export const DocsBasic: Story = {
  ...demoStory(JuiDemoToggleBasicComponent),
  name: 'Docs: Settings',
  tags: ['no-screenshot'],
};

export const DocsDisabled: Story = {
  ...demoStory(JuiDemoToggleDisabledComponent),
  name: 'Docs: Dependent switch',
  tags: ['no-screenshot'],
};
