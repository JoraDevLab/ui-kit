import { Meta, StoryObj } from '@storybook/angular';
import { JuiChipGroupComponent, JuiChipGroupMode } from './chip-group.component';
import { JuiChipComponent } from '../chip/chip.component';

const meta: Meta<JuiChipGroupComponent> = {
  title: 'UI Kit/General/ChipGroup',
  component: JuiChipGroupComponent,
  tags: ['autodocs'],
  argTypes: {
    mode: {
      control: 'radio',
      options: ['single', 'multi'] satisfies JuiChipGroupMode[],
      description: 'Selection mode: single or multi',
    },
  },
};

export default meta;
type Story = StoryObj<JuiChipGroupComponent>;

export const Single: Story = {
  args: { mode: 'single' },
  render: (args) => ({
    props: args,
    moduleMetadata: { imports: [JuiChipComponent] },
    template: `
      <jui-chip-group [mode]="mode">
        <button juiChip [active]="true">All</button>
        <button juiChip>Open</button>
        <button juiChip>Done</button>
      </jui-chip-group>
    `,
  }),
};

export const Multi: Story = {
  args: { mode: 'multi' },
  render: (args) => ({
    props: args,
    moduleMetadata: { imports: [JuiChipComponent] },
    template: `
      <jui-chip-group [mode]="mode">
        <button juiChip [active]="true">Design</button>
        <button juiChip [active]="true">Engineering</button>
        <button juiChip>Marketing</button>
        <button juiChip>Research</button>
      </jui-chip-group>
    `,
  }),
};
