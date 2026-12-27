import { Meta, StoryObj } from '@storybook/angular';
import { JuiStatCardComponent, JuiStatCardVariant } from './stat-card.component';
import { demoStory } from '../../../../../.storybook/demo-story';
import { JuiDemoStatCardGridComponent } from './demo/grid';
import { JuiDemoStatCardVariantsComponent } from './demo/variants';

const meta: Meta<JuiStatCardComponent> = {
  title: 'UI Kit/Data Display/StatCard',
  component: JuiStatCardComponent,
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: 'select',
      options: ['default', 'hero', 'tinted'] satisfies JuiStatCardVariant[],
    },
    deltaDirection: {
      control: 'select',
      options: ['up', 'down', ''],
    },
  },
};

export default meta;
type Story = StoryObj<JuiStatCardComponent>;

export const Default: Story = {
  args: {
    icon: '📊',
    label: 'Tasks',
    value: '24',
  },
};

export const WithDelta: Story = {
  args: {
    icon: '✅',
    label: 'Completion',
    value: '68%',
    delta: '+5%',
    deltaDirection: 'up',
  },
};

export const WithSub: Story = {
  args: {
    icon: '👥',
    label: 'Members',
    value: '16',
    sub: '8 active',
  },
};

export const HeroVariant: Story = {
  args: {
    icon: '🚀',
    label: 'Points',
    value: '1 240',
    variant: 'hero',
    gradientText: true,
  },
};

export const TintedVariant: Story = {
  args: {
    icon: '⏳',
    label: 'Remaining',
    value: '6',
    variant: 'tinted',
  },
};

export const AllVariants: Story = {
  render: () => ({
    template: `
      <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:12px;max-width:640px">
        <jui-stat-card icon="📊" label="default" value="42"></jui-stat-card>
        <jui-stat-card icon="🚀" label="hero" value="1.2k" variant="hero" [gradientText]="true"></jui-stat-card>
        <jui-stat-card icon="⏳" label="tinted" value="6" variant="tinted"></jui-stat-card>
      </div>
    `,
  }),
};

export const DocsGrid: Story = {
  ...demoStory(JuiDemoStatCardGridComponent),
  name: 'Docs: Metric grid',
  tags: ['no-screenshot'],
};

export const DocsVariants: Story = {
  ...demoStory(JuiDemoStatCardVariantsComponent),
  name: 'Docs: Variants',
  tags: ['no-screenshot'],
};
