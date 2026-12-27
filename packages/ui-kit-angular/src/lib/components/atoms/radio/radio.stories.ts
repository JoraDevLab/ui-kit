import { Meta, StoryObj } from '@storybook/angular';
import { JuiRadioComponent } from './radio.component';
import { demoStory } from '../../../../../.storybook/demo-story';
import { JuiDemoRadioBasicComponent } from './demo/basic';
import { JuiDemoRadioConfirmComponent } from './demo/confirm';

const meta: Meta<JuiRadioComponent> = {
  title: 'UI Kit/Forms/Radio',
  component: JuiRadioComponent,
  tags: ['autodocs'],
  argTypes: {
    value: { control: 'text', description: 'Value emitted on selection' },
    label: { control: 'text', description: 'Visible label text' },
    active: { control: 'boolean', description: 'Selected state' },
  },
  render: (args) => ({
    props: args,
    template: `<jui-radio [value]="value" [label]="label" [active]="active"></jui-radio>`,
  }),
};

export default meta;
type Story = StoryObj<JuiRadioComponent>;

export const Default: Story = {
  args: { value: 'option-1', label: 'Option 1', active: false },
};

export const Selected: Story = {
  args: { value: 'option-1', label: 'Option 1', active: true },
};

export const RadioList: Story = {
  render: () => ({
    template: `
      <div style="display:flex;flex-direction:column;gap:10px">
        <jui-radio value="kanban" label="Kanban board" [active]="true"></jui-radio>
        <jui-radio value="scrum" label="Scrum sprint" [active]="false"></jui-radio>
        <jui-radio value="timeline" label="Timeline" [active]="false"></jui-radio>
      </div>
    `,
  }),
};

export const DocsBasic: Story = {
  ...demoStory(JuiDemoRadioBasicComponent),
  name: 'Docs: Radio group',
  tags: ['no-screenshot'],
};

export const DocsConfirm: Story = {
  ...demoStory(JuiDemoRadioConfirmComponent),
  name: 'Docs: Confirm before changing',
  tags: ['no-screenshot'],
};
