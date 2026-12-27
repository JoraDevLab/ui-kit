import { Meta, StoryObj } from '@storybook/angular';
import { JuiCheckboxComponent } from './checkbox.component';
import { demoStory } from '../../../../../.storybook/demo-story';
import { JuiDemoCheckboxBasicComponent } from './demo/basic';
import { JuiDemoCheckboxConsentComponent } from './demo/consent';

const meta: Meta<JuiCheckboxComponent> = {
  title: 'UI Kit/Forms/Checkbox',
  component: JuiCheckboxComponent,
  tags: ['autodocs'],
  argTypes: {
    label: { control: 'text', description: 'Label text next to the checkbox' },
  },
  render: (args) => ({
    props: args,
    template: `<jui-checkbox [label]="label"></jui-checkbox>`,
  }),
};

export default meta;
type Story = StoryObj<JuiCheckboxComponent>;

export const Default: Story = {
  args: { label: 'Accept terms and conditions' },
};

export const Group: Story = {
  render: () => ({
    template: `
      <div style="display:flex;flex-direction:column;gap:10px">
        <jui-checkbox label="Design"></jui-checkbox>
        <jui-checkbox label="Engineering"></jui-checkbox>
        <jui-checkbox label="Marketing"></jui-checkbox>
        <jui-checkbox label="Research"></jui-checkbox>
      </div>
    `,
  }),
};

export const DocsBasic: Story = {
  ...demoStory(JuiDemoCheckboxBasicComponent),
  name: 'Docs: Group',
  tags: ['no-screenshot'],
};

export const DocsConsent: Story = {
  ...demoStory(JuiDemoCheckboxConsentComponent),
  name: 'Docs: Required consent',
  tags: ['no-screenshot'],
};
