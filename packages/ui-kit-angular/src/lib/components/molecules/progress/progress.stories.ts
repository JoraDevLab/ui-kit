import { Meta, StoryObj } from '@storybook/angular';
import { JuiProgressComponent, JuiProgressVariant } from './progress.component';
import { demoStory } from '../../../../../.storybook/demo-story';
import { JuiDemoProgressBasicComponent } from './demo/basic';
import { JuiDemoProgressVariantsComponent } from './demo/variants';

const meta: Meta<JuiProgressComponent> = {
  title: 'UI Kit/Data Display/Progress',
  component: JuiProgressComponent,
  tags: ['autodocs'],
  argTypes: {
    value: { control: { type: 'range', min: 0, max: 100, step: 1 } },
    variant: {
      control: 'select',
      options: ['hero', 'support', 'success', 'warning', 'danger'] satisfies JuiProgressVariant[],
    },
  },
};

export default meta;
type Story = StoryObj<JuiProgressComponent>;

export const Default: Story = {
  args: {
    value: 60,
    label: '6 / 10 tasks completed',
    detail: '60%',
    variant: 'hero',
  },
};

export const Success: Story = {
  args: { value: 100, label: 'All done', detail: '10/10', variant: 'success' },
};

export const Warning: Story = {
  args: { value: 35, label: 'In progress', detail: '35%', variant: 'warning' },
};

export const Danger: Story = {
  args: { value: 10, label: 'Critical', detail: '10%', variant: 'danger' },
};

export const NoLabels: Story = {
  args: { value: 75, variant: 'support', ariaLabel: 'Sprint progress' },
};

export const AllVariants: Story = {
  render: () => ({
    template: `
      <div style="display:flex;flex-direction:column;gap:16px;max-width:400px">
        <jui-progress [value]="80" label="hero" detail="80%" variant="hero"></jui-progress>
        <jui-progress [value]="60" label="support" detail="60%" variant="support"></jui-progress>
        <jui-progress [value]="100" label="success" detail="100%" variant="success"></jui-progress>
        <jui-progress [value]="45" label="warning" detail="45%" variant="warning"></jui-progress>
        <jui-progress [value]="15" label="danger" detail="15%" variant="danger"></jui-progress>
      </div>
    `,
  }),
};

export const DocsBasic: Story = {
  ...demoStory(JuiDemoProgressBasicComponent),
  name: 'Docs: Driven by state',
  tags: ['no-screenshot'],
};

export const DocsVariants: Story = {
  ...demoStory(JuiDemoProgressVariantsComponent),
  name: 'Docs: Variants',
  tags: ['no-screenshot'],
};
