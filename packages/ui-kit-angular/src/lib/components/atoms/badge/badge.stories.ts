import { Meta, StoryObj } from '@storybook/angular';
import { JuiBadgeComponent, JuiBadgeVariant } from './badge.component';
import { demoStory } from '../../../../../.storybook/demo-story';
import { JuiDemoBadgeVariantsComponent } from './demo/variants';
import { JuiDemoBadgeStatusComponent } from './demo/status';

const meta: Meta<JuiBadgeComponent> = {
  title: 'UI Kit/General/Badge',
  component: JuiBadgeComponent,
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: 'select',
      options: ['brand', 'hero', 'success', 'warning', 'danger', 'info', 'neutral'] satisfies JuiBadgeVariant[],
      description: 'Visual style of the badge',
    },
    showDot: {
      control: 'boolean',
      description: 'Show status dot before the label',
    },
  },
  render: (args) => ({
    props: args,
    template: `<jui-badge [variant]="variant" [showDot]="showDot">Active</jui-badge>`,
  }),
};

export default meta;
type Story = StoryObj<JuiBadgeComponent>;

export const Default: Story = {
  args: { variant: 'brand', showDot: false },
};

export const WithDot: Story = {
  args: { variant: 'success', showDot: true },
  render: (args) => ({
    props: args,
    template: `<jui-badge [variant]="variant" [showDot]="showDot">Live</jui-badge>`,
  }),
};

export const AllVariants: Story = {
  render: () => ({
    template: `
      <div style="display:flex;flex-wrap:wrap;gap:8px;align-items:center">
        <jui-badge variant="brand">Brand</jui-badge>
        <jui-badge variant="hero">Hero</jui-badge>
        <jui-badge variant="success" [showDot]="true">Active</jui-badge>
        <jui-badge variant="warning" [showDot]="true">Pending</jui-badge>
        <jui-badge variant="danger">Danger</jui-badge>
        <jui-badge variant="info">Info</jui-badge>
        <jui-badge variant="neutral">Neutral</jui-badge>
      </div>
    `,
  }),
};

export const DocsVariants: Story = {
  ...demoStory(JuiDemoBadgeVariantsComponent),
  name: 'Docs: Variants',
  tags: ['no-screenshot'],
};

export const DocsStatus: Story = {
  ...demoStory(JuiDemoBadgeStatusComponent),
  name: 'Docs: Status with a dot',
  tags: ['no-screenshot'],
};
