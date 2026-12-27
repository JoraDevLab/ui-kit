import { Meta, StoryObj } from '@storybook/angular';
import { JuiTopbarComponent } from './topbar.component';
import { demoStory } from '../../../../../.storybook/demo-story';
import { JuiDemoTopbarBasicComponent } from './demo/basic';

const meta: Meta<JuiTopbarComponent> = {
  title: 'UI Kit/Layout/Topbar',
  component: JuiTopbarComponent,
  tags: ['autodocs'],
  argTypes: {
    title: { control: 'text', description: 'Main page title' },
    subtitle: { control: 'text', description: 'Optional subtitle / breadcrumb' },
  },
  render: (args) => ({
    props: args,
    template: `<jui-topbar [title]="title" [subtitle]="subtitle"></jui-topbar>`,
  }),
};

export default meta;
type Story = StoryObj<JuiTopbarComponent>;

export const Default: Story = {
  args: { title: 'Projects', subtitle: '' },
};

export const WithSubtitle: Story = {
  args: { title: 'Website Redesign', subtitle: 'Kanban board · 16 tasks' },
};

export const LongTitle: Story = {
  args: { title: 'Enterprise Data Migration Program 2025', subtitle: 'Phase Two' },
};

export const DocsBasic: Story = {
  ...demoStory(JuiDemoTopbarBasicComponent),
  name: 'Docs: With actions',
  tags: ['no-screenshot'],
};
