import { Meta, StoryObj } from '@storybook/angular';
import { JuiRadioGroupComponent } from './radio-group.component';
import { JuiRadioComponent } from '../radio/radio.component';

/** `value` is story state for the radios' `[active]`; the group itself has no value. */
type RadioGroupStoryArgs = JuiRadioGroupComponent & { value: string };

const meta: Meta<RadioGroupStoryArgs> = {
  title: 'UI Kit/Forms/RadioGroup',
  component: JuiRadioGroupComponent,
  tags: ['autodocs'],
  argTypes: {
    value: { control: 'text', description: 'Story state: the radio shown as active' },
  },
};

export default meta;
type Story = StoryObj<RadioGroupStoryArgs>;

export const Default: Story = {
  args: { value: 'kanban' },
  render: (args) => ({
    props: args,
    moduleMetadata: { imports: [JuiRadioComponent] },
    template: `
      <jui-radio-group>
        <jui-radio value="kanban" label="Kanban board" [active]="value === 'kanban'"></jui-radio>
        <jui-radio value="scrum" label="Scrum sprint" [active]="value === 'scrum'"></jui-radio>
        <jui-radio value="timeline" label="Timeline" [active]="value === 'timeline'"></jui-radio>
      </jui-radio-group>
    `,
  }),
};

export const NoneSelected: Story = {
  args: { value: '' },
  render: (args) => ({
    props: args,
    moduleMetadata: { imports: [JuiRadioComponent] },
    template: `
      <jui-radio-group>
        <jui-radio value="kanban" label="Kanban board" [active]="false"></jui-radio>
        <jui-radio value="scrum" label="Scrum sprint" [active]="false"></jui-radio>
        <jui-radio value="timeline" label="Timeline" [active]="false"></jui-radio>
      </jui-radio-group>
    `,
  }),
};
