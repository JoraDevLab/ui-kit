import { Meta, StoryObj } from '@storybook/angular';
import { JuiDotComponent, JuiDotStatus } from './dot.component';
import { demoStory } from '../../../../../.storybook/demo-story';
import { JuiDemoDotStatusesComponent } from './demo/statuses';

const meta: Meta<JuiDotComponent> = {
  title: 'UI Kit/General/Dot',
  component: JuiDotComponent,
  tags: ['autodocs'],
  argTypes: {
    status: {
      control: 'select',
      options: ['success', 'warning', 'danger', 'info', 'brand'] satisfies JuiDotStatus[],
      description: 'Color variant matching the design token',
    },
  },
};

export default meta;
type Story = StoryObj<JuiDotComponent>;

export const Default: Story = {
  args: { status: 'success' },
};

export const AllStatuses: Story = {
  tags: ['matrix'],
  render: () => ({
    template: `
      <div style="display:flex;gap:12px;align-items:center;padding:8px">
        <jui-dot status="success"></jui-dot>
        <jui-dot status="warning"></jui-dot>
        <jui-dot status="danger"></jui-dot>
        <jui-dot status="info"></jui-dot>
        <jui-dot status="brand"></jui-dot>
      </div>
    `,
  }),
};

export const InContext: Story = {
  render: () => ({
    template: `
      <div style="display:flex;flex-direction:column;gap:10px;font-size:14px">
        <div style="display:flex;align-items:center;gap:8px">
          <jui-dot status="success"></jui-dot> Active
        </div>
        <div style="display:flex;align-items:center;gap:8px">
          <jui-dot status="warning"></jui-dot> Pending
        </div>
        <div style="display:flex;align-items:center;gap:8px">
          <jui-dot status="danger"></jui-dot> Error
        </div>
        <div style="display:flex;align-items:center;gap:8px">
          <jui-dot status="info"></jui-dot> Info
        </div>
      </div>
    `,
  }),
};

export const DocsStatuses: Story = {
  ...demoStory(JuiDemoDotStatusesComponent),
  name: 'Docs: Statuses',
  tags: ['no-screenshot'],
};
