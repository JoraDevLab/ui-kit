import { Meta, StoryObj, moduleMetadata } from '@storybook/angular';
import { JuiChipComponent } from './chip.component';
import { demoStory } from '../../../../../.storybook/demo-story';
import { JuiDemoChipBasicComponent } from './demo/basic';
import { JuiDemoChipFilterGroupComponent } from './demo/filter-group';
import { JuiDemoChipStatusDotComponent } from './demo/status-dot';

const meta: Meta<JuiChipComponent> = {
  title: 'UI Kit/General/Chip',
  component: JuiChipComponent,
  tags: ['autodocs'],
  argTypes: {
    active: {
      control: 'boolean',
      description: 'Whether the chip is selected/active',
    },
    dotStatus: {
      control: 'select',
      options: [null, 'success', 'warning', 'danger', 'info', 'brand'],
      description: 'Status dot variant (null = no dot)',
    },
  },
  render: (args) => ({
    props: args,
    template: `<button juiChip [active]="active" [dotStatus]="dotStatus">All</button>`,
  }),
};

export default meta;
type Story = StoryObj<JuiChipComponent>;

export const Default: Story = {
  args: { active: false, dotStatus: null },
};

export const Active: Story = {
  args: { active: true, dotStatus: null },
  render: (args) => ({
    props: args,
    template: `<button juiChip [active]="active">Active</button>`,
  }),
};

export const WithDot: Story = {
  tags: ['matrix'],
  args: { active: true, dotStatus: 'success' },
  render: (args) => ({
    props: args,
    template: `<button juiChip [active]="active" [dotStatus]="dotStatus">Online</button>`,
  }),
};

export const FilterRow: Story = {
  tags: ['matrix'],
  render: () => ({
    template: `
      <div style="display:flex;gap:6px;flex-wrap:wrap">
        <button juiChip [active]="true">All</button>
        <button juiChip>Open</button>
        <button juiChip>In progress</button>
        <button juiChip>Done</button>
        <button juiChip>Archived</button>
      </div>
    `,
  }),
};

/** Active and idle chips, with and without a status dot. */
export const NativeButton: Story = {
  tags: ['matrix'],
  decorators: [moduleMetadata({ imports: [JuiChipComponent] })],
  render: () => ({
    template: `
      <div style="display:flex;gap:6px;flex-wrap:wrap">
        <button juiChip [active]="true">All</button>
        <button juiChip>Open</button>
        <button juiChip dotStatus="success">Done</button>
        <button juiChip [active]="true" dotStatus="warning">Blocked</button>
      </div>
    `,
  }),
};

export const DocsBasic: Story = {
  ...demoStory(JuiDemoChipBasicComponent),
  name: 'Docs: Basic',
  tags: ['no-screenshot'],
};

export const DocsFilterGroup: Story = {
  ...demoStory(JuiDemoChipFilterGroupComponent),
  name: 'Docs: Filter group',
  tags: ['no-screenshot'],
};

export const DocsStatusDot: Story = {
  ...demoStory(JuiDemoChipStatusDotComponent),
  name: 'Docs: Status dot',
  tags: ['no-screenshot'],
};
